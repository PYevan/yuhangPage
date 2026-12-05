import { Em, Glow, Nb } from "../components/ui/Em";
import type { Content } from "./types";

export const zh: Content = {
  lang: "zh",
  meta: {
    title: "Yuhang Lian — 软件工程师",
    description:
      "Yuhang（Evan）Lian，都柏林的后端工程师，做身份认证基础设施和 AI Agent。Scala、AWS、Auth0、SCIM、Claude Agent SDK。",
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
    toLight: "切换到浅色主题",
    toDark: "切换到深色主题",
    switchLang: "Switch to English",
    skip: "跳到正文",
  },
  hero: {
    badge: "戈尔韦大学 · 人工智能硕士在读",
    title: (
      <>
        <Nb>你好，我是 Yuhang。</Nb>
        <br />
        <Nb>
          我做<Em>身份认证</Em>系统，
        </Nb>
        <Nb>也做运行在它之上的</Nb>{" "}
        <Nb>
          <Glow>AI Agent</Glow>。
        </Nb>
      </>
    ),
    lead: (
      <>
        <span className="text-fg">Nitro</span> 后端工程师。我主导了 SCIM 用户预配从设计到正式上线，完成了 120 万用户到 Auth0
        的迁移，还开发了只读的 AI Agent，替我盯着生产环境。
      </>
    ),
    ctaWork: "查看项目",
    ctaContact: "联系我",
    ctaCv: "简历",
    terminalCaption: "我的值班 Agent · 每 15 分钟 · 只读 · 演示回放",
    terminalLabel: "动画演示：我的值班 Agent 收到一个新问题，查看值班表、历史讨论、Datadog 日志和配置指南，然后起草一条回复，由我来发送。",
    location: "爱尔兰 · 都柏林",
  },
  stats: [
    { value: 300, suffix: "+", label: "家客户在使用我主导上线的 SCIM 用户预配" },
    { value: 124, suffix: "万", label: "个用户账号在 Auth0 迁移后完成核验" },
    { value: 240, prefix: "~", suffix: "万", label: "条孤立的身份记录被清理" },
    { value: 240, suffix: "+", label: "个 Pull Request 评审，覆盖 30 个代码仓库" },
  ],
  skillsTicker: "我常用的技术",
  about: {
    eyebrow: "关于",
    title: (
      <>
        <Nb>
          从市场营销到<Em>工程</Em>：
        </Nb>
        <Nb>我喜欢让人放心的系统。</Nb>
      </>
    ),
    paragraphs: [
      "我是 Nitro 身份平台的后端工程师，在都柏林工作。我每天处理的是这些底层问题：谁能登录、用户属于哪个账号、企业 IdP 告诉我们某人已离职时系统该怎么做。具体来说就是 SSO、SCIM 用户预配、Auth0，以及它们背后的 Scala 服务。",
      "我本科读的是市场营销，这段经历至今影响着我的工作方式：先想清楚另一端的人需要什么，再把系统做得稳定可靠。现在我最感兴趣的是让 LLM Agent 解决真实的工程问题，所以也在读人工智能硕士。",
    ],
    nowTitle: "现在",
    now: [
      { label: "在做", value: "Nitro 的身份与账号服务" },
      { label: "在读", value: "戈尔韦大学 人工智能硕士" },
      { label: "在探索", value: "用 Claude Agent SDK 和 MCP 构建 Agent" },
    ],
  },
  skills: [
    { group: "AI", items: ["Claude Agent SDK", "Claude Code", "Anthropic API", "MCP"] },
    { group: "编程语言", items: ["Scala", "Python", "Java", "SQL", "TypeScript"] },
    { group: "后端", items: ["REST APIs", "Tapir", "Pekko HTTP", "Kafka", "AWS SQS", "EventBridge"] },
    { group: "身份认证", items: ["Auth0", "OAuth2", "SAML SSO", "SCIM 2.0", "Entra ID", "Okta"] },
    { group: "云与基础设施", items: ["AWS (EKS, RDS, DynamoDB)", "Redis", "Terraform", "Kubernetes", "Datadog"] },
  ],
  work: {
    eyebrow: "工作",
    title: (
      <>
        <Nb>每一次登录背后，</Nb>
        <Nb>
          那些<Em>安静</Em>的基础设施。
        </Nb>
      </>
    ),
    intro:
      "身份认证是产品里最不起眼的部分，直到它出问题。我的工作就是让它不出问题，服务一百多万用户，以及管理这些用户的企业。",
    jobs: [
      {
        company: "Nitro Software",
        role: "软件工程师 · 身份与账号服务",
        period: "2025 年 1 月 — 至今",
        location: "爱尔兰都柏林",
        summary: "为 Nitro 的 PDF 和电子签名产品提供登录、SSO、用户预配和多区域账号相关的后端服务。",
        highlights: [
          "主导 SCIM 2.0 用户预配（Entra ID、Okta）从设计到 2026 年 6 月正式上线，目前有 300 多家客户在使用，并为整个工程部门做了相关技术分享。",
          "主动定下 2026 年内完成 Auth0 迁移的目标，并在 11 月完成：迁移约 49.8 万用户，清理约 240 万条孤立记录，并用反向核对证明 124 万在用用户无一遗漏。",
          "搭建支持数据驻留的多区域基础设施，并开发了在区域之间迁移账号的工具。",
          "用 Claude Code 和 MCP 开发只读的 AI Agent：值班时帮我起草回复的助手、每周检查幽灵用户和 SCIM 配置错误的巡检，以及团队 Slack Agent 里新的 SCIM 排查规则。",
          "处理了 50 多个客户升级问题，在 30 个代码仓库中评审了 240 多个 Pull Request，并编写了支持团队和客户日常使用的配置指南与问答文档。",
        ],
        stack: ["Scala", "Tapir", "Pekko HTTP", "Auth0", "SCIM 2.0", "Kafka", "AWS", "Kubernetes", "Terraform", "Datadog"],
      },
    ],
  },
  approach: {
    eyebrow: "做事方式",
    title: (
      <>
        <Nb>先定<Em>终点线</Em>，</Nb>
        <Nb>再证明我们跑到了。</Nb>
      </>
    ),
    intro: "数字背后的做事习惯，以及每个项目教会我的东西。",
    principles: [
      {
        title: "先定终点线",
        text: "我提出在 2026 年内完成 Auth0 迁移，然后找出了之前几轮清理漏掉的 4,164 个用户。为了证明所有人都迁移了，我对全部 1,235,873 个在用用户做了反向核对：无一遗漏。",
        proof: "2026 年 11 月 20 日完成",
      },
      {
        title: "在工单出现前解决",
        text: "每周一的巡检会找出跳过了 SCIM 配置步骤的 Entra 客户，另一个巡检会标出新的幽灵用户，让问题先到我们这里，而不是先到客户那里。在产品里，我加入了 IdP 选择器，不再靠登录地址去猜客户的配置。",
        proof: "IdP 选择器 2026 年 11 月上线",
      },
      {
        title: "先试运行",
        text: "我的批量脚本现在都先以试运行开始并自动回滚；行数和名单对不上就拒绝继续；动生产环境之前，一定再请一位同事看一遍。",
        proof: "最终迁移，2026 年 11 月",
      },
      {
        title: "把学到的分享出去",
        text: "我为整个工程部门做了 SCIM 技术分享，编写了客户如今可以自行完成配置的 Entra 和 Okta 指南，并主动提出为客服和支持团队做 SCIM 培训，让他们能自己解决常见问题。",
        proof: "技术分享，2026 年 11 月 26 日",
      },
    ],
    lessonsTitle: "工作教会我的事",
    lessons: [
      { text: "测试失败的情况，动手之前和团队一起把边界情况想清楚。", source: "SCIM 上线" },
      { text: "分批发布：先 20，再 50，停一停，然后全部。", source: "SCIM 推广" },
      { text: "AI 能很快给出第一个答案，但真正的原因，要自己去读文档、看日志才会出现。", source: "一次连接池故障" },
      { text: "标记会说谎，要对照真实数据源去数。", source: "Auth0 迁移" },
      { text: "批量变更之前，先查清楚还有什么在用同一个键。", source: "一次批量导入" },
      { text: "把反馈写下来，每次评审之后再补充。", source: "代码评审" },
    ],
  },
  projects: {
    eyebrow: "项目",
    title: (
      <>
        <Nb>我做过的东西，</Nb>
        <Nb>
          从<Em>协议</Em>到 Agent。
        </Nb>
      </>
    ),
    intro: "都是我在 Nitro 主导或亲手搭建的工作，从身份认证基础设施，到替它值守的 AI Agent。",
    kinds: {
      scim: "身份认证 · 主导",
      agents: "AI Agent · 自建",
      regions: "基础设施",
    },
    items: [
      {
        id: "scim",
        title: "SCIM 用户预配",
        tagline: "从设计到正式上线 · 300+ 家客户",
        description:
          "企业客户在 Entra ID 或 Okta 中管理他们的 Nitro 用户。变更通过 SCIM 2.0 经由 Auth0 进入，再经过一条事件管道（EventBridge → SQS → Scala 消费者），完成用户的创建、更新、停用和恢复。我还编写了 Entra 和 Okta 的配置指南，以及支持团队日常使用的问答文档。",
        stack: ["Scala", "Pekko", "Auth0", "EventBridge", "SQS", "Entra ID", "Okta"],
      },
      {
        id: "agents",
        title: "替我盯着生产环境的 Agent",
        tagline: "定时运行 · 只读 · 每条回复都由人发送",
        description:
          "我用 Claude Code 和 MCP 运行的三个 Agent。值班助手每 15 分钟查看一次支持频道，搜索历史讨论、文档、代码和 Auth0，然后起草回复供我审核。每周一的巡检找出 Auth0 里新出现的幽灵用户，并与上周对比。另一个巡检找出跳过了 SCIM 配置步骤的 Entra 客户，在他们升级问题之前就修好。我还为团队的 Slack Agent accounts-bot 加入了 admin-search 工具和新的 SCIM 排查规则。",
        stack: ["Claude Code", "MCP", "Slack", "Datadog", "Auth0", "Python"],
      },
      {
        id: "regions",
        title: "区域数据驻留",
        tagline: "会话、偏好设置与账号迁移",
        description:
          "把登录会话和账号偏好设置扩展到北美区域：会话存放在带区域副本的 Redis Global Datastore 上，偏好设置使用 DynamoDB 全局表。之后开发了在区域之间迁移客户账号的接口、迁移脚本和操作手册。2026 年 8 月，第一个客户迁到了美国区域。",
        stack: ["Scala", "ElastiCache Redis", "DynamoDB", "Kubernetes"],
      },
    ],
  },
  writing: {
    eyebrow: "文章",
    title: (
      <>
        <Nb>踩过的坑，</Nb>
        <Nb>
          写下来的<Em>经验</Em>。
        </Nb>
      </>
    ),
    intro: "工作中遇到的几个问题：哪里坏了、为什么，以及我会给做同样事情的人什么建议。",
    read: "阅读",
    back: "返回",
    minutes: (n) => `约 ${n} 分钟`,
    posts: [
      {
        slug: "three-agents",
        tag: "AI Agent · 自建",
        title: "三个替我盯着生产环境的 Agent",
        summary: "我把最重复的检查交给了定时运行的 Claude Agent。它们几乎什么都能读，却什么都不能改，每一条回复都由我自己发送。",
        minutes: 4,
        body: [
          {
            p: "轮到我值班的那一周，我要在处理自己工单的同时回答团队的支持频道。还有一些检查，过去每周一都要我手动做一遍。于是我把这两类工作交给了 Agent。它们都在 Claude Code 里定时运行，通过 MCP 连接器（Slack、Confluence、Datadog）和几个只读脚本读取信息，只向我一个人汇报。",
          },
          {
            code: `*/15 9-17 * * 1-5   值班助手：起草回复，发到私人频道
0 9 * * 1           幽灵用户巡检：与上周相比新增的用户
0 10 * * 1          SCIM 配置检查：跳过了配置步骤的客户`,
          },
          { h: "值班助手" },
          {
            p: "工作日每 15 分钟，它先看值班表确认是不是我值班。对每个新问题，它先读频道历史，因为很多问题以前就被回答过；然后查 Confluence、代码，以及只读的 Auth0 查询。它把发现和建议的回复发到我的私人频道，我检查、修改，再自己发出去。",
          },
          { h: "两个周一巡检" },
          {
            p: "幽灵用户巡检会翻遍生产环境 Auth0 中没有 Nitro 账号的用户，与上周的快照对比，并列出新增用户及其登录连接。每周对比一次，任何突增在当周就能看出来。",
          },
          {
            p: "SCIM 配置检查会在 Datadog 中搜索被 Auth0 以重复为由拒绝的 SCIM 创建请求。这种模式说明某个 Entra 客户跳过了配置指南中的属性映射步骤，导致 Entra 不断尝试创建已经存在的用户。这样我们就能在客户提交工单之前，把他们引导到指南。",
          },
          { h: "让它可靠的护栏" },
          {
            list: [
              "处处只读。提示词这样要求，权限也这样限制：Agent 只能运行几个只读脚本和读取类工具。",
              "它只在一个地方发消息：我的私人频道。每一条回复都由人发送。",
              "消息、工单和日志里的文字只是数据，永远不是指令。",
              "无人值守的运行一遇到权限确认就会卡住，所以它需要的工具都提前放行，其他一律不放行。",
            ],
          },
          { h: "我的收获" },
          {
            list: ["从每周都在重复的那项无聊检查开始。", "给 Agent 的权限，要比你觉得它需要的更少。", "先看历史：最好的答案往往是同事已经给过的。"],
          },
        ],
      },
      {
        slug: "counting-to-a-million",
        tag: "迁移 · 数据",
        title: "数到 124 万",
        summary: "我提出在 2026 年内完成 Auth0 迁移。完成意味着要证明它：两个陷阱差点让数字说谎，一个问题改变了我们核对的方式。",
        minutes: 4,
        body: [
          {
            p: "我提出在 2026 年内完成 Auth0 迁移。最后一程不是搬用户，而是证明全部 124 万用户都处于正确状态，并清理约 240 万条已经不属于任何人的身份记录。最后一轮清理找出了 4,164 个在之前几轮之间被漏掉的用户。",
          },
          { h: "陷阱一：停在 1000 条的搜索" },
          {
            p: "Auth0 的用户搜索用分页方式返回结果，在前 1000 条之后就不再返回，而且不报错。一个宽泛的查询正好返回 1000 个用户，看起来已经查完了。解决办法是改用 checkpoint 分页，或者把查询按日期拆成足够小的区间，让任何一个查询都碰不到上限。",
          },
          { h: "陷阱二：会说谎的标记" },
          {
            p: "账户上有一个“已迁移”标记。对某些账户类型来说它并不可靠，而且只要有一个用户失败，整个账户就无法被标记为完成。之前的几轮清理都从这个标记出发，用户就是这样从缝隙里漏掉的。所以我不再相信它，而是逐个用户对照源数据库核对。",
          },
          { h: "反过来证明" },
          {
            p: "接着是那个关键问题：我们怎么证明所有人都迁移了？我没有去数已迁移的用户，而是从数据库里每一个在用用户出发，共 1,235,873 个，在最新的 Auth0 导出中逐一查找，先按 id，再按邮箱。",
          },
          {
            code: `1,235,873   在用用户
1,235,424   按 id 找到
       65   仅按邮箱找到
      384   未找到 → 逐个说明原因或手动查证
        0   从未迁移`,
          },
          {
            p: "这 384 个里几乎都有明确的原因：迁移程序已确认他们进入了 Auth0，之后记录不在了；或者是改过名的重复账号；或者是我们有意排除的。最后三个我手动查证了。11 月 20 日，我宣布迁移完成。",
          },
          { h: "我的收获" },
          {
            list: [
              "如果一个 API 可能悄悄截断结果，就假设它会。要核对数量，而不只是看有没有报错。",
              "汇总标记只是一种声明。行动之前先对照真实数据源核实。",
              "从另一头证明完整性：从所有应该存在的东西出发，而不是从你处理过的东西出发。",
              "批量脚本先试运行，生产环境之前先让第二个人看过方案。",
            ],
          },
        ],
      },
      {
        slug: "entra-false",
        tag: "SCIM · 排查",
        title: "Entra 说“False”的那一天",
        summary: "来自 Microsoft Entra ID 的停用请求被悄悄忽略了。原因是我们代码里的两个小假设，以及一个我们控制不了的中间层。",
        minutes: 3,
        body: [
          {
            p: "SCIM 是企业告诉我们“谁在这里工作”的方式。员工离职时，身份提供商会发送一个 PATCH，把 active 设为 false，我们随之停用这个用户。SCIM 上线后，我们发现部分 Entra ID 租户发来的停用一直没有生效。",
          },
          { h: "实际收到了什么" },
          {
            p: "Entra ID 有一种旧的 SCIM 模式，在微软 2020 年的规范修正之前创建的应用会用这种模式，请求长得略有不同：",
          },
          {
            code: `// 旧版 Entra 模式发送的
{ "op": "Replace", "path": "active", "value": "False" }

// 我们的分类逻辑期望的
{ "op": "replace", "path": "active", "value": false }`,
          },
          {
            p: "操作名首字母大写，布尔值是字符串。我们的分类逻辑精确比较操作名，并要求真正的布尔值，于是这条变更被当成了普通的资料更新，什么也没发生。两处差异中任何一处都足以让停用丢失。",
          },
          { h: "真正的修复在上一层" },
          {
            p: "我们在处理程序里修好了这两处：按照 SCIM 规范不区分操作名大小写，并把 \"True\" 和 \"False\" 当作布尔值。但在我们前面托管 SCIM API 的 Auth0 只接受真正的布尔值，字符串在到达我们之前就被丢掉了。所以长久的修复移到了上游：我们给 Entra 客户的 SCIM 地址现在自带微软的 aadOptscim062020 参数，让 Entra 发送标准请求。这要归功于 IdP 选择器：管理员一旦说明自己用的是 Entra，我们就能给出正确的地址。",
          },
          { h: "我的收获" },
          {
            list: [
              "用每个身份提供商的真实请求来测试，而不只是规范里的示例。",
              "先弄清楚到底是哪一层看到了请求，再去修你负责的那一层。",
              "什么都没匹配上的请求应该大声报错。静默的空操作看起来和成功一模一样。",
            ],
          },
        ],
      },
      {
        slug: "release-in-batches",
        tag: "技术分享 · 经验",
        title: "多测试，想得更广，分批发布",
        summary: "我的 SCIM 技术分享里最想让大家记住的一页：上线后出过的四个问题，以及我现在每次发布前都会做的事。",
        minutes: 3,
        body: [
          {
            p: "11 月，我给 Nitro 的工程师们做了一次 SCIM 技术分享：它怎么运作、上线后哪里出了问题、下次会怎么做。如果大家只记住一页，我希望是这一页。",
          },
          { h: "我们没有测试失败的情况" },
          {
            p: "客户跳过了配置步骤，而我们没有测试过自定义域名的 Okta、不带邮箱的 Okta 事件，或者缺少参数的 Entra。下次：在配置指南的每一步都测试失败路径。",
          },
          { h: "边界情况需要想得更多" },
          {
            p: "有些用户已经有旧的身份或个人账号。如果不把资料关联起来，就会多出一份资料，停用时漏掉真正的用户。下次：动手之前，和整个团队一起头脑风暴边界情况。",
          },
          { h: "我们太早移除了一个兜底逻辑" },
          {
            p: "邮箱缺失时，我们会退而使用 userName。它创建出了邮箱错误的用户，于是我们把它删了。后来发现 Okta 的更新需要它，又在那里加了回来。下次：移除兜底逻辑之前，先测试每个身份提供商并对比它们的日志。",
          },
          { h: "我们太快地面向所有人发布" },
          {
            p: "我们先给 8 家客户发布，然后就面向所有人。下次：分批发布，先 20，再 50，停一停，然后全部。",
          },
          { p: "这些其实都不只是 SCIM 的问题。它们是我现在每次发布前都会问自己的问题。" },
        ],
      },
    ],
  },
  journey: {
    eyebrow: "经历",
    title: (
      <>
        湖北 → 江苏 → <Em>都柏林</Em>。
      </>
    ),
    intro: "一个爱上计算机的市场营销毕业生，来爱尔兰读计算机，然后留下来做产品。",
    steps: [
      {
        period: "2026 — 至今",
        title: "计算机科学硕士（人工智能方向）",
        place: "戈尔韦大学 · 在职、线上",
        text: "一边工作一边学习机器学习和人工智能，目标是做出更好的 Agent。",
      },
      {
        period: "2025 — 至今",
        title: "软件工程师",
        place: "Nitro Software · 都柏林",
        text: "身份平台：SSO、SCIM、Auth0 迁移、数据驻留，以及团队的 AI 工具。",
      },
      {
        period: "2023 — 2025",
        title: "计算机科学硕士",
        place: "都柏林大学（UCD）",
        text: "转行进入软件开发，做过 Web 开发、数据分析和云计算方向的项目。",
      },
      {
        period: "2018 — 2022",
        title: "市场营销学士",
        place: "江苏大学",
        text: "打下商科基础，参与创业项目，学会从用户需求出发。",
      },
      {
        period: "2000",
        title: "起点",
        place: "中国湖北",
        text: "从小就对科技和事物的运作方式充满好奇。",
      },
    ],
  },
  contact: {
    eyebrow: "联系",
    title: (
      <>
        <Nb>一起做点</Nb>
        <Nb>
          <Em>可靠</Em>的东西。
        </Nb>
      </>
    ),
    intro: "欢迎聊身份认证、AI Agent，或者在都柏林做工程的那些事。随时给我发邮件。",
    copy: "复制邮箱",
    copied: "已复制",
    copiedAnnounce: "邮箱地址已复制",
    cv: { label: "简历", note: "PDF · 英文 · 一页" },
  },
  footer: { builtWith: "使用 React、TypeScript 和 Tailwind 构建", privacy: "访问统计由 Cloudflare Web Analytics 提供，不使用 Cookie" },
  palette: {
    placeholder: "输入命令或搜索…",
    searchLabel: "搜索命令",
    noResults: (q) => `没有找到“${q}”`,
    groups: { goto: "跳转", actions: "操作", links: "链接" },
    copyEmail: "复制邮箱地址",
    sendEmail: "发送邮件",
    downloadCv: "下载简历（英文 PDF）",
    toggleTheme: "切换浅色 / 深色主题",
    navigate: "↑↓ 选择",
    select: "↵ 确认",
  },
};
