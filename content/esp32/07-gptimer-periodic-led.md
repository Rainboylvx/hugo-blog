---
title: "GPTimer：用硬件定时器产生精确节拍"
date: 2026-10-19
draft: true
toc: true
weight: 7
tags: ["ESP32-S3", "ESP-IDF", "GPTimer", "定时器", "FreeRTOS", "BSP"]
---

[第 06 课](./06-esp-timer-periodic-task.md)用 `esp_timer` 每秒调度一次 LED 翻转。本课改用 GPTimer：硬件计数器每秒报警一次，ISR 发送任务通知，任务再翻转 DNESP32S3 上的 **红色 LED/GPIO1**。

单文件版：[`examples/07-01-gptimer-single-main/`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/07-01-gptimer-single-main/)，LED 与 GPTimer 都内联在 `main/main.c`，方便一屏读完。

配套工程：[`examples/07-gptimer-periodic-led/`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/07-gptimer-periodic-led/)。

> [!INFO] 验证范围
> 配套工程曾通过 ESP-IDF v5.5.5 编译。串口日志为预期示例，实板烧录和波形测量待验收。

## 一图看懂关键调用

![GPTimer 关键调用：初始化、硬件报警、ISR 通知与 LED 更新](./assets/07-gptimer/call-flow.svg)

实线表示执行顺序，虚线表示硬件触发或任务通知。

## 代码框架

下面把配套工程的 `TICK/tick.c` 和 `main/main.c` 放在同一段里对照阅读。实际工程仍按文件分层，`led_init()` 和 `led_set()` 由 LED BSP 实现。沿用教学示例的写法，驱动调用省略了返回值检查。

```c
#include <inttypes.h>

#include "driver/gptimer.h"
#include "esp_log.h"
#include "esp_timer.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

#include "led.h"
#include "tick.h"

// 全局保存定时器句柄，生命周期覆盖整个程序
static gptimer_handle_t s_timer;

// [ISR 上下文] 硬件报警回调：只发任务通知，不碰 GPIO、不打日志
static bool on_alarm(gptimer_handle_t timer,
                     const gptimer_alarm_event_data_t *event, void *arg)
{
    (void)timer;
    (void)event;
    BaseType_t woken = pdFALSE;
    // arg 来自注册回调时传入的任务句柄；只给通知计数加 1
    vTaskNotifyGiveFromISR((TaskHandle_t)arg, &woken);
    return woken == pdTRUE;  // 返回 true 时驱动会请求一次任务切换
}

void tick_start(TaskHandle_t receiver)
{
    // 1. 创建定时器：1 MHz 计数，每计一次 1 us，向上计数
    gptimer_new_timer(&(gptimer_config_t){
        .clk_src = GPTIMER_CLK_SRC_DEFAULT,
        .direction = GPTIMER_COUNT_UP,
        .resolution_hz = 1000000,
    }, &s_timer);

    // 2. 注册报警回调，receiver 会原样作为回调的 arg 传回
    gptimer_register_event_callbacks(s_timer,
        &(gptimer_event_callbacks_t){.on_alarm = on_alarm}, receiver);

    // 3. 计数 0 -> 1000000 时报警，即 1 s；报警后硬件自动重载为 0
    gptimer_set_alarm_action(s_timer, &(gptimer_alarm_config_t){
        .reload_count = 0,
        .alarm_count = 1000000,
        .flags.auto_reload_on_alarm = true,
    });

    // 4. 使能并启动，硬件从此开始计数
    gptimer_enable(s_timer);
    gptimer_start(s_timer);
}

void app_main(void)
{
    led_init();
    // app_main 跑在 main_task 里，这里把它的句柄交给定时器当收信人
    TaskHandle_t receiver = xTaskGetCurrentTaskHandle();
    tick_start(receiver);

    bool on = false;
    int64_t previous = esp_timer_get_time();  // 单调微秒时间，用于量间隔
    while (1) {
        // 阻塞等通知；pdTRUE 表示读取后清零，返回值是累计的报警次数
        uint32_t count = ulTaskNotifyTake(pdTRUE, portMAX_DELAY);
        // count 为奇数说明亮灭该反过来，偶数（多为积压合并）则保持原电平
        if (count & 1U) {
            on = !on;
        }
        led_set(on);

        // 打印本次处理次数与任务实际间隔，可看出是否发生通知积压
        int64_t now = esp_timer_get_time();
        ESP_LOGI("gptimer", "alarms=%" PRIu32 ", task interval=%" PRId64
                 " us, LED=%d", count, now - previous, on);
        previous = now;
    }
}
```

### 为什么每秒报警一次

`resolution_hz = 1000000` 表示一秒计数 100 万次，每计一次经过 `1 µs`。计数从 `0` 增到 `1000000` 时报警，硬件自动重载为 `0`，开始下一轮。向上计数的周期是 `(alarm_count - reload_count) / resolution_hz`，本例为 `1 s`。

### 回调把通知发给谁 {#创建接收任务与读取时间}

`app_main()` 运行在 ESP-IDF 已创建的 `main_task` 中。`xTaskGetCurrentTaskHandle()` 取到它的句柄，注册回调时把句柄值传给驱动，报警时驱动再把它作为 `arg` 交给 `on_alarm()`。这个任务会一直循环等通知，句柄在定时器运行期间保持有效。

`on_alarm()` 运行在 ISR 中，只用 `vTaskNotifyGiveFromISR()` 给目标任务的通知计数加 `1`。若 `woken` 为 `pdTRUE`，回调返回 `true`，由 GPTimer 驱动请求任务切换。GPIO 操作和日志都留在任务里。

`ulTaskNotifyTake(pdTRUE, portMAX_DELAY)` 在没有通知时阻塞，收到通知后取出累计值并清零。若一次取到两次通知，翻转两次的最终电平与原来相同；若取到三次，只需翻转一次即可得到正确的最终电平。积压期间错过的物理边沿无法补回。

## ESP 函数

### GPTimer 驱动

下面五个函数都声明在 `driver/gptimer.h` 中，按本课的初始化顺序排列。它们返回 `esp_err_t`，成功时为 `ESP_OK`。

1. `gptimer_new_timer(&config, &s_timer)` 创建定时器。用 `gptimer_config_t` 指定时钟源、计数方向和分辨率。创建成功后，驱动通过 `&s_timer` 把句柄写入 `s_timer`，供后续调用使用。
2. `gptimer_register_event_callbacks(s_timer, &callbacks, receiver)` 注册回调。第二个参数是指向 `gptimer_event_callbacks_t` 结构体的指针，把其中的 `.on_alarm` 设为 `on_alarm`；必须在 `gptimer_enable()` 之前注册。第三个参数 `receiver` 是任意用户数据，会原样作为回调的 `arg` 传入。
3. `gptimer_set_alarm_action(s_timer, &alarm)` 配置报警。用 `gptimer_alarm_config_t` 设置报警值 `alarm_count`、重载值 `reload_count`，并开启 `auto_reload_on_alarm`，让硬件在每次报警后自动开始下一轮。
4. `gptimer_enable(s_timer)` 使能定时器及已注册的中断服务，为启动计数做准备。
5. `gptimer_start(s_timer)` 启动已使能的定时器，硬件从此开始计数。

### 任务通知、计时和日志

- `xTaskGetCurrentTaskHandle()` 获取当前 FreeRTOS 任务的句柄。本课在 `app_main()` 中调用，得到 `main_task` 的句柄。
- `vTaskNotifyGiveFromISR(receiver, &woken)` 在 ISR 中给指定任务的通知计数加一。先把 `woken` 初始化为 `pdFALSE`，再根据它的结果将切换请求交给 GPTimer 驱动。
- `ulTaskNotifyTake(pdTRUE, portMAX_DELAY)` 让当前任务阻塞等待通知，并返回清零前的累计计数。`pdTRUE` 表示读后清零，`portMAX_DELAY` 表示一直等。
- `esp_timer_get_time()` 返回自 `esp_timer` 初始化以来的微秒数。两次读数相减可以得到任务的处理间隔。
- `ESP_LOGI("gptimer", format, ...)` 在任务中输出 INFO 日志。第一个参数是日志标签，后面是格式串和值。

## 上手实验：工程结构、烧录与验收

- `main/main.c` 获取当前任务句柄、等待通知并更新 LED。
- `components/BSP/TICK/` 配置 `esp_driver_gptimer` 并注册报警回调。
- `components/BSP/LED/` 负责 GPIO1 的低电平点亮逻辑。

在配套仓库根目录执行，把 `/dev/ttyACM0` 换成实际串口：

```bash
source "$HOME/.espressif/tools/activate_idf_v5.5.4.sh"
export PATH="$IDF_PATH/tools:$PATH"
cd examples/07-gptimer-periodic-led
idf.py build
idf.py -p /dev/ttyACM0 flash monitor
```

预期串口日志（数值仅作示例）：

```text
I (...) gptimer: alarms=1, task interval=1000024 us, LED=1
I (...) gptimer: alarms=1, task interval=999976 us, LED=0
```

1. LED 初始熄灭，之后约每秒翻转一次，完整亮灭周期约两秒。
2. 正常负载下 `alarms` 通常为 `1`，`task interval` 在 `1000000 us` 附近。它是任务两次处理通知时的读数差，会受中断响应和任务调度影响。
3. 把 `alarm_count` 改为 `250000`，重新构建烧录，LED 应约每 `250 ms` 翻转一次。

## FAQ

### `gptimer_register_event_callbacks()` 的三个参数分别是什么？

```c
esp_err_t gptimer_register_event_callbacks(gptimer_handle_t timer,
                                           const gptimer_event_callbacks_t *cbs,
                                           void *user_data);
```

| 参数 | 实际类型 | 本课取值 | 作用 |
| --- | --- | --- | --- |
| 1 | `gptimer_handle_t` | `s_timer` | 定时器句柄，内含驱动维护的时钟、计数、中断等上下文 |
| 2 | `const gptimer_event_callbacks_t *` | `&(gptimer_event_callbacks_t){.on_alarm = on_alarm}` | 回调**结构体指针**，用 `.on_alarm` 指定报警时调用哪个函数 |
| 3 | `void *user_data` | `receiver` | 任意用户数据，原样成为 `on_alarm()` 的第三个形参 `arg`（头文件注释里叫 `user_ctx`） |

容易搞混的是“第二个参数传的是回调”，准确说法是：**第二个参数决定调用哪个函数，第三个参数决定把什么数据交给它**。`on_alarm()` 的三个形参正好对应三个来源：

```c
static bool on_alarm(gptimer_handle_t timer,          // 驱动给
                     const gptimer_alarm_event_data_t *event,  // 驱动给
                     void *arg)                       // 注册时的 user_data
{
    BaseType_t woken = pdFALSE;
    vTaskNotifyGiveFromISR((TaskHandle_t)arg, &woken);
    return woken == pdTRUE;
}
```

### 为什么第二个参数是结构体指针，而不是直接传一个函数指针？

`gptimer_event_callbacks_t` 是驱动定义的“回调集合”，本版本只有一个成员：

```c
typedef struct {
    gptimer_alarm_cb_t on_alarm;  /*!< Timer alarm callback */
} gptimer_event_callbacks_t;
```

用结构体而不是裸函数指针有两个好处：

1. 驱动可以一次注册多个事件回调（早期版本还有 `on_reload`，以后也可能增加成员），新增成员不会改变函数签名；
2. 这是 ESP-IDF 的惯用风格，`uart_driver_install()`、`i2c_master_register_event_callbacks()`、`gpio_install_isr_service()` 都是“结构体装回调 + 一个 `user_data`”。

想写得更直白时可以先造一个具名结构体，效果完全相同：

```c
const gptimer_event_callbacks_t cbs = { .on_alarm = on_alarm };
gptimer_register_event_callbacks(s_timer, &cbs, receiver);
```

### 传 `&(gptimer_event_callbacks_t){...}` 这种临时结构体的地址，不会变成野指针吗？

不会。`(gptimer_event_callbacks_t){...}` 是 C99 复合字面量，编译器在栈上（或按常量折叠）临时造出一个匿名结构体对象，`&` 取它的地址传给驱动。驱动的 `gptimer_register_event_callbacks()` 会把结构体**内容拷贝**进自己的上下文，不会保存这个指针，所以函数返回后临时对象失效也没有影响。`gptimer_new_timer()` 的 `gptimer_config_t`、`gptimer_set_alarm_action()` 的 `gptimer_alarm_config_t` 用的是同一种写法，原因相同。

### 回调里为什么要用 `vTaskNotifyGiveFromISR()`，而不是 `xTaskNotifyGive()`？

`on_alarm()` 运行在 ISR 上下文中（头文件注释写明 `The callbacks are all running under ISR environment`）。`xTaskNotifyGive()` 内部可能触发调度器操作，只能在任务里调用；ISR 里必须用 `...FromISR` 版本，并通过 `woken` 把“是否唤醒了更高优先级任务”回报给驱动，由驱动统一请求切换。同理，ISR 里不能调 `ESP_LOGI()`、`led_set()` 这类可能阻塞或访问非 ISR 安全资源的函数，所以本课只在回调里发通知。

### 第三个参数既然叫“用户数据”，只能传任务句柄吗？

不限类型，它是 `void *`。本课只需要一个接收任务，所以直接传 `TaskHandle_t`；如果有多个状态要交给回调，可以传一个自己定义的结构体指针。注意两点：

- 该对象在定时器运行期间必须一直有效，不要传栈上局部变量的地址；
- 回调在 ISR 里运行，读到的数据要么是常量，要么由任务侧按无锁方式更新（例如只写单个 `uint32_t` 标志），不要在里面做复杂同步。

## 和 `esp_timer` 怎么选

第 06 课的 `esp_timer` 直接用微秒指定周期，默认在公共定时器任务里回调，适合周期性唤醒任务。本课的 GPTimer 用硬件计数值和自动重载定义周期，报警后在 ISR 中回调，适合需要明确控制计数和报警的场合。

参考资料：[ESP-IDF v5.5.5 GPTimer 文档](https://docs.espressif.com/projects/esp-idf/en/v5.5.5/esp32s3/api-reference/peripherals/gptimer.html)。

下一课：[看门狗：发现并定位失去响应的任务](./08-task-watchdog.md)。
