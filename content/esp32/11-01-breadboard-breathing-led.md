---
title: "面包板上的呼吸灯：一个 GPIO 加一颗外接 LED"
date: 2026-12-10
draft: true
toc: true
weight: 11
tags: ["ESP32-S3", "ESP-IDF", "LEDC", "PWM", "呼吸灯", "面包板", "单文件"]
---

前面几课的灯都在板子上：GPIO1 那盏红色 LED 是焊死的，我们只学会了让它亮、灭、闪。这篇第一次把 LED 拿出来，插在面包板上，用**一根杜邦线加一个电阻**从 GPIO 引出去，然后让它一呼一吸地渐亮渐暗。

代码只有一个 `main/main.c`，五段，不用 BSP、不用按键、不用中断，也不碰 LEDC 的硬件渐变单元。适合刚点完灯、想动手接第一颗外接元件的时候。

单文件工程：[`examples/11-01-breadboard-breathing-single-main`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/11-01-breadboard-breathing-single-main/)。本篇的实板数据（编译、烧录、串口耗时）都在文末。

## 为什么要接一颗外接 LED

板载 LED 只有一颗、位置固定、还串在别人设计好的限流电路里。真正的项目里，灯要装到外壳正面、要拉一米线、要几颗一起亮，这时候就得自己从引脚引出去。第一颗外接 LED 的价值不在"亮"，而在于你会碰到三个之前没碰到的问题：

- **极性**：LED 有长短脚，插反了不亮，而且不亮的样子和"GPIO 没输出"一模一样。
- **限流**：GPIO 不能直接接 LED，必须串电阻。
- **电平语义**：板载灯是低电平点亮，外接灯是高电平点亮。同一套代码换个灯，`1` 和 `0` 的意思就反了。

## 物料与接线

| 物料 | 数量 | 说明 |
| --- | --- | --- |
| DNESP32S3 V1.2 开发板 | 1 | 本篇用右下角 2×9 座子上的 `3V3`、`GND`、`D0` |
| 面包板 | 1 | 半尺寸即可 |
| 红色 LED | 1 | 直径 5 mm，正向压降约 1.9 V |
| 电阻 | 1 | 330Ω（220Ω～1kΩ 都可用） |
| 杜邦线 | 3 | 公对公，插座子和面包板 |

```text
DNESP32S3 右下角 2×9 座子              面包板

  丝印 3V3  ────────────────────────► 正极轨 (+)
  丝印 GND  ────────────────────────► 负极轨 (−)
  丝印 D0   ──[ 330Ω ]──► LED 长脚(阳极)
                          LED 短脚(阴极) ──► 负极轨 (−)
```

对应座子的孔位：

| 座子丝印 | 网络名 | GPIO | 本课用途 |
| --- | --- | --- | --- |
| `3V3` | VCC3.3 | — | 面包板正极轨 |
| `GND` | GND | — | 面包板负极轨 |
| `D0` | `OV_D0` | **GPIO4** | 经电阻接 LED 阳极 |

> [!WARNING] 三个接线上的坑
> 1. **只用 3.3V。** 这块板子左边缘还有 `5V` 排针，接上去会烧 LED 和 GPIO。
> 2. **`GND` 和 `3V3` 在座子最右侧上下相邻两孔。** 别用连在一起的 2 位母头同时插这两孔，那等于把 3V3 和 GND 短路。要用两根独立的杜邦线。
> 3. **按丝印找孔，不要按位置数。** 这个座子的上排从左到右是 `PWD CLK D6 D4 D2 D0 SDA SCL GND`，下排是 `NC D7 D5 D3 D1 RST HR VS 3V3`。上下两排的“第几个孔”对应的功能完全不同。

电阻怎么算：GPIO 输出 3.3 V，红色 LED 正向压降约 1.9 V，串 330Ω 时电流 `(3.3 − 1.9) / 330 ≈ 4.2 mA`。ESP32-S3 单脚推荐不超过 12 mA、绝对上限 40 mA，4 mA 很安全，也足够点亮普通指示灯。想更亮就换 220Ω，想更暗换 1kΩ。

LED 极性：**长脚是阳极**（接电阻、接 GPIO），**短脚是阴极**（接 GND）。手里这颗如果剪过脚，看灯体内部：两个金属电极一大一小，**小的是阳极**。插上不亮时，先把它拔出来转 180° 再插一次，这一步能排掉一半的“不亮”。

## 第一步：先让它常亮，验证接线

不要一上来就写渐变。先把亮度固定住，确认“线接对了、电阻位置对、极性没反”，再去写呼吸循环。

工程里已经写好完整代码，验证时只需要改 `app_main()` 里的循环：

```c
void app_main(void)
{
    led_init();

    /* 验证接线：恒定半亮。看到了再换回 while (1) { breathe_once(); } */
    led_set_duty(512);
    while (1) {
        vTaskDelay(pdMS_TO_TICKS(1000));
    }
}
```

看到了稳定的半亮，说明接线和 LEDC 初始化都没问题。看不到就按这个顺序查：LED 极性 → 电阻是否真的串在回路里 → `D0` 是不是丝印 `D0` 那个孔 → 是否误接 `5V`。

## 第二步：完整代码

这就是 [`examples/11-01-breadboard-breathing-single-main/main/main.c`](https://github.com/Rainboylvx/esp32-learning-code/blob/main/examples/11-01-breadboard-breathing-single-main/main/main.c) 的全文，按五段组织。

```c
#include <stdint.h>

#include "esp_log.h"
#include "esp_timer.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

#include "driver/ledc.h"

/* ① 硬件与参数配置 */
#define LED_GPIO GPIO_NUM_4 /* 丝印 D0：外接 LED 用，高电平点亮 */

#define LEDC_FREQ_HZ 1000           /* PWM 频率 1 kHz：远高于人眼，看不到闪烁 */
#define LEDC_DUTY_MAX 1023          /* 10 bit 分辨率：占空比范围 0..1023 */
#define LEDC_TIMER LEDC_TIMER_0
#define LEDC_CHANNEL LEDC_CHANNEL_0
#define LEDC_MODE LEDC_LOW_SPEED_MODE

#define DUTY_STEP 4     /* 每次改多少占空比：4 / 1024 ≈ 0.4%，肉眼无台阶 */
#define STEP_DELAY_MS 5 /* 每步等 5 ms：256 步 ≈ 1.3 s，半个呼吸 */

static const char *TAG = "breathe";

/* ② 写亮度：全局唯一的“设成多少亮”出口 */
static void led_set_duty(uint32_t duty)
{
    ledc_set_duty(LEDC_MODE, LEDC_CHANNEL, duty);
    ledc_update_duty(LEDC_MODE, LEDC_CHANNEL);
}

/* ③ 初始化：LEDC 固定三步 —— 定时器、通道、占空比 */
static void led_init(void)
{
    const ledc_timer_config_t timer = {
        .speed_mode = LEDC_MODE,
        .duty_resolution = LEDC_TIMER_10_BIT, /* 10 bit -> 0..1023 */
        .timer_num = LEDC_TIMER,
        .freq_hz = LEDC_FREQ_HZ,
        .clk_cfg = LEDC_AUTO_CLK,
    };
    ledc_timer_config(&timer);

    const ledc_channel_config_t channel = {
        .gpio_num = LED_GPIO,
        .speed_mode = LEDC_MODE,
        .channel = LEDC_CHANNEL,
        .intr_type = LEDC_INTR_DISABLE,
        .timer_sel = LEDC_TIMER,
        .duty = 0,   /* 上电先灭 */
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

三个容易看漏的地方：

- **`led_set_duty()` 里是两个函数。** `ledc_set_duty()` 只把新值写进影子寄存器，`ledc_update_duty()` 才让它生效。分成两步是给多通道留的余地：几条通道可以一起 update，避免波形错位。
- **`duty = 0` 时并不是“没输出”。** LEDC 照样输出 1 kHz 方波，只是每周期高电平时间为 0，等效于恒低。所以示波器上也能看到它一直在跑。
- **两个循环的类型不同。** 渐亮用 `uint32_t`（不会减到负数），渐暗用 `int32_t`，因为 `duty -= DUTY_STEP` 从 `uint32_t` 的 0 再减会回绕成 42 亿，循环停不下来。

## LEDC 的三步：定时器、通道、占空比

LEDC 是硬件外设，配起来永远是这三件事，顺序不能乱：

| 步骤 | 函数 | 决定什么 | 本课的取值 |
| --- | --- | --- | --- |
| 1 | `ledc_timer_config()` | **多久一个周期**（频率）和**一个周期分几档**（分辨率）。不管引脚 | 1 kHz、10 bit |
| 2 | `ledc_channel_config()` | 把某个定时器和某个引脚绑起来，给出初始占空比 | 定时器 0 → GPIO4，初始 0 |
| 3 | `ledc_set_duty()` + `ledc_update_duty()` | 运行中改亮度，可以反复调用 | 手动逐步改，0→1023→0 |

为什么是 1 kHz：PWM 频率低于约 100 Hz 时，眼睛能看到闪烁或滚动条纹；1 kHz 已经远超感知范围。同时 1 kHz 配 10 bit 分辨率只需要 `80 MHz / 1000 / 1024 ≈ 78.1` 的分频，硬件轻松做到，所以不用为了省资源降分辨率。

为什么是 10 bit：分辨率决定亮度档数。8 bit 只有 256 档，缓慢渐亮时能看出台阶；10 bit 有 1024 档，配 `DUTY_STEP = 4` 即 256 步，既够平滑又不拖时间。

## 为什么看着像“呼吸”

亮度不是线性的。人眼对光的感觉大致接近对数：占空比从 10% 到 20%，感觉变化很大；从 80% 到 90%，几乎看不出。所以线性的 duty 爬坡，看起来是**两头快、中间慢**——暗端一抬就明显变亮，亮端最后几十级几乎无感。这恰好就是呼吸的感觉：在暗处慢慢“憋”，中间一段明显升起来，到顶附近又缓下去。

第一次做呼吸灯常有两个抱怨，都和这一点有关：

- **“顶部看不出变化”**：正常，人眼对高亮区不敏感。想让顶部也明显，得改伽马曲线（把 duty 按指数映射），那是下一步的事。
- **“某些档位在跳”**：把 `DUTY_STEP` 调小（如 2）并把 `STEP_DELAY_MS` 相应调小，保证半程时间不变。

## 构建、烧录与验收

```bash
cd ~/mycode/esp32-learning-code/examples/11-01-breadboard-breathing-single-main
source "$HOME/.espressif/tools/activate_idf_v5.5.4.sh"
export PATH="$IDF_PATH/tools:$PATH"
idf.py set-target esp32s3   # 首次构建才需要
idf.py build
idf.py -p /dev/ttyACM0 flash monitor
```

退出监视器按 `Ctrl+]`。

实测数据（DNESP32S3 V1.2 + ESP-IDF v5.5.4，面包板 330Ω + 红色 LED）：

```text
I (251) main_task: Calling app_main()
I (1535) breathe: fade up: 1280 ms
I (2815) breathe: fade down: 1279 ms
I (4095) breathe: fade up: 1279 ms
I (5375) breathe: fade down: 1279 ms
```

`idf.py build` 零警告，镜像 `0x30560` 字节，分区剩 81%。每个半程稳定在 1279～1280 ms，一次完整呼吸约 **2.56 s**，与 `256 步 × 5 ms = 1280 ms` 的计算一致。

验收清单：

1. 上电后 LED 从灭开始慢慢变亮，约 1.3 s 到最亮，再约 1.3 s 回到灭，循环不停；
2. 串口每半程打印一行 `fade up` / `fade down`，数值在 1280 ms 附近；
3. 盯着 LED 快速晃动视线，看不到 1 kHz 的闪烁条纹（看到条纹说明频率被改低了）；
4. 把 `DUTY_STEP` 改成 `1`、`STEP_DELAY_MS` 改成 `1`，半程仍是约 1 s，但亮度过渡更细腻。

## FAQ

### GPIO 能直接带一颗 LED 吗？

不能。ESP32-S3 单个引脚推荐电流不超过 12 mA，LED 直接接上时电流由引脚的输出内阻限制，可能瞬间超过额定值，也可能把引脚或整片芯片拖到复位。串一个 330Ω 电阻把电流压到 4 mA，既安全又够亮。多颗 LED 时更要注意“所有引脚电流总和”也有上限，那种情况应该用三极管或专用驱动芯片。

### 电阻真的必须吗，我看网上有人直接接

直接接能不能亮是运气问题：有些芯片的 GPIO 驱动能力弱，看起来“没烧”；有些就烧了。而且 ESP32-S3 在深睡唤醒、复位瞬间的引脚状态不完全可控。电阻只要几分钱，没有必要省。

### 为什么用 LEDC，而不是像第 10 课那样用定时器中断自己翻 GPIO？

因为频率不同。第 10 课的软件 PWM 是 100 Hz、20 槽，中断每秒 2000 次，还能接受；要让肉眼看不出闪烁至少要 1 kHz，软件 PWM 就要每秒上万次中断，占空比还会随中断延迟抖动。LEDC 的波形由外设自己产生，CPU 只在改亮度时写一次寄存器，代价几乎为零。

### 为什么 `duty` 上电是 0 而不是 512？

`ledc_channel_config()` 里的 `.duty = 0` 决定复位后第一次输出的亮度。设 0 是为了“上电先熄”，让呼吸总是从暗端开始。如果设 512，程序还没跑到 `app_main()` 时灯就会半亮，容易误判成“上一版的固件还在跑”。

### 呼吸速度怎么调？会不会影响频率？

不会。呼吸速度由 `DUTY_STEP` 和 `STEP_DELAY_MS` 决定（半程时间 ≈ `1024 / DUTY_STEP × STEP_DELAY_MS`），PWM 频率由 `LEDC_FREQ_HZ` 决定，两者独立。想更快就把 `STEP_DELAY_MS` 调小，想更平滑就把 `DUTY_STEP` 调小、同时按比例调小延时。

### 能不能用一个定时器带两颗灯，让它们反相呼吸？

可以。一个 LEDC 定时器可以被多个通道共用，每颗 LED 占一个通道，各自 `ledc_set_duty()`。让第二颗的 duty 设成 `LEDC_DUTY_MAX - duty`，两颗就是反相呼吸。注意两个通道要 `timer_sel` 同一个定时器，频率才一致。

## 下一步

这篇故意把“呼吸”写成阻塞的 `for` + `vTaskDelay`：只有一个任务、没有别的事要处理，直白最好读。等到需要**一边呼吸一边响应按键**时，阻塞循环就不够了——[第 11 课 · LEDC 硬件 PWM：制作平滑呼吸灯](./11-ledc-hardware-fade.md) 会用 LEDC 的硬件渐变单元加完成回调，让任务在渐变期间还能干别的事。

如果想先看“不用硬件外设、纯软件怎么造 PWM”，回看 [第 10 课 · 软件 PWM](./10-software-pwm.md)。
