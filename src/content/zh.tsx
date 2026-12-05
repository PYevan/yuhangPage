import { Glow, Nb } from "../components/ui/Em";
import { ZH_POSTS } from "./posts.zh";
import type { Content, Slide } from "./types";

/** Shown with the SCIM talk and on the SCIM project card. */
const architectureSlide: Slide = {
  file: "scim-architecture",
  label: "架构",
  alt: "架构页：Entra ID 和 Okta 把 SCIM 请求发给 Auth0，由 Auth0 托管 SCIM 接口。EventBridge 把 SCIM 日志投进 SQS 队列，失败会重试，最后进死信队列。Nitro 的 provisioning 服务从队列拉取事件，再调用 identity adaptor、license 服务和 Kafka user-events。管理员在 Admin Portal 里通过 account 服务开启 SCIM。",
};

export const zh: Content = {
  lang: "zh",
  name: "廉宇航",
  meta: {
    title: "廉宇航（Yuhang Lian）— 软件工程师",
    description:
      "廉宇航（Yuhang Lian，英文名 Evan），在都柏林做后端，专注身份认证基础设施和 AI Agent。Scala、AWS、Auth0、SCIM、Claude Agent SDK。",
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
    toLight: "切换到浅色模式",
    toDark: "切换到深色模式",
    switchLang: "Switch to English",
    skip: "跳到正文",
  },
  hero: {
    badge: "戈尔韦大学 AI 硕士在读",
    title: (
      <>
        <Nb>你好，我是廉宇航。</Nb>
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
        <span className="text-fg">Nitro</span> 后端工程师。主导了 SCIM 用户同步从设计到上线，收尾了向 Auth0
        的用户迁移，还写了几个只读的 AI Agent 帮我盯生产环境。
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
  about: {
    eyebrow: "关于",
    title: (
      <>
        <Nb>营销出身的</Nb>
        <Nb>后端工程师。</Nb>
      </>
    ),
    paragraphs: [
      "我在都柏林的 Nitro 做后端，负责身份平台。每天打交道的是这些问题：谁能登录，用户归属哪个账号，企业的 IdP 说某人离职了，系统该怎么处理。具体来说，就是 SSO、SCIM、Auth0，以及背后的一堆 Scala 服务。",
      "本科学的是市场营销，这段经历到现在还影响着我做事的方式：先想清楚用的人需要什么，再把系统做稳。现在最让我兴奋的，是让 LLM Agent 去解决真实的工程问题，所以我一边上班，一边读 AI 硕士。",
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
        <Nb>在 Nitro，</Nb>
        <Nb>我负责登录和</Nb>
        <Nb>用户账号这一块。</Nb>
      </>
    ),
    jobs: [
      {
        company: "Nitro Software",
        role: "软件工程师 · 身份与账号服务",
        period: "2025 年 1 月 — 至今",
        location: "爱尔兰都柏林",
        summary: "负责 Nitro PDF 和电子签名产品背后的登录、SSO、用户同步和多区域账号服务。",
        highlights: [
          {
            lead: "主导 SCIM 用户同步",
            text: "从方案设计到 2026 年 6 月正式上线（Entra ID、Okta），并给全体工程师做了技术分享。",
          },
          {
            lead: "收尾 Auth0 迁移",
            text: "定下 2026 年内完成的目标，11 月如期做完：迁移约 49.8 万用户，清理孤儿记录，每个在用的用户都核对了一遍。",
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
            lead: "升级工单、Code Review 和文档",
            text: "处理了 50 多个升级工单，在团队的各个仓库做 Code Review，还写了支持团队和客户都在用的配置指南和 FAQ。",
          },
        ],
        stack: ["Scala", "Tapir", "Pekko HTTP", "Auth0", "SCIM 2.0", "Kafka", "AWS", "Kubernetes", "Terraform", "Datadog"],
      },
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
    viewSlide: "架构图",
    items: [
      {
        id: "scim",
        title: "SCIM 用户同步",
        tagline: "从设计到全面上线，2026 年 6 月",
        description:
          "企业客户在 Entra ID 或 Okta 里管理自己的 Nitro 用户：变更通过 SCIM 2.0 经 Auth0 进来，再由事件管道（EventBridge → SQS → Scala）完成创建、更新、停用和恢复。配置指南和支持团队用的 FAQ 也是我写的。",
        stack: ["Scala", "Pekko", "Auth0", "EventBridge", "SQS", "Entra ID", "Okta"],
        slide: architectureSlide,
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
        <Nb>做这些系统时，</Nb>
        <Nb>我学到的东西。</Nb>
      </>
    ),
    intro: "在 Nitro 工作中写下的文章和做过的分享。",
    read: "阅读",
    back: "返回",
    minutes: (n) => `约 ${n} 分钟`,
    date: (iso) => {
      const [year, month] = iso.split("-");
      return `${year} 年 ${Number(month)} 月`;
    },
    talksTitle: "技术分享",
    talkNotes: "经验那一页",
    closeSlide: "关闭幻灯片",
    talks: [
      {
        date: "2026-11-26",
        title: "SCIM at Nitro",
        venue: "Nitro 全体工程师（内部）",
        summary: "SCIM 用户同步的完整流程、上线后出过的问题，以及下次会怎么做。",
        notes: "release-in-batches",
        slides: [
          { file: "scim-title", label: "封面", alt: "封面页：SCIM at Nitro，2026 年 11 月 26 日，Evan Lian，Accounts 团队。" },
          architectureSlide,
        ],
      },
    ],
    posts: ZH_POSTS,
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
