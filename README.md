# 帅大谦 · 李诚谦

个人主页与项目档案。使用原生 HTML、CSS 和 JavaScript，字体和插画都随站点提供。GitHub Pages 可以直接托管仓库根目录，无需安装依赖或执行构建。

![桌面首屏](docs/preview/paper-cover.jpg)

[桌面完整页面](docs/preview/paper-home.jpg) · [手机完整页面](docs/preview/paper-mobile.jpg) · [插画素材与生成提示词](docs/illustrations.md)

## 本地预览

在仓库根目录运行以下命令，然后打开 [本地预览](http://127.0.0.1:8174/)。

```powershell
python -m http.server 8174 --bind 127.0.0.1
```

## 页面

| 页面 | 内容 |
| --- | --- |
| `index.html` | 点击头像换气泡，点击英文签名进入关于页。四张插画分别通向项目、科研、文章和生活。时间线上的学校可以打开教育详情，实习单位可以跳到对应经历。 |
| `work.html` | 快手和神州数码两段实习及五个项目 |
| `projects.html`、`project.html?id=kwai` | 分类筛选、桌面悬停预览、项目正文和下一个项目 |
| `research.html` | 学校、院系、论文、专利、RL4EQ 与课程 |
| `writing.html`、`article.html?id=first-blog` | 博客列表、草稿状态和正文。旧地址 `notes.html` 自动跳转。 |
| `hobbies.html` | 摄影、音乐、阅读、健身和影像墙说明 |
| `about.html` | 个人照片、教育、技能、荣誉、文章与联系入口 |
| `404.html` | 带返回首页链接的错误页，使用根目录资源路径 |

## 内容维护

主要数据集中在 [content.js](assets/js/content.js)，各栏目开头的导语在对应 HTML 中。共用交互见 [app.js](assets/js/app.js)，样式见 [site.css](assets/css/site.css)。

- `meta` 保存名字、简介、邮箱、电话、GitHub 和版本号。更改首页标题或分享信息时，同时检查 `index.html` 里的元数据和结构化信息。
- `hero` 和 `mascot.phrases` 控制首页问候、署名、学校说明与点击头像时说的话。首页的图像是 `assets/img/portrait-sticker.webp`，关于页的图像是 `assets/img/avatar.png`。
- `nav` 保存导航地址。首页 `cards` 用同一个栏目 ID 匹配链接与插画。
- `education` 按时间正序排列。`experience` 按时间倒序排列，`project` 字段与对应的 `projects[].id` 一致。保留旧项目 ID 可以让已有链接继续工作。
- `articles` 中的 `body` 是正文段落数组。数组为空时，列表只展示写作计划或草稿。首篇博客已收录，其余三篇仍待完成。
- `hobbies` 中的摄影、音乐和阅读沿用旧版示例，影像墙尚无个人作品。后续可直接替换为真实内容。
- 联系面板沿用原站公开的电话、邮箱和 GitHub。`socials` 中标记为 `placeholder` 的条目不显示。要恢复微信入口，先更换二维码，再去掉占位标记。其他平台也需先配置有效网址。
- 每次发布时让 `meta.version` 和 [release.json](release.json) 一致。首页检测到版本不同时会提示刷新。
- 本地记录最近 80 条交互事件，默认的 `analytics.endpoint` 为空，不向外部服务上报。

## 资源和交互

- 中文标题使用 Noto Sans SC Black 子集，英文手写体为 Caveat，时间和编号使用 IBM Plex Mono。未收录的中文字符由系统字体显示。
- 插画为一张带透明通道的 WebP 图集。项目详情仍使用原有 SVG 封面。如需重新生成，可编辑并运行 `node tools/gen-covers.mjs`。
- 小屏会折叠主导航，手机首页的卡片按两列展示。键盘可操作导航、筛选和弹窗，Esc 可关闭弹窗。系统选择减少动态效果时停止装饰动画。
- `docs/preview/paper-*.jpg` 是新版截图，其他截图和旧版分析文档仅作历史参考。
