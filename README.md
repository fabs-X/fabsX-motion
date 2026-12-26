# x的绝对值

用动画讲人物和人的选择。这里收录每一集的故事，也留下故事如何变成镜头的过程。

[作品目录](episodes/) · [镜头画廊](gallery/) · **[创作手记](journal/)** · [工程说明](docs/)

> 《尚未抵达》：事情做了两成，心里已经庆祝过了。兴奋过后，怎样把现实的刻度从 20% 推到 21%？ [读创作手记：多走一格 →](journal/)

## 动画精选

| [![窗外的列车](gallery/train/preview.gif)](episodes/X002/) | [![莫比乌斯胶片](gallery/ribbon/preview.gif)](episodes/X002/) |
| :--- | :--- |
| **窗外的列车** · 远山还在原地，电线杆已经过去了。 | **莫比乌斯胶片** · 把胶片拧半圈，首尾接起来。 |


### X.002　尚未抵达

方案刚得到一句肯定，你已经想好了成功那天要说什么。可再打开文档，才发现最难写的那一页还空着。

这集从那一刻讲起。窗边的电线杆一根根掠过，让人觉得列车走得很快。抬头看远山，它还在几乎相同的位置。把这两种速度放进同一个镜头，是想问一句：兴奋劲过去之后，手头那件事，到底推进了多少？

<table>
<tr><td width="50%"><img src="gallery/rails/preview.gif" alt="双轨刻度动画" width="100%"><br><b>双轨刻度</b> · 事情做了两成，期待已经跑到八成。</td>
<td width="50%"><img src="gallery/balance/preview.gif" alt="失衡的天平动画" width="100%"><br><b>失衡的天平</b> · 一句好评，在判断里占了多大分量？</td></tr>
<tr><td><img src="gallery/clock/preview.gif" alt="时间的刻度动画" width="100%"><br><b>时间的刻度</b> · 从第一天数到第九十天。</td>
<td><img src="gallery/dust/preview.gif" alt="消散的未来动画" width="100%"><br><b>消散的未来</b> · 兴奋退去，想象中的结果也渐渐散开。</td></tr>
</table>

[进入分集，查看全部六个镜头 →](episodes/X002/)

---

### X.001　文在寅的42年

1975 年，文在寅因参加学生运动被捕。2017 年，他当选韩国总统。把两个年份写在一起，只差一行字。把中间的 42 年展开，才看得见那些改变人生方向的时刻。

[沿时间线读《文在寅的42年》 →](episodes/X001/)

### X.000　从原点开始

为什么叫「x的绝对值」？在数轴上，|x| 表示一个点离原点有多远。序章从这个简单的图形出发，介绍这个账号关心的四件事：技术带来什么变化，先行者怎样选择，生意为何兴衰，以及我们自己能走多远。

[读账号序章 →](episodes/X000/)

<details>
<summary>制作资料</summary>

[创作手记](journal/) · [镜头素材](gallery/) · [工程说明](docs/) · [动画组件](components/) · [动画引擎](engine/) · [音频](Audio/)

</details>

## 仓库结构

| 位置 | 内容 |
| :--- | :--- |
| [episodes/](episodes/) | 分集目录：X.000 序章、X.001 人物时间线、X.002 作品与版本入口。 |
| [gallery/](gallery/) | 六个独立镜头的 GIF 预览与单页 HTML；下载后可离线播放。 |
| [journal/](journal/) | 《尚未抵达》的创作手记与思考。 |
| [docs/](docs/) | 预览与渲染说明，以及各版本的入口。 |
| [film/](film/) | X.002 V5 全片工程与渲染资料；v6/ 是最新全片工程。 |
| [projects/X002-not-yet-arrived/](projects/X002-not-yet-arrived/) | X.002 V4.2 的 15 秒双轨开场场景。 |
| [components/](components/) | Orbit 与轨道组件源码。 |
| [engine/](engine/) | clock.mjs 动画时钟文件。 |
| [Audio/](Audio/) | 音频文件《待我如初》。 |
| 根目录 | README.md 为首页；index.html、main.ts 为预览入口；render.mjs、test.mjs 为渲染与测试脚本；preview.jpg 为预览图；package.json、package-lock.json、tsconfig.json、.gitignore 为依赖和配置文件。 |
