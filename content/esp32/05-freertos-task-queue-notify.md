---
title: "FreeRTOS 最小基础：任务、队列与任务通知"
date: 2026-09-26
draft: true
toc: true
weight: 5
tags: ["ESP32-S3", "ESP-IDF", "FreeRTOS", "任务", "队列", "任务通知", "BSP"]
---

[第 03 课](./03-dnesp32s3-boot-key-control-led.md)用一个循环完成了“扫描 BOOT 按键 → 翻转 LED”。随着串口、传感器和网络功能加入，单循环很快会臃肿。

本课仍只使用 DNESP32S3 的 **BOOT/GPIO0** 和红色 **LED/GPIO1**，把单循环拆成三个长期运行的任务，分别演示 **任务阻塞**、**队列传数据** 与 **任务通知计数**：

1. `key_task`：轮询扫描按键，产生带时间戳的事件并入队；
2. `led_task`：独占 LED 状态，从队列取事件并翻转 LED，处理完向状态任务发通知；
3. `status_task`：接收轻量通知，按 300ms 合批窗口统计已处理的事件总数。

配套工程（单文件版）：[`examples/05-01-freertos-single-main/`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/05-01-freertos-single-main/)

对照工程（BSP 分层版）：[`examples/05-freertos-task-queue-notify/`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/05-freertos-task-queue-notify/)。两者逻辑完全相同，后者把 KEY、LED 放到 `components/BSP/` 下。

> [!INFO] 验证范围
> 已在正点原子 DNESP32S3（ESP-IDF v5.5.4、`/dev/ttyACM0`）实板完成编译、烧录与 6 项人工验收（详细实测日志见实验验收节）。

## 一图看懂关键调用

实线表示同一任务内的顺序执行，虚线表示跨任务的数据传递或唤醒（不是直接函数调用）：

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 20, "rankSpacing": 24, "padding": 10, "subGraphTitleMargin": {"top": 8, "bottom": 16}}}}%%
flowchart TB
    A["app_main()<br/>led_init()、key_init()<br/>s_event_queue = xQueueCreate(8, sizeof(app_event_t))"]
    A --> B["按被依赖顺序 xTaskCreate()<br/>status_task（拿句柄）→ led_task → key_task"]
    B -. "调度器分别运行三个任务" .-> K
    K["key_task：key_scan()<br/>确认按下才 xQueueSend(s_event_queue, &amp;event, portMAX_DELAY)<br/>vTaskDelay(pdMS_TO_TICKS(10))"]
    K --> K
    K -. "队列按值复制 app_event_t" .-> L
    L["led_task<br/>xQueueReceive(s_event_queue, &amp;event, portMAX_DELAY)<br/>无消息就阻塞让出 CPU"]
    L --> G["led_on 取反 → led_set(led_on)<br/>xTaskNotifyGive(s_status_task_handle)"]
    G --> L
    G -. "任务通知计数 +1" .-> S
    S["status_task<br/>ulTaskNotifyTake + 300ms 合批窗口<br/>total_events += received"]
    S --> S
```

![按键任务、LED 任务和状态任务的通信关系](./assets/05-freertos/task-communication.svg)

| 任务 | 独占的状态 | 使用的通信机制 | 核心职责 |
| --- | --- | --- | --- |
| `key_task` | 按键扫描状态（KEY BSP 内部） | `xQueueSend()` 写入队列 | 定期扫描按键，确认按下时入队事件 |
| `led_task` | `led_on` | `xQueueReceive()` + `xTaskNotifyGive()` | 消费事件控制 LED，再轻量唤醒统计任务 |
| `status_task` | `total_events` | `ulTaskNotifyTake()` | 等待通知并合批累加总事件数 |

## 代码框架

下面的骨架代码与配套工程 `main/main.c` 保持同一套命名和主干逻辑（完整工程中额外包含头文件与参数宏）：

```c
#define KEY_SCAN_INTERVAL_MS    10
#define STATUS_BATCH_WINDOW_MS  300
#define TASK_STACK_SIZE         3072   // ESP-IDF 中单位是字节，不是字
#define TASK_PRIORITY           5

typedef enum {
    APP_EVENT_BOOT_PRESSED = 1,
} app_event_type_t;

typedef struct {
    app_event_type_t type;  // 事件类型
    TickType_t tick;        // 事件产生时的系统 tick
} app_event_t;

// 句柄只在任务启动前写入、运行期只读，不是“可变的共享状态”
static QueueHandle_t s_event_queue;
static TaskHandle_t s_status_task_handle;

// [生产者] 扫描按键，有有效按下时按值复制入队
static void key_task(void *arg)
{
    (void)arg;

    while (1) {
        // key_scan() 按下确认即返回，长按不重复；内部按下/松开消抖各延时 10ms
        if (key_scan() == KEY_EVENT_BOOT_PRESS) {
            const app_event_t event = {
                .type = APP_EVENT_BOOT_PRESSED,
                .tick = xTaskGetTickCount(),
            };
            // portMAX_DELAY：队列满时阻塞等待，不忙等也不丢事件
            xQueueSend(s_event_queue, &event, portMAX_DELAY);
        }

        vTaskDelay(pdMS_TO_TICKS(KEY_SCAN_INTERVAL_MS));  // 阻塞让出 CPU
    }
}

// [消费者] 独占 led_on，消费事件后给状态任务发计数通知
static void led_task(void *arg)
{
    (void)arg;
    bool led_on = false;
    app_event_t event;

    while (1) {
        // 队列为空时进入 Blocked 状态，不占 CPU；无限等待无需查返回值
        xQueueReceive(s_event_queue, &event, portMAX_DELAY);

        if (event.type == APP_EVENT_BOOT_PRESSED) {
            led_on = !led_on;
            led_set(led_on);
            ESP_LOGI(TAG, "queue event: t=%lums, LED %s",
                     (unsigned long)(event.tick * portTICK_PERIOD_MS),
                     led_on ? "on" : "off");

            // 通知只表达“又处理完 1 个事件”，无需再建第二个队列
            xTaskNotifyGive(s_status_task_handle);
        }
    }
}

// [统计端] 先等第一条通知，再用 300ms 合批窗口把余下的积压通知一次取走
static void status_task(void *arg)
{
    (void)arg;
    uint32_t total_events = 0;

    while (1) {
        uint32_t received = ulTaskNotifyTake(pdTRUE, portMAX_DELAY); // ① 等第一条，读后清零
        vTaskDelay(pdMS_TO_TICKS(STATUS_BATCH_WINDOW_MS));          // ② 窗口内新通知仍会累加
        received += ulTaskNotifyTake(pdTRUE, 0);                    // ③ 0=不等待，取走余下通知

        total_events += received;
        ESP_LOGI(TAG, "notification: received=%lu, total=%lu",
                 (unsigned long)received, (unsigned long)total_events);
    }
}

void app_main(void)
{
    // 1. 先初始化硬件与队列，确保任务启动时通道已就绪
    led_init();
    key_init();
    s_event_queue = xQueueCreate(8, sizeof(app_event_t));

    // 2. 创建顺序与数据流相反：先建被通知方（拿句柄），再建发送方
    xTaskCreate(status_task, "status_task", TASK_STACK_SIZE, NULL, TASK_PRIORITY,
                &s_status_task_handle);
    xTaskCreate(led_task, "led_task", TASK_STACK_SIZE, NULL, TASK_PRIORITY, NULL);
    xTaskCreate(key_task, "key_task", TASK_STACK_SIZE, NULL, TASK_PRIORITY, NULL);

    ESP_LOGI(TAG, "Ready: press BOOT to send an event");
    // app_main() 本身也是任务，返回后由 IDF 删除；上面三个任务继续运行
}
```

## 上手实验：工程结构、烧录与验收

### 工程结构与依赖

本课主推**单文件工程**：GPIO 初始化、按键扫描、LED 控制、三个任务和 `app_main()` 全部写在 `main/main.c` 里，方便一屏读完。

```text
05-01-freertos-single-main/
├── CMakeLists.txt
├── sdkconfig.defaults
├── main/
│   ├── CMakeLists.txt         # PRIV_REQUIRES esp_driver_gpio freertos
│   └── main.c                 # ① 配置 ② 按键 ③ LED ④ 通信对象 ⑤ 任务 ⑥ 入口
└── README.md
```

没有单独的 BSP 组件，`main` 直接声明对 GPIO 驱动和 FreeRTOS 的依赖（`freertos` 是 ESP-IDF 内置组件，不需要复制源码）：

```cmake
idf_component_register(SRCS "main.c"
                    INCLUDE_DIRS "."
                    PRIV_REQUIRES esp_driver_gpio freertos)
```

`main.c` 用分节注释把原来的模块边界标了出来：② 对应 `components/BSP/KEY/key.c`，③ 对应 `components/BSP/LED/led.c`。想看分层写法时，可对照 [BSP 版工程](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/05-freertos-task-queue-notify/)。

### 编译、烧录与串口监视

在工程根目录执行：

```bash
# 每个新终端都先激活本课使用的 ESP-IDF
source "$HOME/.espressif/tools/activate_idf_v5.5.4.sh"

# 首次选择目标芯片并编译
idf.py set-target esp32s3
idf.py build

# 确认开发板串口（Linux 为 ttyACM*/ttyUSB*，macOS 为 cu.*），烧录并打开监视器
ls /dev/ttyACM* /dev/ttyUSB* 2>/dev/null
idf.py -p /dev/ttyACM0 flash monitor
```

> [!TIP] 烧录前先释放串口
> 串口监视器、串口助手或后台读串口脚本与 `idf.py flash` **互斥**。重复占用会报错
> `SerialException: device reports readiness to read but returned no data`，
> 看起来像“板子掉线”，实际只需先关闭占用串口的程序（Monitor 内按 `Ctrl+]` 退出）。

### 预期日志与验收清单

正常短按两次 BOOT（间隔大于 300ms），每按一次都会看到一对日志（`t` 为毫秒）：

```text
I (...) freertos_demo: queue event: t=12340ms, LED on
I (...) freertos_demo: notification: received=1, total=1
I (...) freertos_demo: queue event: t=13579ms, LED off
I (...) freertos_demo: notification: received=1, total=2
```

快速连按两次（间隔小于 300ms），合批窗口会一次取走多条通知：

```text
I (...) freertos_demo: queue event: t=1234ms, LED on
I (...) freertos_demo: queue event: t=1380ms, LED off
I (...) freertos_demo: notification: received=2, total=2
```

逐条验收：

1. 启动后出现 `Ready: press BOOT to send an event`，红色 LED 初始熄灭；
2. 短按 BOOT 一次，只出现一条 `queue event`，LED 翻转一次；
3. 随后出现 `notification`，`total` 每次恰好增加 1；
4. 一直按住 BOOT 不会重复触发；松开后再次按下才会产生下一条；
5. 空闲时串口零输出，说明消费者任务处于 Blocked 状态而非忙循环；
6. 快速连按两次（间隔小于 300ms），出现 `received=2`（或更多）且 `total` 准确累加。

![LED 任务和状态任务从阻塞状态被事件唤醒](./assets/05-freertos/task-states.svg)

*图 1：没有消息或通知时，`led_task` 和 `status_task` 处于 Blocked 状态，不消耗 CPU。*

> [!INFO] 本版实板记录
> 目标板：正点原子 DNESP32S3（ESP32-S3-WROOM-1-N16R8，chip rev v0.2，16MB Flash / 8MB PSRAM）；工具链 ESP-IDF v5.5.4，端口 `/dev/ttyACM0`（片内 USB-Serial/JTAG）。
> `idf.py build` 通过，固件 `0x2fa80` 字节，应用分区剩余 81%；三块镜像烧录后的哈希校验全部通过。
> 串口确认 `ESP-IDF: v5.5.4`、`cpu_start: Multicore app`、`Ready: press BOOT to send an event`、`main_task: Returned from app_main()`。
> 人工验收：单按一次 → 1 条 `queue event` + `received=1, total=1`；按住 5 秒 → 仅 1 条事件，`total=2`；18.4s 至 36.5s 空闲期间串口零输出；快速连按（间隔约 150ms）→ 连续出现 `received=2, 2, 2, 3, 2`，`total` 分别为 `2, 4, 6, 9, 11`。第 1～6 条全部通过。

---

## FAQ

### 一、设计思路

#### 为什么不能直接用全局变量 `key_pressed` 传递按键事件？

最直觉的错误写法是定义 `static volatile bool key_pressed;`——`key_task` 置 `true`，`led_task` 轮询并清零。这至少有三个问题：

1. **会丢事件**：`led_task` 清零前若按下两次，两次事件会被合并成一次；
2. **存在竞态**：ESP32-S3 是**双核 SMP** 系统，两个任务可能同时跑在不同核心上。`volatile` 只要求编译器每次访问内存，不提供互斥、原子性或跨核执行顺序保证（连关当前核中断都无法保护另一个核的访问）；
3. **空耗 CPU**：`led_task` 必须死循环轮询，没事件时也无法阻塞让出 CPU。

本课采用“**先减少共享状态，再把剩余通信交给内核同步对象**”的思路，因此不需要额外加互斥锁也能做到线程安全：

| 数据或资源 | 所有者 | 其他任务如何交互 |
| --- | --- | --- |
| BOOT 扫描状态 | `key_task` 内部的 KEY BSP | 通过队列发送 `app_event_t` 副本 |
| `led_on` | `led_task` | 其他任务不直接读写 |
| 事件消息 | FreeRTOS 队列 | `xQueueSend()` / `xQueueReceive()` 按值复制，内核自带并发保护 |
| 通知计数 | `status_task` 的 TCB | `led_task` 只调用 `xTaskNotifyGive()` 加 1 |
| `received` / `total_events` | `status_task` 局部变量 | 其他任务不访问 |

#### `status_task` 到底有什么用？删掉行不行？

**可以整段删掉**，LED 照样正常翻转。它没有任何硬件控制职责，只是为了在一套最小代码里把“任务通知”单独演示出来，避免让人误以为“统计个数必须单开一个任务”。

真实项目里，这个角色通常是“OLED 刷新 / 状态上报任务”：控制任务只管执行动作，上报任务负责在后台汇总“累计处理了 N 次”。注意它与队列的本质区别：队列是“**有数据要交给你**”，通知是“**嘿，又完成了一次**”——所以 `status_task` 拿不到按键时间戳等事件细节，只知道次数。

#### 队列和任务通知怎么选？

| 选择问题 | 队列（`QueueHandle_t`） | 任务通知（Task Notification） |
| --- | --- | --- |
| 是否有独立对象 | 需要 `xQueueCreate()` 创建 | **无独立对象**，状态直接存放在目标任务 TCB 中 |
| 携带内容 | 固定大小的结构体副本 | 32 位数值、位标志或计数 |
| 能否积累多条不同消息 | 可以排队保存多条 | 不适合保存多条结构化消息（计数只累加次数） |
| 接收者限制 | 持有队列句柄的任务（支持多消费者） | **只能一对一**通知指定句柄的任务 |
| 本课用途 | 传递 BOOT 事件类型和系统 tick | 统计已处理事件次数并唤醒任务 |

一句话选型：**带数据、要排队用队列；明确一对一唤醒、只传计数/位标志用任务通知**。

---

### 二、机制与参数

#### 为什么 `ulTaskNotifyTake()` 要调用两次，还加一个 300ms 延时？

先看三步分工：

```c
uint32_t received = ulTaskNotifyTake(pdTRUE, portMAX_DELAY); /* ① 阻塞等第一条 */
vTaskDelay(pdMS_TO_TICKS(STATUS_BATCH_WINDOW_MS));           /* ② 窗口：让后续通知先积着 */
received += ulTaskNotifyTake(pdTRUE, 0);                     /* ③ 不等待，把积下的全取走 */
```

- **为什么要加②**：如果只写 ①，因为 `led_task` 和 `status_task` 优先级相同、通知又是 1:1 发出，`status_task` 几乎总会在下一次 `Give` 到来前就被唤醒，`received` 永远是 `1`。那样 `total_events += received` 和 `total_events++` 跑起来毫无区别，无法在实机上验证“通知会累计”。加上 300ms 合批窗口后，连按两次的时序如下：

```text
t=0ms    第一次 Give              → 通知值 = 1
         ① 返回 1，received = 1
t=150ms  第二次 Give              → 通知值 = 2   ← 任务在 vTaskDelay 中，通知照样累加
t=300ms  窗口结束
         ③ 返回 2，received = 1 + 2 = 3
         → 一次上报「received=3」
```

- **为什么 ③ 必须传 `0` 而不是 `portMAX_DELAY`**：`0` 表示“立刻查看，没有就返回 0”，起到收尾作用；如果写成 `portMAX_DELAY`，窗口期内没有新通知时任务会一直睡下去，刚才那条 `received` 永远打印不出来。
- **工程意义**：真实项目常用这种窗口合并高频事件（如连续按键、传感器抖动采样、串口刷屏日志），避免每次事件都触发耗时刷新；代价是统计输出会滞后一个窗口时长。

#### `ulTaskNotifyTake()` 的 `pdTRUE` 和 `pdFALSE` 有什么区别？

第一个参数 `xClearCountOnExit` 决定读走通知值的方式：

| 参数值 | 读走后的行为 | 返回值 | 典型语义 |
| --- | --- | --- | --- |
| `pdTRUE` | **整体清零** | 清零**前**的累计值（可能 `> 1`） | 计数统计（本课写法：必须 `total_events += received`） |
| `pdFALSE` | **只减 1** | 有通知返回 `1`，无通知返回 `0` | 二元信号量语义（只代表“有 / 无”，会丢具体次数） |

#### `xTaskNotifyGive()` 与 `ulTaskNotifyTake()` 是什么关系？

它们是 FreeRTOS 任务通知用于“计数信号”场景的一对简化接口：每个任务的控制块（TCB）天生自带一个 32 位通知值和挂起状态，省去了 `xSemaphoreCreateCounting()` 创建信号量对象的内存与开销。

- `xTaskNotifyGive(handle)`：把目标任务的 32 位通知值加 1（实际是 `xTaskNotify(handle, 0, eIncrement)` 的宏包装）；
- `ulTaskNotifyTake(pdTRUE, ticks)`：当前任务阻塞等待并读取自己的通知值。

> 同一个 32 位通知值还可以配合 `xTaskNotify()` 的 `eSetBits`（事件组置位）、`eSetValueWithOverwrite`（覆盖写值）等模式使用，本课仅用到计数语义。

#### 为什么 `app_main()` 不调用 `vTaskStartScheduler()`，且它返回后任务还在跑？

1. **调度器早已启动**：ESP-IDF 在调用 `app_main()` 之前已经启动了 FreeRTOS 调度器，`app_main()` 本身就运行在一个普通 FreeRTOS 任务（`main_task`）里，因此绝不能再次调用 `vTaskStartScheduler()`。
2. **返回即销毁自身**：`app_main()` 返回时，ESP-IDF 会自动删除 `main_task`（日志会打印 `main_task: Returned from app_main()`），而你在其中通过 `xTaskCreate()` 创建的三个任务拥有独立的任务控制块与栈空间，会继续受调度器管理并长期运行。

附：FreeRTOS 任务的四种常见状态：

| 状态 | 含义 |
| --- | --- |
| Running | 此刻正在某个 CPU 核心上执行（ESP32-S3 双核可同时运行两个任务） |
| Ready | 已具备运行条件，等待调度器按最高优先级选中 |
| Blocked | 主动调用 `vTaskDelay()`、`xQueueReceive()`、`ulTaskNotifyTake()` 等等待条件 |
| Suspended | 被显式挂起，恢复前不参与调度 |

---

### 三、ESP-IDF 细节与踩坑

#### `xTaskCreate()` 的 `3072` 是字还是字节？三个任务同优先级 `5` 会互相抢死吗？

- **栈大小单位是字节**：原版 FreeRTOS 的 `usStackDepth` 以 `StackType_t` 的字（word）为单位，但 **ESP-IDF FreeRTOS 将该参数改为了字节数**。本课 `3072` 即 3072 字节；后续调试可用 `uxTaskGetStackHighWaterMark()` 查看栈历史最小剩余量再精调。
- **同优先级如何协作**：三个任务都设为优先级 `5`，不需要靠调高/调低优先级来硬控执行顺序——它们的数据依赖完全由队列和通知协调，两个消费者大部分时间都处于 Blocked 状态，有事件才被唤醒。

#### 为什么代码里没有用 `ESP_ERROR_CHECK()` 检查任务创建和 BSP？

1. **返回值类型不同**：`ESP_ERROR_CHECK()` 只适用于返回 `esp_err_t`（成功为 `ESP_OK`）的 ESP-IDF 驱动接口；而 FreeRTOS 的 `xTaskCreate()` 返回 `BaseType_t`（成功 `pdPASS`，内存不足 `errCOULD_NOT_ALLOCATE_REQUIRED_MEMORY`），`xQueueCreate()` 失败返回 `NULL`，不能直接塞进 `ESP_ERROR_CHECK()`。
2. **BSP 返回 `void`**：本课复用第 03 课教学版 BSP，其中 `key_init()`、`led_init()`、`led_set()` 均返回 `void`。生产代码中应在 BSP 内部处理底层驱动错误并按需返回 `esp_err_t`，同时在 `app_main()` 里单独判空/判 `pdPASS`。

#### 如果把轮询按键改成 GPIO 外部中断，代码要改哪里？

只需要替换事件生产者（`key_task` 改为 GPIO ISR），`led_task` 和 `status_task` 消费同一套 `app_event_t` 队列完全不用动。但中断上下文有两条硬约束：

1. **绝不能阻塞**：ISR 中不能传 `portMAX_DELAY` 也不用 `vTaskDelay()`；
2. **必须用安全后缀接口**：要用 `xQueueSendFromISR()` 等带 `FromISR` 的 API，决定队列满时直接丢弃还是记错，并把消抖留给普通任务处理（具体实现见 [第 04 课](./04-gpio-interrupt-led.md)）。

---

## 附录：用到的接口速查

### FreeRTOS 接口（ESP-IDF v5.5.4）

| 函数或宏 | 本课用途 | 调用环境 |
| --- | --- | --- |
| [`xTaskCreate()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/freertos_idf.html#task_8h_1a5489235b8b4658d05fc45e3cccd41ba0) | 创建应用任务（栈单位为字节） | 普通任务，不可在 ISR 调用 |
| [`xQueueCreate()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/freertos_idf.html#queue_8h_1aeb858b824bd74a934ea7ebb81af2a6bb) | 创建定长队列（如 8 条 `app_event_t`） | 普通任务，不可在 ISR 调用 |
| [`xQueueSend()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/freertos_idf.html#queue_8h_1af7eb49d3249351176992950d9185abe9) | 按值复制一条消息到队尾 | 普通任务，不可在 ISR 调用 |
| [`xQueueReceive()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/freertos_idf.html#queue_8h_1ad0a166f3b1219a5e37e31f8090d4800d) | 从队首取出一条消息（队列空可阻塞） | 普通任务，不可在 ISR 调用 |
| [`xTaskNotifyGive()`](https://github.com/espressif/esp-idf/blob/v5.5.4/components/freertos/FreeRTOS-Kernel/include/freertos/task.h#L2348) | 将指定任务的通知计数加 1 | 普通任务，不可在 ISR 调用 |
| [`ulTaskNotifyTake()`](https://github.com/espressif/esp-idf/blob/v5.5.4/components/freertos/FreeRTOS-Kernel/include/freertos/task.h#L2530) | 读取并按 `pdTRUE/pdFALSE` 处理自身通知计数 | 普通任务，不可在 ISR 调用 |
| [`xTaskGetTickCount()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/freertos_idf.html#task_8h_1a5fa24e36d5e1eeb57f5b73b72ea048e7) | 读取系统 tick 计数 | 普通任务，不可在 ISR 调用 |
| [`vTaskDelay()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/freertos_idf.html#task_8h_1a9917b05abb77e75e959151ae67065dce) | 按 tick 数阻塞当前任务 | 普通任务，不可在 ISR 调用 |
| [`pdMS_TO_TICKS()`](https://github.com/espressif/esp-idf/blob/v5.5.4/components/freertos/FreeRTOS-Kernel/include/freertos/projdefs.h#L46) | 毫秒换算为 tick 数（纯计算宏，不阻塞） | 任意上下文 |

### 本工程的 KEY/LED 接口（单文件版均内联在 `main.c`）

| 接口 | 用途与行为 | 返回类型 |
| --- | --- | --- |
| `key_init()` / `led_init()` | 初始化 GPIO0 输入、GPIO1 输出并默认熄灯 | `void` |
| `key_scan()` | 确认按下返回 `KEY_EVENT_BOOT_PRESS`，否则 `KEY_EVENT_NONE`；长按不重复 | `key_event_t` |
| `led_set(on)` | 将逻辑亮灭映射为 GPIO1 电平 | `void` |

## 小结

使用 FreeRTOS 拆分任务时记住三条最小准则：

1. 没有工作就阻塞等待，不要忙循环；
2. 带数据、要排队、可能多消费者的通信用队列；
3. 一对一唤醒、只传递次数的轻量信号用任务通知。

## 参考资料

- [ESP-IDF v5.5.4：FreeRTOS（IDF）](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/freertos_idf.html)
- [FreeRTOS：`xQueueCreate()`](https://www.freertos.org/Documentation/02-Kernel/04-API-references/06-Queues/01-xQueueCreate)
- [FreeRTOS：`xTaskNotify()` 与任务通知](https://www.freertos.org/Documentation/02-Kernel/04-API-references/05-Direct-to-task-notifications/04-xTaskNotify)
- [FreeRTOS：`ulTaskNotifyTake()`](https://www.freertos.org/Documentation/02-Kernel/04-API-references/05-Direct-to-task-notifications/03-ulTaskNotifyTake)
