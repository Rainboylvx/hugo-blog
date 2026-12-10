---
title: "I²C OLED：从 HELLO 到会动的桌面时钟"
date: 2026-10-24
draft: true
toc: true
weight: 16
tags: ["ESP32-S3", "ESP-IDF", "外设", "阶段3"]
---

给 DNESP32S3 接上一块 **0.96 寸、128×64 的 I²C OLED**。先让它说 `HELLO`，再给它画一张脸，让它眨眼。最后做一个带小球的桌面时钟，按 BOOT 时画面停住，时钟照常走。

配套工程是 [`examples/16-i2c-oled/`](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/16-i2c-oled/)。六步共用同一个工程。下面的屏幕图由示例的帧缓存生成，供对照画面。

## 准备：接四根线，选择第 1 步

本课使用 **SSD1306 四针模块**，I²C 地址为 `0x3C`。按 DNESP32S3 V1.2 正面丝印接线，先断电，再逐根确认引脚名称：

- OLED `SCL` → `P1` 的 `IO4`（第 1 脚）。
- OLED `SDA` → `P1` 的 `IO5`（第 2 脚）。
- OLED `VCC` → `VOUT1` 标有 `3.3V` 的一排。
- OLED `GND` → `VOUT1` 标有 `GND` 的一排。

在《开发板原理图》第 1 页右下的 `EX IO` 区块可以找到 `P1`；第 4 页的 PCB 正面图可以同时找到顶部的 `P1` 和右侧的 `VOUT1`。四针模块通常自带上拉电阻。若没有，在 `SCL` 和 `SDA` 上各接一只 `4.7 kΩ` 电阻到 `3.3V`。第 4 步直接用板载 BOOT（`GPIO0`），按下时读到低电平。

{{% details title="左下角 P2 的接法" %}}
第 2 页左上的 `CAMERA` 区块是 `P2`。`D0/D1` 对应 `GPIO4/5`，和上面 `P1` 接法共用同一对 GPIO。`P2` 上直接标着 `SCL/SDA` 的孔对应摄像头的 `OV_SCL/OV_SDA`（`GPIO38/39`），板载 `R2/R3` 提供 `4.7 kΩ` 上拉。

四针模块若接过 `P2` 的 `SCL/SDA` 孔，改接本课的 `P1` 后，要在 `DNESP32S3 V1.2 pin map` 中把 `OLED I2C SCL GPIO` 改回 `4`，`OLED I2C SDA GPIO` 改回 `5`。
{{% /details %}}

{{% details title="使用教材的 16 针多接口模块" %}}
在 `Lesson hardware` 关闭 `Use four-pin SSD1306 OLED`，按教材设为 I²C 模式，再连接到 DNESP32S3 V1.2 的 `P2`。保留 `SCL=GPIO4`、`SDA=GPIO5`。BS2 接地，D1 与 D2 按教材桥接。D/C（GPIO38）拉低选择 `0x3C`，XL9555 的 IO0_5 控制复位，GPIO6 保持输入。

![DNESP32S3 原理图第 1 页](./assets/16-i2c-oled/schematic-1.png)

![DNESP32S3 原理图第 2 页](./assets/16-i2c-oled/schematic-2.png)
{{% /details %}}

在配套仓库根目录打开终端，把 `/dev/ttyACM0` 换成你插板后出现的串口：

```bash
source "$HOME/.espressif/tools/activate_idf_v5.5.4.sh"
export PATH="$IDF_PATH/tools:$PATH"
cd examples/16-i2c-oled

idf.py menuconfig
idf.py build
idf.py -p /dev/ttyACM0 flash monitor
```

在 `OLED tutorial → Tutorial step (1-6)` 选步骤，新工程默认是 `1`。`Lesson hardware` 选择四针模块，并核对 `SDA=5`、`SCL=4`。想直接看动画就选 `6`。每做完一步，按 `Ctrl+]` 退出 Monitor，再改步骤、构建和烧录。

## 第 1 步：让屏幕说 HELLO

![第 1 步预期画面：黑底上显示 HELLO](./assets/16-i2c-oled/step-01-hello.svg)

配套工程的 `display_init()` 建立 I²C1 总线，把 SSD1306 加到 `0x3C`，再设置它的显示模式。初始化成功后，只要三句就能显示文字：

```c
oled_clear();
oled_text(13, 3, "HELLO");
oled_refresh();
```

`oled_text()` 使用字符格和页。每个字符格宽 4 像素，每页高 8 像素，所以 `(13, 3)` 对应 `x=52, y=24`。字模自带大写字母、数字和少量标点。

**验收**：屏幕出现一行 `HELLO`，串口提示 `first frame sent to SSD1306`。把第一个参数改成 `0`，看文字会移到哪里。

## 第 2 步：画出一张笑脸

![第 2 步预期画面：屏幕中央是一张 16×16 点阵笑脸](./assets/16-i2c-oled/step-02-face.svg)

一张 `16×16` 的表情可以用 16 个 `uint16_t` 表示，正好 32 字节。每个数对应一行，左边是最高位。比如 `0b1000110000110001` 这一行，中间两组 `11` 就是两只眼睛。

在 `main.c` 找到 `s_faces` 和 `draw_face()`。循环从左到右读每一位，并在目标坐标画一个像素：

```c
for (int row = 0; row < FACE_SIZE; ++row) {
    for (int column = 0; column < FACE_SIZE; ++column) {
        bool on = (rows[row] & (0x8000U >> column)) != 0;
        oled_pixel(left + column, top + row, on);
    }
}
```

表情按行保存，SSD1306 的帧缓存按页保存。比如 `y=10` 在第 1 页，页内的第 2 位。`oled_pixel()` 负责这一次转换，画表情时只管 `(x, y)`。

**验收**：笑脸出现在屏幕中央。挑嘴巴的一行，把一个 `0` 改成 `1`，重新烧录后找到亮起的点。

## 第 3 步：让表情轮播

![第 3 步预期画面：笑脸、眨眼、闭眼依次出现](./assets/16-i2c-oled/step-03-slideshow.svg)

把笑脸、眨眼和闭眼存进同一个数组。到达下次换帧时间时，索引加一，走到末尾就从头开始：

```c
if (!demo.paused && now_us >= next_face_us) {
    demo.face = (demo.face + 1) % (sizeof(s_faces) / sizeof(s_faces[0]));
    next_face_us = now_us + SECOND_US;
    report = true;
}
```

此时 `paused` 初始为 `false`，下一步才会改变。每次先在内存中清空并完成整个画面，最后调用一次 `oled_refresh()`。刷屏时会比较新旧帧缓存，只把有变化的页送到 OLED。

**验收**：三张表情大约每秒换一张，串口的 `face` 在 `0 → 1 → 2 → 0` 循环。

## 第 4 步：按 BOOT 暂停和继续

![第 4 步预期画面：暂停在眨眼时，表情下方显示 PAUSED](./assets/16-i2c-oled/step-04-pause.svg)

加入一个 `paused` 状态。每轮循环查看 BOOT，电平保持约 25 ms 后才接受变化，并且只在确认按下时返回一次事件。这里复用[第 03 课的消抖思路](./03-dnesp32s3-boot-key-control-led.md)。

```c
if (step >= STEP_BUTTON && boot_pressed(&button, now_us)) {
    demo.paused = !demo.paused;
    next_face_us = now_us + SECOND_US;
    next_ball_us = now_us + BALL_INTERVAL_US;
    report = true;
}
```

重新设换帧期限，继续播放后会先把当前表情保留一个正常周期。最后一步的小球也用同一个暂停状态。

**验收**：短按一次，当前表情停住并显示 `PAUSED`。再按一次，显示 `RUNNING` 并继续。长按一次只切换一次。

## 第 5 步：做桌面时钟

![第 5 步预期画面：上方时钟显示 08:00:42，下方表情仍暂停](./assets/16-i2c-oled/step-05-clock.svg)

在 `CLOCK_START_SECONDS` 手动给一个起点，默认从 `08:00:00` 开始。每轮用实际经过的微秒数计算当前时间。即使一次 I²C 刷新多花了几十毫秒，下次还是按真实经过的时间算。

```c
unsigned clock_seconds = (CLOCK_START_SECONDS + (now_us - started_us) / SECOND_US)
                         % DAY_SECONDS;
```

`clock_text()` 把秒数拆成时、分、秒，再用 `oled_text_scaled(32, 8, 2, text)` 把原来的数字字模放大两倍。时钟每次上电都从手设值开始，自动校时可以留到联网课程。

**验收**：观察 `08:00:00 → 08:00:01`。按 BOOT 暂停表情，时钟仍然继续走。

## 第 6 步：让小球碰壁反弹

![第 6 步预期画面：时钟下方的小球先后到达左右边缘](./assets/16-i2c-oled/step-06-ball.svg)

画一个 `5×5` 的小球，固定在屏幕底部。每隔约 `200 ms`，把它的横坐标加上速度。小球左上角最多只能到 `128 - 5 = 123`，到达边缘时夹回这个位置，并把速度反号：

```c
const int right_edge = OLED_WIDTH - BALL_SIZE;
demo->ball_x += demo->ball_dx;
if (demo->ball_x >= right_edge) {
    demo->ball_x = right_edge;
    demo->ball_dx = -demo->ball_dx;
} else if (demo->ball_x <= 0) {
    demo->ball_x = 0;
    demo->ball_dx = -demo->ball_dx;
}
```

轮播每秒换一幅图，小球每约 200 ms 移动一次，时钟按经过的时间换算。三个更新条件在同一次循环里分别检查，发生变化时合成一张画面再刷新。

**验收**：小球到左右边缘都能掉头，屏幕上没有留下一串旧位置的亮点。按 BOOT 后，小球和表情同时停住，数字时钟还在走。串口每秒打印的 `ball_x` 可辅助判断是否在移动。

**小练习**：新增 `ball_y` 和 `ball_dy`，把竖直活动范围限制在屏幕下方的空白区域，让小球在这片区域斜着反弹。

## 完整工程与排查

- [`main/main.c`](https://github.com/Rainboylvx/esp32-learning-code/blob/main/examples/16-i2c-oled/main/main.c) 放六步的画面、消抖和计时。
- [`components/BSP/OLED/oled.c`](https://github.com/Rainboylvx/esp32-learning-code/blob/main/examples/16-i2c-oled/components/BSP/OLED/oled.c) 放 SSD1306 初始化、字模和按页刷新。首帧发送 8 页，后续只发送变化页。
- 串口出现 `initialize SSD1306 at 0x3c` 和后续错误时，先核对供电、SDA/SCL、上拉、地址与模块类型。本例按 `0x3C` 的 SSD1306 配置。

### 屏幕全黑：先扫总线，别猜

`initialize SSD1306 at 0x3c` 报错时，先看串口开头是否打印了 `SDA=5 SCL=4`，再核对接线。若仍有疑问，可以用 `i2c_master_probe()` 扫描，确认设备在哪对引脚和哪个地址应答：

```c
static void scan_pair(int scl, int sda)
{
    i2c_master_bus_handle_t bus = NULL;
    i2c_master_bus_config_t c = {
        .i2c_port = 1, .sda_io_num = sda, .scl_io_num = scl,
        .clk_source = I2C_CLK_SRC_DEFAULT, .glitch_ignore_cnt = 7,
        .flags.enable_internal_pullup = true,
    };
    if (i2c_new_master_bus(&c, &bus) != ESP_OK) return;
    for (uint8_t a = 0x08; a < 0x78; ++a) {
        if (i2c_master_probe(bus, a, 20) == ESP_OK) {
            ESP_LOGW("scan", "SCL=%d SDA=%d -> 0x%02x", scl, sda, a);
        }
    }
    i2c_del_master_bus(bus);
}
```

改接 `P1` 之前的实板排查记录，当时四针模块接在 `P2` 的 `SCL/SDA` 孔：

```text
SCL=4  SDA=5  -> 无应答        ← 当时线没接到这对 GPIO
SCL=38 SDA=39 -> 0x3c          ← 实际插在座子的 SCL/SDA 孔（摄像头 SCCB）
SCL=42 SDA=41 -> 0x10 0x12 0x1e 0x20 0x50   ← 板载 I²C0：AP3216C、QMA6100P、XL9555、24C02
```

测空闲电平也能辅助定位。若模块已通电且上拉正常，SDA 和 SCL 通常为高电平；量到低电平时检查供电、上拉、接错脚或总线被拉低的情况。板载上拉也可能让没有接模块的引脚读到高电平，最终以 I²C 地址应答为准。

当时用 `P2` 的 `GPIO38/39` 烧录第 1 步后的日志：

```text
I (260) oled_demo: step=1 module=four-pin I2C1 SDA=39 SCL=38 address=0x3c
I (468) oled_demo: first frame sent to SSD1306
```
- 屏幕一直只有 `HELLO` 时，查看串口的 `step=...`。如果还是 `1`，保存 `menuconfig` 后重新烧录。
- 短按 BOOT 没变化时，确认已经到第 4 步或以后，并让按压跨过消抖窗口。启动时按住 BOOT 会影响 ESP32-S3 的启动模式。

## 验证记录

- 用 ESP-IDF v5.5.4 构建 ESP32-S3 固件。用主机模拟检查六步的像素、按键暂停与恢复、时钟、小球边界和 I²C 页刷新。
- 2026-12-10，用 `P1` 的 `GPIO4/5` 和 `VOUT1` 的 `3.3V/GND` 接四针 SSD1306，将第 6 步烧入 DNESP32S3。串口确认首帧写入成功，时钟继续走，表情编号循环，小球横坐标到右侧后开始减小。
- 本文屏幕图是帧缓存预览。屏上画面和按 BOOT 的效果由读者实板核对。

```text
I (260) oled_demo: step=6 module=four-pin I2C1 SDA=5 SCL=4 address=0x3c
I (469) oled_demo: first frame sent to SSD1306
I (6388) oled_demo: step=6 clock=08:00:06 face=2 paused=0 ball_x=116
I (7397) oled_demo: step=6 clock=08:00:07 face=0 paused=0 ball_x=111
```

参考资料：[ESP-IDF I²C 文档](https://docs.espressif.com/projects/esp-idf/en/v5.5.4/esp32s3/api-reference/peripherals/i2c.html)、《DNESP32S3 使用指南（IDF 版）》第 21 章。

[返回课程目录](./_index.md)。
