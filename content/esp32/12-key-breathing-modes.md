---
title: "阶段项目：按键切换呼吸灯模式"
date: 2026-10-19
draft: true
toc: true
weight: 12
tags: ["ESP32-S3", "ESP-IDF", "状态机", "LEDC", "FreeRTOS", "阶段项目"]
---

上电时灯灭。按一下 BOOT，灯常亮。再按一下，灯从暗处开始呼吸。第三下回到熄灭。之后继续按，三档照这个顺序循环。

这次直接用 DNESP32S3 V1.2 的板载红灯和 BOOT。程序起来以后再按键。第 09 篇的 `key_poll()` 已经把一连串抖动变成一次「按下」，这里接着看这次按下怎么送到主任务。[按键消抖状态机](./09-event-state-machine.html#第一步把一次按下变成一次事件)

## 一图看懂关键调用

<p class="imgp">
  <img loading="lazy" src="./assets/12-01-key-modes/event-flow.svg"
       alt="按键任务和 esp_timer 回调分别向同一个队列发送按键事件和刷新事件，主任务收到事件后计算占空比"
       width="761" height="584" style="height: auto; max-height: none;">
</p>

队列里有两种消息。按键任务送 `EVENT_KEY`，告诉主任务换一档。定时器每 20 ms 送一个 `EVENT_TICK`，提醒主任务看一眼现在该有多亮。两边都把消息放进队列，只有主任务改模式和写 PWM。

## 代码框架

下面是单文件工程的完整 `main/main.c`。第一遍可以从最下面的 `app_main()` 读起，先找哪些地方送消息，再看主任务拿到消息后做什么。

```c
#include <stdbool.h>
#include <stdint.h>

#include "esp_log.h"
#include "esp_timer.h"
#include "freertos/FreeRTOS.h"
#include "freertos/queue.h"
#include "freertos/task.h"

#include "driver/gpio.h"
#include "driver/ledc.h"

/* ① GPIO、PWM 和扫描节拍 */

#define LED_GPIO GPIO_NUM_1 /* DNESP32S3 V1.2 板载红色 LED，低电平点亮 */
#define BOOT_KEY_GPIO GPIO_NUM_0 /* BOOT 按下时读到低电平 */

#define LEDC_FREQ_HZ 5000        /* 每个 PWM 周期 200 µs */
#define LEDC_DUTY_MAX 1023       /* 10 位，本例的 duty 取 0～1023 */
#define LEDC_TIMER LEDC_TIMER_0
#define LEDC_CHANNEL LEDC_CHANNEL_0
#define LEDC_MODE LEDC_LOW_SPEED_MODE

#define KEY_POLL_MS 10        /* 按键扫描节拍 */
#define REFRESH_MS 20         /* 定时器每 20 ms 提醒刷新一次占空比 */
#define DEBOUNCE_US 20000     /* 按键消抖窗口 */
#define BREATH_PERIOD_US 2000000 /* 一个完整呼吸 2 秒：1 秒渐亮 + 1 秒渐暗 */

static const char *TAG = "modes";

/* ② 把 PWM 接到板载灯，提供直接写占空比的函数 */

static void pwm_led_init(void)
{
    const ledc_timer_config_t timer = {
        .speed_mode = LEDC_MODE,              /* ESP32-S3 使用 LEDC 低速模式 */
        .duty_resolution = LEDC_TIMER_10_BIT, /* 每周期分成 1024 份 */
        .timer_num = LEDC_TIMER,              /* 定时器 0，下面的通道会选它 */
        .freq_hz = LEDC_FREQ_HZ,              /* 5000 Hz，每周期 200 µs */
        .clk_cfg = LEDC_AUTO_CLK,             /* 由驱动选择时钟源 */
    };
    ledc_timer_config(&timer);

    const ledc_channel_config_t channel = {
        .gpio_num = LED_GPIO,          /* PWM 从 GPIO1 输出 */
        .speed_mode = LEDC_MODE,       /* 和定时器使用同一个模式 */
        .channel = LEDC_CHANNEL,       /* 使用通道 0 */
        .intr_type = LEDC_INTR_DISABLE, /* 关闭这个通道的 LEDC 中断 */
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

/* ③ 切换模式，根据进入模式后的时间计算占空比 */

typedef enum {
    APP_OFF,    /* 常灭 */
    APP_ON,     /* 常亮 */
    APP_BREATH, /* 呼吸 */
} app_mode_t;

typedef struct {
    app_mode_t mode;
    int64_t entered_at_us; /* 进入当前模式的时刻，呼吸相位从这里算 */
} app_model_t;

static void app_model_next(app_model_t *model, int64_t now_us)
{
    model->mode = (app_mode_t)((model->mode + 1) % 3);
    model->entered_at_us = now_us;
}

static uint32_t app_model_brightness(const app_model_t *model, int64_t now_us)
{
    if (model->mode == APP_OFF) {
        return 0;
    }
    if (model->mode == APP_ON) {
        return LEDC_DUTY_MAX;
    }

    /* 一个呼吸周期内先涨后落：把相位折叠成 0..1s 的“斜坡值”。 */
    int64_t phase = (now_us - model->entered_at_us) % BREATH_PERIOD_US;
    int64_t ramp = (phase <= BREATH_PERIOD_US / 2) ? phase : BREATH_PERIOD_US - phase;

    /* (ramp / 1000000)² × 1023，先用 int64_t 做乘法再除。 */
    return (uint32_t)(ramp * ramp * LEDC_DUTY_MAX / 1000000000000LL);
}

/* ④ 按键任务和定时回调把消息送入同一个队列 */

typedef enum {
    EVENT_TICK, /* 刷新提醒，队列满时跳过这一拍 */
    EVENT_KEY,  /* 一次稳定按下，队列满时等待空位 */
} event_t;

static QueueHandle_t s_events;

/* 先声明 key_poll()，定义在下一段。 */
static bool key_poll(int64_t now_us);

/* 每次定时到期，由 ESP Timer 服务任务调用。 */
static void tick_callback(void *arg)
{
    (void)arg;
    event_t event = EVENT_TICK;
    xQueueSend(s_events, &event, 0);
}

/* 扫 BOOT，确认按下后送一条 EVENT_KEY。 */
static void key_task(void *arg)
{
    (void)arg;
    TickType_t wake = xTaskGetTickCount();
    while (1) {
        if (key_poll(esp_timer_get_time())) {
            event_t event = EVENT_KEY;
            xQueueSend(s_events, &event, portMAX_DELAY);
        }
        vTaskDelayUntil(&wake, pdMS_TO_TICKS(KEY_POLL_MS));
    }
}

/* ⑤ 按键消抖，确认一次新的按下 */

static int s_raw = 1, s_stable = 1;
static int64_t s_changed_at;
static bool s_press_allowed;

static void key_init(void)
{
    const gpio_config_t config = {
        .pin_bit_mask = 1ULL << BOOT_KEY_GPIO,
        .mode = GPIO_MODE_INPUT,
        .pull_up_en = GPIO_PULLUP_ENABLE, /* 原理图无外部上拉 */
        .pull_down_en = GPIO_PULLDOWN_DISABLE,
        .intr_type = GPIO_INTR_DISABLE,
    };
    gpio_config(&config);
    s_raw = s_stable = 1;
    s_changed_at = 0;
    s_press_allowed = gpio_get_level(BOOT_KEY_GPIO) == 1;
}

static bool key_poll(int64_t now_us) /* 返回 true = 刚发生一次稳定按下 */
{
    int raw = gpio_get_level(BOOT_KEY_GPIO);
    if (raw != s_raw) {
        s_raw = raw;
        s_changed_at = now_us;
    }
    if (now_us - s_changed_at < DEBOUNCE_US) {
        return false;
    }
    if (s_raw == 1) {
        s_press_allowed = true;
    }
    if (s_raw == s_stable) {
        return false;
    }
    s_stable = s_raw;
    if (s_stable == 0 && s_press_allowed) {
        s_press_allowed = false;
        return true;
    }
    return false;
}

/* ⑥ 先准备队列，再启动按键任务和定时器 */

void app_main(void)
{
    pwm_led_init();
    key_init();

    s_events = xQueueCreate(16, sizeof(event_t));            /* 队列能放 16 条事件 */
    xTaskCreate(key_task, "key_input", 3072, NULL, 5, NULL); /* 栈 3072 字节，优先级 5 */

    esp_timer_handle_t refresh;
    esp_timer_create(&(esp_timer_create_args_t){
        .callback = tick_callback,         /* 定时到期时调用 */
        .dispatch_method = ESP_TIMER_TASK, /* 由 ESP Timer 服务任务执行 */
        .name = "refresh",                 /* 定时器的调试名称 */
    }, &refresh);                          /* 将定时器句柄写进 refresh */
    esp_timer_start_periodic(refresh, REFRESH_MS * 1000); /* 20 ms 换成 20000 µs */

    app_model_t model = {.mode = APP_OFF, .entered_at_us = esp_timer_get_time()};
    uint32_t last = 0;

    while (1) {
        event_t event;
        /* 队列空时，主任务在这里等下一条消息。 */
        xQueueReceive(s_events, &event, portMAX_DELAY);
        int64_t now = esp_timer_get_time();

        if (event == EVENT_KEY) {
            app_model_next(&model, now);
            ESP_LOGI(TAG, "mode=%d (0=OFF, 1=ON, 2=BREATH)", (int)model.mode);
        }

        /* 无论哪种事件，都按“当前时刻”重算一次亮度，只在真的变了才写 PWM。 */
        uint32_t brightness = app_model_brightness(&model, now);
        if (brightness != last) {
            pwm_led_set(brightness);
            last = brightness;
        }
    }
}
```

### 从 `app_main()` 顺着读一遍

**先建队列，再让两边开始送消息。** `app_main()` 配好 LEDC 和 BOOT 后，用 `xQueueCreate(16, sizeof(event_t))` 留出 16 个位置。接着启动按键任务和定时器。这样它们第一次调用 `xQueueSend()` 时，队列已经准备好了。

**按 BOOT 时，主任务换一档。** `key_task()` 每隔约 10 ms 调一次 `key_poll()`。确认一次新的按下后，它把 `EVENT_KEY` 放进队列。主任务收到这条消息才调用 `app_model_next()`，切到下一档，并把这次切换的时间存进 `entered_at_us`。如果刚切进呼吸档，用这个时间作为起点，灯就会从暗处开始亮。

<p class="imgp">
  <img loading="lazy" src="./assets/12-01-key-modes/mode-machine.svg"
       alt="熄灭、常亮、呼吸三种模式循环，每确认一次按下就切到下一种模式"
       width="1032" height="404" style="height: auto; max-height: none;">
</p>

**没人按键时，定时器照样提醒刷新。** 每隔 20 ms，`tick_callback()` 尝试发送一个 `EVENT_TICK`。主任务收到它时沿用当前模式，再算一次此刻的占空比。无论收到哪种事件，都由主任务调用 `pwm_led_set()`，而且只有新值和上次不同时才写。

### 呼吸时的占空比怎么算？

灭灯给 `0`，常亮给 `1023`。呼吸档先用 `now_us - entered_at_us` 算已经过去多久，再对 2 秒取余，得到这一轮的位置。

前一秒，`ramp` 随时间往上走。后一秒，把相位折回来，`ramp` 就往下走。比如相位到了 1.5 秒，离这一轮结束还有 0.5 秒，所以 `ramp` 是 500000 微秒。换算到 0～1 的范围，平方后再乘 1023，得到 `0.5² × 1023`。整数结果是 255。

<p class="imgp">
  <img loading="lazy" src="./assets/12-01-key-modes/brightness-curves.svg"
       alt="呼吸从零开始，一秒时占空比达到 1023，两秒回到零，平方曲线比线性曲线在低占空比处停留更久"
       width="903" height="567" style="height: auto; max-height: none;">
</p>

平方让灯在低亮度多停一会儿。代码里先乘再除，免得太早把小数截掉。分母 `1000000000000LL` 就是 100 万的平方，中间的乘积也要用 `int64_t` 来装。

## ESP 函数

### FreeRTOS 队列和按键任务

- **`xQueueCreate(16, sizeof(event_t))`** 建一个能放 16 条事件的队列。第二个参数告诉 FreeRTOS 每条事件占多少字节。成功后返回队列句柄，本例存进 `s_events`。
- **`xQueueSend(s_events, &event, wait_ticks)`** 把 `event` 的值复制到队列尾。第三个参数管的是**队列满时等多久**，单位是 FreeRTOS tick。按键任务用 `portMAX_DELAY` 等空位，定时回调用 `0`，满了就跳过这一拍。
- **`xQueueReceive(s_events, &event, portMAX_DELAY)`** 取出队首的事件，把它复制到 `event`。这里的 `portMAX_DELAY` 管的是**队列空时等多久**，所以主任务可以一直等到有消息。
- **`xTaskCreate(key_task, "key_input", 3072, NULL, 5, NULL)`** 启动负责扫 BOOT 的任务。本例的栈是 3072 字节，优先级是 5。第一个 `NULL` 表示不给任务传参数，最后一个 `NULL` 表示无需取回新任务的句柄。
- **`vTaskDelayUntil(&wake, pdMS_TO_TICKS(KEY_POLL_MS))`** 按原定的节拍安排下一次扫描。先用 `xTaskGetTickCount()` 初始化 `wake`，每次间隔填 10 ms 对应的 tick 数。

### ESP Timer

- **`esp_timer_create(&config, &refresh)`** 根据配置创建定时器，把句柄写进 `refresh`。本例用复合字面量直接填写配置。`.callback` 指向 `tick_callback()`，`.dispatch_method = ESP_TIMER_TASK` 指定由 ESP Timer 服务任务来调用它。
- **`esp_timer_start_periodic(refresh, REFRESH_MS * 1000)`** 启动周期定时器。第二个参数的单位是微秒，`20 × 1000` 就是 20 ms。启动后，每次定时到期，`tick_callback()` 由 ESP Timer 服务任务调度执行。回调通过 `xQueueSend(..., 0)` 尝试送一次刷新消息，随后立即返回。
- **`esp_timer_get_time()`** 读取从 ESP Timer 初始化以来的微秒数。本例收到事件后用它读当前时间，再减去进入模式的时刻。

[ESP-IDF 的 ESP Timer 文档](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/esp_timer.html)

### LEDC

- **`ledc_timer_config()` 和 `ledc_channel_config()`** 在启动时把 5 kHz、10 位的 PWM 接到 GPIO1。板载红灯低电平点亮，所以打开了输出反相。
- **`ledc_set_duty()` 和 `ledc_update_duty()`** 由 `pwm_led_set()` 成对调用。前者填入刚算出的值，后者让它在通道 0 上生效。[11-01 的 LEDC 函数说明](./11-01-breadboard-breathing-led.html#esp-函数)

## 上手实验

在本地单文件工程编译和烧录。如果用 GitHub 上的分层版，把下面的目录换成 `examples/12-key-breathing-modes`。[分层版代码](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/12-key-breathing-modes)

```bash
cd ~/mycode/esp32-learning-code/examples/12-01-key-breathing-modes-single-main
source "$HOME/.espressif/tools/activate_idf_v5.5.4.sh"
export PATH="$IDF_PATH/tools:$PATH"
idf.py build
idf.py -p /dev/ttyACM0 flash monitor
```

### 第一次，照着三档顺序按

松开 BOOT 启动。等程序起来，先看灯是否熄灭，然后按三次。第一次应打印 `mode=1` 并常亮，第二次应打印 `mode=2` 并开始呼吸，第三次应打印 `mode=0` 并熄灭。

已有实板的串口记录验证了第一下。

```text
I (253) main_task: Calling app_main()
I (59477) modes: mode=1 (0=OFF, 1=ON, 2=BREATH)
```

### 第二次，试试长按

进到呼吸档后，按住 BOOT，应该只切一次，回到熄灭。松开后重新按下，才继续切到常亮。完整的三档切换和灯光效果留待实板目视确认。按 `Ctrl+]` 退出监视器。

也可以先在电脑上查计算值。在 `examples/12-key-breathing-modes` 里运行下面的命令，测试会检查进入呼吸后的 0、0.5、1、1.5、2 秒是否分别得到 `0、255、1023、255、0`。

```bash
cc -std=c11 -I main main/app_model.c tests/model_test.c -o /tmp/esp32-mode-test
/tmp/esp32-mode-test
```

## FAQ

### 第 12 篇也做呼吸灯，为什么不调用 `ledc_fade_func_install()`？

第 11 篇把整段渐变交给 LEDC，先用 `ledc_fade_func_install()` 安装渐变服务，再启动硬件渐变。第 12 篇的主任务每次收到消息，自己算一个占空比，用 `ledc_set_duty()` 和 `ledc_update_duty()` 写进去，所以配好 PWM 定时器和通道就够了。每个 PWM 周期是 200 µs，定时器每 20 ms 提醒主任务更新一次占空比，完整呼吸一轮是 2 秒。按键切到熄灭时，算出的新值是 `0`，主任务可以直接写上去。[第 11 篇的硬件渐变](./11-ledc-hardware-fade.md)

### 队列满时，按键和刷新各怎么办？

队列满时，定时回调用 `xQueueSend(..., 0)` 发送会当场返回，这一拍刷新就跳过了。同一个 ESP Timer 服务任务还要执行其他定时器的回调，所以这里让它尽快返回。

按键任务已经确认了一次按下时，会等到有空位再把这条消息送进去。要是主任务忙了很久，这段等待期间按键任务也会暂停扫描，后来的一次短按仍有可能漏掉。

### 少刷一次，呼吸会慢下来吗？

假设进入呼吸模式后一直没按键，在 480 ms 刷新了一次，500 ms 这拍因为队列满跳过了。等到 520 ms 再刷新，主任务会用 **520 ms** 算该写的占空比。原本在 500 ms 可能写入的那档就直接跳过，呼吸继续按照从进入模式起计的时间走。

<p class="imgp">
  <img loading="lazy" src="./assets/12-01-key-modes/skipped-refresh.svg"
       alt="进入呼吸模式后，480 毫秒写入占空比 235，500 毫秒跳过刷新，520 毫秒重新按当前时间写入占空比 276"
       width="640" height="272" style="height: auto; max-height: none;">
</p>

[第 13 篇 · UART 串口收发](./13-uart-command.md)
