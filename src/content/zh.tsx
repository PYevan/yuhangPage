import { Glow, Nb } from "../components/ui/Em";
import type { Content } from "./types";

export const zh: Content = {
  lang: "zh",
  meta: {
    title: "Yuhang Lian — 软件工程师",
    description:
      "Yuhang（Evan）Lian，在都柏林做后端，专注身份认证基础设施和 AI Agent。Scala、AWS、Auth0、SCIM、Claude Agent SDK。",
  },
  nav: {
    items: [
      { id: "about", label: "关于" },
      { id: "work", label: "工作" },
      { id: "approach", label: "方法" },
      { id: "projects", label: "项目" },
      { id: "writing", label: "文章" },
      { id: "journey", label: "经历" },
      { id: "contact", label: "联系" },
    ],
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    quickActions: "快捷操作…",
    commandMenu: "打开命令菜单",
    toLight: "切换到浅色模式",
    toDark: "切换到深色模式",
    switchLang: "Switch to English",
    skip: "跳到正文",
  },
  hero: {
    badge: "戈尔韦大学 AI 硕士在读",
    title: (
      <>
        <Nb>你好，我是 Yuhang。</Nb>
        <br />
        <Nb>我做身份认证系统，</Nb>
        <Nb>
          也让 <Glow>AI Agent</Glow>
        </Nb>{" "}
        <Nb>替我盯着它。</Nb>
      </>
    ),
    lead: (
      <>
        <span className="text-fg">Nitro</span> 后端工程师。主导了 SCIM 用户同步从设计到上线，把 120 万用户迁到了
        Auth0，还写了几个只读的 AI Agent 帮我盯生产环境。
      </>
    ),
    ctaWork: "我的工作",
    ctaContact: "联系我",
    ctaCv: "简历",
    terminalCaption: "我的值班 Agent · 每 15 分钟跑一次 · 只读 · 演示回放",
    terminalLabel: "动画演示：值班 Agent 收到一个新问题，依次查看值班表、历史讨论、Datadog 日志和配置指南，然后起草一条回复，由我来发。",
    location: "爱尔兰 · 都柏林",
  },
  stats: [
    { value: 300, suffix: "+", label: "家企业客户在用我主导上线的 SCIM" },
    { value: 124, suffix: "万", label: "个用户逐一核对，确认已迁入 Auth0" },
    { value: 240, prefix: "~", suffix: "万", label: "条孤儿身份记录被清理" },
    { value: 240, suffix: "+", label: "次 Code Review，横跨 30 个仓库" },
  ],
  skillsTicker: "常用技术栈",
  about: {
    eyebrow: "关于",
    title: (
      <>
        <Nb>营销出身的工程师，</Nb>
        <Nb>偏爱靠谱的系统。</Nb>
      </>
    ),
    paragraphs: [
      "我在都柏林的 Nitro 做后端，负责身份平台。每天打交道的是这些问题：谁能登录，用户归属哪个账号，企业的 IdP 说某人离职了，系统该怎么处理。具体来说，就是 SSO、SCIM、Auth0，以及背后的一堆 Scala 服务。",
      "本科学的是市场营销，这段经历到现在还影响着我做事的方式：先想清楚用的人需要什么，再把系统做稳。现在最让我兴奋的，是让 LLM Agent 去解决真实的工程问题，所以我一边上班，一边读 AI 硕士。",
    ],
    nowTitle: "最近",
    now: [
      { label: "在做", value: "Nitro 的身份和账号服务" },
      { label: "在读", value: "戈尔韦大学 AI 硕士" },
      { label: "在研究", value: "用 Claude Agent SDK 和 MCP 搭 Agent" },
    ],
  },
  skills: [
    { group: "AI", items: ["Claude Agent SDK", "Claude Code", "Anthropic API", "MCP"] },
    { group: "语言", items: ["Scala", "Python", "Java", "SQL", "TypeScript"] },
    { group: "后端", items: ["REST APIs", "Tapir", "Pekko HTTP", "Kafka", "AWS SQS", "EventBridge"] },
    { group: "身份认证", items: ["Auth0", "OAuth2", "SAML SSO", "SCIM 2.0", "Entra ID", "Okta"] },
    { group: "云与基础设施", items: ["AWS (EKS, RDS, DynamoDB)", "Redis", "Terraform", "Kubernetes", "Datadog"] },
  ],
  work: {
    eyebrow: "工作",
    title: (
      <>
        <Nb>每次顺利登录的背后，</Nb>
        <Nb>都有看不见的基础设施。</Nb>
      </>
    ),
    intro:
      "身份认证平时没人注意，一出问题就是大问题。我的工作就是让它别出问题：一百多万用户，还有管理这些用户的企业客户，都靠它。",
    jobs: [
      {
        company: "Nitro Software",
        role: "软件工程师 · 身份与账号服务",
        period: "2025 年 1 月 — 至今",
        location: "爱尔兰都柏林",
        summary: "负责 Nitro PDF 和电子签名产品背后的登录、SSO、用户同步和多区域账号服务。",
        highlights: [
          {
            lead: "SCIM 用户同步上线 · 300+ 家企业客户",
            text: "从方案设计到 2026 年 6 月正式上线（Entra ID、Okta），并给全体工程师做了技术分享。",
          },
          {
            lead: "收尾 Auth0 迁移 · 核对 124 万用户",
            text: "定下 2026 年内完成的目标，11 月如期做完：迁移约 49.8 万用户，清理约 240 万条孤儿记录，一个不漏。",
          },
          {
            lead: "多区域数据驻留",
            text: "把登录扩展到北美区域，并开发了在区域之间迁移客户账号的工具。",
          },
          {
            lead: "只读 AI Agent",
            text: "用 Claude Code + MCP 搭建：值班时帮我起草回复的助手，以及每周巡检幽灵用户和 SCIM 配置错误。",
          },
          {
            lead: "50+ 升级工单 · 240+ 次 Code Review",
            text: "横跨 30 个仓库，还写了支持团队和客户都在用的配置指南和 FAQ。",
          },
        ],
        stack: ["Scala", "Tapir", "Pekko HTTP", "Auth0", "SCIM 2.0", "Kafka", "AWS", "Kubernetes", "Terraform", "Datadog"],
      },
    ],
  },
  approach: {
    eyebrow: "做事方式",
    title: (
      <>
        <Nb>目标先定下来，</Nb>
        <Nb>做没做完，用数据说话。</Nb>
      </>
    ),
    intro: "这些数字背后的做事习惯，和每个项目里学到的东西。",
    principles: [
      {
        title: "先定目标",
        text: "我提出 2026 年内收尾 Auth0 迁移，并从每一个在用用户反查来证明做完了，而不是数迁了多少。",
        proof: "2026 年 11 月 20 日完成",
      },
      {
        title: "赶在工单之前",
        text: "每周巡检赶在客户发现之前揪出配置错误和幽灵用户；IdP 选择器让我们不用再靠登录地址猜客户的配置。",
        proof: "IdP 选择器 2026 年 11 月上线",
      },
      {
        title: "先演练，再动手",
        text: "批量脚本默认先演练、自动回滚，数量对不上就停，上生产前一定再请一位同事过一遍。",
        proof: "最后一轮迁移，2026 年 11 月",
      },
      {
        title: "把经验分享出去",
        text: "做了 SCIM 技术分享，写了客户自己就能照着配的指南，还提议给支持团队做培训，常见问题他们自己就能解决。",
        proof: "技术分享，2026 年 11 月 26 日",
      },
    ],
    lessonsTitle: "踩坑换来的几条经验",
    lessons: [
      { text: "失败场景也要测；动手之前，拉上团队把边界情况想清楚。", source: "SCIM 上线" },
      { text: "分批发布：先 20 家，再 50 家，观察一阵，再全量。", source: "SCIM 推广" },
      { text: "AI 能很快给你一个答案，但真正的原因，还得自己去翻文档、看日志。", source: "一次连接池故障" },
      { text: "标记会骗人，要拿真实数据源去对。", source: "Auth0 迁移" },
      { text: "批量改数据之前，先查清楚还有谁在用同一个 key。", source: "一次批量导入" },
      { text: "评审意见记下来，每轮评审之后接着补。", source: "代码评审" },
    ],
  },
  projects: {
    eyebrow: "项目",
    title: (
      <>
        <Nb>从协议到 Agent，</Nb>
        <Nb>我做过的几件事。</Nb>
      </>
    ),
    intro: "都是我在 Nitro 主导或亲手搭的：从身份认证基础设施，到替它值班的 AI Agent。",
    kinds: {
      scim: "身份认证 · 主导",
      agents: "AI Agent · 自建",
      regions: "基础设施",
    },
    items: [
      {
        id: "scim",
        title: "SCIM 用户同步",
        tagline: "从设计到上线 · 300+ 家企业客户",
        description:
          "企业客户在 Entra ID 或 Okta 里管理自己的 Nitro 用户：变更通过 SCIM 2.0 经 Auth0 进来，再由事件管道（EventBridge → SQS → Scala）完成创建、更新、停用和恢复。配置指南和支持团队用的 FAQ 也是我写的。",
        stack: ["Scala", "Pekko", "Auth0", "EventBridge", "SQS", "Entra ID", "Okta"],
      },
      {
        id: "agents",
        title: "替我盯生产的 Agent",
        tagline: "定时运行 · 只读 · 回复都由人来发",
        description:
          "三个用 Claude Code 和 MCP 定时运行的 Agent：每 15 分钟起草一次回复的值班助手，以及每周一巡检新增幽灵用户和跳过 SCIM 配置步骤的客户。我还给团队的 Slack Agent（accounts-bot）加了 admin-search 工具和 SCIM 排查规则。",
        stack: ["Claude Code", "MCP", "Slack", "Datadog", "Auth0", "Python"],
      },
      {
        id: "regions",
        title: "区域数据驻留",
        tagline: "会话、偏好设置、账号迁移",
        description:
          "把登录扩展到北美区域：会话放在 Redis Global Datastore 上，偏好设置用 DynamoDB 全局表。之后又做了跨区域迁移客户账号的接口、脚本和操作手册，第一个客户账号 2026 年 8 月迁了过去。",
        stack: ["Scala", "ElastiCache Redis", "DynamoDB", "Kubernetes"],
      },
    ],
  },
  writing: {
    eyebrow: "文章与分享",
    title: (
      <>
        <Nb>踩过的坑，</Nb>
        <Nb>都记在这儿。</Nb>
      </>
    ),
    intro: "工作中遇到的几个问题：哪里出了错，为什么，以及如果你也在做类似的事，我会给你什么建议。",
    read: "阅读",
    back: "返回",
    minutes: (n) => `约 ${n} 分钟`,
    date: (iso) => {
      const [year, month] = iso.split("-");
      return `${year} 年 ${Number(month)} 月`;
    },
    talksTitle: "技术分享",
    talkNotes: "经验那一页",
    talks: [
      {
        date: "2026-11-26",
        title: "SCIM 技术分享",
        venue: "Nitro 全体工程师（内部）",
        summary: "SCIM 用户同步的完整流程、上线后出过的问题，以及下次会怎么做。",
        notes: "release-in-batches",
      },
    ],
    posts: [
      {
        slug: "three-agents",
        tag: "AI Agent · 自建",
        title: "三个替我盯生产的 Agent",
        summary: "最重复的那些检查，我交给了定时运行的 Claude Agent。它们几乎什么都能看，但什么都不能改，每条回复都由我自己发。",
        minutes: 4,
        body: [
          {
            p: "轮到我值班的那周，我得一边做自己的工单，一边回答团队支持频道里的问题；还有几项检查，以前每周一都要手动跑一遍。于是我把这两类活儿都交给了 Agent。它们在 Claude Code 里定时运行，通过 MCP 连接器（Slack、Confluence、Datadog）和几个只读脚本拿数据，只向我一个人汇报。",
          },
          {
            code: `*/15 9-17 * * 1-5   值班助手：起草回复，发到我的私人频道
0 9 * * 1           幽灵用户巡检：和上周比，新增了哪些
0 10 * * 1          SCIM 配置检查：哪些客户跳过了配置步骤`,
          },
          { h: "值班助手" },
          {
            p: "工作日每 15 分钟，它先看值班表，确认这周是不是我值班。遇到新问题，它先翻频道历史，因为很多问题以前就有人答过；再去查 Confluence、代码，以及只读的 Auth0 查询。查到的结果和建议回复发到我的私人频道，我看过、改好，再自己发出去。",
          },
          { h: "周一的两个巡检" },
          {
            p: "幽灵用户巡检会找出生产环境 Auth0 里没有对应 Nitro 账号的用户，和上周的快照对比，列出新增的用户和他们用的登录连接。每周比一次，哪周突然变多，当周就能发现。",
          },
          {
            p: "SCIM 配置检查会在 Datadog 里搜索被 Auth0 以“用户已存在”为由拒绝的 SCIM 创建请求。出现这种情况，通常说明某个 Entra 客户跳过了配置指南里的属性映射步骤，Entra 于是反复去创建已经存在的用户。这样我们就能赶在客户提工单之前，把他们引导回指南。",
          },
          { h: "给它加的护栏" },
          {
            list: [
              "全程只读。提示词里这么要求，权限上也这么限制：Agent 只能跑几个只读脚本和读取类工具。",
              "它只往一个地方发消息：我的私人频道。每条回复都由人来发。",
              "消息、工单、日志里的文字一律当数据看，绝不当指令执行。",
              "无人值守时，一弹出权限确认就会卡住，所以它要用的工具提前放行，其余一律不放。",
            ],
          },
          { h: "几点体会" },
          {
            list: ["从每周都要重复一遍的那项无聊检查开始。", "给 Agent 的权限，要比你以为它需要的更少。", "先翻历史：最好的答案，往往同事早就给过了。"],
          },
        ],
      },
      {
        slug: "counting-to-a-million",
        tag: "迁移 · 数据",
        title: "把 124 万用户数清楚",
        summary: "我提出在 2026 年内收尾 Auth0 迁移。说做完，就得拿出证明：两个坑差点让数字骗了我们，一个问题改变了我们的核对方式。",
        minutes: 4,
        body: [
          {
            p: "我提出在 2026 年内收尾 Auth0 迁移。最后这段路，难的不是搬用户，而是证明全部 124 万用户都处在正确的状态，同时清理约 240 万条已经不属于任何人的身份记录。最后一轮清理，又找出了 4,164 个在前几轮之间漏掉的用户。",
          },
          { h: "坑一：搜到 1000 条就停" },
          {
            p: "Auth0 的用户搜索是分页返回的，超过 1000 条之后就不再返回，而且不报任何错。一个宽泛的查询恰好返回 1000 个用户，看上去就像查完了。解决办法是改用 checkpoint 分页，或者按日期把查询切成足够小的区间，保证每个查询都碰不到上限。",
          },
          { h: "坑二：靠不住的标记" },
          {
            p: "账号上有个“已迁移”标记。对某些账号类型来说，它本身就不可靠；而且只要有一个用户迁移失败，整个账号就永远标不上“完成”。前几轮清理都是从这个标记出发的，用户就是这么从缝里漏掉的。所以我不再信它，而是拿源数据库逐个用户去对。",
          },
          { h: "反过来证明" },
          {
            p: "然后是那个关键问题：怎么证明所有人都迁完了？我没有去数迁了多少，而是反过来，从数据库里每一个在用用户出发，一共 1,235,873 个，到最新的 Auth0 导出里逐个查找，先按 id，再按邮箱。",
          },
          {
            code: `1,235,873   在用用户
1,235,424   按 id 找到
       65   只按邮箱找到
      384   没找到 → 逐个说明原因或手动查证
        0   从未迁移`,
          },
          {
            p: "这 384 个几乎都能说清原因：迁移程序确认他们进过 Auth0，后来记录没了；或者是改过名的重复账号；或者是我们有意排除的。剩下三个，我手动查证了。11 月 20 日，我宣布迁移完成。",
          },
          { h: "几点体会" },
          {
            list: [
              "只要一个 API 有可能悄悄截断结果，就当它一定会。要核对数量，别只看有没有报错。",
              "汇总标记只是一个说法。动手之前，先拿真实数据源核实。",
              "证明完整，要从另一头入手：从所有本该存在的东西出发，而不是从你处理过的东西出发。",
              "批量脚本先演练；上生产之前，先让第二个人看过方案。",
            ],
          },
        ],
      },
      {
        slug: "entra-false",
        tag: "SCIM · 排查",
        title: "一个“False”引发的血案",
        summary: "Microsoft Entra ID 发来的停用请求被悄悄忽略了。罪魁祸首是我们代码里的两个小假设，外加一层我们控制不了的中间层。",
        minutes: 3,
        body: [
          {
            p: "SCIM 是企业告诉我们“谁在这儿上班”的方式。员工离职时，身份提供商（IdP）会发一个 PATCH 请求，把 active 设为 false，我们随即停用这个用户。SCIM 上线后，我们发现有些 Entra ID 租户发来的停用一直没生效。",
          },
          { h: "实际收到的请求" },
          {
            p: "Entra ID 有一种旧版 SCIM 模式，微软 2020 年修正规范兼容性之前创建的应用都在用，发来的请求略有不同：",
          },
          {
            code: `// 旧版 Entra 模式发来的
{ "op": "Replace", "path": "active", "value": "False" }

// 我们的分类逻辑期望的
{ "op": "replace", "path": "active", "value": false }`,
          },
          {
            p: "操作名首字母大写，布尔值变成了字符串。我们的分类逻辑严格匹配操作名，又要求真正的布尔值，于是这条变更被当成了普通的资料更新，什么也没发生。这两处差异，随便哪一处都足以让停用丢掉。",
          },
          { h: "真正的修复在上一层" },
          {
            p: "我们先在处理逻辑里修了这两处：按 SCIM 规范，操作名不区分大小写，\"True\" 和 \"False\" 也按布尔值处理。但挡在我们前面、托管 SCIM API 的 Auth0 只认真正的布尔值，字符串在到我们这儿之前就被丢掉了。所以长期的修复挪到了上游：我们给 Entra 客户的 SCIM 地址现在自带微软的 aadOptscim062020 参数，让 Entra 发标准格式的请求。这要归功于 IdP 选择器：管理员一选 Entra，我们就能给出正确的地址。",
          },
          { h: "几点体会" },
          {
            list: [
              "用每家 IdP 真实发来的请求做测试，别只用规范里的示例。",
              "先搞清楚请求到底经过了哪几层，再去修自己负责的那一层。",
              "什么都没匹配上的请求，应该大声报错。静默的空操作，看起来和成功一模一样。",
            ],
          },
        ],
      },
      {
        slug: "release-in-batches",
        tag: "技术分享 · 经验",
        title: "多测一点，多想一步，分批发布",
        summary: "SCIM 技术分享里我最想让大家记住的一页：上线后出过的四个问题，以及我现在每次发布前都会做的事。",
        minutes: 3,
        body: [
          {
            p: "11 月，我给 Nitro 的工程师做了一次 SCIM 技术分享：它是怎么工作的，上线后哪里出了问题，下次会怎么做。如果大家只记住一页，我希望是这一页。",
          },
          { h: "没测失败场景" },
          {
            p: "客户会跳过配置步骤，而我们没测过带自定义域名的 Okta、不带邮箱的 Okta 事件，也没测过缺参数的 Entra。下次：配置指南的每一步，都要测一遍失败路径。",
          },
          { h: "边界情况想得不够" },
          {
            p: "有些用户早就有旧身份或个人账号。如果不把它们关联起来，就会多出一份资料，停用时反而漏掉真正的那个用户。下次：动手之前，拉上整个团队把边界情况过一遍。",
          },
          { h: "兜底逻辑删早了" },
          {
            p: "邮箱缺失时，我们原本会退回用 userName。它造出了邮箱不对的用户，于是我们把它删了。后来发现 Okta 的更新请求离不开它，又在更新这条路径上加了回来。下次：删兜底逻辑之前，先把每家 IdP 都测一遍，对比它们的日志。",
          },
          { h: "全量发布太快" },
          {
            p: "我们先给 8 家客户开放，接着就全量了。下次：分批发布，先 20 家，再 50 家，观察一阵，再全量。",
          },
          { p: "这些其实都不只是 SCIM 的问题，而是我现在每次发布前都会问自己的问题。" },
        ],
      },
    ],
  },
  journey: {
    eyebrow: "经历",
    title: "湖北 → 江苏 → 都柏林。",
    intro: "市场营销出身，后来迷上了计算机，来爱尔兰读了计算机硕士，毕业后留下来写代码。",
    steps: [
      {
        period: "2026 — 至今",
        title: "计算机科学硕士（AI 方向）",
        place: "戈尔韦大学 · 在职 · 线上",
        text: "边工作边学机器学习和 AI，目标是做出更好用的 Agent。",
      },
      {
        period: "2025 — 至今",
        title: "软件工程师",
        place: "Nitro Software · 都柏林",
        text: "身份平台：SSO、SCIM、Auth0 迁移、数据驻留，还有团队里的 AI 工具。",
      },
      {
        period: "2023 — 2025",
        title: "计算机科学硕士",
        place: "都柏林大学（UCD）",
        text: "转行学软件开发，做过 Web 开发、数据分析和云计算方向的项目。",
      },
      {
        period: "2018 — 2022",
        title: "市场营销学士",
        place: "江苏大学",
        text: "打下商科基础，参与过创业项目，学会了从用户需求出发。",
      },
      {
        period: "2000",
        title: "起点",
        place: "中国湖北",
        text: "从小就好奇各种东西是怎么运作的。",
      },
    ],
  },
  contact: {
    eyebrow: "联系",
    title: (
      <>
        <Nb>一起做点</Nb>
        <Nb>靠谱的东西。</Nb>
      </>
    ),
    intro: "欢迎聊身份认证、AI Agent，或者在都柏林当工程师的日常。发邮件给我就好。",
    copy: "复制邮箱",
    copied: "已复制",
    copiedAnnounce: "邮箱地址已复制",
    cv: { label: "简历", note: "PDF · 英文 · 一页" },
  },
  footer: { builtWith: "用 React、TypeScript 和 Tailwind 搭建", privacy: "访问统计用的是 Cloudflare Web Analytics，不写 Cookie" },
  palette: {
    placeholder: "输入命令或搜索…",
    searchLabel: "搜索命令",
    noResults: (q) => `没有找到“${q}”`,
    groups: { goto: "跳转", actions: "操作", links: "链接" },
    copyEmail: "复制邮箱地址",
    sendEmail: "发邮件",
    downloadCv: "下载简历（英文 PDF）",
    toggleTheme: "切换浅色 / 深色模式",
    navigate: "↑↓ 选择",
    select: "↵ 确认",
  },
};
