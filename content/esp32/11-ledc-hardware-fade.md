---
title: "LEDC 硬件 PWM：制作平滑呼吸灯"
date: 2026-10-19
draft: true
toc: true
weight: 11
tags: ["ESP32-S3", "ESP-IDF", "LEDC", "PWM", "呼吸灯", "BSP"]
---

先看板载红灯自己变亮、变暗。中途按一下 BOOT，灯会停在当时的亮度。再按一下，灯先灭掉，然后重新渐亮。实验用 DNESP32S3 V1.2 的板载灯和 BOOT，正常启动后再试按键。

上一实验每隔 5 ms 改一次占空比。这次只告诉 LEDC「变到多亮、花多长时间」，让它自己走完这一段。任务趁这段时间照常扫按键。[11-01 · 面包板上的呼吸灯](./11-01-breadboard-breathing-led.md)

## 一图看懂关键调用

<p class="imgp">
  <img loading="lazy" src="./assets/11-02-ledc-fade/call-flow.svg"
       alt="任务启动渐变，LEDC 自己改变占空比，完成中断给任务发通知，任务再安排反方向的渐变"
       width="1145" height="814" style="height: auto; max-height: none;">
</p>

沿着图看一轮。任务先叫 LEDC 渐亮，然后回去扫 BOOT。等 LEDC 到了目标，完成回调给任务发个通知。任务在下一轮扫键时顺手检查通知，收到后才安排渐暗。

## 代码框架

下面是单文件工程的完整 `main/main.c`。可以从最下面的 `app_main()` 开始读，往上找它调用的函数。

```c
#include <stdbool.h>
#include <stdint.h>

#include "esp_log.h"
#include "esp_timer.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

#include "driver/gpio.h"
#include "driver/ledc.h"

/* ① 引脚和时间参数 */

#define LED_GPIO GPIO_NUM_1 /* DNESP32S3 V1.2 板载红色 LED */
#define BOOT_KEY_GPIO GPIO_NUM_0

#define LEDC_FREQ_HZ 5000        /* PWM 每 200 µs 重复一次 */
#define LEDC_DUTY_MAX 1023       /* 10 bit 分辨率，0..1023 */
#define LEDC_TIMER LEDC_TIMER_0
#define LEDC_CHANNEL LEDC_CHANNEL_0
#define LEDC_MODE LEDC_LOW_SPEED_MODE

#define FADE_MS 1000       /* 每一段渐变的期望用时，单位是毫秒 */
#define POLL_MS 10         /* 按键扫描节拍 */
#define DEBOUNCE_US 20000  /* 按键消抖窗口 */

static const char *TAG = "fade";

/* ② 配好 PWM，并提供直接改占空比的函数 */

static void pwm_led_init(void)
{
    const ledc_timer_config_t timer = {
        .speed_mode = LEDC_MODE,              /* ESP32-S3 使用 LEDC 低速模式 */
        .duty_resolution = LEDC_TIMER_10_BIT, /* 每周期分成 1024 份，本例的 duty 取 0～1023 */
        .timer_num = LEDC_TIMER,              /* 定时器 0，下面的通道会选它 */
        .freq_hz = LEDC_FREQ_HZ,              /* 5000 Hz，每个 PWM 周期是 200 µs */
        .clk_cfg = LEDC_AUTO_CLK,             /* 让驱动选择定时器的时钟源 */
    };
    ledc_timer_config(&timer);

    const ledc_channel_config_t channel = {
        .gpio_num = LED_GPIO,          /* PWM 从 GPIO1 输出 */
        .speed_mode = LEDC_MODE,       /* 和定时器使用同一个模式 */
        .channel = LEDC_CHANNEL,       /* 使用通道 0 */
        .intr_type = LEDC_INTR_DISABLE, /* 渐变完成中断由渐变服务处理 */
        .timer_sel = LEDC_TIMER,       /* 用上面配置的定时器 0 */
        .duty = 0,                     /* 初始化后灯灭 */
        .hpoint = 0,                   /* 从每个周期的起点开始点亮 */
        .flags.output_invert = 1,     /* 板载 LED 低电平点亮 */
    };
    ledc_channel_config(&channel);
}

static void pwm_led_set(uint32_t brightness)
{
    ledc_set_duty(LEDC_MODE, LEDC_CHANNEL, brightness);
    ledc_update_duty(LEDC_MODE, LEDC_CHANNEL);
}

/* ③ 启动、停止渐变，处理完成通知 */

static bool IRAM_ATTR fade_done(const ledc_cb_param_t *event, void *arg)
{
    (void)event;
    BaseType_t woken = pdFALSE;
    /* 回调在 ISR 里，能做的只有通知任务；下一段渐变由任务决定。 */
    vTaskNotifyGiveFromISR((TaskHandle_t)arg, &woken);
    return woken == pdTRUE; /* 告诉调度器是否需要切任务 */
}

static void fade_init(TaskHandle_t receiver)
{
    /* 先安装渐变服务，再登记完成回调和通知接收者。 */
    ledc_fade_func_install(0);
    ledc_cb_register(LEDC_MODE, LEDC_CHANNEL,
                     &(ledc_cbs_t){.fade_cb = fade_done}, receiver);
}

/* 填好目标占空比和期望时间，再启动渐变。 */
static void fade_to(uint32_t brightness, int duration_ms)
{
    ledc_set_fade_with_time(LEDC_MODE, LEDC_CHANNEL, brightness, duration_ms);
    ledc_fade_start(LEDC_MODE, LEDC_CHANNEL, LEDC_FADE_NO_WAIT);
}

static void fade_stop(void)
{
    /* 停在当前占空比。 */
    ledc_fade_stop(LEDC_MODE, LEDC_CHANNEL);
}

/* ④ 扫描 BOOT 并消抖 */

static int s_raw = 1, s_stable = 1;
static int64_t s_changed_at;
static bool s_press_allowed;

static void key_init(void)
{
    const gpio_config_t config = {
        .pin_bit_mask = 1ULL << BOOT_KEY_GPIO,
        .mode = GPIO_MODE_INPUT,
        .pull_up_en = GPIO_PULLUP_ENABLE, /* 原理图无外部上拉，靠内部上拉保持高电平 */
        .pull_down_en = GPIO_PULLDOWN_DISABLE,
        .intr_type = GPIO_INTR_DISABLE,
    };
    gpio_config(&config);
    s_raw = s_stable = 1;
    s_changed_at = 0;
    s_press_allowed = gpio_get_level(BOOT_KEY_GPIO) == 1; /* 上电正按住不算一次按下 */
}

static bool key_poll(int64_t now_us)
{
    int raw = gpio_get_level(BOOT_KEY_GPIO);

    if (raw != s_raw) { /* 1. 电平刚变，重新计时 */
        s_raw = raw;
        s_changed_at = now_us;
    }
    if (now_us - s_changed_at < DEBOUNCE_US) { /* 2. 抖动期，不报事件 */
        return false;
    }
    if (s_raw == 1) { /* 3. 稳定松开，重新允许下一次按下 */
        s_press_allowed = true;
    }
    if (s_raw == s_stable) { /* 4. 与上次确认的一致，没有新事件 */
        return false;
    }
    s_stable = s_raw; /* 5. 记录新的稳定值 */
    if (s_stable == 0 && s_press_allowed) { /* 6. 报一次，并禁止连发 */
        s_press_allowed = false;
        return true;
    }
    return false;
}

/* ⑤ 初始化，然后在同一个任务里处理按键和完成通知 */

void app_main(void)
{
    pwm_led_init();
    key_init();
    fade_init(xTaskGetCurrentTaskHandle()); /* 完成通知投递给本任务 */

    bool running = true;
    uint32_t target = LEDC_DUTY_MAX;
    fade_to(target, FADE_MS);

    TickType_t wake = xTaskGetTickCount();
    while (1) {
        if (key_poll(esp_timer_get_time())) {
            /* 先中止渐变，再清掉可能已排队的完成通知，
             * 否则一恢复就会收到一条“上一段已完成”，误启下一段。 */
            fade_stop();
            ulTaskNotifyTake(pdTRUE, 0);
            running = !running;
            if (running) {
                /* 从暗端重来：暂停若停在终点，直接 fade_to 会成为零距离渐变。 */
                pwm_led_set(0);
                target = LEDC_DUTY_MAX;
                fade_to(target, FADE_MS);
            }
            ESP_LOGI(TAG, "%s", running ? "restart from dark" : "paused");
        } else if (ulTaskNotifyTake(pdTRUE, 0) && running) {
            /* 收到完成通知：这一段走完了，把方向反过来。 */
            target = (target == LEDC_DUTY_MAX) ? 0 : LEDC_DUTY_MAX;
            fade_to(target, FADE_MS);
            ESP_LOGI(TAG, "next segment -> %u", (unsigned)target);
        }
        vTaskDelayUntil(&wake, pdMS_TO_TICKS(POLL_MS));
    }
}
```

### 从 `app_main()` 顺着读一遍

**先把 PWM 接到板载红灯。** `pwm_led_init()` 先配定时器，再通过通道 0 把 PWM 送到 GPIO1。板载灯在 GPIO1 输出低电平时亮，所以通道配置里打开了 `.flags.output_invert`。这样，程序传入的 `duty` 越大，GPIO1 在每个周期里保持低电平的时间越长，灯就越亮。[板载 LED 电路](./02-dnesp32s3-idf-create-project-led.md)

**让硬件先走完一段。** `fade_init()` 安装渐变服务、登记完成回调，并记录接收通知的任务句柄。接着 `fade_to(1023, FADE_MS)` 让灯从灭开始渐亮。启动后，任务继续每隔约 10 ms 扫一次 BOOT。

**收到通知，再走反方向。** 占空比到达目标时，`fade_done()` 在中断里把通知计数加一。任务每轮用 `ulTaskNotifyTake(pdTRUE, 0)` 看一眼有没有通知。收到后，把下一目标在 `0` 和 `1023` 之间切一下，再调用 `fade_to()`。这样亮到头就开始变暗，暗到头又开始变亮。

**按键和完成通知撞在一起时，先处理按键。** `key_poll()` 确认一次新的按下后，任务先停掉当前渐变，再清掉可能已经到达的完成通知。暂停时保留当时的占空比。再按一下，程序先把 `duty` 写成 `0`，然后从暗处重新渐亮。[按键消抖状态机](./09-event-state-machine.html#第一步把一次按下变成一次事件)

<p class="imgp">
  <img loading="lazy" src="./assets/11-02-ledc-fade/fade-timeline.svg"
       alt="LED 渐亮渐暗，按 BOOT 后占空比保持在当前值，再按一次后回到零并重新渐亮"
       width="1078" height="441" style="height: auto; max-height: none;">
</p>

## ESP 函数

### LEDC 渐变

`ledc_timer_config()` 和 `ledc_channel_config()` 的用法可以先看 11-01。第 11 篇把频率改为 5 kHz，输出改到 GPIO1 并打开反相。配好通道后，用下面这几个接口控制渐变。它们都返回 `esp_err_t`，成功时是 `ESP_OK`。[11-01 的 ESP 函数](./11-01-breadboard-breathing-led.html#esp-函数)

1. **`ledc_fade_func_install(0)`** 安装渐变服务，驱动会为渐变完成分配中断。参数是中断分配标志，这里用 `0`。
2. **`ledc_cb_register()`** 给指定通道登记回调。前两个参数选模式和通道。第三个参数是回调配置的地址，本例直接写成 `&(ledc_cbs_t){.fade_cb = fade_done}`。最后的 `receiver` 会原样交给 `fade_done()` 的 `arg`，这里传的是运行 `app_main()` 的任务句柄。

   注册的 `fade_done()` 会在一段渐变到达目标占空比时执行。它运行在 LEDC 的中断上下文里。驱动要求回调放在 IRAM，所以代码加了 `IRAM_ATTR`。
3. **`ledc_set_fade_with_time(LEDC_MODE, LEDC_CHANNEL, brightness, duration_ms)`** 给下一段填目标占空比和期望用时。前两个参数选模式和通道，后两个参数填目标值和毫秒数。
4. **`ledc_fade_start(LEDC_MODE, LEDC_CHANNEL, LEDC_FADE_NO_WAIT)`** 启动刚配好的渐变。用 `LEDC_FADE_NO_WAIT` 时，调用返回后，硬件还会继续改占空比，任务可以接着扫键。
5. **`ledc_fade_stop(LEDC_MODE, LEDC_CHANNEL)`** 停止这个通道上以 `LEDC_FADE_NO_WAIT` 启动的渐变，输出会保持在停下时的占空比。ESP32-S3 支持这个接口。

[ESP32-S3 的 LEDC 驱动文档](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/peripherals/ledc.html)

### 任务通知和扫键

- `xTaskGetCurrentTaskHandle()` 返回当前任务的句柄。初始化渐变时用它指定谁接收完成通知。
- `vTaskNotifyGiveFromISR(receiver, &woken)` 在中断里把指定任务的通知计数加一。`woken` 用来告诉回调是否唤醒了更高优先级的任务，回调把结果交给驱动。
- `ulTaskNotifyTake(pdTRUE, 0)` 读出通知计数并清零。第二个参数是 `0`，没有通知就立即返回。暂停时也用它清掉上一次渐变留下的通知。
- `vTaskDelayUntil(&wake, pdMS_TO_TICKS(POLL_MS))` 按计划的时间安排下一次扫描。`wake` 从 `xTaskGetTickCount()` 取得初值，`POLL_MS` 在本例是 10 ms。

## 上手实验

在本地单文件工程里编译、烧录。如果用 GitHub 上的分层版，把下面的目录换成 `examples/11-ledc-hardware-fade`。[分层版代码](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/11-ledc-hardware-fade)

```bash
cd ~/mycode/esp32-learning-code/examples/11-02-ledc-hardware-fade-single-main
source "$HOME/.espressif/tools/activate_idf_v5.5.4.sh"
export PATH="$IDF_PATH/tools:$PATH"
idf.py build
idf.py -p /dev/ttyACM0 flash monitor
```

### 第一次，先看它自己呼吸

松开 BOOT 启动。串口的下一段目标应该在 `0` 和 `1023` 之间交替，板载红灯应该慢慢暗下去，再慢慢亮起来。已有的实板串口记录里，相邻日志约隔 820 ms。

```text
I (1077) fade: next segment -> 0
I (1897) fade: next segment -> 1023
I (2717) fade: next segment -> 0
```

### 第二次，试着把渐变停在半路

等灯渐亮到一半时按一下 BOOT，看看亮度是否停住，串口是否打印 `paused`。松开后再按一次，确认灯从暗处重新渐亮，串口打印 `restart from dark`。还可以按住 BOOT 一会儿，检查长按是否只切换一次。这些按键现象留待目视确认。按 `Ctrl+]` 退出监视器。

## FAQ

### 为什么第 11 篇要调用 `ledc_fade_func_install()`，11-01 却不用？

两篇的 PWM 波形都由 LEDC 硬件产生。要不要安装渐变服务，取决于谁负责一点点改占空比。

- **11-01 由程序改。** `breathe_once()` 每隔约 5 ms 调用 `ledc_set_duty()` 和 `ledc_update_duty()`，把占空比从 `0 → 4 → 8 → …` 一点点加上去。任务在两次更新之间等待，LEDC 按当前占空比持续输出。这里配好定时器和通道就够了。[11-01 的代码](./11-01-breadboard-breathing-led.md)
- **第 11 篇由硬件改。** `ledc_fade_func_install(0)` 先装好渐变服务，并为渐变完成配置中断。接着用 `ledc_set_fade_with_time()` 设目标和期望时长，用 `ledc_fade_start()` 启动。此后 LEDC 自己一步步改占空比，任务可以继续扫 BOOT。到达目标时，完成回调通知任务安排下一段。

### 5 kHz 是什么意思？灯是怎么慢慢变亮的？

**5 kHz 表示每秒重复 5000 次，一个 PWM 周期是 200 µs。** 下图各截取渐亮途中的一个周期。板载红灯在 GPIO1 低电平时亮，所以图上越长的低电平，对应越长的点亮时间。

<p class="imgp">
  <img loading="lazy" src="./assets/11-02-ledc-fade/pwm-during-fade.svg"
       alt="两个长度都是 200 微秒的 GPIO1 PWM 周期。duty 为 256 时低电平持续 50 微秒，duty 为 768 时低电平持续 150 微秒"
       width="640" height="288" style="height: auto; max-height: none;">
</p>

`duty = 256` 时，灯在一个周期里亮 50 µs。等渐变走到 `duty = 768`，每个周期还是 200 µs，灯亮的时间已经加到 150 µs。中间这些档位由 LEDC 硬件一步步调过去，所以肉眼看得出灯在慢慢变亮。

### 设的是 1000 ms，为什么日志间隔约 820 ms？

按 5 kHz 算，1000 ms 里有 5000 个 PWM 周期。要从 `0` 走到 `1023`，得加 1023 次，每次平均能分到 `5000 / 1023 ≈ 4.89` 个周期。LEDC 用整数个周期走一步，这次取 4，所以每段渐变约用 `1023 × 4 × 200 µs ≈ 818 ms`。

硬件走完之后，任务还要等到扫描循环里处理完成通知，再打印下一段的目标。串口的约 820 ms 算上了这段时间。

[第 12 篇 · 按键切换呼吸灯模式](./12-key-breathing-modes.md)
