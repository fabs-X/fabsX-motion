# 《尚未抵达》V6 · 内心安静，行动坚定

180 秒，1920 × 1080，60 fps。全片无旁白，主字幕直接合成进画面。开头和片尾呈现同一条消息。20%、80%、21% 为故事中的示意刻度，不是调查数据。山水段引文出自《道德经》第二十六章。

## 生成视频

在仓库根目录准备 Node.js 22.13+、Chrome（WebGL 2）、Python 3.11+、FFmpeg、ffprobe，安装 Noto Serif CJK、Noto Sans CJK、Bodoni Moda 和 DM Mono。Windows 若使用其他 Chromium 路径，可以在 PowerShell 设置 $env:CHROME_PATH 指向浏览器程序。

~~~sh
npm ci
cd film
npm ci
python -m pip install -r requirements.txt
cd v6
node build.mjs
node test.mjs
~~~

首次构建会渲染双轨装置的透明图层，再逐段生成视频、双声道音乐与八个章节。输出为 out/fabsX_尚未抵达.mp4 和 out/fabsX_尚未抵达.srt。字幕文件只含 40 句主字幕，消息、表盘和引文已在图形里。成片已带字，播放时不用再加载字幕。

## 无期号角标

片头与片尾统一使用 x 的绝对值的双轨 Logo。画面只保留作品名和章节名。工程版本、渲染分段和时间码仅供制作使用。

- 在其他作品中复用时，从 components/orbit.mjs 导入 orbit。使用 orbit(ctx, t, x, y, width)，t 为全片秒数，x 和 y 为中心坐标，width 为标志宽度。1080p 样片采用 (140, 74) 和 80 像素。传入第六个参数 {intro:false} 可跳过展开动画。
- 在本目录运行 node export-orbit.mjs 可生成 out/fabsX_Orbit_Loop.mov，适用于支持透明通道的剪辑软件。它只包含光点绕行，8 秒无缝循环，512 × 512，60 fps，ProRes 4444，无音轨。
- 已更新角标的分段单独缓存在 out/orbit/。修改角标后需重新渲染这些分段。

## 各段修改

| 秒数 | 文件 | 内容 |
|---|---|---|
| 0–30 | start.mjs、shared.mjs | 消息、从句号长出的三年时间线、亮起的城市 |
| 30–42 | tracks.mjs、instrument.ts | 想象中的成功跑在现实前面 |
| 42–66 | balance.mjs | 续约风险、事实与期待的天平 |
| 66–94 | time.mjs | 九十天、消散的未来 |
| 94–138 | return.mjs | 机会循环、镜面棋子、列车经过的下午 |
| 138–160 | water.mjs | 山水、静与自问 |
| 160–180 | tracks.mjs | 消息再现、从 20% 到 21% |

文案和时码在 words.mjs，音乐和音效在 music.py。预览示例为 node balance.mjs preview 45 58，修改后可用 node balance.mjs 42 66 out/orbit/042.mp4 单独重渲染，再运行 node build.mjs。程序复用已存在的分段。修改音乐时，先执行 python music.py。修改三维装置时，先移走 out/plates 和两段轨道缓存。test.mjs 需使用已渲染的轨道图层，检查字幕时序、阅读速度和 20 个时间点的画面可复现性。

V6 与 V5 共用绘图工具、透视胶片和窗外列车。根目录的网页仍用于 15 秒双轨原型预览。完整 V6 使用离线渲染。
