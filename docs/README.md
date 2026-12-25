# fabsX Motion Studio · x 的绝对值

Creative Coding & Knowledge Visualization Studio

**[《尚未抵达》V6 最新版](../film/v6/README.md)** · 180 秒 · 8 个章节 · 从提前庆祝到平静行动。

**[《尚未抵达》V5 全片源码与渲染说明](../film/README.md)** · 180 秒 · 6 个章节 · 含配乐与参考文献。

## V4.2 · 开场预览

首个测试场景《尚未抵达》用两条机械刻度展示想象与行动的落差。15 秒，1920 × 1080，60 fps，合成器配乐与机械节拍，无旁白。此版本独立实现，未导入 V3 素材。

## 在 Windows 预览

安装 Node.js 22.13 或 24、Chrome。下载仓库 ZIP 并解压，在含 package.json 的目录打开 PowerShell。

~~~powershell
npm ci
npm run dev
~~~

打开终端显示的 Local 地址。点击播放开启声音，拖动滑块定位，−1 和 +1 逐帧检查。实时帧率取决于设备。中文优先使用 Noto Serif CJK SC 或宋体。

## 导出与验证

安装带 libx264 和 AAC 的 FFmpeg，并确保 ffmpeg -version 可运行。默认调用本机 Chrome。其他 Chromium 浏览器可用环境变量 CHROME_PATH 指定可执行文件。

~~~powershell
npm test
npm run build
npm run render -- 60
npm run render
~~~

前两条执行测试和构建。第三条试导出前 60 帧，第四条导出全部 900 帧。结果在 exports/，文件名附时间戳。导出逐帧采集 JPEG 后编码，临时文件自动清理。请预留 1 GB 空间。浏览器需支持 WebGL 2。

## 修改下一期

- engine/clock.mjs 控制帧率、帧数、节拍和音频采样。预览与导出共享同一份合成逻辑。
- components/rail.ts 实现 Three.js 机械轨道、环境反射和镜头运动。输入绝对秒数，支持逆向跳转。
- projects/X002-not-yet-arrived/scene.ts 合成字幕与画面。复制目录并修改 main.ts 的导入即可替换作品。
- main.ts 负责播放、暂停和逐帧定位。更改总帧数时同步调整 index.html 的滑块上限和 main.ts 的帧号提示。
- render.mjs 启动本地 Vite，通过 Playwright 抓帧并调用 FFmpeg。

当前为基础工程。尚未实现景深、运动模糊、外部音乐自动分析和通用图表库。

## V4.1 · 双轨镜头

![六帧预览](../preview.jpg)

首帧从黄铜滑块特写开始，4.30 秒开始加速，7.54 秒撞击落锁，8.64 秒拉远，11.83 秒揭示行动进度。刻度音由引擎反查滑块位移曲线生成。修改运动时同时检查声音位置和锁定后的回弹。
