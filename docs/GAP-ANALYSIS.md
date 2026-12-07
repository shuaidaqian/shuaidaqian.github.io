# REA 逆向：xuyimin.com/studio 能力地图 vs 我们的个人站

> 方式：启用已安装但被禁用的 REA MCP 插件（`include:rea-mcp`），用 REA 的 CDP 观察/静态分析工具对
> `https://www.xuyimin.com/studio` 取证：`analyze_web_bundle`、`inspect_web_page`、
> `inspect_web_event_listeners`。浏览器场景录制因客户端超时未保留，交互结论取自 DOM、事件监听与源码片段。

## 1. 参考站的技术事实（REA 观测）

| 维度 | 观测结果 |
| --- | --- |
| 框架 | React 19 + Vite（REA vendor/runtime 指纹） |
| 脚本 | 4 个：`main` 239,917 B、`jsx-runtime` 182,484 B、`imageLoadingStates` 5,837 B、`tracker` 8,255 B |
| 资源 | 23 个；6 张分类插画（webp）、校徽/院徽、时间线抽屉插画、5 个社交图标、微信二维码 |
| 静态接口 | `/release.json`、`/api/analytics/config`（另有 2 个无法解析 URL 的 fetch/beacon 调用点） |
| 存储 | `portfolio_visitor_id`、`portfolio_seen_before`（localStorage）、`portfolio_session_id`（sessionStorage） |
| DOM | 450 个节点；a11y 树 78 个节点 |
| 入口按钮 | `.hero__cta` 同时监听 click + pointerenter/pointerdown/pointerleave/pointercancel → 自绘 WebGL 液体按钮 |
| 联系轨道 | `.studio-disclosure__trigger` 监听 click；React 侧另有 pointerenter/focus 即展开；`aria-expanded` + `inert` |
| 分类 | 6 类；「实习」是独立子站 `iframe /实习/index.html?v=…`，其余为同页场景 |
| 场景类 | `circular-gallery`（入口圆形画廊）、`studio-flip-card`、`design-gallery`（设计作品横向画廊）、`archive-index`（论文/项目编号列表）、`document-viewer`（PDF 目录/页码/进度/全屏）、`photography-page`（影像墙）、`other-page`（关于我） |
| 动效状态 | `is-scene-paused`（场景暂停）、`is-media-loading/ready`（图片骨架）、`is-studio-entered`、`is-flat-grid-ready`、`is-category-open` |
| SEO/可访问性 | JSON-LD `WebSite`、canonical、OG；视觉隐藏 h1；`aria-expanded`/`inert`/`role=dialog`/`aria-live` |
| 统计 | 空闲时动态加载 tracker，使用 visitor/session id；卸载时 beacon 上报 |

## 2. 能力对照

| 能力 | 参考站 | 我们的站 | 差距 |
| --- | --- | --- | --- |
| 开场 | 圆形画廊 + 「进入片场」液体按钮 + 双面板转场 + 回访记忆 | 加载器后直接进入六卡网格 | **缺入口场景** |
| 目录 | 6 张翻牌卡 + 悬停目录 + 焦点可达 | 6 张翻牌卡（研究/工程/智能体/训练/笔记/关于） | 基本对齐 |
| 分类页 | 每类独立场景：实习子站、科研/产品编号档案、设计横向画廊、摄影影像墙、关于我长页 | 统一档案列表 + 5 个 HTML 详情页 | **缺场景化** |
| 作品文档 | PDF 阅读器：目录、页码、进度、全屏；论文弹窗 | HTML「问题—方法—结果」+ 指标 | **缺 PDF/论文层** |
| 设计作品 | 圆形横向画廊，拖拽/自动滚动，01/02 轴标 | 无 | **缺** |
| 爱好/摄影 | 影像墙 + 灯箱 | 无 | **缺** |
| 联系 | 「联系我 / 找到我」两条 hover 展开轨道，5 个社交 + 微信二维码 | 一个下拉：邮箱 / 手机 / GitHub | **缺社交与展开轨道** |
| 双语 | 完整 zh/en 字典、`html lang` 切换、字体/字距切换 | 仅中文，英文作版式 | **缺 EN** |
| 回访/统计 | seen_before、visitor/session id、analytics、`release.json` | 仅 sessionStorage 控制加载器 | **缺** |
| 图片加载 | 骨架扫描 + 0.26s 揭示 | 直接加载 | 缺骨架 |
| 场景暂停 | 切页/隐藏时暂停动画 | 仅 `prefers-reduced-motion` | 缺 |
| 自定义光标 | 全屏 splash canvas | 无 | 缺 |
| 时间线 | 教育轴 + 可拉出插画抽屉 | 静态轴 | 缺抽屉 |
| 内容保护 | 「禁止抓取与下载」提示 | 无 | 可选 |
| 结构化数据 | JSON-LD + canonical + OG | canonical + OG | 缺 JSON-LD |
| 移动端 | 固定一屏，移动端偏弱 | 2 列卡片 + 自然滚动 | **我们更好** |
| 个人形象 | 手绘角色（6 张）+ 大立绘 | 自绘卡通形象（眨眼/挥手）+ 关于页旧照片 | 基本对齐 |

## 3. 还差的地方（按「体验收益 / 工作量」排序）

### P0：一进去就不一样

1. **入口场景**：圆形画廊（可拖拽/自动滚）+ 「进入片场」液体按钮 + 进入/返回转场；用 `seen_before` 记住回访者，第二次直接进场。
2. **联系轨道**：把下拉改成「联系我 / 找到我」两条悬停展开轨道；补微信二维码、GitHub、X、小红书、抖音（需要你给账号/二维码）。
3. **完整 EN**：`html lang` + 全站文案字典 + 语言记忆（中文为默认）。

### P1：作品呈现更像作品集

4. **PDF 阅读器**：论文/专利/项目文档放进带目录、页码、进度的阅读器（可先做目录 + iframe PDF，不引入重型库）。
5. **设计作品横向画廊**：把本科设计/视觉类作品做成圆形/横向画廊。
6. **摄影/爱好页**：影像墙 + 灯箱，作为「关于我」之外的第二层人格。

### P2：工程细节

7. **访客记忆 + 统计**：visitor/session id、页面事件、`release.json` 版本检查（不接第三方，先本地/自建端点）。
8. **图片骨架 + 场景暂停**：加载扫描占位、切页/隐藏时暂停动画。
9. **自定义光标 / 时间线抽屉 / 内容保护 / JSON-LD**：锦上添花，按需。

## 4. 我们已经有、参考站没有的

- 自绘卡通形象（眨眼、挥手、浮动）与关于页旧照片的对照。
- 项目详情「问题—方法—结果」+ 指标数字 + 下一项目。
- 实习经历、荣誉、技能栈的完整呈现。
- 作品筛选与悬停预览；移动端布局明显更稳。

## 5. 对齐问题

见对话中的四个问题：入口/场景、联系与双语、工程细节、部署时机。

## 6. 本轮已落地（2026-12-01）

- 入口场景：圆形转盘（拖拽/自动旋转/点击直达）、液体 CTA、`seen_before` 回访记忆、重看开场。
- 联系轨道：联系我 / 找到我 两条可展开轨道；GitHub、微信二维码（占位）、小红书/抖音/X（TODO）。
- 工程：visitor id + 本地事件记录、`release.json` 版本提示、图片骨架、场景暂停、教育时间线抽屉、右键/拖拽保护、自定义光标、`Person` JSON-LD。
- 待做：分类独立场景（科研/项目/设计/爱好/关于）、PDF 阅读器、设计横向画廊、摄影影像墙——等待作品 PDF、设计稿与照片。
## 7. 模块重构（2026-12-04）

按「不要太细」的要求，从 6 张碎片卡收成 4 个模块：

| 模块 | 页面 | 内容 |
| --- | --- | --- |
| 01 实习与项目 | `work.html` | 快手 / 神州数码两段实习 + 5 个项目入口（详情 `project.html`，全量 `projects.html`） |
| 02 学校与科研 | `research.html` | CCF T1 一作论文、国家级发明专利、RL4EQ、课程训练 |
| 03 关于我 | `about.html` | 简介、教育、技能、荣誉、文章（`writing.html` / `article.html`） |
| 04 兴趣爱好 | `hobbies.html` | 摄影 / 音乐 / 阅读 / 跑步 + 影像墙占位 |

- 首页 4 张模块卡、开场转盘、导航同步为 4 个模块。
- 旧「笔记」页改为 `writing.html`（文章列表），`notes.html` 自动跳转；旧的 `第一次博客尝试` 已迁移进 `article.html`。
- 文章数据在 `content.js` 的 `articles`，`body` 为空即为草稿 / 计划中。
- 待替换：`hobbies` 四条示例文案、文章草稿；待做：PDF 阅读器、设计画廊、摄影影像墙。