---
title: "OV5640 实时预览：把摄像头画面显示在 SPI 屏上"
date: 2026-12-10
draft: true
toc: true
weight: 31
tags: ["ESP32-S3", "ESP-IDF", "摄像头", "SPI LCD", "阶段4"]
---

上一课把 OV5640 拍到的 JPEG 保存到电脑。这一次把一块 `240×320` 的 SPI 屏横过来，正好对应摄像头的 `320×240` 画面。上电先看红、绿、蓝三种全屏颜色，再把手伸到镜头前，观察画面能否跟着动。[第 31 课 · 采集第一帧图像](./31-camera-first-frame.md)

配套工程在代码仓库的 `examples/31-01-camera-spi-preview`。实测使用 DNESP32S3、OV5640 和 ESP-IDF v5.5.4，串口记录到 SPI 发送约 4 帧/秒。屏幕颜色和预览效果留给现场验收。[esp32-learning-code](https://github.com/Rainboylvx/esp32-learning-code)

## 摄像头接 P2，屏幕接 U2

保留 P2 上已识别的 OV5640。断电后再接屏幕。如果第 16 课的 OLED 还接在 `P1 IO4/IO5`，先拔掉。摄像头的 `D0/D1` 使用同一对 GPIO。

下面的箭头从屏幕引脚指向开发板丝印。`U2` 是板左侧的 `SPI LCD` 排针，在 `开发板原理图.pdf` 第 2 页可查电路，第 4 页可查位置。

- `GND` → `VOUT1 GND`，`3V3` → `VOUT1 3.3V`。
- `SCLK` → `U2 SCK`（GPIO12），`SDA/MOSI` → `U2 SDA`（GPIO11）。屏幕引脚上的 `SDA` 在这里承载 SPI 的发送数据。
- `CS` → `U2 CS`（GPIO21），`RESET` → `U2 RST`（XL9555 的 `IO1_2`）。
- `DC` → `U2 WR`。用跳帽短接 `P5` 第 4、6 脚，即 `IO_SEL` 和 `LCD_DC`，把 GPIO40 接到 `WR`。
- `BLK` 按屏幕模块的背光规格接线。若模块明确标注为 3.3 V 高电平使能，可接 `VOUT1 3.3V`。

## 一帧是怎么到屏幕上的

```text
OV5640 ── DVP ──→ JPEG 帧 ── 解码 ──→ RGB565 整帧 ── 每 16 行一次 SPI DMA ──→ LCD
                        摄像头帧缓冲            PSRAM               片内 DMA 缓冲
```

摄像头输出的是压缩后的 JPEG，每帧大小随画面变化。LCD 要接收逐像素的颜色。RGB565 用 2 字节表示一个像素，因此本例的一帧解码后固定占 `320 × 240 × 2 = 153600` 字节（150 KiB）。

## 第 1 步：先让屏幕显示红、绿、蓝

`spi_lcd_bus_init()` 建立 `SPI2` 总线，时钟先设为 10 MHz。`spi_lcd_select_panel()` 通过 XL9555 拉低再释放屏幕复位脚，初始化控制器并交换面板的横纵轴。接着 `spi_lcd_test_colors()` 依次填充红 `0xF800`、绿 `0x07E0`、蓝 `0x001F`，每种颜色停约 850 ms。

程序默认用 ST7789 配置。屏幕尺寸和引脚能确定接线方式，控制器型号要看模块规格或通过实际显示验证。程序进入预览循环后，按住 **BOOT** 约半秒再松开，就会在 ST7789 和 ILI9341 两种配置间切换，并重新播放三色测试。

**验收**　看屏幕能否依次显示三种颜色，整屏有没有白边或缺行。背光亮起后仍是白屏时，这一步可以集中检查屏幕接线和驱动配置。[第 17 课 · SPI LCD](./17-spi-lcd.md)

## 第 2 步：把一帧 JPEG 解码为 RGB565

从驱动借到 `camera_fb_t` 后，用 `fb->buf` 和 `fb->len` 作为解码输入，结果写进预先分配在 PSRAM 上的整帧缓冲。`JPEG_IMAGE_SCALE_0` 保留原分辨率，`JPEG_IMAGE_FORMAT_RGB565` 指定输出格式。`swap_color_bytes = 1` 让每个 16 位像素按高字节、低字节排列，例如 `0xF800` 在 SPI 线上发送 `F8 00`。

解码函数返回后归还摄像头的帧缓冲，之后显示只读取自己的 RGB565 缓冲。解码失败或尺寸与屏幕窗口不符时，跳过这一帧。

**验收**　串口应先出现 `Detected OV5640 camera`，成功解码后才会进入一帧的 SPI 传输。若连续出现 `camera frame skipped`，先检查采集和解码。

## 第 3 步：每 16 行刷一次屏

一批像素占 `320 × 16 × 2 = 10240` 字节，放在片内 DMA 缓冲。`esp_lcd_panel_draw_bitmap()` 提交这一批像素，DMA 结束时的回调释放信号量，应用才覆写这块缓冲并发送下一批。`240 ÷ 16 = 15` 批结束后，程序计为一帧。

```c
for (int y = 0; y < LCD_HEIGHT; y += LCD_DMA_ROWS) {
    memcpy(s_dma_pixels, rgb565 + y * LCD_WIDTH * 2, LCD_DMA_BYTES);
    ESP_RETURN_ON_ERROR(push_rows(y), TAG, "write LCD frame");
}
```

`push_rows()` 提交的窗口从 `(0, y)` 到 `(320, y + 16)`，右边界和下边界不包含在内。它等待传输完成后才返回，因此循环可以安全地复用同一块 DMA 缓冲。

**验收**　挡住镜头再移开，检查屏幕是否随之变暗和恢复。串口帧率只统计完整送出 15 批像素的帧。

## 代码框架

`main/main.c` 管采集、解码和循环，`main/spi_lcd.c` 管 SPI、面板初始化和 DMA。下面保留主流程，完整工程还处理 BOOT 切换和帧率统计。

```c
void app_main(void)
{
    ESP_ERROR_CHECK(spi_lcd_bus_init());
    ESP_ERROR_CHECK(spi_lcd_select_panel(false));  // 默认 ST7789
    ESP_ERROR_CHECK(spi_lcd_test_colors());

    ESP_ERROR_CHECK(camera_board_prepare());
    ESP_ERROR_CHECK(esp_camera_init(&dnesp32s3_camera_config));
    uint8_t *pixels = heap_caps_malloc(LCD_FRAME_BYTES,
                                      MALLOC_CAP_SPIRAM | MALLOC_CAP_8BIT);
    if (pixels == NULL) {
        return;
    }

    while (true) {
        if (decode_frame(pixels) == ESP_OK) {
            ESP_ERROR_CHECK(spi_lcd_show_frame(pixels));
        } else {
            vTaskDelay(pdMS_TO_TICKS(40));
        }
    }
}
```

## ESP 函数

- `spi_bus_initialize(SPI2_HOST, &bus, SPI_DMA_CH_AUTO)` 配置时钟、MOSI 和最大传输尺寸，并为 SPI 分配 DMA 通道。
- `esp_lcd_new_panel_io_spi()` 把 SPI 总线、`CS`、`DC` 和时钟频率交给 LCD 驱动，建立命令与像素的发送接口。
- `esp_camera_fb_get()` 借出一帧摄像头数据。对返回的有效指针，解码后调用 `esp_camera_fb_return(fb)` 归还。
- `esp_jpeg_decode(&decode, &info)` 从输入缓冲读 JPEG，将像素写入调用者给出的 RGB565 缓冲，并返回解码后的尺寸。
- `esp_lcd_panel_draw_bitmap()` 提交一个显示窗口的像素。用 `esp_lcd_panel_io_register_event_callbacks()` 注册 SPI 像素传输完成回调，等回调通知后复用缓冲。

## 烧录与实测

从 `esp32-learning-code` 仓库根目录进入工程。本机通过原生 USB Serial/JTAG 使用 `/dev/ttyACM0`。

```sh
cd examples/31-01-camera-spi-preview
source "$HOME/.espressif/tools/activate_idf_v5.5.4.sh"
export PATH="$IDF_PATH/tools:$PATH"
idf.py -p /dev/ttyACM0 flash
idf.py -p /dev/ttyACM0 monitor
```

USB 重连后若出现 `Permission denied`，可用 `sudo setfacl -m "u:$(id -u):rw" /dev/ttyACM0` 恢复本机当前用户的临时串口权限，再执行烧录。

```text
I (1123) spi_lcd: ST7789 configured, 320x240, SPI 10000000 Hz
I (4133) spi_lcd: red, green and blue test frames sent
I (4203) camera: Detected OV5640 camera
I (6953) camera_preview: 8 RGB565 frames sent to LCD, 3.9 fps
I (9113) camera_preview: 9 RGB565 frames sent to LCD, 4.2 fps
```

以 10 MHz 计算，一帧纯像素数据在 SPI 线上至少要 `153600 × 8 ÷ 10000000 ≈ 123 ms`，理想上限约 8 帧/秒。整条流程还要等摄像头取帧、解码 JPEG、搬运像素和发送窗口命令。本次稳定在约 4 帧/秒，这个数字对应程序完成的 SPI 帧传输。

## 白屏或颜色异常时怎么查

- **串口一直有帧率，屏幕仍白屏**　先查 `U2 RST/CS`，以及 `DC → U2 WR` 和 `P5 IO_SEL ↔ LCD_DC` 跳帽。再用 BOOT 试另一种面板配置。SPI 发送完成只说明主机完成了传输，屏幕效果要看实物。
- **三色正常，几秒后仍停在蓝屏**　最后一张纯色是蓝色。查串口有没有 `Detected OV5640 camera` 与后续帧率，再检查 P2 和 OLED 是否占用了 `GPIO4/5`。
- **有画面，但红蓝互换或方向不对**　先用纯色检查面板的 `RGB/BGR` 顺序，颜色都不对时再查像素字节顺序。方向用 `esp_lcd_panel_swap_xy()` 与 `esp_lcd_panel_mirror()` 调整。
