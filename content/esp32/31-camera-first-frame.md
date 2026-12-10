---
title: "摄像头：采集第一帧图像"
date: 2026-12-10
draft: true
toc: true
weight: 31
tags: ["ESP32-S3", "ESP-IDF", "摄像头", "阶段4"]
---

在摄像头前放一张写着 `HELLO CAMERA` 的纸。先让 DNESP32S3 在串口报出传感器型号，再采集一帧，最后在电脑上打开照片，看看能不能读清纸上的字。本课对应《DNESP32S3 使用指南（IDF 版）》第 35 章。

配套工程包含板级初始化、取帧程序和串口导出脚本。[examples/31-camera-first-frame](https://github.com/Rainboylvx/esp32-learning-code/tree/main/examples/31-camera-first-frame)

> [!INFO] 实板结果
> DNESP32S3 使用 ESP-IDF v5.5.4 和 `esp32-camera` v2.1.3。P2 上的模块读到 `PID=0x5640`，识别为 OV5640。连续采集的 320×240 JPEG 帧通过标记检查，两张导出的照片均在电脑上解码成功。

## 上板前先核对 P2

`开发板原理图.pdf` 第 2 页左上角的 `CAMERA` 区块就是 `P2`，第 4 页是 PCB 正面位置图。先断开开发板电源，确认模块是与 P2 针脚匹配的 `2×9` DVP 模块，对照两边的 1 脚标记再插接。

> [!IMPORTANT] 先拔下第 16 课的 OLED
> OLED 的 `SCL/SDA` 接在 `P1` 的 `GPIO4/5`，这两个 GPIO 同时连到 `P2` 的摄像头 `D0/D1`。首测时断电拔下 OLED，再接摄像头。P2 自己标的 `SCL/SDA` 是另一组线，对应 `GPIO38/39`。

- **SCCB 控制线**：`SCL → GPIO38`，`SDA → GPIO39`。用来读芯片 ID、设置分辨率和输出格式。
- **DVP 数据线**：`D0` 到 `D7` 依次对应 `GPIO4、5、6、7、15、16、17、18`。`PCLK → GPIO45` 提供采样节拍，`HREF → GPIO48` 指示一行的有效数据，`VSYNC → GPIO47` 用于区分帧。
- **复位与待机**：原理图第 3 页的 `XL9555` 控制 `PWDN`（`IO0_4`，高有效）和 `RESET`（`IO0_5`，低有效）。ESP32-S3 通过板载 I²C0 访问扩展器，`SDA → GPIO41`，`SCL → GPIO42`，7 位地址为 `0x20`。[第 14 课 · XL9555](./14-i2c-xl9555.md)
- **供电与时钟**：P2 提供 `3.3 V` 和 `GND`。该插座没有引出 `XCLK`，教材中的正点原子 OV5640 模块用板载 24 MHz 有源晶振。手上模块若需外部 `XCLK`，要先核对模块规格和连接方式。

```text
ESP32-S3 ── SCCB 读写寄存器 ─────────→ 摄像头
ESP32-S3 ←─ DVP 图像数据和同步信号 ──── 摄像头
```

控制通道通了，可以读出芯片型号。图像通道也通了，才能收到一帧。首测把这两个结果分别记下来，遇到问题时就知道该查哪组线。

## 第 1 步：让串口报出传感器型号

在 `app_main()` 里先初始化 XL9555，将 `PWDN` 拉低，让传感器退出待机。然后把 `RESET` 拉低、等待、再拉高，等模块启动后调用 `esp_camera_init()`。对 `camera_config_t`，把 `pin_pwdn` 和 `pin_reset` 设为 `-1`，因为两根线由扩展器控制。使用模块自带时钟时，`pin_xclk` 也设为 `-1`。

模块丝印同时印了 `OV2640` 和 `OV5640`，实际装的是哪颗，读传感器的 `PID` 就能确认：

- `0x26` 对应 `OV2640`。
- `0x5640` 对应 `OV5640`。

**验收**：串口出现组件的 `Detected OV2640 camera` 或 `Detected OV5640 camera`，且 `esp_camera_init()` 返回 `ESP_OK`。如果只看到了识别日志，还要检查后续初始化结果。

## 第 2 步：拿到一帧 JPEG，再归还缓冲区

上一步初始化时先选 `PIXFORMAT_JPEG`、`FRAMESIZE_QVGA`（320×240）、`CAMERA_FB_IN_PSRAM`、`fb_count = 1`，并启用开发板的 PSRAM。QVGA 的 RGB565 原始帧固定占 `320 × 240 × 2 = 153600` 字节（150 KiB）。JPEG 由传感器压缩，字节数随画面内容和质量设置变化，实际长度从 `fb->len` 读取。

应用先验证一次取帧和归还流程。下面的函数在摄像头初始化成功后调用。

```c
#include <stdbool.h>
#include "esp_camera.h"
#include "esp_log.h"

static bool capture_one(void)
{
    camera_fb_t *fb = esp_camera_fb_get();
    if (fb == NULL) {
        ESP_LOGE("camera", "frame capture failed");
        return false;
    }

    const bool jpeg = fb->format == PIXFORMAT_JPEG && fb->len >= 4 &&
                      fb->buf[0] == 0xFF && fb->buf[1] == 0xD8 &&
                      fb->buf[fb->len - 2] == 0xFF && fb->buf[fb->len - 1] == 0xD9;

    ESP_LOGI("camera", "frame %zux%zu, %zu bytes, JPEG markers %s",
             fb->width, fb->height, fb->len, jpeg ? "OK" : "invalid");

    esp_camera_fb_return(fb);
    return jpeg;
}
```

**验收**：串口输出 `frame 320x240, … bytes, JPEG markers OK`。慢速重复取帧，确认每次拿到的缓冲区都能归还，下一次仍能取得一帧。JPEG 起止标记只是快速检查，下一步用解码确认内容。

## 第 3 步：在电脑上打开第一张照片

工程使用 ESP32-S3 原生 USB Serial/JTAG，本机的端口是 `/dev/ttyACM0`。从代码仓库根目录进入工程，用本机的 ESP-IDF v5.5.4 环境烧录并打开串口。

```sh
cd examples/31-camera-first-frame
source "$HOME/.espressif/tools/activate_idf_v5.5.4.sh"
export PATH="$IDF_PATH/tools:$PATH"
idf.py -p /dev/ttyACM0 flash monitor
```

看到 `camera ready` 和连续的 `frame` 日志后，按 `Ctrl+]` 退出监视，再运行脚本拍照。

```sh
python capture.py /dev/ttyACM0 first-frame.jpg
```

脚本发送 `p`，开发板把一帧转成以 `JPEG_BASE64` 开头的文本，再归还帧缓冲。脚本根据这个前缀识别图片，核对 `fb->len` 对应的字节数，然后把解码后的原始 JPEG 保存到文件。

**验收**：打开 320×240 的 `first-frame.jpg`，看看能否看清 `HELLO CAMERA`。移走纸片，把第二次输出改名为 `second-frame.jpg`，对照两张照片确认画面变化。

## 本次实板日志

```text
I (97) esp_psram: Found 8MB PSRAM device
I (934) camera: Detected OV5640 camera
I (934) camera: Detected camera at address=0x3c
I (1654) first_frame: camera ready, PID=0x5640
I (1754) first_frame: frame 320x240, 4530 bytes, JPEG markers OK
I (2764) first_frame: frame 320x240, 4381 bytes, JPEG markers OK
```

串口脚本另外保存了两帧，文件分别为 4518 和 4515 字节。两张图片都能完整解码，尺寸都是 320×240。

## ESP 函数

这些接口来自乐鑫的 `esp32-camera` 组件，声明在 `esp_camera.h`。

- `esp_camera_init(&config)` 根据板级引脚和图像配置探测传感器、初始化采集并分配帧缓冲。成功返回 `ESP_OK`。
- `esp_camera_sensor_get()` 在初始化后取得 `sensor_t *`。取到有效指针后可用 `sensor->id.PID` 打印传感器 ID。
- `esp_camera_fb_get()` 向驱动借一帧，失败返回 `NULL`。用 `fb->width`、`fb->height`、`fb->format` 和 `fb->len` 读取帧信息。
- `esp_camera_fb_return(fb)` 把借到的帧交还给驱动。归还后要停止访问 `fb` 和 `fb->buf`，需要保留图像时先导出或复制。

## 首测时怎么排查

- **找不到传感器**：先看 P2 的方向、模块供电和时钟，再检查 XL9555 能否释放 `PWDN/RESET`，最后查 `SCL/SDA`。
- **认出了型号但取帧超时**：检查 `PCLK`、`VSYNC`、`HREF` 和 `D0–D7`，并确认 `P1 IO4/IO5` 已从 OLED 断开。
- **取到了帧但打不开文件**：先比对文件大小和 `fb->len`，再检查 JPEG 起止标记和串口导出是否混入日志。

下一课把同样的 JPEG 帧在板上解码，再刷到 SPI 屏。[第 31-01 课 · OV5640 实时预览](./31-01-camera-spi-preview.md)

参考资料：[乐鑫 esp32-camera 组件](https://github.com/espressif/esp32-camera)、[传感器 PID 定义](https://github.com/espressif/esp32-camera/blob/v2.1.3/driver/include/sensor.h)。
