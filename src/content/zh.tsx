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
    terminalCaption: "scimbot · 我开发的支持 Agent · 演示回放",
    terminalLabel: "动画演示：Slack Agent scimbot 用只读工具检索文档和代码，回答一个 SCIM 支持问题。",
    location: "爱尔兰 · 都柏林",
  },
  stats: [
    { value: 264, suffix: "", label: "家客户在使用我主导上线的 SCIM 用户预配" },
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
    photoAlt: "Yuhang 在晴天里站在一座绿色的钢桥上",
    photoCaption: "软件工程师 · 爱尔兰都柏林",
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
          "主导 SCIM 2.0 用户预配（Entra ID、Okta）从设计到 2026 年 6 月正式上线，目前有 264 家客户在使用。",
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
      scimbot: "AI Agent",
      regions: "基础设施",
      accountsbot: "AI Agent · 团队项目",
      skills: "开发工具",
    },
    items: [
      {
        id: "scim",
        title: "SCIM 用户预配",
        tagline: "从设计到正式上线 · 264 家客户",
        description:
          "企业客户在 Entra ID 或 Okta 中管理他们的 Nitro 用户。变更通过 SCIM 2.0 经由 Auth0 进入，再经过一条事件管道（EventBridge → SQS → Scala 消费者），完成用户的创建、更新、停用和恢复。我还编写了 Entra 和 Okta 的配置指南，以及支持团队日常使用的问答文档。",
        stack: ["Scala", "Pekko", "Auth0", "EventBridge", "SQS", "Entra ID", "Okta"],
      },
      {
        id: "scimbot",
        title: "scimbot",
        tagline: "回答 SCIM 支持问题的 Slack Agent",
        description:
          "帮支持和解决方案工程师回答“这个客户的 SCIM 配置为什么看起来有问题？”。基于 Claude Agent SDK，通过 MCP 连接文档。没有向量数据库：Agent 通过只读的工具白名单直接读取文档、团队 skill 和源代码，所以答案永远基于最新内容。",
        stack: ["Claude Agent SDK", "MCP", "Python", "Slack"],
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
      {
        id: "skills",
        title: "团队的 Claude Code",
        tagline: "Skills、评审机器人和工作规范",
        description:
          "把团队的后端规范和 SCIM 领域知识封装成 Claude Code skills，在 CI 中加入 Claude 代码评审，并编写了团队每天使用的提交与评审工作流。",
        stack: ["Claude Code", "Skills", "GitHub Actions"],
      },
    ],
  },
  journey: {
    eyebrow: "经历",
    title: (
      <>
        湖北 → 上海 → <Em>都柏林</Em>。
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
        period: "2022 — 2023",
        title: "咨询项目助理",
        place: "Pamirs Consulting · 上海",
        text: "为客户对接行业专家，帮助他们做出更好的战略决策。",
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
  life: {
    eyebrow: "工作之外",
    title: (
      <>
        <Nb>健身、咖啡拉花，</Nb>
        <Nb>
          还有<Em>长途自驾</Em>。
        </Nb>
      </>
    ),
    text: "不在排查身份认证问题的时候，我会去健身房、练习咖啡拉花，或者在去新地方的路上。",
    interests: ["健身", "咖啡拉花", "自驾旅行", "博物馆与建筑", "美食"],
    photos: [
      { alt: "Yuhang 在自驾途中握着方向盘微笑，窗外是雪山", caption: "自驾" },
      { alt: "Yuhang 在博物馆大厅里看一座大理石雕像", caption: "博物馆" },
      { alt: "Yuhang 坐在户外餐桌前，桌上摆满了菜", caption: "美食" },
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
    toggleTheme: "切换浅色 / 深色主题",
    navigate: "↑↓ 选择",
    select: "↵ 确认",
  },
};
