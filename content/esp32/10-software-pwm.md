---
title: "软件 PWM：用定时节拍调节 LED 亮度"
date: 2026-10-19
draft: true
toc: true
weight: 10
tags: ["ESP32-S3", "ESP-IDF", "PWM", "GPTimer", "LED", "BSP"]
---

闪灯改变的是人能看清的亮灭状态；PWM 则把一个短周期分成亮和灭两部分，通过改变点亮时间比例调节平均亮度。本课用 GPTimer 中断逐槽写 GPIO，做出 0%、25%、50%、75%、100% 五档亮度。

配套工程：[`examples/10-software-pwm`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/10-software-pwm)。当前代码已在默认配置的隔离副本中通过 ESP-IDF v5.5.5 编译，本次未烧录；亮度、频率和抖动尚待实板验收。

> [!INFO] 与教材第 17 章的区别
> 教材“SW_PWM”使用 LEDC 生成波形，由软件调用 API 更新占空比。本课进一步拆解波形生成过程，在 GPTimer 中断中用软件决定 GPIO 的高低电平。理解两者后，再进入第 11 课的 LEDC 硬件渐变。

## 一图看懂关键调用

实线表示同一执行路径上的顺序，虚线表示锁共享或硬件触发；蓝色区域是任务上下文，橙色区域是中断上下文。图源为 [`call-flow.dot`](./assets/10-software-pwm/call-flow.dot)，用 `dot -Tsvg call-flow.dot -o call-flow.svg` 重新生成。

![软件 PWM 的关键调用：任务换档，中断逐槽输出](./assets/10-software-pwm/call-flow.svg)

任务只更新目标并等待展示时间，逐槽 GPIO 输出由 ISR 持续执行。`soft_pwm_set()` 不立即改当前周期，下一次相位归零才锁存目标。每槽 500 μs、每周期 20 槽，得到 100 Hz PWM；GPTimer 中断频率是 2000 Hz。

## 代码框架

```cpp
// 约定：任务写 s_pending，ISR 仅在周期起点(s_phase==0)锁存到 s_active；双核必须用自旋锁保护
static portMUX_TYPE s_lock = portMUX_INITIALIZER_UNLOCKED;
static unsigned s_pending, s_active, s_phase;

// [ISR 上下文] 每 500 us 触发一次（2000 Hz），逐槽翻转 GPIO
static bool on_slot(gptimer_handle_t timer,
                    const gptimer_alarm_event_data_t *data, void *arg) {
    if (s_phase == 0) {
        portENTER_CRITICAL_ISR(&s_lock);
        s_active = s_pending;  // 只在周期边界生效，避免半周期撕裂
        portEXIT_CRITICAL_ISR(&s_lock);
    }
    gpio_set_level(PWM_GPIO, s_phase < s_active ? 0 : 1);  // 低电平有效
    s_phase = (s_phase + 1) % 20;  // 20 槽 × 500 us = 10 ms (100 Hz)
    return false;
}

// [Task 上下文] 供业务随时改占空比，不阻塞
void soft_pwm_set(unsigned slots_on) {
    portENTER_CRITICAL(&s_lock);
    s_pending = slots_on;
    portEXIT_CRITICAL(&s_lock);
}

void app_main(void) {
    // 1. 先配置 GPIO 输出并熄灭，再初始化 GPTimer（500 us 自动重载报警）并启动
    //    gptimer_new_timer -> gptimer_register_event_callbacks(on_slot)
    //    -> gptimer_set_alarm_action(500 us, auto_reload) -> gptimer_enable -> gptimer_start
    soft_pwm_init();

    // 2. [Task 上下文] 业务只负责切档位，PWM 波形由 ISR 持续维持
    while (1) {
        soft_pwm_set(10);  // 例如 50% 亮度
        vTaskDelay(pdMS_TO_TICKS(1500));
    }
}
```

## 1. GPIO1 的有效电平决定占空比怎么解释

![GPIO1 红色 LED 电路](./assets/02-led/led-circuit.png)

板载红色 LED 低电平点亮。因此本课约定“逻辑亮度”是**低电平占整个周期的比例**。示波器按高电平计算的 duty 会与它互补。

| 逻辑亮度 | 低电平槽数 | 高电平槽数 | 预期现象 |
| --- | --- | --- | --- |
| 0% | 0 | 20 | 熄灭 |
| 25% | 5 | 15 | 较暗 |
| 50% | 10 | 10 | 中间亮度 |
| 75% | 15 | 5 | 较亮 |
| 100% | 20 | 0 | 常亮 |

真实视觉亮度与 duty 不成简单线性关系。实验要观察各档亮度是否有变化；50% duty 并不表示人眼感受到的亮度恰好是一半。

## 2. 先算清频率、时间槽与中断负担

![软件 PWM 时间槽关系](./assets/10-software-pwm/pwm-slots.svg)

本例每 500 us 进入一次 GPTimer 报警回调，每周期 20 槽：

```text
PWM 周期 = 500 us × 20 = 10000 us = 10 ms
PWM 频率 = 1 / 10 ms = 100 Hz
逻辑亮度步长 = 1 / 20 = 5%
中断频率 = 100 Hz × 20 = 2000 次/秒
```

20 槽提供包含两端在内的 21 个逻辑亮度值。这是按槽数描述的分辨率，不应称为“20 位分辨率”。

如果希望同时做到 1 kHz PWM 和 256 槽，就要每秒执行 256000 次中断，单槽仅约 3.9 us。中断处理和函数调用很容易占满这段时间，因此本课采用较保守的教学参数，不追求高频、高精度。

上面这些数字在代码里长什么样，尤其是“报警值 500 为什么就等于 500 us”，第 3 节末尾用“闹钟”作了一个不涉及公式的解释。

## 3. BSP 如何逐槽产生波形

`components/BSP/SOFT_PWM` 独占 GPIO1 和 GPTimer，向应用提供两个接口：

```c
// 初始化硬件并启动软件 PWM，默认熄灭。
void soft_pwm_init(void);
// 设置下一周期的点亮槽数，有效范围 0..20。
void soft_pwm_set(unsigned slots_on);
```

`PWM_GPIO` 在 `soft_pwm.c` 中定义为 `GPIO_NUM_1`。GPTimer 配置为 1 MHz，每计数一次是 1 us；报警值为 500，未写出的重载值默认为 0。回调的关键部分是：

```c
// s_phase 依次经过 0..19，前 s_active 个槽点亮。
gpio_set_level(PWM_GPIO, s_phase < s_active ? 0 : 1);
s_phase = (s_phase + 1) % SOFT_PWM_SLOTS;
```

ISR 不等待、不分配内存、不打印日志。这里必须在 ISR 写 GPIO：如果每个槽都先通知任务，再由任务写 GPIO，调度延迟会进一步破坏波形。

ISR 中只保留锁存目标值、输出电平和推进相位三项操作，其他业务仍应放在任务中。

### 把 GPTimer 想成一个闹钟

秒表会数数，闹钟会响。GPTimer 两样都会：它一边数数，一边等着“数到某个数就响铃”。要让它按我们的意思响，得先告诉它三件事，这三件事写在 `timer_config` 里：

```c
const gptimer_config_t timer_config = {
    // ① 拿哪个时钟来数数。
    .clk_src = GPTIMER_CLK_SRC_DEFAULT,
    // ② 往哪个方向数。
    .direction = GPTIMER_COUNT_UP,
    // ③ 数得多快，也就是“一个数字代表多长时间”。
    .resolution_hz = TIMER_RESOLUTION_HZ,
};
```

**① `clk_src`：用哪个节拍器数数。** 芯片里有一个一直跳动的时钟（S3 上是 80 MHz，每秒跳 8000 万下）。`GPTIMER_CLK_SRC_DEFAULT` 的意思是“用芯片默认的那个就行”，不用自己挑。

**② `direction`：往哪个方向数。** `GPTIMER_COUNT_UP` 是从 0 往上数：0、1、2……数到闹钟值就响。反过来 `COUNT_DOWN` 是从大往小数。本课只关心“走满 500”，所以向上数。

**③ `resolution_hz`：数得多快。** 80 MHz 太快了，所以先把它分频成每秒 100 万下（1 MHz），这样一来**一个数字就等于 1 微秒**。

第 ③ 项最容易被误会：它**不是**“多久响一次”，而是“数字的单位”。设成 1 MHz 之后，下面写 `alarm_count = 500` 才正好是 500 微秒；如果把这里改成 2 MHz，同样写 500 就变成 250 微秒了。改这里，报警值的含义跟着变。

接下来设闹钟：

```c
const gptimer_alarm_config_t alarm_config = {
    .alarm_count = SLOT_US,             // 数到 500 就响。
    .flags.auto_reload_on_alarm = true, // 响完自动归零，重新数。
};
gptimer_set_alarm_action(s_timer, &alarm_config);
```

`gptimer_set_alarm_action()` 只干一件事：**把“数到多少响铃”和“响完要不要重新数”这两条规则装进秒表。**

- `alarm_count = 500`：数到 500 就响。
- `auto_reload_on_alarm = true`：响完以后数字自动归零重新数，于是数到 500 又响一次，一直响下去。如果写成 `false`，它就只响一次，然后停在那里。

铃响了要做什么，由 `gptimer_register_event_callbacks()` 里登记的函数决定：

```c
const gptimer_event_callbacks_t callbacks = {
    .on_alarm = on_slot, // 铃响了就执行 on_slot()。
};
gptimer_register_event_callbacks(s_timer, &callbacks, NULL);
```

把整套流程连起来看：

```text
每 500 us 响一次铃
  -> on_slot() 看现在是第几格，决定灯亮还是灭
  -> 格子数加一
  -> 满 20 格，一个周期结束
  -> 20 × 500 us = 10 ms，也就是一秒闪 100 次
```

最后两行是“准备好”和“按下开始”：`gptimer_enable()` 准备资源，`gptimer_start()` 才开始计数。不调用它们，前面配置得再对，秒表也不会走。

一句话记住：**`gptimer_set_alarm_action()` = 定闹钟，数到 500 就响，响完自己重新数。** 没有它，秒表只会傻傻地一直往上数，永远不响，灯就一直不动。

## 4. 新占空比为什么到下一周期才生效

假设当前周期已经走到第 12 槽，此时把亮度从 25% 改为 75%。如果直接修改当前比较值，后半周期可能突然再次点亮，出现一个周期内两段低电平。

本例区分两个变量：

- `s_pending`：任务刚提交的新目标。
- `s_active`：当前周期已经锁存的目标。

```c
if (s_phase == 0) {
    // ISR 与任务共享 pending，使用同一把自旋锁保护。
    portENTER_CRITICAL_ISR(&s_lock);
    s_active = s_pending;
    portEXIT_CRITICAL_ISR(&s_lock);
}
```

任务通过对应的 `portENTER_CRITICAL()` 写入 `s_pending`。ESP32-S3 是双核，不能用一个 `volatile` 就宣称共享访问安全。`s_phase`、`s_active` 则只由 ISR 修改。

新目标最迟在下一个 PWM 周期边界锁存。因此，从任务提交目标到输出生效，可能相差接近 10 ms。

### 三行代码分别在干什么

```c
if (s_phase == 0) {                      // ① 现在是周期开头吗？
    portENTER_CRITICAL_ISR(&s_lock);     // ② 锁门，别人先别动
    s_active = s_pending;                // ③ 把新目标抄进“本周期用的那份”
    portEXIT_CRITICAL_ISR(&s_lock);      // ④ 开门，别人可以动了
}
```

**① `if (s_phase == 0)`：只在周期开头抄一次。**

`s_phase` 是“本周期已经走到第几格”，从 0 数到 19，然后回到 0。它等于 0 时，意味着新的一轮刚开头。为什么非得等到这一刻？假设一个周期已经走到第 12 格，这时把亮度从 5 格改成 15 格：如果立刻生效，这一个周期的前 12 格按旧的算、后 8 格按新的算，同一个周期里就出现了两段不同亮度，波形被切断了。等到下一轮开头再抄，一个周期从头到尾都用同一个数，波形才是完整的。

**② 和 ④：为什么中间要“锁门”**

`s_pending` 有两个人在碰它：

- 主任务在 `soft_pwm_set()` 里**写**它（你按了一个新档位）。
- 中断在 `on_slot()` 里**读**它（把新目标抄过来）。

麻烦在于，这两件事可能**同时**发生。ESP32-S3 有两个核，主任务可能正在写一个 4 字节的数，刚写完前两个字节，中断就插进来读——读到的就是一个拼了一半的数。这个数可能既不是旧的也不是新的，而是一个谁也不认识的中间值。

`portENTER_CRITICAL_ISR()` / `portEXIT_CRITICAL_ISR()` 就是“把门锁上”和“把门打开”：在这两行之间的几行代码，不会被打断。

所以写的一侧也要锁（在 `soft_pwm_set()` 里）：

```c
portENTER_CRITICAL(&s_lock);   // 锁门
s_pending = slots_on;          // 只有我在写
portEXIT_CRITICAL(&s_lock);    // 开门
```

两边用的是**同一把锁** `s_lock`，所以它们会互相排队，不会撞车。就像两个人共用一间更衣室，谁进去谁锁门，另一个只能在外面等。

**③ `s_active = s_pending`：只是一次抄写。**

把任务刚交上来的目标值，抄进“本周期真正使用的那个变量”。抄完之后，`s_active` 在本周期内不再变，直到下一轮 `s_phase` 又回到 0。

**为什么要有两个变量，不能只用一个？**

如果只有一个变量，任务随时能改它，中断随时会读它，那“等到周期开头再生效”就做不到了。两个变量相当于：`s_pending` 是“信箱”，任务往里投信；`s_active` 是“手里拿着的那封信”，一个周期只取一次。

**带 `_ISR` 和不带 `_ISR` 的区别**

同一件事有两套名字，因为中断里和任务里的规矩不一样：

| 位置 | 用的宏 | 为什么 |
| --- | --- | --- |
| 中断 `on_slot()` | `portENTER_CRITICAL_ISR()` | 中断不能被“关中断”这种操作弄乱，用专门给中断的版本 |
| 任务 `soft_pwm_set()` | `portENTER_CRITICAL()` | 任务里用普通版本，它会在需要时先关中断再拿锁 |

两套名字必须**配对使用**（进入用哪个，退出就用对应的那个），并且必须传**同一把锁** `&s_lock`。写错任何一个，保护就失效了。

最后提醒一句：锁里面只放一行赋值。不要在锁里延时、打日志、等别的资源，否则中断会被卡住很久，波形全乱。

### 这把锁到底锁住了什么

**先澄清一个很容易看错的地方：锁的是 `s_pending`，不是 `s_active`。**

那行代码其实是两件事：

```c
s_active = s_pending;
//  ↑ 写        ↑ 读
```

- **读 `s_pending`**：有风险，它可能正被另一个核上的任务改。
- **写 `s_active`**：没风险，因为只有中断自己会写它。

所以锁保护的是**右边那个读**，`s_active` 只是恰好出现在同一行。

拿一张纸作比方：纸上写着“目标亮度”，甲负责改，乙负责抄。锁保护的不是乙的小本子（那是乙一个人的，谁也不碰），而是**乙抄的那一瞬间，甲不能动那张纸**。

| 变量 | 谁写 | 谁读 | 需要锁吗 |
| --- | --- | --- | --- |
| `s_pending` | 任务 | 中断 | **要**，两个人在碰 |
| `s_active` | 只有中断 | 只有中断 | 不用，自己跟自己不会撞 |
| `s_phase` | 只有中断 | 只有中断 | 不用 |

一个变量只要**只有一个执行流会碰它**，就永远不会出现“抄到一半”的问题。中断函数虽然会被调用很多次，但**每次都是一个接一个地执行**，绝不会两个 `on_slot()` 同时跑。

但也别只在一边锁。风险是两边共同造成的（一个写、一个读），只锁一边等于没锁。

### `portENTER_CRITICAL` 到底干了什么

很多人会以为它的意思是“让整个芯片只有一个核在跑”。**不是。** 它实际做了两件事：

```text
1. 关掉本核的中断
2. 抢一把两个核共用的自旋锁
```

**第一件：只关本核的中断。** 另一个核的中断照常跑，所以它不等于“全芯片只剩一个核在工作”。

**第二件：抢锁。** 另一个核如果也想进同一段代码，会**原地空转等待**（这就是“自旋”），而不是去睡觉。

所以准确的说法是：

| 说法 | 对不对 |
| --- | --- |
| 锁上之后，**持有同一把锁**的临界区里，同一时刻只有一个核在跑 | ✅ 对 |
| 锁上之后，**整个芯片只有一个核在跑** | ❌ 错 |

关键就在“同一把锁”这个限定。两把不同的锁互不干扰，两个核可以同时各自干各自的活：

```c
// 核 A
portENTER_CRITICAL(&lock_1);  // 拿到 lock_1
// ...
portEXIT_CRITICAL(&lock_1);

// 核 B —— 用的是另一把锁，跟 lock_1 无关，照样能进
portENTER_CRITICAL(&lock_2);
// ...
portEXIT_CRITICAL(&lock_2);
```

回到本课的代码，三种情况分别被什么挡住：

| 情况 | 靠什么挡住 |
| --- | --- |
| 中断也在本核 | 关中断，它根本没机会跑 |
| 中断在另一个核 | 自旋锁，它抢不到就空转 |
| 另一个任务 | 自旋锁 |

**一个推论：临界区必须极短。** 你在里面磨蹭 1 毫秒，另一个核就白白空转 1 毫秒，白烧电。所以锁里只放一行赋值。

### 它和 C++ 的 `std::mutex` 一样吗

**大方向一样**：都是“同一时刻只放一个人进去”的互斥锁。但有两处关键差别，弄错了会出事。

**差别一：`std::mutex` 管的是线程，不是进程。** 跨进程要用别的东西（`flock`、命名信号量等）。ESP32 这边没有“进程”，只有任务（task），本质就是线程。

**差别二：抢不到锁的时候，行为完全相反。**

| | `std::mutex` | `portENTER_CRITICAL` |
| --- | --- | --- |
| 抢不到锁时 | **睡觉**，让出 CPU | **原地空转**，不睡 |
| 同时还干了什么 | 只挡住别的线程 | **顺手把本核中断也关了** |
| 能持有多久 | 可以较久 | **只能几行**，越短越好 |
| 谁解锁 | 只有持有者能解 | 不记是谁，谁调 `EXIT` 都行 |
| 忘了解锁 | `lock_guard` 自动帮你解 | **中断一直关着**，系统可能卡死 |
| 中断里能用吗 | 不能用（中断里不能睡） | 有专门版本 `_ISR` |

打个比方：`std::mutex` 像去银行取号，柜台有人你就**坐着等**，叫到你再上；`portENTER_CRITICAL` 像**拉下整栋楼的总电闸**再进去干活，等的人只能站在门口干瞪眼，而且这期间楼里所有灯都不亮。

所以 C++ 里真正对等的不是 `std::mutex`，而是自旋锁那一类；只不过 ESP-IDF 还额外加了“关中断”和“跨核”这两层。

**为什么本例非用它不可：** 因为 `on_slot()` 是中断。中断里**不能睡觉**（没有任务可以挂起，也没人能把它叫醒），所以中断里能用的锁只能是“不睡觉”的那种。这就是名字后面要加 `_ISR` 的原因。

### 用错会怎样

| 错误 | 后果 |
| --- | --- |
| 临界区里打日志、延时 | 中断被卡住，PWM 波形全乱 |
| 忘了调 `EXIT` | 中断一直关着，系统失去响应 |
| 中断里用了不带 `_ISR` 的版本 | 可能直接崩溃（断言失败） |
| 两边用了不同的锁 | 等于没锁，还是会读到“拼了一半的数” |

## 5. 亮度演示任务

```c
// 五个示范档位，单位是「点亮槽数」；0 全灭，SOFT_PWM_SLOTS 全亮。
static const unsigned s_levels[] = {0, 5, 10, 15, SOFT_PWM_SLOTS};

while (1) {
    for (unsigned i = 0; i < sizeof(s_levels) / sizeof(s_levels[0]); ++i) {
        soft_pwm_set(s_levels[i]);
        ESP_LOGI("soft_pwm", "logical brightness=%u%%", to_percent(s_levels[i]));
        // 停留 1.5 秒便于观察档位，PWM ISR 会继续运行。
        vTaskDelay(pdMS_TO_TICKS(STEP_HOLD_MS));
    }
}
```

档位表末位写 `SOFT_PWM_SLOTS` 而不是 `20`，是为了以后改槽数时不要多改一处；`to_percent()` 把槽数换算成百分比，只用于日志显示。

`soft_pwm_init()` 在进入展示循环前调用一次。这里没有同时处理按键，所以允许任务等待一个档位的展示时间。如果之后加按键控制，应参考第 09 课的时间戳状态机，避免让同一个业务任务睡满 1.5 秒。

## 6. 软件 PWM 的边界

GPTimer 自动重载稳定地安排报警，但 GPIO 仍是 CPU 执行代码后才改变。中断被延迟时，实际脉冲宽度就会改变；延迟过久也不能保证补执行所有历史时间槽。

工程没有启用 GPTimer cache safe 模式，Flash cache 不可用时中断可能延后。不要把本例作为 Flash 写入期间仍然严格连续的波形源。也不能只加 `IRAM_ATTR` 就声称安全，还需要检查驱动、GPIO 操作和数据放置。

100 Hz 只是教学参数，移动视线或用相机拍摄仍可能看见闪烁或条纹。实际产品需要结合负载、视觉要求与功耗选频率，连续 LED 调光优先使用 LEDC。

## 用到的 GPTimer、GPIO 与临界区函数查询表

名称链接到 ESP-IDF v5.5.5 官方文档或该版本源码。表中的调用环境按本课用法标注；带 `FromISR` 的接口用于中断，普通任务接口不能直接搬进 ISR。

| 函数或宏 | 本课用途 | 调用环境 |
| --- | --- | --- |
| [`gptimer_new_timer()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.5/esp32s3/api-reference/peripherals/gptimer.html#gptimer_8h_1a0ff72b8504c944a4db511e0c71e50922) | 按配置申请硬件定时器 | 普通任务，不能在 ISR 中调用 |
| [`gptimer_register_event_callbacks()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.5/esp32s3/api-reference/peripherals/gptimer.html#gptimer_8h_1ace2479ceae75e79c2730d8ef0552642d) | 注册报警回调和用户参数 | 普通任务，不能在 ISR 中调用 |
| [`gptimer_set_alarm_action()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.5/esp32s3/api-reference/peripherals/gptimer.html#gptimer_8h_1a33aa960104b3358d5ae87e320770c8fd) | 设置报警计数、重载值与自动重载 | 本课在任务中配置；驱动也支持 ISR 调用 |
| [`gptimer_enable()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.5/esp32s3/api-reference/peripherals/gptimer.html#gptimer_8h_1a7433ec78be15278588d5ce83bc446cb9) | 使能定时器及相关资源 | 普通任务，不能在 ISR 中调用 |
| [`gptimer_start()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.5/esp32s3/api-reference/peripherals/gptimer.html#gptimer_8h_1a1f37cb270dd5ca60f192e7fd21105c66) | 开始计数 | 本课在任务中启动；驱动也支持 ISR 调用 |
| [`gpio_config()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.5/esp32s3/api-reference/peripherals/gpio.html#gpio_8h_1a994c5b8ab2930c7cb0e13427bba38658) | 把 GPIO1 配置为输出 | 普通任务，不能在 ISR 中调用 |
| [`gpio_set_level()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.5/esp32s3/api-reference/peripherals/gpio.html#gpio_8h_1afadd72970c01a00f25df734eba0d2b29) | 在每个时间槽写 GPIO1 电平 | 本课在任务初始化及 GPTimer ISR 中调用 |
| [`portENTER_CRITICAL()`](https://github.com/espressif/esp-idf/blob/v5.5.5/components/freertos/FreeRTOS-Kernel/portable/xtensa/include/freertos/portmacro.h#L451) | 任务中进入共享数据临界区 | 任务中，与同一把自旋锁配对 |
| [`portEXIT_CRITICAL()`](https://github.com/espressif/esp-idf/blob/v5.5.5/components/freertos/FreeRTOS-Kernel/portable/xtensa/include/freertos/portmacro.h#L452) | 任务中退出共享数据临界区 | 任务中，与进入操作配对 |
| [`portENTER_CRITICAL_ISR()`](https://github.com/espressif/esp-idf/blob/v5.5.5/components/freertos/FreeRTOS-Kernel/portable/xtensa/include/freertos/portmacro.h#L460) | ISR 中进入共享数据临界区 | ISR 中，与同一把自旋锁配对 |
| [`portEXIT_CRITICAL_ISR()`](https://github.com/espressif/esp-idf/blob/v5.5.5/components/freertos/FreeRTOS-Kernel/portable/xtensa/include/freertos/portmacro.h#L461) | ISR 中退出共享数据临界区 | ISR 中，与进入操作配对 |
| [`vTaskDelay()`](https://docs.espressif.com/projects/esp-idf/en/v5.5.5/esp32s3/api-reference/system/freertos_idf.html#task_8h_1a9917b05abb77e75e959151ae67065dce) | 按 tick 数阻塞当前任务 | 普通任务，不能在 ISR 中调用 |
| [`pdMS_TO_TICKS()`](https://github.com/espressif/esp-idf/blob/v5.5.5/components/freertos/FreeRTOS-Kernel/include/freertos/projdefs.h#L46) | 毫秒换算为 tick 数 | 计算宏，不会延时 |

### 定时器参数与生命周期

`gptimer_new_timer(&config, &timer)` 从配置读取时钟源、计数方向和 `resolution_hz`，通过第二个参数写回句柄。成功返回 `ESP_OK`；没有空闲硬件可返回 `ESP_ERR_NOT_FOUND`，内存不足可返回 `ESP_ERR_NO_MEM`。

`gptimer_register_event_callbacks(timer, &callbacks, user_ctx)` 为该实例注册回调，第三个参数会原样传给回调。它必须在使能之前调用。`gptimer_set_alarm_action(timer, &alarm)` 设置 `alarm_count`、`reload_count` 与自动重载标志，计数值不是直接以毫秒表示的时间。

`gptimer_enable(timer)` 准备资源，`gptimer_start(timer)` 才开始计数。这几项配置和控制接口成功返回 `ESP_OK`，参数或生命周期状态不符时按接口返回 `ESP_ERR_INVALID_ARG`、`ESP_ERR_INVALID_STATE` 等错误。

本课分辨率为 1 MHz，报警值 500、重载值 0，每 500 μs 进入一次 `on_slot`。回调没有唤醒任务，返回 `false`，无需请求任务切换。

### GPIO 参数与有效电平

`gpio_config(&gpio)` 读取输出模式和引脚位掩码；`gpio_set_level(GPIO_NUM_1, level)` 的两个参数是引脚号和电平，`0` 点亮、`1` 熄灭。两者成功返回 `ESP_OK`，参数错误返回 `ESP_ERR_INVALID_ARG`。`gpio_set_level()` 可以在 ISR 中调用，但本工程未启用 cache safe 模式，不能由此推断 Flash cache 关闭时波形仍连续。

### 同一把锁的两套入口

四个临界区宏都接收 `&s_lock`，没有返回值。任务使用不带 `_ISR` 的入口和出口，中断使用带 `_ISR` 的版本，必须配对并操作同一把锁。这里只保护 `s_pending` 的短暂读写，不在锁内延时、打印或等待其他资源。

`portMUX_TYPE` 是锁类型，`portMUX_INITIALIZER_UNLOCKED` 把它初始化为未占用状态；两者不是函数。相关宏定义见表中的官方 `portmacro.h` 链接。

这里为什么需要锁、它到底锁住了哪个变量、以及它和 `std::mutex` 的区别，第 4 节末尾的“这把锁到底锁住了什么”一节用白话讲了一遍。

### 档位展示与 BSP 接口

`soft_pwm_init()`、`soft_pwm_set(slots_on)` 均返回 `void`。后者接受 0..20 点亮槽数，越界时直接忽略，不返回错误码；合法目标写入 `s_pending`，在下一 PWM 周期边界锁存。

### tick、毫秒与等待时间

`pdMS_TO_TICKS(ms)` 返回按 tick 频率换算的 tick 数，不会让任务等待。`vTaskDelay(ticks)` 才会阻塞当前任务，没有返回值；时间受 tick 粒度和调度影响，不能把毫秒换算结果当成精确的物理延时。

本课用 `vTaskDelay(pdMS_TO_TICKS(1500))` 展示每档亮度。任务阻塞时，GPTimer 中断继续逐槽输出。

### 当前代码的接口与错误处理

| 本工程接口 | 用途与条件 | 返回类型 |
| --- | --- | --- |
| `soft_pwm_init()` | 配置 GPIO1 与 GPTimer，输出初始熄灭 | `void` |
| `soft_pwm_set(slots_on)` | 合法范围 0..20；越界直接忽略，合法值在周期边界生效 | `void` |

这些接口属于配套工程 BSP 或业务代码，不是同名的 ESP-IDF 底层 API。返回 `void` 的接口没有可检查的返回值，不能直接放进 `ESP_ERROR_CHECK()`。

当前教学版省略了多项初始化、资源创建和驱动调用的返回值检查。查询表保留底层 API 的成功与失败返回值，表示接口本身的约定；不代表当前源码已经检查。若要补齐，应在 BSP 内处理底层错误、按需返回 `esp_err_t`，并单独判断 FreeRTOS 创建结果。

## 7. 编译、烧录与测量

```bash
# 激活 IDF 后构建本课。
source ~/.espressif/tools/activate_idf_v5.5.5.sh
cd ~/mycode/esp32-blog/examples/10-software-pwm
idf.py build
# 用实际端口烧录并查看每 1.5 秒一次的亮度档位日志。
idf.py -p <实际串口> flash monitor
```

预期日志依次为 `logical brightness=0%`、`25%`、`50%`、`75%`、`100%`，然后循环。肉眼检查五档变化；有仪器时，将探头接 GPIO1，地接板上 GND，观察约 10 ms 周期。

25% 逻辑亮度时，预期低电平约 2.5 ms，高电平约 7.5 ms；0% 和 100% 是稳定电平，不能要求它们仍然有 PWM 边沿。不要把 GPIO 接入超过 3.3V 的外部驱动信号。

完成标准：能设置任意 0..20 槽、看到档位变化，并解释 `f_ISR = f_PWM × 槽数`。测量值与理论值不同时，应分别检查参数和中断延迟；仅凭串口日志无法判断波形是否合格。

对照教材：第 17 章的 `ledc_set_duty()` 和 `ledc_update_duty()` 只在软件侧修改目标，波形始终由 LEDC 硬件产生。本课的 GPIO 写入频率随槽数增加，是为了展示真正的软件逐槽 PWM 成本。

相关依据：[GPTimer 驱动与回调约束](https://docs.espressif.com/projects/esp-idf/en/v5.5.5/esp32s3/api-reference/peripherals/gptimer.html)、[LEDC 软件更新占空比接口](https://docs.espressif.com/projects/esp-idf/en/v5.5.5/esp32s3/api-reference/peripherals/ledc.html)。

下一课：[LEDC 硬件 PWM：制作平滑呼吸灯](./11-ledc-hardware-fade.md)。
