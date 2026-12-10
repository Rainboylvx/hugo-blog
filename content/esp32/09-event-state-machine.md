---
title: "状态机与非阻塞程序：同时处理按键、定时与 LED"
date: 2026-10-19
draft: true
toc: true
weight: 9
tags: ["ESP32-S3", "ESP-IDF", "状态机", "按键", "LED", "BSP"]
---

程序启动后 LED 熄灭。每次按下 BOOT，模式向前走一步：**熄灭 → 常亮 → 闪烁 → 熄灭**。按住 BOOT 只切换一次。

闪烁时，LED 每隔 500 ms 翻转一次。如果写成“点亮、等 500 ms、熄灭、再等 500 ms”，执行这段代码的任务就会在等候期间暂停扫描。这里让同一个任务约每 10 ms 扫一次按键，再按已经过去的时间计算 LED 此刻该亮还是灭。

实验直接用 DNESP32S3 V1.2 的板载 BOOT 和红色 LED，无需接线。上电或复位时松开 BOOT，等程序启动后再试。[板载 BOOT 与 LED 的电路](./03-dnesp32s3-boot-key-control-led.md)

配套工程：[`examples/09-event-state-machine`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/09-event-state-machine)。

## 一图看懂关键调用

![单任务读时间、扫描按键、切换模式、计算 LED 输出并等待下一轮](./assets/09-state-machine/call-flow.svg)

整条路径都在 `app_main()` 所在的任务内运行。按键产生的事件是 `key_poll()` 返回的一个 `true`，主循环收到后立即更新模式。

## 代码框架

这就是配套工程的 `main/main.c` 主干，可以放进该工程构建。BSP 负责 GPIO 和按键消抖，应用负责决定什么时候切换模式、什么时候点灯。

```c
#include <stdbool.h>
#include <stdint.h>

#include "esp_log.h"
#include "esp_timer.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

#include "key.h"
#include "led.h"

typedef enum { MODE_OFF, MODE_ON, MODE_BLINK } mode_t;

void app_main(void)
{
    led_init();  // 初始化时关闭 LED
    key_init();

    mode_t mode = MODE_OFF;
    int64_t entered_at = esp_timer_get_time();  // 进入当前模式的时刻，单位为微秒
    bool previous_on = false;                  // 与 LED 初始化时的输出一致
    TickType_t wake = xTaskGetTickCount();      // 固定扫描节拍的初始基准

    while (1) {
        const int64_t now = esp_timer_get_time();

        // 一次稳定按下只前进一个模式，并重新开始计算经过时间。
        if (key_poll(now)) {
            mode = (mode + 1) % 3;
            entered_at = now;
            ESP_LOGI("state", "mode=%d (0=OFF, 1=ON, 2=BLINK)", mode);
        }

        // 算出这一轮的目标输出，默认熄灭。
        bool on = false;
        if (mode == MODE_ON) {
            on = true;
        } else if (mode == MODE_BLINK) {
            const int64_t elapsed = now - entered_at;
            const int64_t half_periods = elapsed / 500000;
            on = (half_periods % 2 == 0);
        }

        if (on != previous_on) {
            led_set(on);
            previous_on = on;
        }

        vTaskDelayUntil(&wake, pdMS_TO_TICKS(10));
    }
}
```

### 第一步：把一次按下变成一次事件

`key_poll(now)` 每轮读一次 GPIO0。采样值变化时记下当前时间。如果后续采样一直读到同一个值，距上次变化满 20 ms 后才接受这个电平。稳定按下产生一次 `true`，稳定松开后才允许下一次按下。每轮只做一次检查，函数随即返回。[按键 BSP 源码](https://github.com/Rainboylvx/esp32-learning-code/blob/main/examples/09-event-state-machine/components/BSP/KEY/key.c)

主循环每收到一次 `true`，就用 `(mode + 1) % 3` 按枚举顺序切换模式，同时记录 `entered_at = now`。

### 第二步：用经过时间决定亮灭

进入闪烁后，把经过的微秒数除以 `500000`，得到已经过了几个 500 ms。偶数段点亮，奇数段熄灭。

- **0 ms**：结果为 0，点亮。
- **500 ms**：结果为 1，熄灭。
- **1000 ms**：结果为 2，再点亮。

每轮都用 `now - entered_at` 算相位。某一轮晚跑几毫秒时，下轮仍按原来的进入时刻计算，迟到的时间不会累加到闪烁周期里。只有目标和 `previous_on` 不同才调用 `led_set()`。

### 第三步：按短节拍扫描

循环末尾用 `vTaskDelayUntil()` 等到下一次计划扫描，让其他任务有机会运行。**10 ms 是扫描节拍，500 ms 是 LED 翻转间隔。** 消抖和闪烁都在一轮轮扫描中用时间戳推进。

## ESP 函数

- `esp_timer_get_time()` 无参数，返回 `int64_t` 类型的单调微秒时间。本课用它做消抖和计算闪烁相位，只读取时钟。 [ESP Timer 文档](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/esp_timer.html)
- `xTaskGetTickCount()` 无参数，返回当前 FreeRTOS tick 计数，类型是 `TickType_t`。在循环前调用一次，初始化 `wake`。
- `pdMS_TO_TICKS(10)` 是毫秒到 tick 的换算宏。本工程默认 `CONFIG_FREERTOS_HZ=1000`，所以 10 ms 换算为 10 tick。
- `vTaskDelayUntil(&wake, interval)` 根据上一次计划唤醒时刻和间隔 `interval`（单位为 tick）算出下一次唤醒时刻，并更新 `wake`。如果已经过了计划时刻，本轮直接继续。循环里的 `wake` 由这个接口更新。 [FreeRTOS 文档](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/freertos_idf.html)
- `ESP_LOGI("state", ...)` 用标签 `state` 输出信息日志。本例只在模式切换时调用，串口里一条模式日志对应一次按下事件。

## 上手实验：构建、烧录与验收

将 `/dev/ttyACM0` 换成开发板的实际串口。退出 Monitor 按 `Ctrl+]`。

```bash
cd ~/mycode/esp32-learning-code/examples/09-event-state-machine
source "$HOME/.espressif/tools/activate_idf_v5.5.4.sh"
export PATH="$IDF_PATH/tools:$PATH"
idf.py build
idf.py -p /dev/ttyACM0 flash monitor
```

1. 确认启动后熄灯。短按三次 BOOT，每次松开后再按。串口应依次打印 `mode=1`、`mode=2`、`mode=0`，LED 对应常亮、每 500 ms 翻转、熄灭。
2. 按住 BOOT 两秒，应只出现一条模式日志。松开后再按，才会切换到下一模式。
3. 进入闪烁后，在 LED 亮的半拍按 BOOT，应在确认按下后切到熄灭。如果在 LED 灭的半拍按 BOOT，用 `mode=0` 的日志和后续保持熄灭来确认切换。实际响应还受扫描节拍和任务调度影响。

下一课：[软件 PWM：用定时节拍调节 LED 亮度](./10-software-pwm.md)。
