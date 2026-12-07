/* ==========================================================================
   content.js — 这座网站唯一的“内容源”。
   改完这个文件，刷新页面即可。所有页面的文案、项目、时间线都来自这里。

   信息依据：李诚谦（帅大谦）2026 版简历 + 个人补充。
   ⚠️ 上线前请核对：手机号是否公开、项目指标是否可公开、教育时间是否准确。
   ========================================================================== */

window.SITE = {
  meta: {
    name: "帅大谦",
    realName: "李诚谦",
    latin: "LI CHENGQIAN",
    role: "AI Agent 工程 / 大模型应用",
    tagline: "在信号与语言之间做 AI",
    email: "1007492159@qq.com",
    phone: "13813912754",
    github: "https://github.com/shuaidaqian",
    location: "北京 · 中国",
    year: "2026",
    version: "2026.12.04",
    title: "帅大谦 · 李诚谦 | AI Agent 工程",
    description:
      "帅大谦（李诚谦）的个人网站：Agent 工程、大模型应用、通信与强化学习。北京邮电大学通信工程硕士，2027 届。",
  },

  nav: [
    { label: "首页", href: "index.html" },
  ],

  marquee: {
    line1: ["SIGNAL", "LANGUAGE", "AGENT", "SYSTEM"],
    line2: ["I AM LI CHENGQIAN"],
    colors: ["#FF4A1C", "#2B6BF3", "#0FA36B", "#F2AA00"],
  },

  hero: {
    greeting: "你好，这里是",
    name: "帅大谦",
    line: "在信号与语言之间做 AI",
    sub: "AGENT 工程 · 大模型应用 · 通信 × AI",
    primary: { label: "联系我", href: "#contact" },
    secondary: { label: "实习与项目", href: "work.html" },
  },

  /* 点击首页人像时冒出来的句子（改这里即可） */
  mascot: {
    phrases: ["在写 Agent", "别卷了，先喝口水", "hi，是我", "今天也在调 prompt", "论文写完了吗？", "点我干嘛 :)"],
  },

  /* 首页 4 张模块卡：实习与项目 / 学校与科研 / 关于我 / 兴趣爱好 */
  cards: [
    {
      id: "work",
      no: "01",
      title: "实习与项目",
      en: "WORK & PROJECTS",
      cover: "assets/img/covers/engineering.svg",
      accent: "#2B6BF3",
      items: ["快手 · AI 选品助手", "神州数码 · Data Agent", "5 个项目详情"],
      href: "work.html",
    },
    {
      id: "research",
      no: "02",
      title: "学校与科研",
      en: "SCHOOL & RESEARCH",
      cover: "assets/img/covers/research.svg",
      accent: "#FF4A1C",
      items: ["CCF T1 一作论文", "国家级发明专利", "RL4EQ 信道均衡"],
      href: "research.html",
    },
    {
      id: "about",
      no: "03",
      title: "关于我",
      en: "ABOUT",
      cover: "assets/img/covers/about.svg",
      accent: "#0FA36B",
      items: ["简介与教育", "技能与荣誉", "博客与文章"],
      href: "about.html",
    },
    {
      id: "hobbies",
      no: "04",
      title: "兴趣爱好",
      en: "OFF-SCREEN",
      cover: "assets/img/covers/hobbies.svg",
      accent: "#F2AA00",
      items: ["摄影", "音乐", "阅读", "跑步"],
      href: "hobbies.html",
    },
  ],
  /* 首页底部时间线（4 个刻度，2 段教育经历） */
  education: [
    {
      school: "南京邮电大学",
      degree: "本科 · 通信工程（A）",
      period: "2019.9 — 2023.6",
      logo: "assets/img/logos/njupt-emblem-cut.png",
      collegeLogo: "assets/img/logos/njupt-college-round.png",
      note: ["综合排名 99 / 537", "数模国赛江苏赛区一等奖（2021）", "国家励志奖学金（2021、2022）", "大创省级优秀结项"],
    },
    {
      school: "北京邮电大学",
      degree: "硕士 · 通信工程（A+）",
      period: "2024.9 — 2027.6",
      logo: "assets/img/logos/bupt-emblem-cut.png",
      collegeLogo: "assets/img/logos/bupt-college-round.png",
      note: ["一作论文 CCF T1 录用", "一作国家级发明专利", "5G 通信、通信网理论、概率机器学习"],
    },
  ],
  educationDates: ["2019.9", "2023.6", "2024.9", "2027.6"],

  /* 实习经历（关于页） */
  experience: [
    {
      period: "2026.07 — 2026.10",
      org: "快手科技",
      team: "KSIB-Tech · E-commerce Server",
      role: "AI 应用开发（实习）",
      summary: "巴西 Kwai 电商 AI 选品助手：数据查询 → 商品评分 → 选品分析。",
      bullets: [
        "Langfuse 全链路可观测性 + 自研 @traceable_node，任一请求可按 uid/sid 回溯",
        "双 Root 沙箱：USER_ROOT 可写、PROJECT_ROOT 只读，三类越界自动重定向",
        "Plan + DAG 编排：结构化计划、拓扑排序调度（并发 5）、重试 / 降级 / 重规划",
        "Checkpoint 三层恢复 + 190+ case 评测飞轮（pass^k、Wilson 95% CI）",
      ],
    },
    {
      period: "2026.03 — 2026.05",
      org: "神州数码集团",
      team: "AIBG · 数据智能 BU",
      role: "研发实习生",
      summary: "Semantic Layer 驱动的 NL→SQL Data Agent 原型（内部 PoC）。",
      bullets: [
        "YAML 建模指标 / 维度 / 同义词 / 默认过滤 / 认证状态，编译为可解释 SQL",
        "sqlglot AST 级安全校验，覆盖表列白名单、歧义列、CTE / Join / 子查询作用域",
        "DIN-SQL + DAIL-SQL 两类自纠错，max_rounds=3；VerifiedQuery 生命周期沉淀",
        "Candidate Ranking：生成 → 校验 → 执行 → 证据化排序",
      ],
    },
  ],

  /* 社交（没有链接的先标记 placeholder，按钮显示「待补充」） */
  socials: [
    { id: "github", label: "GitHub", href: "https://github.com/shuaidaqian", kind: "link", qr: "assets/img/qr/github.svg" },
    { id: "wechat", label: "微信", href: "#", kind: "qr", qr: "assets/img/qr/wechat.svg" },
    { id: "xiaohongshu", label: "小红书", href: "#", kind: "link", qr: "assets/img/qr/xiaohongshu.svg", placeholder: true },
    { id: "douyin", label: "抖音", href: "#", kind: "link", qr: "assets/img/qr/douyin.svg", placeholder: true },
    { id: "x", label: "X", href: "#", kind: "link", placeholder: true },
  ],

  /* 统计：默认只写 localStorage；填了 endpoint 才会 beacon 上报 */
  analytics: {
    endpoint: "",
  },

  /* 联系面板 */
  contact: {
    title: "联系我",
    note: "欢迎聊 Agent 工程、校招机会与合作。",
    email: "1007492159@qq.com",
    phone: "13813912754",
    github: "https://github.com/shuaidaqian",
  },

  /* 作品页筛选 */
  filters: [
    { id: "all", label: "全部" },
    { id: "research", label: "研究" },
    { id: "engineering", label: "工程" },
    { id: "agents", label: "智能体" },
    { id: "training", label: "训练" },
  ],

  /* 项目：cat 决定筛选归属；href 指向详情页 */
  projects: [
    {
      id: "kwai",
      cat: "engineering",
      catLabel: "工程 / ENGINEERING",
      no: "01",
      title: "KWAI PICKER",
      subtitle: "巴西 Kwai 电商 AI 选品助手",
      year: "2026",
      role: "快手 · AI 应用开发（实习）",
      stack: "LangGraph · FastAPI · Langfuse · MySQL",
      summary:
        "把「数据查询 → 商品评分 → 选品分析」串成一条可观测、可恢复的 Agent 链路，让运营从百万级商品池里按六维指标选品，而不是翻表格。",
      cover: "assets/img/covers/projects/kwai.svg",
      tags: ["Agent", "Harness", "可观测性"],
      links: [],
      numbers: [
        { value: "190+", label: "评测用例" },
        { value: "4", label: "层数据集" },
        { value: "7", label: "类断言" },
      ],
      sections: [
        {
          title: "问题",
          body: [
            "巴西 Kwai 电商有百万级商品池和七大运营场景。人工选品单场景要 2–3 天，标准不统一，也难同时兼顾六维指标；各场景逻辑差异大，数据查询门槛高。",
          ],
        },
        {
          title: "方法",
          body: [
            "以 Langfuse 为统一 Trace 后端做全链路可观测，用 Plan 模式 + DAG 编排把复杂问题拆给多个 SubAgent，再用沙箱、断点恢复和评测飞轮把「能跑」变成「可运营」。",
          ],
          list: [
            "Langfuse 全链路：CallbackHandler 自动记录 token / 延迟 / 模型；自研 @traceable_node 序列化 input/output 与 uid / sid / nodeType",
            "双 Root 沙箱：USER_ROOT（{uid}/{sid}/out + tmp）可写，PROJECT_ROOT 只读；写操作经 redirect_file_path 三层重定向，大结果 offload 到 tmp",
            "Plan + DAG：structured output 生成 DAGNode 计划，plan_review 校验环依赖 / 工具名，scheduler 拓扑排序（并发 5），executor 用 asyncio.gather 并行派发",
            "Checkpoint：MemorySaver 进程内快照 + JSONL/MySQL 跨进程持久化 + _ensure_persist 三级兜底",
            "评测飞轮：pytest 驱动 190+ case，统计 pass^k 与 Wilson 95% CI，支持 7 类断言与录制 / relabel / mock 回放",
          ],
        },
        {
          title: "结果",
          body: [
            "选品从 2–3 天的人工筛选变成分钟级的可解释分析；prompt 与编排的每次改动都有回归数据，线上坏例可以沉淀为评测资产。",
          ],
        },
      ],
    },
    {
      id: "data-agent",
      cat: "engineering",
      catLabel: "工程 / ENGINEERING",
      no: "02",
      title: "DATA AGENT",
      subtitle: "Semantic Layer 驱动的 NL→SQL",
      year: "2026",
      role: "神州数码 · 研发实习",
      stack: "FastAPI · sqlglot · Semantic Layer · MySQL",
      summary:
        "不做「把 schema 塞进 prompt」的一次性生成，而是先把问题编译成可校验的 SemanticQueryPlan，再生成 SQL、做 AST 安全校验、执行验证与候选排序。",
      cover: "assets/img/covers/projects/data-agent.svg",
      tags: ["NL2SQL", "语义层", "数据安全"],
      links: [],
      numbers: [
        { value: "4", label: "候选来源" },
        { value: "3", label: "轮自纠错" },
        { value: "3", label: "层只读边界" },
      ],
      sections: [
        {
          title: "问题",
          body: [
            "企业 BI 问答常见的问题是口径不一致、表列幻觉、SQL 安全不可控、复杂查询不稳定，而且回答缺少执行证据。项目定位是内部 PoC：验证一条安全、可解释、可评估的 NL→数据答案链路。",
          ],
        },
        {
          title: "方法",
          body: [
            "用 YAML 显式建模业务语义，把自然语言编译成 SemanticQueryPlan；SQL 只是计划编译的产物，因而每一步都能被校验和解释。",
          ],
          list: [
            "Semantic Layer：指标、维度、同义词、默认过滤、时间粒度、owner / version / certified 与跳表关系",
            "SemanticQueryPlan → Validator（指标 / 维度）→ SemanticSQLCompiler（聚合、分组、排序、Top-K、Join）",
            "sqlglot AST 安全校验：非 SELECT、多语句、未知表列、歧义列、受限函数、CTE / Join / 子查询作用域，产出 SQLSafetyReport",
            "自纠错：DIN-SQL 风格 verify-then-fix + DAIL-SQL 风格 execute-feedback-fix，max_rounds=3",
            "Candidate Ranking：多个候选去重后统一做 AST / 白名单 / 真实执行，按证据评分",
          ],
        },
        {
          title: "结果",
          body: [
            "形成「Generate → Validate → Execute → Rank」的对抗式链路；用户纠正过的 SQL 会沉淀为带生命周期的 VerifiedQuery，进入后续候选池。",
          ],
        },
      ],
    },
    {
      id: "medix",
      cat: "agents",
      catLabel: "智能体 / AGENTS",
      no: "03",
      title: "MEDIX",
      subtitle: "多智能体医疗问答系统",
      year: "2025",
      role: "个人项目",
      stack: "ReAct · Redis · Milvus Lite · MySQL",
      summary:
        "LeadAgent 先判断问题复杂度：简单问题走单 Agent 快速通道，复杂多症状问题拆给 Worker Swarm 协作；用共享上下文、检索和约束校验保证可解释与合规。",
      cover: "assets/img/covers/projects/medix.svg",
      tags: ["Multi-Agent", "RAG", "医疗"],
      links: [],
      numbers: [
        { value: "95%", label: "路由准确率" },
        { value: "+12%", label: "检索准确率" },
        { value: "92%", label: "多轮理解" },
      ],
      sections: [
        {
          title: "问题",
          body: [
            "传统医疗问答对复杂多症状分析不全、响应慢、检索精度低、推理链不可控，输出也缺少合规保障。目标是从口语化输入走到结构化、可追溯的医疗建议。",
          ],
        },
        {
          title: "方法",
          body: [
            "用 ReAct 作为认知循环，让 LeadAgent 做任务分解与路由，Worker 通过 SharedContext 同步状态；缓存、向量检索与策略校验分别解决延迟、精度和合规。",
          ],
          list: [
            "Swarm 协作：70% 单 Agent 快速通道 / 30% 协作模式，工具调用预算 2 次防发散",
            "Redis 缓存会话与高频检索，命中时 LLM 延迟约 -2.5s、Token 约 -40%",
            "Milvus Lite + 混合检索 + RRF 融合，检索准确率 +12%；会话摘要持久化支持跨会话复用",
            "YAML 策略 + ConstraintValidator 零信任校验；免责声明自动注入、高危症状强制就医警告",
            "短期记忆做 MD5 去重与滑动窗口压缩，多轮上下文理解 60% → 92%",
          ],
        },
        {
          title: "结果",
          body: [
            "路由准确率 88% → 95%，单 Agent 响应 5–15s、Swarm 20–30s；输出带引用与合规声明，异常可通过快照恢复和复盘。",
          ],
        },
      ],
    },
    {
      id: "grpo",
      cat: "training",
      catLabel: "训练 / TRAINING",
      no: "04",
      title: "GRPO / NL2SQL",
      subtitle: "SFT → RM → GRPO 渐进式训练",
      year: "2025",
      role: "个人项目",
      stack: "LoRA · Reward Model · GRPO · FP16",
      summary:
        "先 SFT 让小模型会写 SQL，再训练奖励模型判断 SQL 质量，最后用 GRPO 做组内相对优化；FP16 + 梯度累计把训练成本压下来。",
      cover: "assets/img/covers/projects/grpo.svg",
      tags: ["Post-Training", "GRPO", "NL2SQL"],
      links: [],
      numbers: [
        { value: "+30%", label: "SQL 准确率" },
        { value: "−70%", label: "显存占用" },
        { value: "4×", label: "训练速度" },
      ],
      sections: [
        {
          title: "问题",
          body: [
            "纯监督微调能教会模型 SQL 语法，但很难区分「能执行」和「答得对」；直接用 RL 又容易训练不稳定、成本高。",
          ],
        },
        {
          title: "方法",
          body: [
            "三阶段管线：1.5w 条标注做 LoRA SFT；3w 条对比数据训练奖励模型；3w+ 数据用 GRPO 做策略优化。GRPO 对同一 prompt 采样多组候选，用组内均值作为 baseline。",
          ],
          list: [
            "组内归一化估计优势，避免额外 Critic 网络",
            "KL 惩罚系数 0.1，约束策略不要偏离参考模型太远",
            "裁剪比率限制在 [0.8, 1.2]，防止单次更新过大",
            "FP16 混合精度 + 梯度累计，显存 -70%、训练速度 4×",
          ],
        },
        {
          title: "结果",
          body: [
            "相比纯监督学习，SQL 生成准确率提升约 30%；形成了可复用的 SFT → RM → GRPO 训练框架。",
          ],
        },
      ],
    },
    {
      id: "rl4eq",
      cat: "research",
      catLabel: "研究 / RESEARCH",
      no: "05",
      title: "RL4EQ",
      subtitle: "强化学习在线自适应信道均衡",
      year: "2026",
      role: "独立研究 · 一作论文 / 专利",
      stack: "PyTorch · PPO / GAE · Transformer",
      summary:
        "把通信接收机建模成强化学习智能体：用帧内训练序列与导频作为即时奖励锚点，在时变信道上逐符号交互，边工作边学习。",
      cover: "assets/img/covers/projects/rl4eq.svg",
      tags: ["强化学习", "通信", "在线学习"],
      links: [{ label: "GitHub 仓库", href: "https://github.com/shuaidaqian/RL4EQ" }],
      numbers: [
        { value: "0.0059", label: "10 dB · BEST BER" },
        { value: "111K", label: "参数量" },
        { value: "CCF T1", label: "一作论文" },
      ],
      sections: [
        {
          title: "问题",
          body: [
            "传统均衡器依赖离线训练与信道先验，信道时变后性能快速退化。目标是在不依赖大规模离线训练的前提下，让接收端直接从符号流恢复比特。",
          ],
        },
        {
          title: "方法",
          body: [
            "以 A2C-KPG 起步：只用训练序列与导频位提供奖励，数据位通过共享网络参数间接学习；随后切换到 PPO + GAE，用 clip 约束更新步长，让 GAE 把稀疏导频奖励传播到整帧。",
          ],
          list: [
            "Transformer Actor-Critic 替代 LSTM，覆盖整帧 512 符号的长距离 ISI",
            "每帧独立 PPO-Clip 更新 + 优势归一化 + KL 早停",
            "可选 (256,128) LDPC 编码，均衡后接对数域 BP 解码",
          ],
        },
        {
          title: "结果",
          body: [
            "在 16 抽头频率选择性瑞利信道上，10 dB、111K 参数、500 帧时 BER 降到 0.00586；相关工作形成一作 CCF T1 论文与一作国家级发明专利。",
          ],
        },
      ],
    },
  ],

  /* 文章：关于我模块里的「写下来的东西」 */
  articles: [
    {
      id: "first-blog",
      no: "01",
      date: "2020.02.21",
      status: "已发布",
      title: "第一次博客尝试",
      excerpt: "2020 年寒假，从 Node.js、cnpm、Hexo 到 GitHub Pages：一次完整的搭站记录和踩坑清单。",
      body: [
        "绪论：我叫帅大谦，这是我第一次搭博客，也是寒假科协的小任务之一。",
        "经验：寒假过了一半才真正开始接触。在科协的时候总觉得大家都是大佬，离程序员很远；这次任务让我开始认真看博文和视频。2020.02.21 凌晨 0:00，我跟着教程一步一步搭了起来。",
        "流程：安装 Node.js → 用命令行和镜像源安装 cnpm → 全局安装 Hexo → 初始化框架 → 本地跑通 → 用 Markdown 写第一篇文章 → 在 GitHub 建仓库 → 安装 hexo-deployer-git → 配置 _config.yml 的 Deployment → 部署到远端。",
        "踩坑：① 初始化前没装 Git，反复试了好几次；② 仓库名必须是「昵称.github.io」；③ 配置里冒号后要空格，type 的单引号不能省；④ 推送前要配好用户名、邮箱和 SSH 公钥，改完先 hexo clean 再 hexo g、hexo d。",
        "参考：B 站 UP 主、各种博主和搜索引擎。回头看，这次搭站更像一次「把环境跑通」的练习，但也确实是后来所有折腾的起点。",
      ],
    },
    {
      id: "trace",
      no: "02",
      date: "2026",
      status: "草稿",
      title: "把一次 Agent 请求变成可回放的 Trace",
      excerpt: "Langfuse 接入、@traceable_node 的设计取舍，以及为什么 metadata 比日志更好用。",
      body: [],
    },
    {
      id: "semantic-layer",
      no: "03",
      date: "2026",
      status: "计划中",
      title: "Semantic Layer 为什么比 prompt 更可靠",
      excerpt: "指标口径、同义词、认证状态：把「业务语义」从提示词里拿出来之后发生了什么。",
      body: [],
    },
    {
      id: "grpo",
      no: "04",
      date: "2025",
      status: "计划中",
      title: "GRPO 的组内归一化到底在做什么",
      excerpt: "从 baseline、优势估计到 KL 与 clip，用一个小任务把公式跑成可观察的曲线。",
      body: [],
    },
  ],

  /* 兴趣爱好（内容待你替换成真实版本） */
  hobbies: [
    { name: "摄影", en: "PHOTOGRAPHY", text: "随手拍城市、光影和朋友，正在把散落的照片整理成一面影像墙。" },
    { name: "音乐", en: "MUSIC", text: "写代码时的背景音：后摇、City Pop 和一些老歌。" },
    { name: "阅读", en: "READING", text: "技术书之外读科幻和历史，书单还在慢慢补。" },
    { name: "跑步", en: "RUNNING", text: "用 5–10 公里把脑子清空，配速随缘。" },
  ],

  /* 学校与科研页的高亮 */
  researchHighlights: [
    {
      k: "论文",
      title: "强化学习在线自适应信道均衡",
      meta: "一作 · CCF T1 录用",
      note: "把接收机建模成 RL 智能体，用帧内训练序列与导频做奖励锚点，在时变信道上边工作边学习。",
      href: "project.html?id=rl4eq",
    },
    {
      k: "专利",
      title: "自适应信道均衡方法",
      meta: "一作 · 国家级发明专利",
      note: "围绕在线学习与导频奖励的接收端方案，已申请国家级发明专利。",
      href: "project.html?id=rl4eq",
    },
  ],
  about: {
    lead: "我是李诚谦（帅大谦），北京邮电大学通信工程硕士，做 Agent 工程与大模型应用。",
    paragraphs: [
      "研究背景是强化学习与通信：一作论文被 CCF T1 录用，另有一作国家级发明专利；也做过用 PPO/GAE 在时变信道上做在线均衡的 RL4EQ。",
      "在快手做电商 AI 选品助手：Langfuse 全链路、双 Root 沙箱、Plan + DAG 编排、断点恢复和 190+ case 的评测飞轮；在神州数码做 Semantic Layer 驱动的 NL→SQL Data Agent。",
      "我更关心「能不能落到生产」：可观测、可回放、可评估、可恢复。如果你想聊 Agent 工程或校招机会，欢迎直接联系。",
    ],
    now: [
      { k: "在做", v: "电商 AI 选品助手与 NL→SQL Data Agent 的工程化" },
      { k: "在学", v: "Agent 评测、Harness 设计、post-training" },
      { k: "在找", v: "2027 届校招 · AI 应用 / Agent 工程" },
    ],
    skills: [
      { group: "Agent 工程", items: ["可观测性 / Trace", "沙箱隔离", "DAG 编排", "Checkpoint", "评测飞轮"] },
      { group: "大模型", items: ["SFT / LoRA", "Reward Model", "GRPO / DPO / PPO", "RAG + RRF"] },
      { group: "后端", items: ["FastAPI / Flask", "MySQL / Redis", "Docker / Linux", "RESTful API"] },
      { group: "基础", items: ["Python / C++", "通信原理", "概率机器学习", "矩阵理论"] },
    ],
    honors: [
      "一作论文 CCF T1 录用",
      "一作国家级发明专利",
      "全国大学生数学建模竞赛 江苏赛区一等奖（2021）",
      "国家励志奖学金（2021、2022）",
      "大学生创新创业项目 省级优秀结项",
      "南京邮电大学 综合排名 99 / 537 · CET-6",
    ],
  },
};
