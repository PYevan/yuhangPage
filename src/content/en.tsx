import { Em, Glow } from "../components/ui/Em";
import type { Content } from "./types";

export const en: Content = {
  lang: "en",
  meta: {
    title: "Yuhang Lian — Software Engineer",
    description:
      "Yuhang (Evan) Lian — backend engineer in Dublin building identity infrastructure and AI agents. Scala, AWS, Auth0, SCIM, Claude Agent SDK.",
  },
  nav: {
    items: [
      { id: "about", label: "About" },
      { id: "work", label: "Work" },
      { id: "projects", label: "Projects" },
      { id: "journey", label: "Journey" },
      { id: "contact", label: "Contact" },
    ],
    openMenu: "Open menu",
    closeMenu: "Close menu",
    quickActions: "Quick actions…",
    commandMenu: "Open command menu",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
    switchLang: "切换到中文",
    skip: "Skip to content",
  },
  hero: {
    badge: "Studying an MSc in AI · University of Galway",
    title: (
      <>
        Hi, I'm Yuhang.
        <br />I build <Em>identity</Em> systems and the <Glow>AI agents</Glow> that run on them.
      </>
    ),
    lead: (
      <>
        Backend engineer at <span className="text-fg">Nitro</span>. I led SCIM provisioning to general availability,
        finished the migration of 1.2M users to Auth0, and now put LLM agents to work on our engineering workflows.
      </>
    ),
    ctaWork: "See my work",
    ctaContact: "Get in touch",
    terminalCaption: "scimbot · a support agent I built · replayed demo",
    terminalLabel:
      "Animated demo: scimbot, a Slack agent, answers a SCIM support question by searching docs and code with read-only tools.",
    location: "Dublin, Ireland",
  },
  stats: [
    { value: 264, suffix: "", label: "customers on the SCIM provisioning I led to GA" },
    { value: 1.24, decimals: 2, suffix: "M", label: "user accounts verified after the Auth0 migration" },
    { value: 2.4, decimals: 1, prefix: "~", suffix: "M", label: "orphaned identity records cleaned up" },
    { value: 240, suffix: "+", label: "pull requests reviewed across 30 repositories" },
  ],
  skillsTicker: "Technologies I work with",
  about: {
    eyebrow: "About",
    title: (
      <>
        From marketing to <Em>machines</Em>: I like systems that people can trust.
      </>
    ),
    paragraphs: [
      "I'm a backend engineer on Nitro's identity platform in Dublin. My day job is the plumbing that decides who can sign in, which account they belong to, and what happens when an enterprise IdP says a user has left: SSO, SCIM provisioning, Auth0, and the Scala services around them.",
      "I came to software from a marketing degree, which still shapes how I work: start from the person on the other end, then make the system boringly reliable. These days I'm most excited about putting LLM agents to work on real engineering problems, so I'm also studying for an MSc in AI.",
    ],
    photoAlt: "Yuhang Lian on a green steel bridge on a sunny day",
    photoCaption: "Software Engineer · Dublin, Ireland",
    nowTitle: "Right now",
    now: [
      { label: "Building", value: "Identity & account services at Nitro" },
      { label: "Studying", value: "MSc in AI, University of Galway" },
      { label: "Exploring", value: "Agents with the Claude Agent SDK + MCP" },
    ],
  },
  skills: [
    { group: "AI", items: ["Claude Agent SDK", "Claude Code", "Anthropic API", "MCP"] },
    { group: "Languages", items: ["Scala", "Python", "Java", "SQL", "TypeScript"] },
    { group: "Backend", items: ["REST APIs", "Tapir", "Pekko HTTP", "Kafka", "AWS SQS", "EventBridge"] },
    { group: "Identity", items: ["Auth0", "OAuth2", "SAML SSO", "SCIM 2.0", "Entra ID", "Okta"] },
    { group: "Cloud", items: ["AWS (EKS, RDS, DynamoDB)", "Redis", "Terraform", "Kubernetes", "Datadog"] },
  ],
  work: {
    eyebrow: "Work",
    title: (
      <>
        The <Em>quiet</Em> infrastructure behind every sign-in.
      </>
    ),
    intro:
      "Identity is the part of a product nobody notices until it breaks. My job is making sure it doesn't, for more than a million users and the companies that manage them.",
    jobs: [
      {
        company: "Nitro Software",
        role: "Software Engineer, Identity & Account Services",
        period: "Jan 2025 — Present",
        location: "Dublin, Ireland",
        summary:
          "Backend services for sign-in, SSO, user provisioning and multi-region accounts behind Nitro's PDF and e-signature products.",
        highlights: [
          "Led SCIM 2.0 provisioning (Entra ID, Okta) from design to general availability in June 2026; 264 customers now use it.",
          "Finished the Auth0 migration: moved ~498K users, removed ~2.4M orphaned records and verified all 1.24M users.",
          "Built multi-region infrastructure for data residency, plus a tool that moves an account between regions.",
          "Added Claude code review to CI and built tools for the team's LLM support agent.",
          "Resolved 50+ customer escalations and reviewed 240+ pull requests across 30 repositories.",
        ],
        stack: ["Scala", "Tapir", "Pekko HTTP", "Auth0", "SCIM 2.0", "Kafka", "AWS", "Kubernetes", "Terraform", "Datadog"],
      },
    ],
  },
  projects: {
    eyebrow: "Projects",
    title: (
      <>
        Things I've built, from <Em>protocols</Em> to agents.
      </>
    ),
    intro: "Work I've led or contributed to at Nitro, from identity infrastructure to the AI agents that support it.",
    kinds: {
      scim: "Identity · Led",
      scimbot: "AI agent",
      regions: "Infrastructure",
      accountsbot: "AI agent · Team project",
      skills: "Dev tooling",
    },
    items: [
      {
        id: "scim",
        title: "SCIM provisioning",
        tagline: "Led from design to GA · 264 customers",
        description:
          "Enterprise customers manage their Nitro users from Entra ID or Okta. Changes arrive over SCIM 2.0 through Auth0, then run through an event pipeline (EventBridge → SQS → a Scala consumer) that creates, updates, deactivates and reactivates users. I also wrote the Entra and Okta setup guides and the Q&A the support team works from.",
        stack: ["Scala", "Pekko", "Auth0", "EventBridge", "SQS", "Entra ID", "Okta"],
      },
      {
        id: "scimbot",
        title: "scimbot",
        tagline: "A Slack agent for SCIM support",
        description:
          "Answers “why does this customer's SCIM setup look broken?” for support and solution engineers. Built on the Claude Agent SDK with an MCP connection to the docs. There is no vector store: the agent reads the docs, a team skill and the source code directly, through a read-only tool allowlist, so it is never out of date.",
        stack: ["Claude Agent SDK", "MCP", "Python", "Slack"],
      },
      {
        id: "regions",
        title: "Regional data residency",
        tagline: "Sessions, preferences and account moves",
        description:
          "Brought sign-in sessions and account preferences to the North America region: sessions on a Redis Global Datastore with a regional replica, preferences on a DynamoDB global table. Then built the endpoint, migration script and runbook that move a customer account between regions. The first customer moved to the US in August 2026.",
        stack: ["Scala", "ElastiCache Redis", "DynamoDB", "Kubernetes"],
      },
      {
        id: "accountsbot",
        title: "accounts-bot",
        tagline: "The team's Slack ops agent · contributor",
        description:
          "A Slack agent the Account Services team uses every day: billing-versus-access checks, user reports, SCIM triage and the on-call rota. Plain Python computes the facts; Claude only reads the request and phrases the answer, and a guard swaps in the real verdict if they ever disagree. I added its admin-search tool and taught SCIM triage to explain new Okta failure cases.",
        stack: ["Python", "Anthropic API", "Slack", "Kubernetes"],
      },
      {
        id: "skills",
        title: "Claude Code for the team",
        tagline: "Skills, review bots and conventions",
        description:
          "Packaged our backend conventions and SCIM domain knowledge as Claude Code skills, added Claude code review to CI, and wrote commit and review workflows the team uses every day.",
        stack: ["Claude Code", "Skills", "GitHub Actions"],
      },
    ],
  },
  journey: {
    eyebrow: "Journey",
    title: (
      <>
        Hubei → Shanghai → <Em>Dublin</Em>.
      </>
    ),
    intro: "A marketing graduate who fell for computer science, moved to Ireland to study it, and stayed to build things.",
    steps: [
      {
        period: "2026 — now",
        title: "MSc Computer Science (AI)",
        place: "University of Galway · part-time, online",
        text: "Studying machine learning and AI alongside work, aimed at building better agents.",
      },
      {
        period: "2025 — now",
        title: "Software Engineer",
        place: "Nitro Software · Dublin",
        text: "Identity platform: SSO, SCIM, the Auth0 migration, data residency, and AI tooling for the team.",
      },
      {
        period: "2023 — 2025",
        title: "MSc Computer Science",
        place: "University College Dublin",
        text: "Switched careers into software. Projects in web development, data analytics and cloud computing.",
      },
      {
        period: "2022 — 2023",
        title: "Consulting Project Assistant",
        place: "Pamirs Consulting · Shanghai",
        text: "Connected clients with industry experts so they could make better strategic decisions.",
      },
      {
        period: "2018 — 2022",
        title: "BA Marketing",
        place: "Jiangsu University · China",
        text: "Business foundations and entrepreneurial projects. Learned to start from what the user needs.",
      },
      {
        period: "2000",
        title: "Where it started",
        place: "Hubei, China",
        text: "Grew up curious about technology and how things work.",
      },
    ],
  },
  life: {
    eyebrow: "Off the clock",
    title: (
      <>
        Lifting, latte art, and <Em>long drives</Em>.
      </>
    ),
    text: "When I'm not debugging identity flows I'm at the gym, practising latte art, or going somewhere new.",
    interests: ["Lifting weights", "Latte art", "Road trips", "Museums & architecture", "Good food"],
    photos: [
      { alt: "Yuhang smiling at the wheel on a road trip, snowy mountains outside", caption: "Road trips" },
      { alt: "Yuhang in a museum hall looking at a marble statue", caption: "Museums" },
      { alt: "Yuhang at an outdoor table with a spread of dishes", caption: "Good food" },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: (
      <>
        Let's build something <Em>reliable</Em>.
      </>
    ),
    intro: "Happy to talk about identity, AI agents, or engineering in Dublin. My inbox is open.",
    copy: "Copy email",
    copied: "Copied",
    copiedAnnounce: "Email address copied",
  },
  footer: { builtWith: "Built with React, TypeScript & Tailwind" },
  palette: {
    placeholder: "Type a command or search…",
    searchLabel: "Search commands",
    noResults: (q) => `No results for “${q}”`,
    groups: { goto: "Go to", actions: "Actions", links: "Links" },
    copyEmail: "Copy email address",
    sendEmail: "Send an email",
    toggleTheme: "Toggle light / dark theme",
    navigate: "↑↓ navigate",
    select: "↵ select",
  },
};
