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
    ctaCv: "CV",
    terminalCaption: "accounts-bot · our team's Slack agent · replayed demo",
    terminalLabel:
      "Animated demo: accounts-bot, the team's Slack agent, looks up a user and their SCIM events and explains why an Okta deactivation was dropped.",
    location: "Dublin, Ireland",
  },
  stats: [
    { value: 300, suffix: "+", label: "customers on the SCIM provisioning I led to GA" },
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
          "Led SCIM 2.0 provisioning (Entra ID, Okta) from design to general availability in June 2026; more than 300 customers now use it.",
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
    intro: "Work I've led or contributed to at Nitro, from identity infrastructure to the AI agent that supports it.",
    kinds: {
      scim: "Identity · Led",
      regions: "Infrastructure",
      accountsbot: "AI agent · Team project",
    },
    items: [
      {
        id: "scim",
        title: "SCIM provisioning",
        tagline: "Led from design to GA · 300+ customers",
        description:
          "Enterprise customers manage their Nitro users from Entra ID or Okta. Changes arrive over SCIM 2.0 through Auth0, then run through an event pipeline (EventBridge → SQS → a Scala consumer) that creates, updates, deactivates and reactivates users. I also wrote the Entra and Okta setup guides and the Q&A the support team works from.",
        stack: ["Scala", "Pekko", "Auth0", "EventBridge", "SQS", "Entra ID", "Okta"],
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
    ],
  },
  writing: {
    eyebrow: "Writing",
    title: (
      <>
        Notes from the <Em>sharp</Em> edges.
      </>
    ),
    intro: "Short write-ups of problems I worked on: what broke, why, and what I'd tell someone building the same thing.",
    read: "Read",
    back: "Back",
    minutes: (n) => `${n} min read`,
    posts: [
      {
        slug: "entra-false",
        tag: "SCIM · Debugging",
        title: "The day Entra said “False”",
        summary:
          "Deactivations from Microsoft Entra ID were silently ignored. Two small assumptions about the payload, each enough on its own to drop the request.",
        minutes: 3,
        body: [
          {
            p: "SCIM is how an enterprise tells our product who works there. When someone leaves, their identity provider sends a PATCH that sets active to false, and we deactivate the user. After we launched SCIM provisioning, deactivations from some Entra ID tenants never took effect.",
          },
          { h: "What arrived" },
          {
            p: "The logs showed the requests did reach us. The handler just never recognised them as deactivations. Entra ID has an older SCIM mode, used by apps created before Microsoft's 2020 compliance fixes, and in that mode the request looks slightly different:",
          },
          {
            code: `// what the old Entra mode sends
{ "op": "Replace", "path": "active", "value": "False" }

// what our classifier expected
{ "op": "replace", "path": "active", "value": false }`,
          },
          {
            p: "The operation is capitalised, and the boolean is a string. Our classifier compared the operation exactly and expected a real boolean, so the change fell through to a generic profile update, which did nothing useful. Either difference alone was enough to drop the deactivation.",
          },
          { h: "The fix" },
          {
            p: "Treat operation names case-insensitively, as the SCIM spec says they are, and accept \"True\" and \"False\" as booleans at the boundary, converting them once before the rest of the code sees them. Part of the path sits outside our code, so the setup guide also tells admins to turn on Microsoft's aadOptscim062020 flag, which makes Entra send standard requests.",
          },
          { h: "What I took from it" },
          {
            list: [
              "Test against real payloads from every identity provider, not the examples in the spec.",
              "A request that matches nothing should be loud. A silent no-op looks exactly like success.",
              "Normalise once at the edge, so the rest of the system only ever sees one shape.",
            ],
          },
        ],
      },
      {
        slug: "facts-from-code",
        tag: "AI agents · Design",
        title: "Facts from code, words from the model",
        summary:
          "How our team's Slack agent stays trustworthy: plain code decides the answer, Claude only explains it, and a guard checks the two agree.",
        minutes: 3,
        body: [
          {
            p: "Our team runs accounts-bot, a Slack agent that answers support questions: does this customer's billing match their access, why didn't this user get provisioned, who is on call. It was built mostly by a colleague. I added its admin-search tool and extended its SCIM triage. The most useful thing I learned from it is a design rule, not a prompt trick.",
          },
          { h: "Split the work" },
          {
            p: "When someone asks why an Okta deactivation was dropped, the agent calls tools that look up the user and their recent SCIM events. A plain Python function then decides the verdict, for example \"dropped because Okta sent no email address\". Claude reads the question, picks the tools, and writes the answer in normal language. It never decides the verdict itself.",
          },
          {
            code: `# simplified
events  = scim_events(account, days=7)
verdict = triage(events)          # deterministic, unit-tested
answer  = claude.explain(question, events, verdict)
if not agrees(answer, verdict):   # guard
    answer = template(verdict)`,
          },
          { h: "Why the guard matters" },
          {
            p: "Models are very good at sounding right. If the written answer ever contradicts the computed verdict, the guard throws the wording away and sends a plain templated answer instead. Support engineers act on these answers, so a correct but plain answer beats an eloquent wrong one.",
          },
          { h: "What I took from it" },
          {
            list: [
              "Give the model language work, and give code the facts.",
              "Every new failure case starts as a tested rule in the triage, then the model learns to explain it.",
              "Design for the day the model is wrong, because that day comes.",
            ],
          },
        ],
      },
      {
        slug: "counting-to-a-million",
        tag: "Migration · Data",
        title: "Counting to 1.24 million",
        summary:
          "Finishing a user migration to Auth0 meant proving every account was right. Two traps nearly made the numbers lie.",
        minutes: 3,
        body: [
          {
            p: "The last stretch of our Auth0 migration was not moving users. It was proving that all 1.24 million of them were in the right state, and cleaning up about 2.4 million identity records that no longer belonged to anyone. Two things nearly made our counts wrong.",
          },
          { h: "Trap 1: the search that stops at 1,000" },
          {
            p: "Auth0's user search uses page-based pagination, and it stops returning results after the first 1,000 matches without an error. A broad query happily returned exactly 1,000 users and looked finished. The fix was checkpoint pagination, or splitting queries into date ranges small enough that none could reach the cap.",
          },
          { h: "Trap 2: the flag that lied" },
          {
            p: "Accounts had a flag saying they had been migrated. For some account types it could not be trusted, and a single failed user could keep a whole account from being marked complete. We stopped trusting the flag and checked each user against the source database instead.",
          },
          { h: "What I took from it" },
          {
            list: [
              "If an API can truncate silently, assume it does. Check the count, not just the absence of errors.",
              "Summary flags are claims. Verify against the source of truth before acting on them.",
              "Never delete anything in bulk without a dry run and a list a human has looked at.",
            ],
          },
        ],
      },
    ],
  },
  journey: {
    eyebrow: "Journey",
    title: (
      <>
        Hubei{"\u00a0"}→ Jiangsu{"\u00a0"}→ <Em>Dublin</Em>.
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
    downloadCv: "Download CV (PDF)",
    toggleTheme: "Toggle light / dark theme",
    navigate: "↑↓ navigate",
    select: "↵ select",
  },
};
