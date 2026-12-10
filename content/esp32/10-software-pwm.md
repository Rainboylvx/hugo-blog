---
title: “软件 PWM：用定时节拍调节 LED 亮度”
date: 2026-10-19
draft: true
toc: true
weight: 10
tags: ["ESP32-S3", "ESP-IDF", "PWM", "GPTimer", "LED", "BSP"]
---

烧录后，板载红色 LED 每隔约 1.5 秒换一档，按 **全灭 → 25% → 50% → 75% → 全亮** 循环。实验用 DNESP32S3 V1.2 的板载 LED，GPIO1 输出低电平时点亮，无需接线。[板载 LED 电路](./02-dnesp32s3-idf-create-project-led.md)

第 09 课每隔 500 ms 翻转一次 LED，肉眼能看到闪烁。这一课把亮和灭压缩到 **10 ms** 内反复进行，通过调整一个周期里点亮的时间比例（占空比）调光。25% 档每周期亮 2.5 ms、灭 7.5 ms，百分比表示点亮时间占比。

教材第 17 章用 LEDC 生成波形，软件负责更新占空比。本课用 GPTimer 报警作节拍，由中断回调逐槽写 GPIO，便于观察波形如何生成。

本篇代码以单文件版 [`examples/10-01-software-pwm-single-main`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/10-01-software-pwm-single-main/) 为准：槽状态机、临界区和 GPTimer 初始化都内联在 `main/main.c`，一屏读完。拆成 BSP 模块的分层版在 [`examples/10-software-pwm`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/10-software-pwm)，逻辑完全相同。

## 一图看懂关键调用

<p class="imgp">
  <img loading="lazy" src="./assets/10-software-pwm/call-flow.svg"
       alt=“任务初始化 GPTimer 并提交亮度目标，中断每 500 微秒逐槽更新 GPIO，在周期起点采用新目标”
       width="560" height="295" style="height: auto; max-height: none;">
</p>

任务每 1.5 秒提交一个亮度目标。GPTimer 启动后会自动重复报警，任务延时期间，`on_slot()` 仍每隔 500 µs 处理一个时间槽。虚线表示定时器报警和亮度目标的传递。

## 代码框架

本节代码与单文件版 [`examples/10-01-software-pwm-single-main`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/10-01-software-pwm-single-main/) 的 `main/main.c` 一致，按五段组织。BSP 分层版 `examples/10-software-pwm` 只是把同样的逻辑搬进 `components/BSP/SOFT_PWM/`，行为完全相同。

| 段 | 内容 | 分层版中的位置 |
| --- | --- | --- |
| ① | 硬件与参数（`PWM_GPIO`、`SOFT_PWM_SLOTS`、`SLOT_US`、`GPTIMER_RESOLUTION_HZ`） | `soft_pwm.h` + `soft_pwm.c` 顶部 |
| ② | 槽状态机 `on_slot()`，运行在 ISR | `components/BSP/SOFT_PWM/soft_pwm.c` |
| ③ | `soft_pwm_set()`：任务侧提交亮度 | 同上 |
| ④ | `soft_pwm_init()`：GPIO 与 GPTimer 初始化 | 同上 |
| ⑤ | `app_main()`：五档循环 | `main/main.c` |

### 第一步：任务循环展示五个档位

`app_main()` 只负责选档位。一个周期共 20 槽，每多点亮一槽，占空比就增加 5 个百分点。`soft_pwm_set()` 接收 0 到 20 之间的点亮槽数，越界的值会被忽略。日志标签 `TAG` 和档位停留时间 `DEMO_STEP_DELAY_MS` 与其余参数一起放在第 ① 段。

```c
void app_main(void)
{
    soft_pwm_init();

    /* 0 槽全灭，20 槽全亮；中间四档按 5 槽一档取，便于肉眼区分。 */
    static const unsigned levels[] = {0, 5, 10, 15, 20};

    while (1) {
        for (unsigned i = 0; i < sizeof(levels) / sizeof(levels[0]); ++i) {
            soft_pwm_set(levels[i]);

            /* 槽数 × 5% = 点亮时间占比。 */
            ESP_LOGI(TAG, "logical brightness=%u%%", levels[i] * (100 / SOFT_PWM_SLOTS));

            /* 这里只控制「演示档位停留多久」，不是 PWM 周期。
             * 任务睡着的时候，on_slot() 仍每 500 us 换一次槽。 */
            vTaskDelay(pdMS_TO_TICKS(DEMO_STEP_DELAY_MS));
        }
    }
}
```

### 第二步：用 GPTimer 把一周期切成 20 槽

第 ① 段的常量决定了时间尺度：`GPTIMER_RESOLUTION_HZ` 把定时器配成 1 MHz，每计数一次是 1 µs；数到 `SLOT_US = 500` 触发报警并重载为 0，所以每个槽为 **500 µs**。

一个 PWM 周期包含 20 槽，耗时 `20 × 500 µs = 10 ms`，频率为 **100 Hz**。每个槽都要进入一次中断，所以每秒有 `100 × 20 = 2000` 次报警回调。固定 PWM 频率时，缩短时间槽也会增加中断负担。

第 ② 段的 `on_slot()` 是定时器侧的全部动作，每次报警只做三件事：周期起点换亮度、按槽号比较输出、槽号回绕。

```c
#define PWM_GPIO GPIO_NUM_1           /* DNESP32S3 V1.2 板载红色 LED，低电平点亮 */
#define SOFT_PWM_SLOTS 20U            /* 一周期切 20 槽，每槽 = 5% 占空比 */
#define SLOT_US 500U                  /* 每槽 500 us，20 槽 = 10 ms = 100 Hz */
#define GPTIMER_RESOLUTION_HZ 1000000 /* 1 MHz，即每计数一次 1 us */

static gptimer_handle_t s_timer;
static portMUX_TYPE s_lock = portMUX_INITIALIZER_UNLOCKED;
static unsigned s_pending; /* 任务写入的「想设成多少槽」 */
static unsigned s_active;  /* 本周期实际用于比较的槽数 */
static unsigned s_phase;   /* 当前走到第几个槽，0..SOFT_PWM_SLOTS-1 */

static bool on_slot(gptimer_handle_t timer,
                    const gptimer_alarm_event_data_t *data,
                    void *arg)
{
    (void)timer;
    (void)data;
    (void)arg;

    /* 第 1 步：槽号回到 0，新周期开始，此刻才采用新亮度。 */
    if (s_phase == 0) {
        portENTER_CRITICAL_ISR(&s_lock);
        s_active = s_pending;
        portEXIT_CRITICAL_ISR(&s_lock);
    }

    /* 第 2 步：低电平点亮，所以「亮的槽」写 0。 */
    gpio_set_level(PWM_GPIO, s_phase < s_active ? 0 : 1);

    /* 第 3 步：槽号前进并回绕，形成周期。 */
    s_phase = (s_phase + 1) % SOFT_PWM_SLOTS;

    return false; /* 没有唤醒任务 */
}
```

### 第三步：到周期开头再采用新档位

- `s_pending` 保存任务最近提交的点亮槽数。任务写入和中断读取时，都用同一把自旋锁保护这次访问。
- `s_active` 是这一个周期实际使用的点亮槽数。只有 `s_phase == 0` 时，中断才把新目标复制进来。
- `s_phase` 是当前槽号，从 0 数到 19 再归零。槽号小于 `s_active` 时输出低电平，让 LED 点亮。

例如，25% 档在槽号 5 时就已熄灯。如果走到槽号 12 时立刻改用 75% 档，槽号 12 到 14 又会点亮，同一个周期就出现两段亮脉冲。等槽号归零再更新，整个新周期会连续点亮前 15 槽。

第 ③ 段是任务侧的写入，第 ④ 段把 GPIO 和 GPTimer 一次性配好：

```c
static void soft_pwm_set(unsigned slots_on)
{
    /* 越界会让「槽号 < 槽数」的比较失去意义，直接忽略比钳位更好排查。 */
    if (slots_on > SOFT_PWM_SLOTS) {
        return;
    }

    /* ESP32-S3 是双核；volatile 不能代替任务与 ISR 之间的互斥。 */
    portENTER_CRITICAL(&s_lock);
    s_pending = slots_on;
    portEXIT_CRITICAL(&s_lock);
}

static void soft_pwm_init(void)
{
    const gpio_config_t config = {
        .pin_bit_mask = 1ULL << PWM_GPIO,
        .mode = GPIO_MODE_OUTPUT,
        .pull_up_en = GPIO_PULLUP_DISABLE,
        .pull_down_en = GPIO_PULLDOWN_DISABLE,
        .intr_type = GPIO_INTR_DISABLE,
    };
    gpio_config(&config);
    /* 先熄灯再启动定时器，避免复位到第一个报警之间留着上次的状态。 */
    gpio_set_level(PWM_GPIO, 1);

    gptimer_new_timer(&(gptimer_config_t){
        .clk_src = GPTIMER_CLK_SRC_DEFAULT,
        .direction = GPTIMER_COUNT_UP,
        .resolution_hz = GPTIMER_RESOLUTION_HZ,
    }, &s_timer);

    gptimer_register_event_callbacks(s_timer,
        &(gptimer_event_callbacks_t){.on_alarm = on_slot}, NULL);

    /* 报警值 = 槽长换算成的计数次数：500 us / 1 us = 500。 */
    gptimer_set_alarm_action(s_timer, &(gptimer_alarm_config_t){
        .alarm_count = SLOT_US,
        .flags.auto_reload_on_alarm = true,
    });

    gptimer_enable(s_timer);
    gptimer_start(s_timer);
}
```

## ESP 函数

### GPTimer

- `gptimer_new_timer(&config, &s_timer)` 按指定的时钟源、计数方向和分辨率创建定时器，并把句柄写入 `s_timer`。本例向上计数，分辨率设为 1 MHz。
- `gptimer_register_event_callbacks(s_timer, &callbacks, NULL)` 在使能前登记 `.on_alarm = on_slot`。第三个参数会原样传给回调，本课传 `NULL`。回调返回 `false` 表示没有唤醒更高优先级任务。
- `gptimer_set_alarm_action(s_timer, &alarm)` 设置报警计数值。计数到 `alarm_count = SLOT_US`（500）时触发报警，打开自动重载后计数器自动回到 0，所以报警会一直重复下去。
- `gptimer_enable(s_timer)` 使能定时器和相关资源，随后调用 `gptimer_start(s_timer)` 开始计数。这些 GPTimer 接口成功时返回 `ESP_OK`。[GPTimer 文档](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/peripherals/gptimer.html)

### GPIO 与 FreeRTOS

- `gpio_config(&config)` 根据引脚位掩码配置 GPIO1 为输出，`gpio_set_level(PWM_GPIO, level)` 写入实际电平。这里 `0` 点亮，`1` 熄灭。[GPIO 文档](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/peripherals/gpio.html)
- `portENTER_CRITICAL(&s_lock)` 和 `portEXIT_CRITICAL(&s_lock)` 在任务中保护 `s_pending` 的写入。中断用带 `_ISR` 的配对宏保护读取。两边都传 `&s_lock`，临界区里仅做一次赋值。
- `pdMS_TO_TICKS(DEMO_STEP_DELAY_MS)` 将毫秒换算成 tick，`vTaskDelay()` 让演示任务阻塞约 1.5 秒。日志也在这个任务中打印，中断只处理输出。[FreeRTOS 文档](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/system/freertos_idf.html)

## 上手实验：构建、烧录与验收

将 `/dev/ttyACM0` 换成实际串口。退出 Monitor 按 `Ctrl+]`。

```bash
cd ~/mycode/esp32-learning-code/examples/10-01-software-pwm-single-main
source "$HOME/.espressif/tools/activate_idf_v5.5.4.sh"
export PATH="$IDF_PATH/tools:$PATH"
idf.py set-target esp32s3   # 首次构建才需要
idf.py build
idf.py -p /dev/ttyACM0 flash monitor
```

把路径换成 `examples/10-software-pwm` 就是 BSP 分层版，实验现象完全一样。

在板上实测的串口输出（每档间隔 1500 ms，依次循环）：

```text
I (256) soft_pwm: logical brightness=0%
I (1759) soft_pwm: logical brightness=25%
I (3259) soft_pwm: logical brightness=50%
I (4759) soft_pwm: logical brightness=75%
I (6259) soft_pwm: logical brightness=100%
I (7759) soft_pwm: logical brightness=0%
```

1. **看串口和 LED。** `logical brightness=` 后应依次出现 `0%`、`25%`、`50%`、`75%`、`100%`，然后循环。LED 由熄灭到全亮，档位百分比表示点亮时间占比，肉眼感觉的亮度变化随 LED 和观察条件而异。
2. **有示波器或逻辑分析仪时看波形。** 探头接 GPIO1，地接板上 GND。25% 档应有约 2.5 ms 的低电平和 7.5 ms 的高电平，周期约 10 ms。如果仪器统计高电平占空比，会显示约 75%。
3. **检查两端档位。** 0% 时 GPIO1 保持高电平，100% 时保持低电平。这两档都没有周期性边沿。中间档的边沿由 ISR 写入 GPIO，实际时刻会随中断延迟出现抖动。默认配置下，Flash 缓存暂时关闭时，报警回调也可能延后。

## FAQ

下面几个问题常被问到。

### 为什么 `volatile` 不能替代临界区？

`volatile` 只告诉编译器"别把这个变量优化到寄存器里"，它管不住**两条指令之间**的穿插。`s_pending` 是 32 位，读写本身不会撕裂，问题在顺序：任务刚写完 `s_pending`，中断可能立刻在别的核上把新值抄进 `s_active`，接下来任务又改了一次——于是 `s_active` 拿到的是哪个版本，取决于时序。临界区把"写 `s_pending`"和"抄给 `s_active`"两段变互斥，才让行为确定。`portMUX_TYPE` 在双核上会真正拦另一颗核（自旋），任务侧用 `portENTER_CRITICAL()`，中断侧用带 `_ISR` 后缀的 `portENTER_CRITICAL_ISR()`，两边传同一个锁。

### 为什么新亮度必须等到 `s_phase == 0` 才生效？

因为一个周期内的槽是按顺序走的，`s_active` 一旦中途变化，同一个周期就会既按旧值亮了一段、又按新值亮一段。例如 25% 档在槽 5 已媳灯，若槽 12 突然改成 75%，槽 12～14 又会被点亮，这一拍就出现两段亮脉冲。等到槽号归零再锁存，新周期从头按新占空比走，波形才是完整的矩形。

### 100 Hz PWM 和 2000 Hz 中断是怎么算出来的？

两个数是一回事的两面：

```text
每槽 500 us × 20 槽 = 10 ms = 1 / 100 Hz
每槽一次中断      = 1 / 500 us = 2000 次/秒
```

想要更细的亮度就加槽数，但中断频率会同步上升（槽数翻倍→中断翻倍），CPU 开销也跟着走。100 Hz / 20 槽是“肉眼看不到闪烁 + CPU 负担不大”的中间点；把 PWM 频率提到 1 kHz 也能做到，但同样 20 槽就变成 50 000 次中断/秒。

### 任务在 `vTaskDelay()` 里睡着时，波形为什么还在输出？

因为输出波形的是**GPTimer 的报警中断**，不是任务。`gptimer_start()` 之后定时器硬件每 500 µs 自己数到报警值，中断里执行 `on_slot()` 写 GPIO；任务那边只是一直在阻塞队列里等待延时结束，与波形生成无关。这正是本课想跟第 09 课对比的地方：09 的 LED 输出靠任务每 10 ms 主动算一次，10 把输出交给了定时器硬件。

### 为什么越界的 `slots_on` 直接忽略，而不是钳位到 0 或 20？

钳位会把调用方写错的参数默默地“修正”成看起来正常的行为，问题就被掩盖了（例如传 `21` 结果全亮）。忽略可以让错误在现象上暴露出来：亮度停在上一档不变，容易发现。本课为了简短没有加日志，生产代码应该在这里加一条 `ESP_LOGW` 把非法值打出来。

### 能用 LEDC 直接做同样的事吗？

能，而且更好：第 11 课就是 LEDC 硬件 PWM，占空比由外设自己生成，CPU 一个中断都不用进，改亮度只需一次寄存器写入。本课故意用软件逐槽写 GPIO，是为了把“一个 PWM 周期内部到底发生了什么”拆开摆出来；理解之后再切 LEDC，就不会把它当黑盒。

下一课：[LEDC 硬件 PWM：制作平滑呼吸灯](./11-ledc-hardware-fade.md)。
