# 尚未抵达 · X.002

V5 是全长 180 秒的无旁白动画。视频为 1920 × 1080、60 fps、H.264，声音为 48 kHz 立体声 AAC。字幕已合成进画面。根目录的网页用来预览和渲染 15 秒的双轨开场。余下 165 秒由本目录的离线程序输出。

## 时间轴

| 时间 | 源码 | 画面 |
|---|---|---|
| 0–15 秒 | ../projects/X002-not-yet-arrived | 想象与行动双轨 |
| 15–36 秒 | cinema.mjs | 倒计时、首映和空相册 |
| 36–75 秒 | study.mjs | 49 人分组、40 人完成两次调查、两项自评 |
| 75–102 秒 | ribbon.mjs | 用透视投影画出带半扭转的胶片环，剪开并展平 |
| 102–138 秒 | plan.mjs | 心理对照与 WOOP 四步练习 |
| 138–180 秒 | train.mjs | 录制窗外列车、回看与落版 |

## 重新导出

在根目录按说明安装环境，运行 npm run render 生成 15 秒开场。已有 V4.2 的 MP4 也可以直接用作输入。开场应当是 900 帧，视频时间基准为 1/15360。请使用 Node 22.13+、Python 3.11+、FFmpeg 和 ffprobe。使用 Noto Serif CJK、Noto Sans CJK、Bodoni Moda、DM Mono 字体。缺少字体时请先检查样帧，替代字体会影响排版。成片的渲染环境为 Linux。

从根目录进入 film，按实际路径替换最后一条命令中的开场文件名。

~~~sh
cd film
npm ci
python -m pip install -r requirements.txt
npm test
npm run render -- ../exports/X002-0000000000000.mp4
~~~

成片写入 out/fabsX_X002_V5.mp4。build.mjs 会校验每段的参数，再将六段视频无损拼接并合成原创配乐和章节。默认复用 out 中已有的分段缓存。更新某段时直接运行对应命令，再运行 npm run render 即可。

~~~sh
node cinema.mjs 15 36 out/015.mp4
node study.mjs 36 75 out/036.mp4
node ribbon.mjs 75 102 out/075.mp4
node plan.mjs 102 138 out/102.mp4
node train.mjs 138 180 out/138.mp4
~~~

只想看关键帧时，先确保 out 目录存在，再运行 node train.mjs preview 148 159。测试会在 17 个时间点检查前后跳转时同一时间的像素是否一致。

score.py 用固定随机种子合成配乐、机械声、风声及列车声。前 15 秒使用 ../engine/clock.mjs 的音轨。修改配乐后移走 out/score.wav 并重新运行 npm run render。音轨和成片仅在本地生成。

## 资料与表达范围

1. [Kappes & Oettingen (2011), Positive fantasies about idealized futures sap energy](https://www.sciencedirect.com/science/article/abs/pii/S002210311100031X)，Study 3，见第 723–724 页。49 人随机分为 23 人和 26 人，完成两次调查的分别为 17 人和 23 人。精力自评为 2.27 与 3.00（1–5 分），一周后应对日常挑战的自评为 5.74 与 6.57（1–7 分）。两项采用不同量表。影片中的数值是各组均值。片头的百分比仅用作故事比喻。
2. [WOOP 练习指南](https://woopmylife.org/en/practice)。愿望、结果、障碍、计划的列车情节是原创示例。
3. [Wang 等（2021）关于心理对照配合执行意图的元分析](https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892/)。作为背景阅读，片中没有把练习描绘为必然有效。
