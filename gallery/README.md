# 把小画面带走

在下表点开单页源码，点击右上角的 **Download raw file**，双击下载的 HTML 就能离线播放。每个文件都是独立的，包含画面和播放控件，不含配乐。可以暂停、拖动进度和切换倍速。

用文本编辑器打开 HTML，搜索 `function draw` 找到镜头入口。括号里的时间以秒计。原片预览和独立版的取景、时长略有差异，双轨刻度另用 Canvas 2D 简化重绘。

| 单页源码 | 可以试着改 | 原片工程 |
| --- | --- | --- |
| [窗外的列车](train/index.html) | moonX 改月亮位置 | [原镜头](../film/train.mjs) |
| [莫比乌斯胶片](ribbon/index.html) | group 的 .84 改胶片大小 | [原镜头](../film/ribbon.mjs) |
| [双轨刻度](rails/index.html) | 60 改两条轨道的最终差值 | [原镜头](../film/v6/instrument.ts) |
| [失衡的天平](balance/index.html) | balance 的起始时间 | [原镜头](../film/v6/balance.mjs) |
| [时间的刻度](clock/index.html) | calendar 里的天数增量 | [原镜头](../film/v6/time.mjs) |
| [消散的未来](dust/index.html) | 把「未 来」换成其他两个字 | [原镜头](../film/v6/time.mjs) |

[回到 X.002 画廊](../episodes/X002/)　·　[首页](../)
