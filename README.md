# 帅大谦 · 李诚谦 — 个人网站

一个「片场感」的个人网站：纸白 + 墨黑 + 发丝线，一屏一场。
先是一段可拖拽的**圆形画廊开场**（液体「进入片场」按钮，回访自动跳过），
再到 4 张模块卡、跑马灯，以及一张会歪头、会说话的贴纸人像。

内容依据 **李诚谦 2026 版简历**：北京邮电大学通信工程硕士（2027 届），
Agent 工程 / 大模型应用方向，两段实习（快手、神州数码）。

- 纯静态：HTML + CSS + 原生 JS，**无构建、无依赖**。
- 内容集中：所有文案、项目、文章、时间线都在 `assets/js/content.js`。
- 素材自制：封面为本地 SVG；首页是照片贴纸（抠图 + 白色模切边）；关于页使用旧照片（灰度 + 网点处理）；
  字体只自托管 Anton + IBM Plex Mono（OFL）。

![首页](docs/preview/home-desktop.png)

---

## 四个模块

| 模块 | 页面 | 放什么 |
| --- | --- | --- |
| 01 实习与项目 | `work.html` | 两段实习 + 五个项目入口（详情在 `project.html`，完整档案在 `projects.html`） |
| 02 学校与科研 | `research.html` | 一作论文、发明专利、RL4EQ 与课程训练 |
| 03 关于我 | `about.html` | 简介、教育、技能、荣誉、**文章**（`writing.html` / `article.html`） |
| 04 兴趣爱好 | `hobbies.html` | 摄影、音乐、阅读、跑步 + 影像墙占位 |

---

## 目录

```
shuaidaqian-site/
├── index.html              首页（片场入口 + 4 张模块卡）
├── work.html               实习与项目（实习 + 项目列表）
├── research.html           学校与科研（论文 / 专利 / 科研项目）
├── about.html              关于我（人像 + 简介 + 技能 + 荣誉 + 文章 + 时间线）
├── hobbies.html            兴趣爱好（+ 影像墙占位）
├── writing.html            博客与文章（列表 + 草稿）
├── article.html            文章详情模板（?id=first-blog）
├── projects.html           全部项目档案（筛选 + 悬停预览）
├── project.html            项目详情模板（?id=kwai / data-agent / medix / grpo / rl4eq）
├── notes.html              旧「笔记」→ 自动跳转到 writing.html
├── 404.html                GitHub Pages 404
├── release.json            版本检查（不一致时提示刷新）
├── assets/
│   ├── css/site.css        设计系统与全部样式
│   ├── js/content.js       ★ 唯一内容源
│   ├── js/app.js           渲染 + 交互（开场 / 各模块 / 文章 / 统计）
│   ├── fonts/              Anton、IBM Plex Mono（OFL）
│   └── img/                封面 SVG、portrait-sticker.webp、avatar.png、logos/、wechat-qr.svg
├── tools/gen-covers.mjs    SVG 封面生成器（可改可重跑）
└── docs/
    ├── REVERSE-ENGINEERING.md   参考站 xuyimin.com/studio 的逆向分析
    ├── GAP-ANALYSIS.md          REA 能力对照与待办
    ├── preview/                 截图
    └── source/                  原图归档（旧头像、人像抠图、旧卡通）
```

---

## 本地预览

Chrome 在 `file://` 下会拦截本地字体，建议用本地服务器看准确效果：

```powershell
cd D:\Code_Program\shuaidaqian-site
python -m http.server 8123
# 打开 http://127.0.0.1:8123
```

（当前会话已经起好一个：<http://127.0.0.1:8123>，不需要时结束对应 python 进程即可。）

---

## 内容：只改 content.js

| 区块 | 内容 |
| --- | --- |
| `meta` | 帅大谦 / 李诚谦、英文名、身份、邮箱、手机、GitHub、城市 |
| `hero` | 首页那句「你好，这里是 / 帅大谦 / 在信号与语言之间做 AI」与两个按钮 |
| `marquee` | 片头条滚动的词（`I AM LI CHENGQIAN · SIGNAL · LANGUAGE · AGENT · SYSTEM`） |
| `cards` | 4 张模块卡：实习与项目 / 学校与科研 / 关于我 / 兴趣爱好 |
| `education` / `educationDates` | 南邮本科（2019.9—2023.6）→ 北邮硕士（2024.9—2027.6） |
| `experience` | 快手（2026.07—10）、神州数码（2026.03—05），在 `work.html` 渲染 |
| `researchHighlights` | 论文 / 专利两张高亮卡 |
| `hobbies` | 摄影 / 音乐 / 阅读 / 跑步（默认文案，建议换成你的真实版本） |
| `articles` | 文章：`first-blog` 为已发布存档，另有 3 条草稿 / 计划 |
| `filters` / `projects` | 项目筛选与 5 个项目（KWAI PICKER、DATA AGENT、MEDIX、GRPO、RL4EQ） |
| `about` | 简介、在做的事、技能栈、荣誉 |

### 内容来源与待确认

- 教育、实习、项目指标、荣誉均来自简历，已按简历原文压缩。
- **手机号 13813912754 已按你的选择公开**（联系面板 + 关于页底部）。不想公开时删掉 `meta.phone` 与 `contact.phone` 即可。
- 微信 / 小红书 / 抖音 / X 还没有提供，按钮显示「待补充」。
- 兴趣爱好四条是示例文案（`hobbies`），请换成你真实的版本。
- 文章：旧的 Hexo 博客里 `第一次博客尝试` 已迁移；另外三条是写作计划。
- 简历 PDF 还没放上站；需要的话把 PDF 放到 `assets/` 并加一个下载按钮。

---

## 文章模块

`writing.html` 是列表，`article.html?id=...` 是正文模板；数据在 `content.js` 的 `articles`：

```js
{ id: "first-blog", date: "2020.02.21", status: "已发布", title, excerpt, body: ["段落", ...] }
```

- `body` 非空的条目在列表里可点开；
- `body: []` 的条目显示为「草稿 / 计划中」，不可点；
- 换文章只改这个数组，不要动页面。

---

## 换图

**首页形象**：`assets/img/portrait-sticker.webp`（照片抠图 + 白色模切边；歪头跟随鼠标、点击换气泡）。
**关于页照片**：`assets/img/avatar.png`（灰度 + 网点处理由 CSS 完成）。
**社交分享图**：`assets/img/portrait-card.webp`（`og:image`）。

换图时保持文件名即可；贴纸人像由 `docs/source/portrait-cutout.png` 生成，保持透明背景。

**封面**：

```powershell
node tools/gen-covers.mjs
```

编辑 `tools/gen-covers.mjs` 里对应函数即可换图形，重新生成到 `assets/img/covers/`。
也可以直接换成自己的图片：改 `content.js` 里的 `cover` 路径。

---

## 部署到 GitHub Pages

> 旧站是 2020 年的 Hexo 博客；替换前先备份分支。

### 方式一：替换 `shuaidaqian.github.io` 仓库（推荐）

```powershell
git clone https://github.com/shuaidaqian/shuaidaqian.github.io.git
cd shuaidaqian.github.io

git checkout -b hexo-backup
git push origin hexo-backup
git checkout main

Get-ChildItem -Force | Where-Object { $_.Name -ne ".git" } | Remove-Item -Recurse -Force
Copy-Item "D:\Code_Program\shuaidaqian-site\*" . -Recurse -Force

git add -A
git commit -m "feat: personal site v2 (4 modules + writing)"
git push origin main
```

1–2 分钟后 <https://shuaidaqian.github.io/> 更新。

### 方式二：放到子路径 `/studio/`（保留现有仓库）

把整个目录复制到旧仓库的 `studio/`，访问 `https://shuaidaqian.github.io/studio/`。
`404.html` 里的 `/assets/...` 是绝对路径，需要改成相对路径。

---

## 说明与限制

- **字体**：Anton、IBM Plex Mono 均为 SIL OFL，可随站分发；中文走系统字体。
- **双语**：目前只有中文，英文只作为版式元素。需要英文版时把 `content.js` 拆成 `zh/en` 两套字典。
- **浏览器**：近两年的 Chrome / Edge / Safari / Firefox；低版本会降级（无毛玻璃/聚光，但内容可读）。
- **无障碍**：卡片是链接且带 `aria-label`，导航有 `aria-current`，动效尊重 `prefers-reduced-motion`。
- **移动端**：≤860px 改为自然滚动；模块卡 2 列；导航只留首页 + 联系我。
- **转场**：点击站内链接时黑色双面板合拢后跳转；首屏不再有遮罩，避免闪烁。

---

## 这一版新增

- **模块重构**：从 6 张碎片卡收成 4 个模块（实习与项目 / 学校与科研 / 关于我 / 兴趣爱好），卡片横向铺满；顶部菜单只留「首页 + 联系我」。
- **校徽 / 院徽**：已抠成透明底；首页时间线在**右下半幅**（左半是文字），每所学校在各自起点（2019.9 / 2024.9）成组放「校徽 + 院徽」，学校名 / 学历在下面；灰色时间段删除，日期只留在轴上。
- **联系 / 找到我**：首页并排两条胶囊，悬停哪个展开哪个（移出后收起）；手机 / QQ 邮箱是文本，点击复制；找到我里是 GitHub / 微信 / 抖音 / 小红书图标，GitHub 直接跳转，其余点开二维码（当前是占位图，放在 `assets/img/qr/`，之后替换成你的）。
- **开场场景**：4 张卡片的圆形转盘（可拖拽、自动旋转）；`进入片场` 是带 canvas 液体波的按钮；本地记录 `seen_before`，回访者直接进场，联系面板里有「重看开场」。
- **联系轨道**：联系面板拆成「联系我 / 找到我」两条可展开轨道，补了 GitHub、微信（二维码占位）、小红书、抖音、X；微信可点开二维码浮层。
- **博客与文章**：`第一次博客尝试` 收进 `writing.html` + `article.html`，并保留三条技术写作计划。
- **访客记忆与统计**：`localStorage` 记录 visitor id、seen_before 和最近 80 条事件；`release.json` 版本不一致时提示刷新。
- **细节**：图片骨架屏、切页/隐藏时暂停动画、教育时间线点开抽屉、自定义光标拖尾、右键/拖拽保护提示、Person JSON-LD。
- **未做（下一批）**：PDF 阅读器、设计作品横向画廊、摄影影像墙——需要作品 PDF、设计稿与照片。

## 截图

| | |
| --- | --- |
| ![开场](docs/preview/entry.png) | ![贴纸人像](docs/preview/mascot-bubble.png) |
| ![开场](docs/preview/entry.png) | ![贴纸人像](docs/preview/mascot-bubble.png) |
| ![联系我](docs/preview/home-hover.png) | ![找到我](docs/preview/home-social.png) |
| ![二维码](docs/preview/home-qr.png) | ![实习与项目](docs/preview/work.png) |
| ![学校与科研](docs/preview/research.png) | ![兴趣爱好](docs/preview/hobbies.png) |
| ![文章](docs/preview/writing.png) | ![文章详情](docs/preview/article.png) |
| ![关于](docs/preview/about.png) | ![联系轨道](docs/preview/contact-rails.png) |
| ![教育抽屉](docs/preview/drawer.png) | ![全部项目](docs/preview/projects.png) |
| ![项目详情](docs/preview/project-detail.png) | ![片头条聚光](docs/preview/ticker-hover.png) |
| ![卡片翻面](docs/preview/card-hover.png) | ![移动端开场](docs/preview/mobile-entry.png) |
| ![移动端首页](docs/preview/mobile-home.png) | ![加载器](docs/preview/loader.png) |
参考站的设计拆解见 [`docs/REVERSE-ENGINEERING.md`](docs/REVERSE-ENGINEERING.md)。
参考站：<https://www.xuyimin.com/studio>（仅借鉴结构语法，未复制其图片、文字或代码）。
