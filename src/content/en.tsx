import { Glow } from "../components/ui/Em";
import { EN_POSTS } from "./posts.en";
import type { Content, Slide } from "./types";

/** Shown with the SCIM talk and on the SCIM project card. */
const architectureSlide: Slide = {
  file: "scim-architecture",
  label: "Architecture",
  alt: "Architecture slide: Entra ID and Okta send SCIM calls to Auth0, which hosts the SCIM API. EventBridge picks up the SCIM logs into an SQS queue with retries and a dead-letter queue. Nitro's provisioning service polls it and calls the identity adaptor, the license service and Kafka user-events. Admins turn SCIM on in the Admin Portal through the account service.",
};

export const en: Content = {
  lang: "en",
  name: "Yuhang Lian",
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
      { id: "writing", label: "Writing" },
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
        <br />I build identity systems and the <Glow>AI agents</Glow> that run on them.
      </>
    ),
    lead: (
      <>
        Backend engineer at <span className="text-fg">Nitro</span>. I led SCIM provisioning to general availability,
        finished our migration to Auth0, and build read-only AI agents that watch production for me.
      </>
    ),
    ctaWork: "See my work",
    ctaContact: "Get in touch",
    ctaCv: "CV",
    terminalCaption: "my support-rota agent · every 15 min, read-only · replayed demo",
    terminalLabel:
      "Animated demo: my support-rota agent picks up a new question, checks the rota, past threads, Datadog logs and the setup guide, and drafts a reply for me to send.",
    location: "Dublin, Ireland",
  },
  stats: [
    { value: 300, suffix: "+", label: "customers on the SCIM provisioning I led to GA" },
    { value: 1.24, decimals: 2, suffix: "M", label: "user accounts verified after the Auth0 migration" },
    { value: 2.4, decimals: 1, prefix: "~", suffix: "M", label: "orphaned identity records cleaned up" },
    { value: 240, suffix: "+", label: "pull requests reviewed across 30 repositories" },
  ],
  about: {
    eyebrow: "About",
    title: "A backend engineer who started in marketing.",
    paragraphs: [
      "I'm a backend engineer on Nitro's identity platform in Dublin. My day job is the plumbing that decides who can sign in, which account they belong to, and what happens when an enterprise IdP says a user has left: SSO, SCIM provisioning, Auth0, and the Scala services around them.",
      "I came to software from a marketing degree, which still shapes how I work: start from the person on the other end, then make the system boringly reliable. These days I'm most excited about putting LLM agents to work on real engineering problems, so I'm also studying for an MSc in AI.",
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
    title: "I keep sign-in and user accounts working at Nitro.",
    jobs: [
      {
        company: "Nitro Software",
        role: "Software Engineer, Identity & Account Services",
        period: "Jan 2025 — Present",
        location: "Dublin, Ireland",
        summary:
          "Backend services for sign-in, SSO, user provisioning and multi-region accounts behind Nitro's PDF and e-signature products.",
        highlights: [
          {
            lead: "Led SCIM provisioning",
            text: "Led it from design to general availability (Entra ID, Okta) in June 2026, then gave the tech talk to all of Engineering.",
          },
          {
            lead: "Finished the Auth0 migration",
            text: "Set the 2026 deadline and met it in November: ~498K users moved, orphaned records cleaned up, and every live user checked.",
          },
          {
            lead: "Multi-region data residency",
            text: "Brought sign-in to the North America region, plus a tool that moves a customer account between regions.",
          },
          {
            lead: "Read-only AI agents",
            text: "Built with Claude Code and MCP: a support-rota assistant that drafts answers, and weekly audits for ghost users and SCIM setup errors.",
          },
          {
            lead: "Escalations, code review and guides",
            text: "Handled 50+ escalations, reviewed pull requests across the team's repositories, and wrote the setup guides and Q&A that Support and customers work from.",
          },
        ],
        stack: ["Scala", "Tapir", "Pekko HTTP", "Auth0", "SCIM 2.0", "Kafka", "AWS", "Kubernetes", "Terraform", "Datadog"],
      },
    ],
  },
  projects: {
    eyebrow: "Projects",
    title: "Things I've built, from protocols to agents.",
    intro: "Work I led or built at Nitro, from identity infrastructure to the AI agents that keep an eye on it.",
    kinds: {
      scim: "Identity · Led",
      agents: "AI agents · Built",
      regions: "Infrastructure",
    },
    viewSlide: "Architecture slide",
    items: [
      {
        id: "scim",
        title: "SCIM provisioning",
        tagline: "From design to general availability, June 2026",
        description:
          "Enterprise customers manage their Nitro users from Entra ID or Okta: changes arrive over SCIM 2.0 through Auth0, and an event pipeline (EventBridge → SQS → Scala) creates, updates, deactivates and reactivates them. I also wrote the setup guides and the Q&A Support works from.",
        stack: ["Scala", "Pekko", "Auth0", "EventBridge", "SQS", "Entra ID", "Okta"],
        slide: architectureSlide,
      },
      {
        id: "agents",
        title: "Agents that watch production",
        tagline: "Scheduled, read-only, a human sends every answer",
        description:
          "Three scheduled agents on Claude Code and MCP: a support-rota assistant that drafts replies every 15 minutes, and Monday audits for new ghost users and skipped SCIM setup steps. I also added an admin-search tool and SCIM triage rules to accounts-bot, the team's Slack agent.",
        stack: ["Claude Code", "MCP", "Slack", "Datadog", "Auth0", "Python"],
      },
      {
        id: "regions",
        title: "Regional data residency",
        tagline: "Sessions, preferences and account moves",
        description:
          "Brought sign-in to the North America region, with sessions on a Redis Global Datastore and preferences on a DynamoDB global table. Then built the endpoint, script and runbook that move a customer account between regions; the first moved in August 2026.",
        stack: ["Scala", "ElastiCache Redis", "DynamoDB", "Kubernetes"],
      },
    ],
  },
  writing: {
    eyebrow: "Writing & talks",
    title: "What I learned building these systems.",
    intro: "Articles and talks from my work at Nitro.",
    read: "Read",
    back: "Back",
    minutes: (n) => `${n} min read`,
    date: (iso) => new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(iso)),
    talksTitle: "Talks",
    talkNotes: "Lessons slide",
    closeSlide: "Close slide",
    talks: [
      {
        date: "2026-11-26",
        title: "SCIM at Nitro",
        venue: "Nitro Engineering, all engineers (internal)",
        summary: "How SCIM provisioning works end to end, what broke after launch, and what we'd do differently.",
        notes: "release-in-batches",
        slides: [
          { file: "scim-title", label: "Title", alt: "Title slide: SCIM at Nitro, 26 November 2026, Evan Lian, Accounts team." },
          architectureSlide,
        ],
      },
    ],
    posts: EN_POSTS,
  },
  journey: {
    eyebrow: "Journey",
    title: "Hubei\u00a0→ Jiangsu\u00a0→ Dublin.",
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
  contact: {
    eyebrow: "Contact",
    title: "Let's build something reliable.",
    intro: "Happy to talk about identity, AI agents, or engineering in Dublin. My inbox is open.",
    copy: "Copy email",
    copied: "Copied",
    copiedAnnounce: "Email address copied",
    cv: { label: "CV", note: "PDF · one page" },
  },
  footer: { builtWith: "Built with React, TypeScript & Tailwind", privacy: "Cookie-free visit counts by Cloudflare Web Analytics" },
  palette: {
    placeholder: "Type a command or search…",
    searchLabel: "Search commands",
    noResults: (q) => `No results for “${q}”`,
    groups: { goto: "Go to", actions: "Actions", links: "Links" },
    copyEmail: "Copy email address",
    sendEmail: "Send an email",
    downloadCv: "Download CV (PDF)",
    toggleTheme: "Toggle light / dark theme",
    navigate: "↑↓ navigate",
    select: "↵ select",
  },
};
