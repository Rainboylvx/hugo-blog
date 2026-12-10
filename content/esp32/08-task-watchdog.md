---
title: "看门狗：发现并定位失去响应的任务"
date: 2026-10-19
draft: true
toc: true
weight: 8
tags: ["ESP32-S3", "ESP-IDF", "FreeRTOS", "看门狗", "调试"]
---

本课在 DNESP32S3 上用任务看门狗（TWDT）监测两个对象：固定在 CPU0 的工作任务 `wdt_worker`，以及同核的空闲任务 `IDLE0`。先让 worker 故意忙等，读懂超时日志，再恢复每批工作后阻塞的正常写法。实验通过串口观察，无需接线。

配套工程：[`examples/08-task-watchdog/`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/08-task-watchdog/)。

单文件版：[`examples/08-01-task-watchdog-single-main/`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/08-01-task-watchdog-single-main/)，把故障开关从 `Kconfig.projbuild` 改成 `main.c` 顶部的宏，改一行 `#define WDT_FAULT_DEMO 0/1` 就能切换正常版与故障版，不必维护两套 sdkconfig。

> [!INFO] 验证范围
> 文中代码的正常版和故障版均通过 ESP-IDF v5.5.4 编译。下文日志是预期示例，实板烧录与超时现象待验收。

## 一图看懂关键调用

![任务看门狗关键调用：初始化、订阅、正常报告与故障超时](./assets/08-watchdog/call-flow.svg)

实线表示应用的执行顺序，虚线表示调度器启动工作任务或看门狗触发超时。

## 代码框架

下面的框架保留配套工程 `main/main.c` 的主干。默认关闭故障注入，开启 `CONFIG_DEMO_WDT_FAULT` 后，前三轮正常执行，第四轮进入忙循环。教学示例省略了 TWDT 调用和任务创建的返回值检查。

```c
#include "sdkconfig.h"

#include "esp_log.h"
#include "esp_task_wdt.h"
#include "esp_timer.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

// 固定在 CPU0 的工作任务：正常时每 100 ms 报告一次进度
static void worker(void *arg)
{
    (void)arg;
    // NULL 表示订阅调用者自己；从这一刻起本任务必须定期 reset
    esp_task_wdt_add(NULL);

    unsigned rounds = 0;
    while (1) {
#if CONFIG_DEMO_WDT_FAULT
        // 故障注入：第 4 轮进入 6 s 忙等，既不 reset 也不让出 CPU
        if (rounds == 3) {
            ESP_LOGW("wdt_demo", "FAULT: busy loop on CPU0, no yield / feed");
            int64_t deadline = esp_timer_get_time() + 6000000;  // 微秒
            while (esp_timer_get_time() < deadline) { }
        }
#endif
        // 报告本轮工作已完成，通知 TWDT 本任务还活着
        esp_task_wdt_reset();
        ESP_LOGI("wdt_demo", "healthy batch %u", ++rounds);
        // 阻塞 100 ms，让同核的 IDLE0 有机会被调度（taskYIELD 不够）
        vTaskDelay(pdMS_TO_TICKS(100));
    }
}

void app_main(void)
{
    // 初始化 TWDT：3 s 共享超时，同时监视 CPU0 空闲任务，超时直接 panic
    esp_task_wdt_init(&(esp_task_wdt_config_t){
        .timeout_ms = 3000,
        .idle_core_mask = 1U << 0,  // bit0 = CPU0 的 IDLE 任务
        .trigger_panic = true,
    });

    // 创建并固定到 CPU0：栈 3072 字节，优先级 5
    // 两个 NULL：不传业务参数、不接收任务句柄
    xTaskCreatePinnedToCore(worker, "wdt_worker", 3072, NULL, 5, NULL, 0);
}
```

### 为什么同一个超时会报两个任务

- `wdt_worker` 在每轮调用 `esp_task_wdt_reset()` 报告自身进度；进入忙循环后，这个调用一直执行不到。
- `IDLE0` 只有获得 CPU0 的运行机会，才能通过 ESP-IDF 的空闲任务钩子报告。忙循环里的 worker 一直就绪，优先级又高于 `IDLE0`；即使 tick 中断仍在运行，`IDLE0` 也可能一直得不到调度。
- 正常版调用 `vTaskDelay()`，让 worker 进入阻塞状态。只加 `taskYIELD()` 会请求重新调度，worker 仍然就绪，调度器依然可以选中它。

`3000 ms` 是 TWDT 的共享超时阈值，一轮中的所有订阅者都报告后，底层看门狗才会被喂。故障分支用 `6000000 µs` 设定约 6 秒的忙循环，实际超时时刻取决于底层上一次喂狗的时间。

## ESP 函数

### 任务看门狗

- `esp_task_wdt_init(&config)` 初始化 TWDT。用 `timeout_ms` 设超时，`idle_core_mask = 1U << 0` 订阅 CPU0 的空闲任务，`trigger_panic = true` 让超时进入 panic。本课在 `sdkconfig.defaults` 里关闭了自动初始化（`CONFIG_ESP_TASK_WDT_INIT=n`）。接入已经初始化 TWDT 的工程时，用 `esp_task_wdt_reconfigure(&config)` 调整全局配置。
- `esp_task_wdt_add(NULL)` 订阅当前调用任务，也可以传入指定任务的句柄。本课由 worker 订阅自己。若任务要退出，可先调用 `esp_task_wdt_delete(NULL)` 取消订阅。
- `esp_task_wdt_reset()` 报告当前订阅任务的进度。实际业务通常在完成一批工作或确认仍处于允许的等待状态后调用。以上 TWDT 接口返回 `esp_err_t`，成功时为 `ESP_OK`。

### 调度、计时和日志

- `xTaskCreatePinnedToCore(worker, "wdt_worker", 3072, NULL, 5, NULL, 0)` 创建任务并固定到 CPU0。任务栈为 3072 字节，优先级为 5。两个 `NULL` 分别表示不给入口传业务参数、不接收新任务句柄。创建成功返回 `pdPASS`。
- `vTaskDelay(pdMS_TO_TICKS(100))` 让当前任务阻塞约 100 ms。`pdMS_TO_TICKS()` 负责换算等待的 tick 数，`vTaskDelay()` 接收这个数并阻塞任务。
- `esp_timer_get_time()` 返回自定时器初始化以来的微秒数。故障分支用当前时间加 `6000000` 算出忙循环的截止时刻。
- `ESP_LOGI("wdt_demo", ...)` 打印健康批次，`ESP_LOGW("wdt_demo", ...)` 打印进入故障分支的提示。带 `task_wdt` 标签的超时日志来自 ESP-IDF。

## 上手实验：构建、烧录与验收

### 分别构建正常版和故障版

配套工程的 `main/main.c` 包含两条执行路径，`main/Kconfig.projbuild` 定义故障开关。`sdkconfig.fault` 叠加在 `sdkconfig.defaults` 上，只打开故障注入。在配套仓库根目录运行：

```bash
source "$HOME/.espressif/tools/activate_idf_v5.5.4.sh"
export PATH="$IDF_PATH/tools:$PATH"
cd examples/08-task-watchdog

idf.py -B build-healthy -D SDKCONFIG="$PWD/build-healthy/sdkconfig" build
idf.py -B build-fault -D SDKCONFIG="$PWD/build-fault/sdkconfig" \
    -D 'SDKCONFIG_DEFAULTS=sdkconfig.defaults;sdkconfig.fault' build
```

将下列命令中的 `/dev/ttyACM0` 换成实际串口。故障版可能在 panic 后重启并再次故障，取到日志后按 `Ctrl+]` 退出 Monitor，再烧回正常版。

### 第一轮：观察故障版

```bash
idf.py -B build-fault -p /dev/ttyACM0 flash monitor
```

预期先打印三条 `healthy batch`，随后出现 `FAULT`。下面是超时日志的示意，实际名单、顺序和回溯地址以实板为准：

```text
wdt_demo: FAULT: busy loop on CPU0, no yield / feed
task_wdt: Task watchdog got triggered.
task_wdt: The following tasks/users did not reset the watchdog in time:
task_wdt: - IDLE0 (CPU 0)
task_wdt: - wdt_worker (CPU 0)
```

1. 在 `did not reset` 列表里找没有按时报告的任务。
2. 在 `Tasks currently running` 列表里看超时时各核心正在执行谁。若 `IDLE0` 未报告，而 CPU0 正在执行 `wdt_worker`，就检查 worker 是否一直就绪、长期不阻塞。
3. 用 Monitor 解码的回溯定位源码，核对是否落在故障忙循环附近。保留本轮构建的 ELF，方便之后用同一版固件的符号解码。

### 第二轮：烧回正常版

```bash
idf.py -B build-healthy -p /dev/ttyACM0 flash monitor
```

至少观察 30 秒，确认 `healthy batch` 持续递增，期间没有 `FAULT` 或 TWDT 超时。真实业务可把长操作拆成有限批次，每批结束后报告进度、阻塞等待，给同核的空闲任务留出运行时间。

## FAQ

### `esp_task_wdt_add()` 的参数是“自己”，这个“自己”到底是什么？

```c
esp_err_t esp_task_wdt_add(TaskHandle_t task_handle);
```

类型是 `TaskHandle_t`，所以它订阅的对象是 **FreeRTOS 任务**，不是函数，也不是 CPU：

| 候选对象 | 为什么不对 |
| --- | --- |
| 函数 | 函数只是代码，同一份代码可以被多个任务同时执行，函数本身无所谓“活没活” |
| CPU0 | CPU 永远在跑（worker、空闲任务、中断轮流来），盯 CPU 没有意义 |
| **任务** | 任务才是调度实体，有句柄、优先级、就绪/阻塞状态，也只有它可能卡死 |

`NULL` 是一句约定：**订阅当前正在调用这个函数的那个任务**，等价于 `esp_task_wdt_add(xTaskGetCurrentTaskHandle())`。所以本课 worker 里的 `esp_task_wdt_add(NULL)` 就是“`wdt_worker` 给自己报名接受点名”。

### 第一个参数只能传 `NULL` 吗？还能传什么？

能传任意任务句柄，通常来自 `xTaskCreate*()` 的最后一个参数：

```c
TaskHandle_t other = NULL;
xTaskCreate(worker, "wdt_worker", 3072, NULL, 5, &other);  // 收句柄
esp_task_wdt_add(other);                                   // 替它报名
```

但要注意：`esp_task_wdt_reset()` 只代表“当前正在运行的任务”，所以替别人报名后，报告仍然只能由那个任务自己写。常见用法对照：

| 写法 | 适用场合 |
| --- | --- |
| `esp_task_wdt_add(NULL)` | 最常用：任务给自己报名 |
| `esp_task_wdt_add(handle)` | 由创建者统一报名（如 `app_main` 建完任务后订阅），`reset` 仍写在该任务里 |
| `esp_task_wdt_add_user("name", &uh)` | 订阅的不是任务，而是一个周期性执行点/子系统 |

### 不绑定任务的订阅者（`user`）怎么用？

ESP-IDF 另有一套按名字标识的订阅接口，适合“周期工作不专属某个任务”的场景，例如中断里或分散在多个任务里的检查点：

```c
esp_task_wdt_user_handle_t uh;
esp_task_wdt_add_user("uart_rx_poll", &uh);   // 报名，用字符串标识
esp_task_wdt_reset_user(uh);                  // 报告：这个 user 还活着
esp_task_wdt_delete_user(uh);                 // 取消
```

超时日志里显示的是你给的名字，而不是任务名。头文件注释里的 “user” 是看门狗行话，指“订阅者”（*A user of the TWDT is usually a function that needs to run periodically*），跟人类用户无关。

### `IDLE0` 是谁订阅的？我需要 `add` 它吗？

不需要。`esp_task_wdt_init()` 里的 `idle_core_mask = 1U << 0` 已经让 IDF 把 CPU0 的空闲任务订阅进去了，无需也无法重复订阅（会返回错误）。它的“报告”方式是隐式的：空闲任务被调度器选中的那一刻，IDF 内部替它上报。因此它能间接反映“CPU0 有没有被某个任务长期霸占”。

### `esp_task_wdt_reset()` 的精确语义是什么？

官方定义是 *“Reset the TWDT on behalf of the currently running task”*，即**代表当前正在运行的那个任务上报**，所以：

1. 它没有参数——因为你没法替别人报告，谁在执行它，报的就是谁；
2. 必须写在被订阅的那个任务里，并且是定期执行到的路径上；
3. 不能在中断里调用：ISR 可以打断任何任务，没有“当前任务”这回事，会触发断言；
4. 没报名就调用 `reset`、或报名后长期不调用，都会得到错误或超时。

一句话记忆：**`add` 是报名（对象是任务或 user），`reset` 是代表“当前任务”点名答到，`timeout_ms` 是所有订阅者共享的期限。**

### 报名后任务退出会怎样？

订阅关系必须和任务生命周期匹配。任务在被删除前应调用 `esp_task_wdt_delete(NULL)` 取消订阅；若订阅者已经不存在，TWDT 会因找不到该订阅者而报错，甚至造成超时。同理，同一个任务重复 `esp_task_wdt_add()` 会返回错误，因为不允许重复订阅。

## 和教材的实验有什么区别

教材第 16 章通过 BOOT 按键重启一个应用定时器，到期后重启芯片。本课的 TWDT 由多个订阅者报告进度。这里中断仍能执行，所以重点是观察工作任务漏报和空闲任务饥饿；中断长期得不到执行属于中断看门狗（IWDT）的监测范围。

参考资料：[ESP-IDF v5.5.5 看门狗文档](https://docs.espressif.com/projects/esp-idf/en/v5.5.5/esp32s3/api-reference/system/wdts.html)、[TWDT 源码](https://github.com/espressif/esp-idf/blob/v5.5.5/components/esp_system/task_wdt/task_wdt.c)。补充阅读：[理解 ESP32 看门狗](https://chatgpt.com/share/6ae70698-8a9c-83ee-8d36-0a6f9eed2b5d)。

下一课：[状态机与非阻塞程序](./09-event-state-machine.md)。
