// All page content lives here. Edit this file to update the site.

const img = (name: string) => `${import.meta.env.BASE_URL}img/${name}`;

export const profile = {
  name: "Yuhang Lian",
  nickname: "Evan",
  role: "Software Engineer",
  location: "Dublin, Ireland",
  email: "evan.lian1208@gmail.com",
  portrait: img("portrait.webp"),
  links: {
    github: "https://github.com/PYevan",
    linkedin: "https://linkedin.com/in/yuhang-lian",
    instagram: "https://www.instagram.com/yuhang594a/",
  },
  now: [
    { label: "Building", value: "Identity & account services at Nitro" },
    { label: "Studying", value: "MSc in AI, University of Galway" },
    { label: "Exploring", value: "Agents with the Claude Agent SDK + MCP" },
  ],
};

export type Stat = { value: number; decimals?: number; prefix?: string; suffix: string; label: string };

export const stats: Stat[] = [
  { value: 264, suffix: "", label: "customers on the SCIM provisioning I led to GA" },
  { value: 1.24, decimals: 2, suffix: "M", label: "user accounts verified after the Auth0 migration" },
  { value: 2.4, decimals: 1, prefix: "~", suffix: "M", label: "orphaned identity records cleaned up" },
  { value: 240, suffix: "+", label: "pull requests reviewed across 30 repositories" },
];

export const about = [
  "I'm a backend engineer on Nitro's identity platform in Dublin. My day job is the plumbing that decides who can sign in, which account they belong to, and what happens when an enterprise IdP says a user has left: SSO, SCIM provisioning, Auth0, and the Scala services around them.",
  "I came to software from a marketing degree, which still shapes how I work: start from the person on the other end, then make the system boringly reliable. These days I'm most excited about putting LLM agents to work on real engineering problems, so I'm also studying for an MSc in AI.",
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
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
];

export type Project = {
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  kind: "agent" | "tooling" | "infra" | "academic";
  image?: string;
  href?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    title: "scimbot",
    tagline: "A Slack agent for SCIM support",
    description:
      "Answers “why does this customer's SCIM setup look broken?” for support and solution engineers. Built on the Claude Agent SDK with an MCP connection to the docs. There is no vector store: the agent reads the docs, a team skill and the source code directly, through a read-only tool allowlist, so it is never out of date.",
    stack: ["Claude Agent SDK", "MCP", "Python", "Slack"],
    kind: "agent",
  },
  {
    title: "Claude Code for the team",
    tagline: "Skills, review bots and conventions",
    description:
      "Packaged our backend conventions and SCIM domain knowledge as Claude Code skills, added Claude code review to CI, and wrote commit and review workflows the team uses every day.",
    stack: ["Claude Code", "Skills", "GitHub Actions", "Anthropic API"],
    kind: "tooling",
  },
  {
    title: "Region migration",
    tagline: "Data residency, one account at a time",
    description:
      "Multi-region infrastructure for data residency, and a tool that moves an account, its users and their identity records between regions with a dry run first.",
    stack: ["Scala", "AWS", "DynamoDB", "Kubernetes"],
    kind: "infra",
  },
  {
    title: "VendTune",
    tagline: "UCD research practicum",
    description:
      "A team web app for finding and planning around street vendors in Manhattan, with a map that shows how busy each area is at a given time.",
    stack: ["React", "Django", "PostgreSQL", "GIS", "Azure DevOps", "AWS"],
    kind: "academic",
    image: img("vendtune.webp"),
    href: "https://drive.google.com/file/d/1oxuWif785XXxTJyaWZ0r2rCK7bIjhVaq/view?usp=sharing",
    linkLabel: "Project write-up",
  },
  {
    title: "DublinBike",
    tagline: "Live bike availability with predictions",
    description:
      "A map of every Dublin Bikes station with live availability and weather. It finds the nearest station to rent or return a bike, and a machine-learning model predicts availability for a chosen station and time.",
    stack: ["Python", "Flask", "Machine learning", "JavaScript"],
    kind: "academic",
    image: img("dublinbike.webp"),
    href: "https://github.com/PYevan/DublinBike-evan",
    linkLabel: "Source on GitHub",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "AI", items: ["Claude Agent SDK", "Claude Code", "Anthropic API", "MCP"] },
  { group: "Languages", items: ["Scala", "Python", "Java", "SQL", "TypeScript"] },
  { group: "Backend", items: ["REST APIs", "Tapir", "Pekko HTTP", "Kafka", "AWS SQS", "EventBridge"] },
  { group: "Identity", items: ["Auth0", "OAuth2", "SAML SSO", "SCIM 2.0", "Entra ID", "Okta"] },
  { group: "Cloud", items: ["AWS (EKS, RDS, DynamoDB)", "Redis", "Terraform", "Kubernetes", "Datadog"] },
];

export type JourneyStep = { period: string; title: string; place: string; text: string };

export const journey: JourneyStep[] = [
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
];

export const life = {
  interests: ["Lifting weights", "Latte art", "Road trips", "Museums & architecture", "Good food"],
  photos: [
    { src: img("life-roadtrip.webp"), alt: "Yuhang smiling at the wheel on a road trip, snowy mountains outside", caption: "Road trips" },
    { src: img("life-museum.webp"), alt: "Yuhang in a museum hall looking at a marble statue", caption: "Museums" },
    { src: img("life-food.webp"), alt: "Yuhang at an outdoor table with a spread of dishes", caption: "Good food" },
  ],
};
