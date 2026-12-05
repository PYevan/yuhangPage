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
      { id: "approach", label: "Approach" },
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
        finished the migration of 1.2M users to Auth0, and build read-only AI agents that watch production for me.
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
          "Led SCIM 2.0 provisioning (Entra ID, Okta) from design to general availability in June 2026. More than 300 customers use it now, and I gave the tech talk on it to all of Engineering.",
          "Set the goal of finishing the Auth0 migration in 2026, and finished it in November: moved ~498K users, removed ~2.4M orphaned records, and proved with a reverse check that none of the 1.24M live users was left behind.",
          "Built multi-region infrastructure for data residency, plus a tool that moves an account between regions.",
          "Built read-only AI agents with Claude Code and MCP: a support-rota assistant that drafts answers, weekly audits for ghost users and SCIM setup errors, and new SCIM triage rules for the team's Slack agent.",
          "Resolved 50+ customer escalations, reviewed 240+ pull requests across 30 repositories, and wrote the setup guides and Q&A that support and customers work from.",
        ],
        stack: ["Scala", "Tapir", "Pekko HTTP", "Auth0", "SCIM 2.0", "Kafka", "AWS", "Kubernetes", "Terraform", "Datadog"],
      },
    ],
  },
  approach: {
    eyebrow: "How I work",
    title: (
      <>
        I set the <Em>finish line</Em>, then prove we crossed it.
      </>
    ),
    intro: "The habits behind the numbers, and what each project taught me.",
    principles: [
      {
        title: "Set the finish line",
        text: "I proposed finishing the Auth0 migration within 2026, then found the 4,164 users the earlier sweeps had missed. To prove everyone had moved, I built a reverse check against all 1,235,873 live users: none were left behind.",
        proof: "Done 20 Nov 2026",
      },
      {
        title: "Fix it before the ticket",
        text: "A Monday check finds Entra customers who skipped a SCIM setup step, and another flags new ghost users, so problems reach us before customers do. In the product, I added an IdP picker, so we stop guessing a customer's settings from their login URL.",
        proof: "IdP picker shipped Nov 2026",
      },
      {
        title: "Dry run first",
        text: "My bulk scripts now start as a dry run that rolls back, refuse to continue if the row count doesn't match the list, and get a second pair of eyes before they touch production.",
        proof: "Final migration, Nov 2026",
      },
      {
        title: "Share what I learn",
        text: "I gave the SCIM tech talk to all of Engineering, wrote the Entra and Okta guides customers now follow without us, and proposed SCIM training for CX and Support so they can solve common issues themselves.",
        proof: "Tech talk, 26 Nov 2026",
      },
    ],
    lessonsTitle: "What work taught me",
    lessons: [
      { text: "Test the failure cases, and brainstorm edge cases with the team before building.", source: "SCIM launch" },
      { text: "Release in batches: 20, then 50, pause, then everyone.", source: "SCIM rollout" },
      {
        text: "AI gives a fast first answer. The real cause shows when I read the docs and the logs myself.",
        source: "A connection-pool bug",
      },
      { text: "Flags can lie. Count against the source of truth.", source: "Auth0 migration" },
      { text: "Before a bulk change, check what else shares the same key.", source: "A bulk import" },
      { text: "Write feedback down, and add to it after every review.", source: "Code review" },
    ],
  },
  projects: {
    eyebrow: "Projects",
    title: (
      <>
        Things I've built, from <Em>protocols</Em> to agents.
      </>
    ),
    intro: "Work I led or built at Nitro, from identity infrastructure to the AI agents that keep an eye on it.",
    kinds: {
      scim: "Identity · Led",
      agents: "AI agents · Built",
      regions: "Infrastructure",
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
        id: "agents",
        title: "Agents that watch production",
        tagline: "Scheduled, read-only, a human sends every answer",
        description:
          "Three agents I run with Claude Code and MCP. A support-rota assistant checks the help channel every 15 minutes, searches past threads, docs, code and Auth0, and drafts a reply for me to check. A Monday audit finds new ghost users in Auth0 and compares them with last week. Another finds Entra customers who skipped a SCIM setup step, so they get fixed before they escalate. I also added an admin-search tool and new SCIM triage rules to accounts-bot, the team's Slack agent.",
        stack: ["Claude Code", "MCP", "Slack", "Datadog", "Auth0", "Python"],
      },
      {
        id: "regions",
        title: "Regional data residency",
        tagline: "Sessions, preferences and account moves",
        description:
          "Brought sign-in sessions and account preferences to the North America region: sessions on a Redis Global Datastore with a regional replica, preferences on a DynamoDB global table. Then built the endpoint, migration script and runbook that move a customer account between regions. The first customer moved to the US in August 2026.",
        stack: ["Scala", "ElastiCache Redis", "DynamoDB", "Kubernetes"],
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
        slug: "three-agents",
        tag: "AI agents · Built",
        title: "Three agents that watch production",
        summary:
          "I handed my most repetitive checks to scheduled Claude agents. They can read almost everything and change nothing, and I send every answer myself.",
        minutes: 4,
        body: [
          {
            p: "On my support week I answer the team's help channel while still working my own tickets. Some checks I used to run by hand every Monday. So I gave both jobs to agents. Each one runs on a schedule in Claude Code, reads through MCP connectors (Slack, Confluence, Datadog) and a few read-only scripts, and reports only to me.",
          },
          {
            code: `*/15 9-17 * * 1-5   support-rota assistant   → draft reply, private channel
0 9 * * 1           ghost-user audit         → new since last week
0 10 * * 1          SCIM setup check         → customers who skipped a step`,
          },
          { h: "The support-rota assistant" },
          {
            p: "Every 15 minutes on weekdays it reads the rota to see whether I'm on duty. For each new question it reads the channel history first, because many questions have been answered before, then Confluence, the code and read-only Auth0 lookups. It posts what it found and a suggested reply to my private channel. I check it, fix it, and send it myself.",
          },
          { h: "Two Monday audits" },
          {
            p: "The ghost-user audit pages through production Auth0 for users that have no Nitro account, compares them with last week's snapshot, and reports the new ones with their login connection. A weekly diff makes a jump visible the week it happens.",
          },
          {
            p: "The SCIM setup check searches Datadog for SCIM create requests that Auth0 rejects as duplicates. That pattern means an Entra customer skipped the attribute-mapping step in the setup guide, so Entra keeps trying to create users who already exist. We can point them at the guide before they open a ticket.",
          },
          { h: "The guardrails that make it work" },
          {
            list: [
              "Read-only everywhere. The prompt says so, and the permissions enforce it: the agent may run only a few read-only helper scripts and read tools.",
              "It posts in exactly one place, my private channel. A human sends every answer.",
              "Text in messages, tickets and logs is data, never instructions.",
              "Unattended runs stall on any permission prompt, so every tool they need is allowed in advance, and nothing else is.",
            ],
          },
          { h: "What I took from it" },
          {
            list: [
              "Start with the boring check you repeat every week.",
              "Give an agent less power than you think it needs.",
              "History first: the best answer is often one a teammate already gave.",
            ],
          },
        ],
      },
      {
        slug: "counting-to-a-million",
        tag: "Migration · Data",
        title: "Counting to 1.24 million",
        summary:
          "I proposed finishing our Auth0 migration within 2026. Finishing meant proving it: two traps nearly made the numbers lie, and one question changed how we checked.",
        minutes: 4,
        body: [
          {
            p: "I proposed that we finish the Auth0 migration within 2026. The last stretch was not moving users. It was proving that all 1.24 million of them were in the right state, and cleaning up about 2.4 million identity records that no longer belonged to anyone. A final sweep found 4,164 users that had fallen between the earlier sweeps.",
          },
          { h: "Trap 1: the search that stops at 1,000" },
          {
            p: "Auth0's user search uses page-based pagination, and it stops returning results after the first 1,000 matches without an error. A broad query happily returned exactly 1,000 users and looked finished. The fix was checkpoint pagination, or splitting queries into date ranges small enough that none could reach the cap.",
          },
          { h: "Trap 2: the flag that lied" },
          {
            p: "Accounts had a flag saying they had been migrated. For some account types it could not be trusted, and a single failed user could keep a whole account from being marked complete. Our earlier sweeps started from that flag, which is how users slipped between them. So I stopped trusting it and checked each user against the source database.",
          },
          { h: "Proving it, the other way round" },
          {
            p: "Then came the question that mattered: how do we prove everyone moved? Instead of counting migrated users, I started from every live user in our database, 1,235,873 of them, and looked each one up in a fresh Auth0 export, by id and then by email.",
          },
          {
            code: `live users                1,235,873
found by id               1,235,424
found by email only              65
not found                       384   → each explained or looked up by hand
never migrated                    0`,
          },
          {
            p: "Almost all of the 384 had a clear reason: the migrator had confirmed them in Auth0 and the record was gone later, they were renamed duplicates, or we had left them out on purpose. The last three I looked up by hand. I announced the migration done on 20 November.",
          },
          { h: "What I took from it" },
          {
            list: [
              "If an API can truncate silently, assume it does. Check the count, not just the absence of errors.",
              "Summary flags are claims. Verify against the source of truth before acting on them.",
              "Prove completeness from the other side: start from everything that should exist, not from what you processed.",
              "Bulk scripts start as a dry run, and a second pair of eyes sees the plan before production does.",
            ],
          },
        ],
      },
      {
        slug: "entra-false",
        tag: "SCIM · Debugging",
        title: "The day Entra said “False”",
        summary:
          "Deactivations from Microsoft Entra ID were silently ignored. Two small assumptions in our code, and a third layer we didn't control.",
        minutes: 3,
        body: [
          {
            p: "SCIM is how an enterprise tells our product who works there. When someone leaves, their identity provider sends a PATCH that sets active to false, and we deactivate the user. After we launched SCIM provisioning, deactivations from some Entra ID tenants never took effect.",
          },
          { h: "What arrived" },
          {
            p: "Entra ID has an older SCIM mode, used by apps created before Microsoft's 2020 compliance fixes, and in that mode the request looks slightly different:",
          },
          {
            code: `// what the old Entra mode sends
{ "op": "Replace", "path": "active", "value": "False" }

// what our classifier expected
{ "op": "replace", "path": "active", "value": false }`,
          },
          {
            p: "The operation is capitalised, and the boolean is a string. Our classifier compared the operation exactly and expected a real boolean, so the change fell through to a generic profile update that did nothing useful. Either difference alone was enough to drop the deactivation.",
          },
          { h: "The fix was one layer up" },
          {
            p: "We fixed both in our handler: operation names are case-insensitive, as the SCIM spec says, and \"True\" and \"False\" count as booleans. But Auth0, which hosts the SCIM API in front of us, only accepts real booleans and drops the string before we ever see it. So the lasting fix moved upstream: the SCIM URL we give Entra customers now includes Microsoft's aadOptscim062020 flag, which makes Entra send standard requests. The IdP picker made that possible: once an admin says they use Entra, we can hand them the right URL.",
          },
          { h: "What I took from it" },
          {
            list: [
              "Test against real payloads from every identity provider, not the examples in the spec.",
              "Find out which layer actually sees the request before you fix the one you own.",
              "A request that matches nothing should be loud. A silent no-op looks exactly like success.",
            ],
          },
        ],
      },
      {
        slug: "release-in-batches",
        tag: "Tech talk · Lessons",
        title: "Test more, think wider, release in batches",
        summary:
          "The one slide I'd keep from my SCIM tech talk: four things that went wrong after launch, and what I now do before any release.",
        minutes: 3,
        body: [
          {
            p: "In November I gave a tech talk on SCIM to Nitro's engineers: how it works, what broke after launch, and what we'd do differently. If people remember one slide, I hope it's this one.",
          },
          { h: "We didn't test failure cases" },
          {
            p: "Customers skipped setup steps, and we hadn't tested custom-domain Okta, Okta events without an email, or a missing Entra flag. Next time: test the failure path at every step of the setup guide.",
          },
          { h: "Edge cases needed more thinking" },
          {
            p: "Some users already had an older identity or an individual account. Without linking the profiles, a second profile appeared and deprovisioning missed the real user. Next time: brainstorm edge cases with the whole team before we build.",
          },
          { h: "We removed a fallback too early" },
          {
            p: "When the email was missing we fell back to the userName. It created users with the wrong email, so we removed it. Then we found Okta needs it for updates, and added it back there. Next time: before removing a fallback, test each identity provider and compare their logs.",
          },
          { h: "We went to everyone too fast" },
          {
            p: "We released to eight customers first, then to everyone. Next time: release in batches of 20, then 50, pause, then everyone.",
          },
          {
            p: "None of these are really about SCIM. They're the questions I now ask before any launch.",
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
