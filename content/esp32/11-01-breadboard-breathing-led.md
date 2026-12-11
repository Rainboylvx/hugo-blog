---
title: "面包板上的呼吸灯：一个 GPIO 加一颗外接 LED"
date: 2026-12-10
draft: true
toc: true
weight: 11
tags: ["ESP32-S3", "ESP-IDF", "LEDC", "PWM", "呼吸灯", "面包板", "单文件"]
---

把一颗红色 LED 插在面包板上。先让它一直亮，确认线接对了，再让它慢慢变亮、慢慢变暗。整套实验只用一个 GPIO、一个电阻和两根杜邦线。

## 先把灯接上

准备一颗红色 LED、一只 330 Ω 电阻、一块面包板和两根公对公杜邦线。断电后，在 DNESP32S3 V1.2 右下角找到 2×9 的摄像头座 `P2`，按板上的 `D0` 和 `GND` 丝印找孔。

<p class="imgp">
  <img loading="lazy" src="./assets/11-01-breadboard/wiring.svg"
       alt="P2 的 D0（GPIO4）通过 330 欧姆电阻接 LED 阳极，LED 阴极回 P2 的 GND"
       width="678" height="287" style="height: auto; max-height: none;">
</p>

- `P2 D0` 就是 `GPIO4`。从这里接到 330 Ω 电阻，再接 LED 的长脚（阳极）。
- LED 的短脚（阴极）接 `P2 GND`。如果脚剪过，通常可以用灯壳边缘的平边来认阴极。

这颗灯由 GPIO4 供电，输出高电平时就亮。按红灯压降约 1.9 V 算，串 330 Ω 后的电流约为 `(3.3 - 1.9) / 330 ≈ 4.2 mA`。只接图上的两根线，`3V3` 和 `5V` 都留空。

如果 P2 插了摄像头，先断电拔掉。P1 上如果还接着第 16 课的 OLED，也先拔掉，因为它的接线同样用了 GPIO4。[摄像头的 DVP 引脚](./31-camera-first-frame.md) · [OLED 接线](./16-i2c-oled.md)

## 代码框架

下面是配套工程的完整 `main/main.c`。第一遍可以从最下面的 `app_main()` 读起。它先用 `led_init()` 配好 PWM，然后反复调用 `breathe_once()`。

```c
#include <stdint.h>

#include "esp_log.h"
#include "esp_timer.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

#include "driver/ledc.h"

/* ① 硬件与参数配置 */
#define LED_GPIO GPIO_NUM_4 /* 丝印 D0：外接 LED 用，高电平点亮 */

#define LEDC_FREQ_HZ 1000           /* PWM 频率 1 kHz */
#define LEDC_DUTY_MAX 1023          /* 10 bit 分辨率：占空比范围 0..1023 */
#define LEDC_TIMER LEDC_TIMER_0
#define LEDC_CHANNEL LEDC_CHANNEL_0
#define LEDC_MODE LEDC_LOW_SPEED_MODE

#define DUTY_STEP 4     /* 每次改变 4 档占空比 */
#define STEP_DELAY_MS 5 /* 每步等 5 ms：256 步 ≈ 1.3 s，半个呼吸 */

static const char *TAG = "breathe";

/* ② 设置并提交占空比 */
static void led_set_duty(uint32_t duty)
{
    ledc_set_duty(LEDC_MODE, LEDC_CHANNEL, duty);
    ledc_update_duty(LEDC_MODE, LEDC_CHANNEL);
}

/* ③ 先配定时器，再把通道接到 GPIO4 */
static void led_init(void)
{
    const ledc_timer_config_t timer = {
        .speed_mode = LEDC_MODE,              /* ESP32-S3 使用 LEDC 低速模式 */
        .duty_resolution = LEDC_TIMER_10_BIT, /* 每周期分成 1024 份，本例的 duty 取 0～1023 */
        .timer_num = LEDC_TIMER,              /* 配置定时器 0，下面的通道通过 timer_sel 选中它 */
        .freq_hz = LEDC_FREQ_HZ,              /* 1000 Hz，每 1 ms 输出一个 PWM 周期 */
        .clk_cfg = LEDC_AUTO_CLK,             /* 让驱动自动选择定时器的时钟源 */
    };
    ledc_timer_config(&timer);

    const ledc_channel_config_t channel = {
        .gpio_num = LED_GPIO,
        .speed_mode = LEDC_MODE,
        .channel = LEDC_CHANNEL,
        .intr_type = LEDC_INTR_DISABLE,
        .timer_sel = LEDC_TIMER,
        .duty = 0,   /* 通道初始化后，灯先保持熄灭 */
        .hpoint = 0, /* 相位偏移 0：每个周期从头点亮 */
    };
    ledc_channel_config(&channel);
}

/* ④ 一次完整呼吸：先渐亮，再渐暗 */
static void breathe_once(void)
{
    int64_t started = esp_timer_get_time();
    for (uint32_t duty = 0; duty <= LEDC_DUTY_MAX; duty += DUTY_STEP) {
        led_set_duty(duty);
        vTaskDelay(pdMS_TO_TICKS(STEP_DELAY_MS));
    }
    led_set_duty(LEDC_DUTY_MAX); /* 末值未必走到 1023，补一次 */
    ESP_LOGI(TAG, "fade up: %lld ms", (esp_timer_get_time() - started) / 1000);

    started = esp_timer_get_time();
    for (int32_t duty = LEDC_DUTY_MAX; duty >= 0; duty -= DUTY_STEP) {
        led_set_duty((uint32_t)duty);
        vTaskDelay(pdMS_TO_TICKS(STEP_DELAY_MS));
    }
    led_set_duty(0);
    ESP_LOGI(TAG, "fade down: %lld ms", (esp_timer_get_time() - started) / 1000);
}

/* ⑤ 入口 */
void app_main(void)
{
    led_init();

    while (1) {
        breathe_once();
    }
}
```

### 从 `app_main()` 顺着读一遍

先看 `led_init()` 里的两份配置。第一份给 LEDC 定时器 0 定下 **1 kHz、10 位**。第二份把通道 0 接到 GPIO4，其中的 `.timer_sel = LEDC_TIMER` 就是告诉这个通道用定时器 0。通道刚配好时，`.duty = 0`，灯是灭的。

接着看 `breathe_once()`。渐亮时，`duty` 从 0 开始每次加 4，加到 1020 后再补写 1023。渐暗时从 1023 开始每次减 4。这里用 `int32_t`，计数减到负数就能退出循环，最后把占空比设回 0。两边都通过 `led_set_duty()` 改亮度。

这里有两个时间。LEDC **每 1 ms 输出一个 PWM 周期**，任务**每隔约 5 ms 改一次占空比**。任务在等下一步时，LEDC 会用当前的占空比接着输出。渐亮共等了 256 次，算下来是 `256 × 5 ms = 1280 ms`。

<p class="imgp">
  <img loading="lazy" src="./assets/11-01-breadboard/breathing-curve.svg"
       alt="占空比约每 1.28 秒升到最大或降到零，灰线用开方举例说明人眼感知与占空比的差异"
       width="975" height="597" style="height: auto; max-height: none;">
</p>

看实物时可以留意暗下去的那几步。同样加 4 档，暗处的变化往往更容易看出来。图里的灰线只是个近似，用来说明为什么占空比匀速增加，肉眼看到的亮度变化却有快有慢。

## ESP 函数

### LEDC

这四个函数都在 `driver/ledc.h` 里。前两个通常在初始化时各调一次，后两个每次改占空比时成对调用。它们返回 `esp_err_t`，成功时是 `ESP_OK`。

1. **`ledc_timer_config(&timer)`** 接收 `ledc_timer_config_t` 的地址。`.timer_num` 选定时器 0，`.freq_hz` 填 1000，`.duty_resolution` 选 10 位。`.speed_mode` 用 ESP32-S3 的 `LEDC_LOW_SPEED_MODE`，`.clk_cfg = LEDC_AUTO_CLK` 让驱动选择时钟源。
2. **`ledc_channel_config(&channel)`** 接收 `ledc_channel_config_t` 的地址。`.channel` 选通道 0，`.timer_sel` 填上刚配好的定时器 0，`.gpio_num` 填 GPIO4。`.speed_mode` 要和定时器一致。`.duty` 是初始占空比，`.hpoint = 0` 让高电平从周期的起点开始。
3. **`ledc_set_duty(LEDC_MODE, LEDC_CHANNEL, 512)`** 给指定通道设一个新值。前两个参数选模式和通道，最后一个参数是在这个通道上要用的占空比设定值。10 位时，一个周期分成 1024 份，`512 / 1024` 就是 50%。
4. **`ledc_update_duty(LEDC_MODE, LEDC_CHANNEL)`** 把第 3 步设好的值提交给同一个通道。以 `512` 为例，更新后 GPIO4 在每个约 1 ms 的周期里，高电平和低电平各约 0.5 ms。

[ESP32-S3 LEDC 驱动文档](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/peripherals/ledc.html)

### 等待和计时

- `vTaskDelay(pdMS_TO_TICKS(STEP_DELAY_MS))` 让当前任务等到下一档。本工程配置为每 tick 1 ms，所以 `pdMS_TO_TICKS(5)` 得到 5 个 tick。
- `esp_timer_get_time()` 返回启动以来的微秒数。渐亮或渐暗前后各读一次，相减再除以 1000，就能打印半程的毫秒数。

## 上手实验

### 第一次：让灯稳稳亮着

先把 `main/main.c` 里的 `app_main()` 临时换成下面这一段。它只设一次占空比，之后 LEDC 会在 GPIO4 上持续输出 PWM。

```c
void app_main(void)
{
    led_init();
    led_set_duty(512);
}
```

从工程目录编译、烧录并打开串口监视器。

```bash
cd ~/mycode/esp32-learning-code/examples/11-01-breadboard-breathing-single-main
source "$HOME/.espressif/tools/activate_idf_v5.5.4.sh"
export PATH="$IDF_PATH/tools:$PATH"
idf.py build
idf.py -p /dev/ttyACM0 flash monitor
```

固定亮度版暂时用不到 `breathe_once()`，编译器会提示这个函数未使用，固件照样能生成。烧录后灯应该一直保持同一档亮度。如果灯没亮，先断电，再查 LED 极性、电阻是否串在回路里、两根线有没有插到 `D0` 和 `GND`。

### 第二次：看灯慢慢亮起来

按 `Ctrl+]` 退出监视器，把 `app_main()` 换回代码框架里的版本，再运行 `idf.py build` 和 `idf.py -p /dev/ttyACM0 flash monitor`。这次看灯能不能渐亮、渐暗，约 2.56 秒一轮。已有的烧录记录里，串口测到的半程是 1279～1280 ms。

```text
I (1535) breathe: fade up: 1280 ms
I (2815) breathe: fade down: 1279 ms
```

## FAQ

### ESP-IDF 里的 LEDC 是什么，有什么用？

LEDC 是 ESP32 芯片里用来生成 PWM 波形的硬件外设，名字来自 *LED PWM Controller*。ESP-IDF 提供 `driver/ledc.h` 来配置它。拿本篇的外接 LED 来说，GPIO4 输出高电平时灯亮，LEDC 通过改变每个周期里高电平所占的比例来调亮度。这个比例就是占空比。

本例用的是 1 kHz、10 位 PWM，每个周期约 1 ms。

- `duty = 0` 时，GPIO4 一直是低电平，灯灭。
- `duty = 512` 时，占空比是 50%，每个周期约 0.5 ms 亮、0.5 ms 灭。切换得很快，肉眼看到的是一档稳定的亮度。
- `duty = 1023` 时，灯在一个周期里几乎一直亮。

配置时记住两个分工。**定时器管频率和分辨率，通道管用哪个定时器、从哪个 GPIO 输出，以及占空比是多少。** 做呼吸灯时，程序每隔约 5 ms 改一次占空比。在 `vTaskDelay()` 等待期间，LEDC 仍会每 1 ms 重复输出当前的波形。

### 1000 Hz 是什么意思？一个 PWM 周期在做什么？

**1000 Hz 就是一秒重复 1000 次。** 1 秒有 1000 ms，分成 1000 次，每次正好 1 ms。这 1 ms 就是一个 PWM 周期。

<p class="imgp">
  <img loading="lazy" src="./assets/11-01-breadboard/pwm-period.svg"
       alt="GPIO4 在 0 到 0.5 ms 输出高电平，LED 亮。0.5 到 1 ms 输出低电平，LED 灭。到 1 ms 再拉高，开始下一周期。"
       width="640" height="260" style="height: auto; max-height: none;">
</p>

拿 `duty = 512` 来看。周期一开始，GPIO4 拉高，LED 亮。过了 0.5 ms，GPIO4 拉低，LED 灭。到 1 ms 时，GPIO4 又拉高，下一周期从这里开始。

把占空比改成 25%，一个周期仍是 1 ms，灯会亮 0.25 ms、灭 0.75 ms。亮的时间短了，肉眼看起来就更暗。

这次用任务一点点改占空比。下一篇把这项工作交给 LEDC 的渐变功能，再试试渐变到一半时按 BOOT 会怎样。[第 11 篇 · LEDC 硬件渐变](./11-ledc-hardware-fade.md)
