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
        的迁移，现在把 LLM Agent 用到团队的日常工程工作中。
      </>
    ),
    ctaWork: "查看项目",
    ctaContact: "联系我",
    ctaCv: "简历",
    terminalCaption: "accounts-bot · 团队的 Slack Agent · 演示回放",
    terminalLabel: "动画演示：团队的 Slack Agent accounts-bot 查询用户及其 SCIM 事件，解释一次 Okta 停用请求为什么被丢弃。",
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
          "主导 SCIM 2.0 用户预配（Entra ID、Okta）从设计到 2026 年 6 月正式上线，目前有 300 多家客户在使用。",
          "完成 Auth0 迁移：迁移约 49.8 万用户，清理约 240 万条孤立记录，并核验了全部 124 万用户。",
          "搭建支持数据驻留的多区域基础设施，并开发了在区域之间迁移账号的工具。",
          "在 CI 中加入 Claude 代码评审，并为团队的 LLM 支持 Agent 开发工具。",
          "处理了 50 多个客户升级问题，在 30 个代码仓库中评审了 240 多个 Pull Request。",
        ],
        stack: ["Scala", "Tapir", "Pekko HTTP", "Auth0", "SCIM 2.0", "Kafka", "AWS", "Kubernetes", "Terraform", "Datadog"],
      },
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
    intro: "都是我在 Nitro 主导或参与的工作，从身份认证基础设施，到支撑它的 AI Agent。",
    kinds: {
      scim: "身份认证 · 主导",
      regions: "基础设施",
      accountsbot: "AI Agent · 团队项目",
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
        id: "regions",
        title: "区域数据驻留",
        tagline: "会话、偏好设置与账号迁移",
        description:
          "把登录会话和账号偏好设置扩展到北美区域：会话存放在带区域副本的 Redis Global Datastore 上，偏好设置使用 DynamoDB 全局表。之后开发了在区域之间迁移客户账号的接口、迁移脚本和操作手册。2026 年 8 月，第一个客户迁到了美国区域。",
        stack: ["Scala", "ElastiCache Redis", "DynamoDB", "Kubernetes"],
      },
      {
        id: "accountsbot",
        title: "accounts-bot",
        tagline: "团队的 Slack 运维 Agent · 参与贡献",
        description:
          "Account Services 团队每天都在用的 Slack Agent：核对账单与权限是否一致、生成用户报告、排查 SCIM 问题、查询值班表。事实由普通 Python 代码计算，Claude 只负责理解请求和组织回答；如果两者不一致，校验逻辑会换回真实结论。我为它加入了 admin-search 工具，并让 SCIM 排查能解释新的 Okta 失败场景。",
        stack: ["Python", "Anthropic API", "Slack", "Kubernetes"],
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
        slug: "entra-false",
        tag: "SCIM · 排查",
        title: "Entra 说“False”的那一天",
        summary: "来自 Microsoft Entra ID 的停用请求被悄悄忽略了。原因是对请求格式的两个小假设，任何一个都足以让请求失效。",
        minutes: 3,
        body: [
          {
            p: "SCIM 是企业告诉我们“谁在这里工作”的方式。员工离职时，身份提供商会发送一个 PATCH，把 active 设为 false，我们随之停用这个用户。SCIM 上线后，我们发现部分 Entra ID 租户发来的停用一直没有生效。",
          },
          { h: "实际收到了什么" },
          {
            p: "日志显示请求确实到了，只是处理程序没有把它识别为停用。Entra ID 有一种旧的 SCIM 模式，在微软 2020 年的规范修正之前创建的应用会用这种模式，请求长得略有不同：",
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
          { h: "修复" },
          {
            p: "按照 SCIM 规范，不区分操作名的大小写；在边界处接受 \"True\" 和 \"False\" 作为布尔值，只转换一次，后面的代码只看到一种格式。链路中有一部分不在我们的代码里，所以配置指南也会提醒管理员打开微软的 aadOptscim062020 开关，让 Entra 发送标准请求。",
          },
          { h: "我的收获" },
          {
            list: [
              "用每个身份提供商的真实请求来测试，而不只是规范里的示例。",
              "什么都没匹配上的请求应该大声报错。静默的空操作看起来和成功一模一样。",
              "在边界处统一格式一次，系统其余部分只面对一种形态。",
            ],
          },
        ],
      },
      {
        slug: "facts-from-code",
        tag: "AI Agent · 设计",
        title: "事实交给代码，措辞交给模型",
        summary: "团队的 Slack Agent 如何保持可信：普通代码决定答案，Claude 只负责解释，再由一道检查确认两者一致。",
        minutes: 3,
        body: [
          {
            p: "我们团队有一个叫 accounts-bot 的 Slack Agent，用来回答支持问题：这个客户的账单和权限是否一致、这个用户为什么没被创建、今天谁值班。它主要由一位同事开发，我为它加了 admin-search 工具，并扩展了 SCIM 排查。从中学到的最有用的，是一条设计原则，而不是什么提示词技巧。",
          },
          { h: "把工作拆开" },
          {
            p: "当有人问“为什么 Okta 的停用被丢弃了”，Agent 会调用工具查出这个用户和最近的 SCIM 事件。接着由一个普通的 Python 函数给出结论，例如“因为 Okta 没有发送邮箱地址而被丢弃”。Claude 负责理解问题、选择工具、用自然语言写出回答，但从不自己下结论。",
          },
          {
            code: `# 简化示意
events  = scim_events(account, days=7)
verdict = triage(events)          # 确定性逻辑，有单元测试
answer  = claude.explain(question, events, verdict)
if not agrees(answer, verdict):   # 检查
    answer = template(verdict)`,
          },
          { h: "为什么需要这道检查" },
          {
            p: "模型非常擅长听起来正确。如果写出来的回答和算出来的结论矛盾，检查会丢掉这段措辞，改发一条朴素的模板回答。支持工程师会根据这些回答采取行动，一个朴素但正确的回答胜过一个漂亮但错误的回答。",
          },
          { h: "我的收获" },
          {
            list: [
              "语言的活交给模型，事实交给代码。",
              "每个新的失败场景，先在排查逻辑里写成有测试的规则，再让模型学会解释它。",
              "按模型会出错的那一天来设计，因为那一天一定会来。",
            ],
          },
        ],
      },
      {
        slug: "counting-to-a-million",
        tag: "迁移 · 数据",
        title: "数到 124 万",
        summary: "完成向 Auth0 的用户迁移，意味着要证明每个账户都是对的。有两个陷阱差点让数字说谎。",
        minutes: 3,
        body: [
          {
            p: "Auth0 迁移的最后一程不是搬用户，而是证明全部 124 万用户都处于正确状态，并清理约 240 万条已经不属于任何人的身份记录。有两件事差点让我们的统计出错。",
          },
          { h: "陷阱一：停在 1000 条的搜索" },
          {
            p: "Auth0 的用户搜索用分页方式返回结果，在前 1000 条之后就不再返回，而且不报错。一个宽泛的查询正好返回 1000 个用户，看起来已经查完了。解决办法是改用 checkpoint 分页，或者把查询按日期拆成足够小的区间，让任何一个查询都碰不到上限。",
          },
          { h: "陷阱二：会说谎的标记" },
          {
            p: "账户上有一个“已迁移”标记。对某些账户类型来说它并不可靠，而且只要有一个用户失败，整个账户就无法被标记为完成。我们不再相信这个标记，而是逐个用户对照源数据库核对。",
          },
          { h: "我的收获" },
          {
            list: [
              "如果一个 API 可能悄悄截断结果，就假设它会。要核对数量，而不只是看有没有报错。",
              "汇总标记只是一种声明。行动之前先对照真实数据源核实。",
              "任何批量删除之前，都要先做一次试运行，并让人看过名单。",
            ],
          },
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
  },
  footer: { builtWith: "使用 React、TypeScript 和 Tailwind 构建" },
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
