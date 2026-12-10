---
title: “状态机与非阻塞程序：同时处理按键、定时与 LED”
date: 2026-10-19
draft: true
toc: true
weight: 9
tags: [“ESP32-S3”, “ESP-IDF”, “状态机”, “按键”, “LED”, “BSP”]
---

程序启动后 LED 熄灭。每次按下 BOOT，模式向前走一步：**熄灭 → 常亮 → 闪烁 → 熄灭**。按住 BOOT 只切换一次。

闪烁时，LED 每隔 500 ms 翻转一次。如果写成“点亮、等 500 ms、熄灭、再等 500 ms”，执行这段代码的任务就会在等候期间暂停扫描。这里让同一个任务约每 10 ms 扫一次按键，再按已经过去的时间计算 LED 此刻该亮还是灭。

实验直接用 DNESP32S3 V1.2 的板载 BOOT 和红色 LED，无需接线。上电或复位时松开 BOOT，等程序启动后再试。[板载 BOOT 与 LED 的电路](./03-dnesp32s3-boot-key-control-led.md)

配套工程：[`examples/09-event-state-machine`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/09-event-state-machine)。

单文件版：[`examples/09-01-event-state-machine-single-main`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/09-01-event-state-machine-single-main/)，按键消抖与模式状态机都内联在 `main/main.c`，两段状态机紧邻，方便一屏读完。

## 一图看懂关键调用

<p class="imgp">
  <img loading="lazy" src="./assets/09-state-machine/call-flow.svg"
       alt=“单任务读时间、扫描按键、切换模式、计算 LED 输出并等待下一轮”
       width="520" height="454" style="height: auto; max-height: none;">
</p>

整条路径都在 `app_main()` 所在的任务内运行。按键产生的事件是 `key_poll()` 返回的一个 `true`，主循环收到后立即更新模式。

## 两个状态机

这一课的重点是“两个状态机串起来”：消抖把连续变化的电平收敛成**一个事件**，模式机再把事件变成**一次转移**。

<p class="imgp">
  <img loading="lazy" src="./assets/09-state-machine/state-machines.svg"
       alt="③ 按键消抖产生一次稳定按下事件，④ 模式状态机在 OFF、ON、BLINK 之间循环，每轮根据模式、进入时刻和当前时间计算 LED 亮灭"
       width="520" height="462" style="height: auto; max-height: none;">
</p>

模式机的完整转移表只有 3 条边、1 种事件：

| 当前模式 | 事件 | 新模式 | LED 输出 |
| --- | --- | --- | --- |
| `MODE_OFF` | 一次稳定按下 | `MODE_ON` | 常亮 |
| `MODE_ON` | 一次稳定按下 | `MODE_BLINK` | 按 500 ms 相位闪烁 |
| `MODE_BLINK` | 一次稳定按下 | `MODE_OFF` | 熄灭 |

注意 LED 输出**不存变量**。“BLINK 现在该亮该灭”不是一个状态位，而是每轮由 `mode` 和 `entered_at` 重新算出来的函数值（`mode_led_on()`）。状态只有 3 个，输出却有无数个时刻值，分开存才不会漂移。

## 代码框架

这就是配套工程 `examples/09-event-state-machine` 的 `main/main.c` 主干，可以放进该工程构建。BSP 负责 GPIO 和按键消抖，应用负责决定什么时候切换模式、什么时候点灯。

单文件版 `09-01` 把 BSP 内联进来后与本块有三处**等价差异**，读代码时不要当成逻辑不同：

| 本块（分层版） | 单文件版 |
| --- | --- |
| `ESP_LOGI("state", ...)` | `static const char *TAG = "state";` + `ESP_LOGI(TAG, ...)` |
| `(mode + 1) % 3` | `mode_next(mode)`，内部 `% MODE_COUNT` |
| `bool on = false; if...else if...` | `mode_led_on(mode, entered_at, now)` 里的 `switch` |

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

单文件版把这段消抖的六个步骤完整写在 `main.c` 的第 ③ 段，不用跳文件。这一步本身就是一个状态机：它把连续变化的电平，收敛成一个“按下”事件。

<p class="imgp">
  <img loading="lazy" src="./assets/09-state-machine/key-debounce.svg"
       alt="key_poll 消抖状态机：读到低电平开始确认按下，满 20 毫秒返回一次 true，抖回高电平则回到已确认松开。读到高电平开始确认松开，满 20 毫秒后重新允许上报，抖回低电平则回到已确认按下。"
       width="520" height="331" style="height: auto; max-height: none;">
</p>

两个“确认中”状态可以跨多轮扫描。只要采样值变了，就更新 `s_changed_at`，从这一次变化重新计时。低电平满 20 ms 时上报一次按下，持续按住的后续轮次都返回 `false`；高电平满 20 ms 时重新允许上报，松开这一轮也返回 `false`。

四个状态量各有明确职责，读 `key_poll()` 时先认这四个人：

| 变量 | 含义 | 谁写 |
| --- | --- | --- |
| `s_raw` | 最近一次读到的原始电平 | 每次采样 |
| `s_stable` | 已确认稳定的电平 | 稳定满 `DEBOUNCE_US` 后 |
| `s_changed_at` | 原始电平最后一次变化的时刻 | 原始值刚变时 |
| `s_press_allowed` | 是否允许报下一次按下 | 稳定松开置真，报过一次置假 |

六步按顺序执行。`return false` 表示本轮没有新的按下事件，第 6 步的 `return true` 表示刚确认一次按下。

```c
static bool key_poll(int64_t now_us)
{
    int raw = gpio_get_level(BOOT_KEY_GPIO);

    /* 第 1 步：电平刚变化，重新开始消抖计时。 */
    if (raw != s_raw) {
        s_raw = raw;
        s_changed_at = now_us;
    }

    /* 第 2 步：这个电平还没稳定满 20 ms，本轮不产生事件。 */
    if (now_us - s_changed_at < DEBOUNCE_US) {
        return false;
    }

    /* 第 3 步：稳定读到高电平，说明键已松开，重新允许下一次按下。 */
    if (s_raw == 1) {
        s_press_allowed = true;
    }

    /* 第 4 步：稳定值和上次确认的一样，没有新事件。 */
    if (s_raw == s_stable) {
        return false;
    }

    /* 第 5 步：稳定值变了，记录新状态。 */
    s_stable = s_raw;

    /* 第 6 步：新状态是按下且当前允许报事件，就报一次并禁止连发。 */
    if (s_stable == 0 && s_press_allowed) {
        s_press_allowed = false;
        return true;
    }
    return false;
}
```

假设恰好每 10 ms 采样一次，第 0 ms 首次读到低电平时开始计时。第 10 ms 仍读到低电平，返回 `false`。第 20 ms 第三次读到低电平，计时满 20 ms，才返回 `true`。实际扫描可能早一点或晚一点，代码用时间戳差来判断何时确认。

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

把路径换成 `examples/09-01-event-state-machine-single-main` 就是单文件版，实验现象完全一样。

1. 确认启动后熄灯。短按三次 BOOT，每次松开后再按。串口应依次打印 `mode=1`、`mode=2`、`mode=0`，LED 对应常亮、每 500 ms 翻转、熄灭。
2. 按住 BOOT 两秒，应只出现一条模式日志。松开后再按，才会切换到下一模式。
3. 进入闪烁后，在 LED 亮的半拍按 BOOT，应在确认按下后切到熄灭。如果在 LED 灭的半拍按 BOOT，用 `mode=0` 的日志和后续保持熄灭来确认切换。实际响应还受扫描节拍和任务调度影响。

## FAQ

下面几个问题常被问到。

### `key_poll()` 里为什么不能 `vTaskDelay()`？

因为它是“被唯一任务每 10 ms 调一次”的纯查询函数，消抖靠**比较时间戳**，不靠自己在里面等。一旦加了 `vTaskDelay(pdMS_TO_TICKS(20))`，主循环的节拍就从 10 ms 变成 10 + 20 = 30 ms：按键响应变钝，闪烁也会变粗糙（每轮晚到的时间不再一致）。等待永远放在循环末尾的 `vTaskDelayUntil()` 里，一处节拍管全部。

### 闪烁为什么用 `elapsed / 500000` 取商，而不是每次翻转时累加？

取商得到的相位是从**进入模式的时刻**算起的绝对相位，所以某一轮被调度器推迟了 3 ms，下一轮算出来的 `half_periods` 依然和真实时间对齐，误差不会累积。若写成“翻转一次 +1”，每次迟到都会被永久累加进去，跑几分钟就能看出变慢。

### “按住 BOOT 只切换一次”是怎么实现的？

靠 `s_press_allowed` 这一个布尔量，它只在**稳定松开**时被置真（第 3 步），报过一次事件后立刻置假（第 6 步）。所以按住期间 `s_raw` 和 `s_stable` 都是 0，第 4 步会一直提前 `return`，永远走不到第 6 步的第二次 `return true`。另外 `key_init()` 里还做了一次上电检查：如果启动时正按着 BOOT，`s_press_allowed` 初始就是假，这次按住不会被当成新按下。

### 为什么每轮都算 `on`，而不是在模式切换时直接点灯？

因为 `MODE_BLINK` 的输出来自**时间**，不是来自事件。只有在 `on != previous_on` 时才真正写 GPIO（边沿触发），这样常亮、常灭两个模式下每轮都不会做无意义的 `gpio_set_level()`，而闪烁的半拍翻转照样能靠 `previous_on` 自动捕捉到。把“算输出”和“写硬件”分开，代码才既简单又不浪费。

### 主循环用 `vTaskDelayUntil()` 而不是 `vTaskDelay()`？

`vTaskDelay(10)` 是"从此刻起再等 10 ms"，本轮执行花掉的时间会被加到周期上，节拍会漂。`vTaskDelayUntil(&wake, 10)` 是“等到上一次**计划**唤醒时刻 + 10 ms”，按绝对时刻排期，执行时长不影响节拍。前提是每轮绝对耗时小于 10 ms——本课每轮只有几次 GPIO 读和一次除法，远远够用。

下一课：[软件 PWM：用定时节拍调节 LED 亮度](./10-software-pwm.md)。
