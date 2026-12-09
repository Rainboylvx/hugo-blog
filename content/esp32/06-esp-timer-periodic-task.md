---
title: "esp_timer：用高精度软件定时器调度周期任务"
date: 2026-09-26
draft: true
toc: true
weight: 6
tags: ["ESP32-S3", "ESP-IDF", "FreeRTOS", "esp_timer", "定时器", "LED", "BSP"]
---

[第 05 课](./05-freertos-task-queue-notify.md)已经让普通任务通过通知协作。本课跟学《DNESP32S3 使用指南（IDF 版）》第 14 章，继续只用板载 **LED/GPIO1**，使用 `esp_timer` 每隔 1 秒调度一次 LED 翻转。

教材官方 `05_esptim` 工程直接在定时器回调里调用 `LED_TOGGLE()`；本课将**定时、通知与硬件操作分离**，避免拖慢系统共享的定时器任务：

1. `esp_timer`：负责产生 1,000,000 μs（1 秒）的周期回调；
2. `periodic_timer_callback`：运行在公共 `esp_timer` 任务中，只调用 `xTaskNotifyGive()`，不阻塞、不打日志；
3. `led_task`：被通知唤醒后，再更新 LED 状态、操作 GPIO1 并打印实际处理间隔。

配套工程（单文件版）：[`examples/06-01-esp-timer-single-main/`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/06-01-esp-timer-single-main/)

对照工程（BSP 分层版）：[`examples/06-esp-timer-periodic-led/`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/06-esp-timer-periodic-led/)。两者逻辑完全相同，后者把 LED 控制放到 `components/BSP/LED/` 下。

> [!INFO] 验证范围
> 已在正点原子 DNESP32S3（ESP-IDF v5.5.4、`/dev/ttyACM0`）实板完成编译、烧录与 5 项验收：连续 11 次周期事件 `handled` 恒为 1，`total` 递增到 11，`elapsed` 落在 `999985 ~ 1000087 us`，LED 状态严格交替。

## 一图看懂关键调用

实线表示同一执行路径上的顺序，虚线表示任务调度、回调派发或通知唤醒（不表示跨任务的直接函数调用）：

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 20, "rankSpacing": 24, "padding": 10, "subGraphTitleMargin": {"top": 8, "bottom": 16}}}}%%
flowchart TB
    A["app_main()：led_init()<br/>xTaskCreate(led_task, &quot;led_task&quot;,<br/>3072, NULL, 5, &amp;led_task_handle)"]
    A --> B["esp_timer_create(&amp;timer_args, &amp;s_periodic_timer)<br/>callback = periodic_timer_callback<br/>arg = led_task_handle；ESP_TIMER_TASK<br/>esp_timer_start_periodic(..., 1000000ULL)"]
    A -. "调度器运行 LED 任务" .-> R
    B -. "每 1 秒，由公共定时器任务派发" .-> C
    C["periodic_timer_callback(arg)<br/>xTaskNotifyGive((TaskHandle_t)arg)"]
    C -. "累计通知次数" .-> R
    R["led_task：阻塞等通知<br/>expirations = ulTaskNotifyTake(pdTRUE, portMAX_DELAY)"]
    R --> L["按 expirations 次数翻转 led_on → led_set(led_on)<br/>esp_timer_get_time() 计算处理间隔"]
    L --> R
```

| 执行体 | 所在上下文 | 独占状态 | 核心职责 |
| --- | --- | --- | --- |
| `periodic_timer_callback` | 公共高优先级 `esp_timer` 任务 | 无（仅读取传入的 `arg`） | 只发一次 `xTaskNotifyGive()`，立刻返回 |
| `led_task` | 普通 FreeRTOS 任务 | `led_on`、`total_expirations`、`previous_time_us` | 等通知唤醒，按累计次数翻转 LED 并打日志 |

## 代码框架

下面的骨架与配套工程 `main/main.c` 保持同一套命名与主干逻辑（完整工程另含头文件与 `TAG` 宏）：

```c
static esp_timer_handle_t s_periodic_timer;

// [esp_timer 公共回调] 默认在任务上下文串行执行：禁止阻塞、打日志或操作慢速外设
static void periodic_timer_callback(void *arg)
{
    // 任务句柄通过创建定时器时的 arg 传入，避免回调读写可变的全局任务句柄
    xTaskNotifyGive((TaskHandle_t)arg);
}

// [Task 上下文] 独占 led_on 与统计状态，阻塞等通知唤醒
static void led_task(void *arg)
{
    (void)arg;
    bool led_on = false;
    uint32_t total_expirations = 0;
    int64_t previous_time_us = esp_timer_get_time();  // 初始化以来的单调微秒数

    while (1) {
        // pdTRUE：读取后清零；若曾因繁忙来不及跑，expirations 会 > 1
        const uint32_t expirations = ulTaskNotifyTake(pdTRUE, portMAX_DELAY);
        const int64_t now_us = esp_timer_get_time();
        const int64_t elapsed_us = now_us - previous_time_us;
        previous_time_us = now_us;

        // 按累计通知次数逐次翻转，即使发生了通知合并也能保住亮灭奇偶性
        for (uint32_t i = 0; i < expirations; ++i) {
            led_on = !led_on;
        }

        total_expirations += expirations;
        led_set(led_on);

        ESP_LOGI(TAG,
                 "handled=%" PRIu32 ", total=%" PRIu32 ", elapsed=%" PRId64 " us, LED %s",
                 expirations, total_expirations, elapsed_us, led_on ? "on" : "off");
    }
}

void app_main(void)
{
    TaskHandle_t led_task_handle = NULL;

    // 1. 先初始化硬件与接收任务，确保句柄有效后再启动定时器
    led_init();
    xTaskCreate(led_task, "led_task", 3072, NULL, 5, &led_task_handle);  // 3072 为字节数

    // 2. 配置并创建周期定时器（显式指定 ESP_TIMER_TASK 模式）
    const esp_timer_create_args_t timer_args = {
        .callback = periodic_timer_callback,
        .arg = led_task_handle,
        .dispatch_method = ESP_TIMER_TASK,
        .name = "periodic_led",
    };
    esp_timer_create(&timer_args, &s_periodic_timer);

    // 3. 启动周期定时（单位：微秒；1,000,000 us = 1 秒）
    esp_timer_start_periodic(s_periodic_timer, 1000000ULL);
    ESP_LOGI(TAG, "Started periodic timer: period=%" PRIu64 " us", 1000000ULL);

    // app_main() 返回后由 IDF 删除；s_periodic_timer 和 led_task 继续运行
}
```

## 上手实验：工程结构、烧录与验收

### 工程结构与依赖

本课主推**单文件工程**：LED 初始化、定时器回调、LED 任务与 `app_main()` 全部写在 `main/main.c` 里，方便一屏读完。

```text
06-01-esp-timer-single-main/
├── CMakeLists.txt
├── sdkconfig.defaults
├── main/
│   ├── CMakeLists.txt         # PRIV_REQUIRES esp_driver_gpio freertos esp_timer
│   └── main.c                 # ① 配置 ② LED ③ 定时器回调 ④ 任务 ⑤ 入口
└── README.md
```

没有单独的 BSP 组件，`main` 直接声明三个依赖：GPIO 驱动、FreeRTOS 和 ESP Timer（后两者都是 ESP-IDF 内置组件）：

```cmake
idf_component_register(SRCS "main.c"
                    INCLUDE_DIRS "."
                    PRIV_REQUIRES esp_driver_gpio freertos esp_timer)
```

`main.c` 的 ② 段对应 BSP 版中的 `components/BSP/LED/led.c`。想看分层写法时，可对照 [BSP 版工程](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/06-esp-timer-periodic-led/)。

### 编译、烧录与串口监视

在工程根目录执行：

```bash
# 每个新终端都先激活 ESP-IDF v5.5.4
source "$HOME/.espressif/tools/activate_idf_v5.5.4.sh"

# 首次设置目标芯片并编译
idf.py set-target esp32s3
idf.py build

# 查找开发板串口（Linux 为 ttyACM*/ttyUSB*，macOS 为 cu.*），再烧录并监视
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
idf.py -p /dev/ttyACM0 flash monitor
```

### 预期日志与验收清单

本版烧录后的实测启动日志与连续输出如下：

```text
I (...) app_init: Project name:     06-01-esp-timer-single-main
I (...) app_init: ESP-IDF:          v5.5.4
I (258) esp_timer_demo: Started periodic timer: period=1000000 us
I (258) main_task: Returned from app_main()
I (1258) esp_timer_demo: handled=1, total=1, elapsed=1000087 us, LED on
I (2258) esp_timer_demo: handled=1, total=2, elapsed=999985 us, LED off
I (3258) esp_timer_demo: handled=1, total=3, elapsed=1000000 us, LED on
I (4258) esp_timer_demo: handled=1, total=4, elapsed=1000000 us, LED off
I (5258) esp_timer_demo: handled=1, total=5, elapsed=1000000 us, LED on
```

实板验收清单：

1. 启动后红色 LED 初始熄灭；
2. 约 1 秒后点亮，再过约 1 秒熄灭（完整亮灭周期约 2 秒）；
3. 串口每秒输出一条日志，`total` 连续递增，`app_main()` 返回不会停止定时器；
4. `handled` 持续为 `1`，没有周期事件积压；
5. `elapsed` 接近 `1000000 us`，允许存在少量软件调度误差。

> [!INFO] 本版实板记录
> 目标板：正点原子 DNESP32S3（ESP32-S3-WROOM-1-N16R8，chip rev v0.2，16MB Flash / 8MB PSRAM）；工具链 ESP-IDF v5.5.4，端口 `/dev/ttyACM0`（片内 USB-Serial/JTAG）。
> `idf.py build` 通过，固件 `0x30140` 字节，应用分区剩余 81%；三块镜像烧录后的哈希校验全部通过。
> 连续观察 11 次周期事件：`handled` 恒为 `1`，`total` 从 1 递增到 11，`elapsed` 落在 `999985 ~ 1000087 us`，LED 状态严格交替。上述 5 项全部通过。

---

## FAQ

### 一、架构与选型

#### `vTaskDelay()`、`xTaskDelayUntil()`、`esp_timer` 和硬件定时器怎么选？

`vTaskDelay()` 按调用时刻做相对延时，周期会混入任务代码执行时间；`xTaskDelayUntil()` 维护计划唤醒时刻，但单位仍是 FreeRTOS tick。`esp_timer` 提供独立的 1 μs 分辨率软件时间线：

![FreeRTOS 延时、ESP Timer 与硬件定时外设的适用范围](./assets/06-esp-timer/timer-choice.svg)

| 工具 | 时间基础 | 适合做什么 |
| --- | --- | --- |
| `vTaskDelay()` | FreeRTOS tick | 让当前任务延时、降低轮询频率 |
| `xTaskDelayUntil()` | FreeRTOS tick | tick 粒度的固定周期任务 |
| `esp_timer` | 微秒，分辨率 1 μs | 单次延时、周期采样、软件超时 |
| GPTimer / RMT / LEDC | 专用硬件外设 | 严格微秒级时序、脉冲捕获、波形与 PWM |

> [!IMPORTANT] 分辨率不等于回调零延迟
> `esp_timer` API 使用微秒，但默认回调仍需等待 `esp_timer` 任务获得调度。系统负载、其他定时器回调或 Flash 操作都可能推迟派发。需要严格硬件波形时，应改用 GPTimer、RMT 或 LEDC（下一课会对比 GPTimer）。

#### 本课和教材官方 `05_esptim` 工程有什么区别？

| 项目 | 官方 `05_esptim`（`00_basic`） | 本课工程（`06-esp-timer-periodic-led`） | 设计原因 |
| --- | --- | --- | --- |
| 派发方式 | 未写，默认 `ESP_TIMER_TASK` | 显式写出 `ESP_TIMER_TASK` | 明确回调上下文 |
| 回调工作 | 直接调用 `LED_TOGGLE()` | 只调用 `xTaskNotifyGive()` | 避免占用共享回调任务 |
| LED 状态 | 读取 GPIO 后取反 | 由 `led_task` 独占 `led_on` | 单一任务拥有状态，更易推理 |
| 定时器句柄 | 初始化函数内的局部变量 | 文件内静态句柄 `s_periodic_timer` | 便于后续停止、重启或删除 |
| 运行观测 | 无串口周期数据 | 打印 `handled`、`total` 与 `elapsed` | 可验证是否发生调度积压 |
| 错误处理 | 未检查返回值 | 当前教学版也未检查 | 复用时需自行补充状态检查 |

#### LED 每秒翻转一次，为什么完整闪烁周期是两秒？

因为每次回调只让 LED 改变一次状态：第 1 秒从灭到亮（GPIO1 拉低），第 2 秒从亮到灭（GPIO1 拉高），一亮一灭才构成一个完整的 2 秒周期。

![DNESP32S3 板载红色 LED 与 GPIO1 的连接](./assets/02-led/led-circuit.png)

*图：红色用户 LED 连接 GPIO1，低电平点亮。图源：正点原子 DNESP32S3 V1.2 原理图。*

---

### 二、回调上下文与任务通知

#### 默认回调是“定时器中断函数”吗？为什么用 `xTaskNotifyGive()` 而不是 `FromISR`？

**不是中断函数**。教材把默认回调称作“中断回调函数”，但按 ESP-IDF v5.5.4 的实际实现，`esp_timer_create_args_t.dispatch_method` 决定回调的执行上下文：

| 派发方式 | 回调上下文 | 特点 |
| --- | --- | --- |
| `ESP_TIMER_TASK`（默认） | 高优先级 `esp_timer` 任务 | 底层中断唤醒公共定时器任务，再串行执行各回调 |
| `ESP_TIMER_ISR` | 中断上下文 | 延迟更低但限制极多，需要额外配置开启 |

![ESP Timer 默认任务派发方式的执行流程](./assets/06-esp-timer/dispatch-flow.svg)

本课显式选择了 `ESP_TIMER_TASK`，回调运行在普通任务上下文中，因此直接使用 `xTaskNotifyGive()`；不能只凭名字里带“timer”就误以为在 ISR 里。若以后改成 `ESP_TIMER_ISR`，必须同时将回调里的所有调用替换为 `FromISR` 安全版本。

#### 为什么不在回调里直接 `ESP_LOGI()` 或读写文件？

所有 `ESP_TIMER_TASK` 定时器的回调都在**同一个公共任务**中串行排队执行。如果某一个回调打印长日志、读写 Flash 或长时间计算，排在后面的其他系统/业务定时器回调都会被推迟。把回调限制为一次轻量的 `xTaskNotifyGive()`，就能立刻释放共享定时器任务。

#### 日志里的 `elapsed` 为什么不是每次都精确等于 `1000000 us`？

`elapsed` 记录的是 `led_task` 两次醒来运行的时间差，中间经过了“底层定时器到期 → 唤醒 `esp_timer` 任务 → 执行回调发通知 → FreeRTOS 调度 `led_task`”的链路，因此出现 `1000090 us` 或 `999984 us` 的微小抖动属于正常软件调度误差。

#### 为什么用 `for (uint32_t i = 0; i < expirations; ++i)` 逐次翻转，而不是直接 `led_on = !led_on`？

任务通知值本质上是计数器。如果某次系统繁忙导致 `led_task` 晚了一步运行，期间回调已经触发了两次（`expirations == 2`），单写一句 `led_on = !led_on` 只会翻转一次，把两次事件漏算成一次（奇偶性出错）；用循环按 `expirations` 次数翻转，就能在最终一次 `led_set(led_on)` 时保住正确的状态，同时日志里的 `handled > 1` 也能立刻暴露积压。

---

### 三、生命周期与工程边界

#### 如何改为“单次定时”、动态改周期，或停止并删除定时器？

主工程为了让 LED 持续闪烁没有调用这些接口，但在扩展生命周期管理时可以直接操作静态句柄 `s_periodic_timer`：

```c
// 1. 单次定时：500 ms 后仅回调一次，之后自动停止
esp_timer_start_once(s_periodic_timer, 500000);

// 2. 运行中修改周期（已运行的定时器不能直接再次 start，需用 restart）
esp_timer_restart(s_periodic_timer, 250000);

// 3. 不再使用时停止并释放实例
esp_timer_stop(s_periodic_timer);
esp_timer_delete(s_periodic_timer);
```

注意对状态不匹配的实例调用会返回 `ESP_ERR_INVALID_STATE`（例如对未停止的实例调用 `esp_timer_delete()`，或对已运行的实例再次调用 `esp_timer_start_periodic()`）。

#### 为什么代码里没有用 `ESP_ERROR_CHECK()` 检查创建结果和 `led_init()`？

当前教学版省略了错误检查；若要在生产代码中补齐，需注意接口的返回类型差异：

- **`esp_timer_*` API**：返回 `esp_err_t`（成功 `ESP_OK`，内存不足 `ESP_ERR_NO_MEM`，状态错误 `ESP_ERR_INVALID_STATE`），可以直接用 `ESP_ERROR_CHECK()`；
- **`xTaskCreate()`**：返回 `BaseType_t`（成功 `pdPASS`，内存不足 `errCOULD_NOT_ALLOCATE_REQUIRED_MEMORY`），不能交给 `ESP_ERROR_CHECK()`，需单独判断；
- **BSP 接口**：本工程的 `led_init()`、`led_set()` 均返回 `void`，若需错误检查，应先在 BSP 内部接住底层驱动错误并按需改为返回 `esp_err_t`。

---

## 附录：用到的接口速查

### ESP Timer 与 FreeRTOS 接口（ESP-IDF v5.5.4）

| 函数或宏 | 本课用途 | 调用环境 |
| --- | --- | --- |
| [`esp_timer_create()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/esp_timer.html#esp__timer_8h_1a74e9327734f0b5a209863df5a21d43a1) | 创建尚未启动的定时器 | 普通任务，不可在 ISR 调用 |
| [`esp_timer_start_periodic()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/esp_timer.html#esp__timer_8h_1a9a7b439c818e9bda87b0101b92439686) | 启动周期定时器（单位 μs） | 普通任务，不可在 ISR 调用 |
| [`esp_timer_get_time()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/esp_timer.html#esp__timer_8h_1ab38881d22858adab666843cee4ba6589) | 读取初始化以来的单调微秒时间 | 普通任务与 ISR 均可调用 |
| [`xTaskCreate()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/freertos_idf.html#task_8h_1a5489235b8b4658d05fc45e3cccd41ba0) | 创建应用任务（栈单位为字节） | 普通任务，不可在 ISR 调用 |
| [`xTaskNotifyGive()`](https://github.com/espressif/esp-idf/blob/v5.5.4/components/freertos/FreeRTOS-Kernel/include/freertos/task.h#L2348) | 将指定任务的通知计数加 1 | 普通任务，不可在 ISR 调用 |
| [`ulTaskNotifyTake()`](https://github.com/espressif/esp-idf/blob/v5.5.4/components/freertos/FreeRTOS-Kernel/include/freertos/task.h#L2530) | 读取并处理当前任务的通知计数 | 普通任务，不可在 ISR 调用 |
| [`esp_timer_start_once()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/esp_timer.html#esp__timer_8h_1a9b7c15d78638b13ad515d9471aa4c68f) | 扩展：启动一次性定时器 | 普通任务，不可在 ISR 调用 |
| [`esp_timer_restart()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/esp_timer.html#esp__timer_8h_1a71fa2f051c37750636c7c7511072af2c) | 扩展：以新周期重启正在运行的定时器 | 普通任务，不可在 ISR 调用 |
| [`esp_timer_stop()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/esp_timer.html#esp__timer_8h_1ac590077ed12c097ce62cd75dec10fa46) | 扩展：停止正在运行的定时器 | 普通任务，不可在 ISR 调用 |
| [`esp_timer_delete()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/esp_timer.html#esp__timer_8h_1a2f8afce187cdaf5f91f1b713ec12617f) | 扩展：释放已停止的定时器实例 | 普通任务，不可在 ISR 调用 |

### 本工程的 LED 接口（单文件版内联在 `main.c`）

| 接口 | 用途与条件 | 返回类型 |
| --- | --- | --- |
| `led_init()` / `led_set(on)` | GPIO1 初始化与逻辑亮灭控制；均不返回驱动状态 | `void` |

## 小结

使用 `esp_timer` 做周期调度时记住三条核心规则：

1. `esp_timer` 周期单位是微秒，但软件回调派发仍会有调度延迟；
2. 默认 `ESP_TIMER_TASK` 回调在公共任务中串行运行，应只发通知、保持短小且不阻塞；
3. GPIO、日志和复杂业务交给普通任务，先建接收任务再启动定时器。

下一课进入 GPTimer，比较专用硬件定时器与 `esp_timer` 软件服务在配置方式、事件回调和实时性上的差异。

## 参考资料

- 《DNESP32S3 使用指南（IDF 版）》第 14 章 ESPTIMER 实验
- 正点原子官方 `05_esptim` 工程（本地课程资料）
- [ESP-IDF v5.5.4：ESP Timer 高分辨率定时器](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/esp_timer.html)
- [ESP-IDF v5.5.4：FreeRTOS（IDF）](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/freertos_idf.html)
