import { Maximize2 } from "lucide-react";
import { useContent, type Project, type ProjectId } from "../content";
import { useSlideView } from "./SlideView";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";
import { SpotlightCard } from "./ui/SpotlightCard";

/** Bento layout: SCIM is the full-width feature card with a taller illustration; the other two share the row below. */
const LAYOUT: Record<ProjectId, { span: string; tall: boolean }> = {
  scim: { span: "md:col-span-6", tall: true },
  agents: { span: "md:col-span-3", tall: false },
  regions: { span: "md:col-span-3", tall: false },
};

export function Projects() {
  const { projects } = useContent();
  return (
    <Section id="projects" index="03" eyebrow={projects.eyebrow} title={projects.title} intro={projects.intro}>
      <div className="grid gap-4 md:grid-cols-6">
        {projects.items.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 0.06} className={LAYOUT[p.id].span}>
            <ProjectCard project={p} kind={projects.kinds[p.id]} viewSlide={projects.viewSlide} tall={LAYOUT[p.id].tall} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

type CardProps = { project: Project; kind: string; viewSlide: string; tall: boolean };

/** A card whose project has a slide: its illustration is a button that opens the slide. */
function ProjectCard({ project: p, kind, viewSlide, tall }: CardProps) {
  const viewer = useSlideView();
  const box = `relative block w-full overflow-hidden border-b border-line ${tall ? "h-56" : "h-44"}`;
  const visual = (
    <>
      <div className="absolute inset-0 bg-linear-to-br from-accent/10 via-transparent to-accent-3/10" />
      <Visual id={p.id} />
      <span className="absolute top-3 left-3 rounded-full border border-line bg-bg/80 px-2.5 py-0.5 font-mono text-xs tracking-wide text-muted uppercase backdrop-blur">
        {kind}
      </span>
    </>
  );
  const slide = p.slide;
  return (
    <SpotlightCard className="group flex h-full flex-col overflow-hidden">
      {slide ? (
        <button
          type="button"
          onClick={(e) => viewer.open(slide, e.currentTarget)}
          aria-label={`${viewSlide}: ${p.title}`}
          className={`group/visual text-left ${box}`}
        >
          {visual}
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-bg/80 px-2.5 py-0.5 text-xs text-muted backdrop-blur transition group-hover/visual:border-fg/25 group-hover/visual:text-fg">
            {viewSlide}
            <Maximize2 aria-hidden="true" className="size-3" />
          </span>
        </button>
      ) : (
        <div className={box}>{visual}</div>
      )}
      {viewer.view}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
        <p className="mt-0.5 text-sm text-accent">{p.tagline}</p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-pretty text-muted">{p.description}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {p.stack.map((s) => (
            <li key={s} className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-muted">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </SpotlightCard>
  );
}

/* ---------- Illustrations (decorative, so they stay in English) ---------- */

function Visual({ id }: { id: ProjectId }) {
  switch (id) {
    case "scim":
      return <ScimFlow />;
    case "regions":
      return <Regions />;
    case "agents":
      return <Agents />;
  }
}

const Node = ({ x, y, w, title, sub }: { x: number; y: number; w: number; title: string; sub?: string }) => (
  <g>
    <rect x={x} y={y} width={w} height={sub ? 42 : 34} rx="10" fill="var(--bg)" fillOpacity=".85" stroke="var(--line)" />
    <text x={x + w / 2} y={y + (sub ? 18 : 21)} textAnchor="middle" fontSize="12" fontWeight="600" className="fill-fg font-mono">
      {title}
    </text>
    {sub && (
      <text x={x + w / 2} y={y + 32} textAnchor="middle" fontSize="9.5" className="fill-subtle font-mono">
        {sub}
      </text>
    )}
  </g>
);

function Packets({ path, dur, count = 2, color = "var(--accent)" }: { path: string; dur: number; count?: number; color?: string }) {
  return (
    <>
      {Array.from({ length: count }, (_, n) => (
        <circle key={n} r="3" fill={color}>
          <animateMotion dur={`${dur}s`} begin={`${(n * dur) / count}s`} repeatCount="indefinite">
            <mpath href={`#${path}`} />
          </animateMotion>
        </circle>
      ))}
    </>
  );
}

/** Entra ID / Okta → Auth0 (SCIM 2.0) → EventBridge · SQS → Nitro. A compact layout on phones keeps the labels readable. */
function ScimFlow() {
  const wire = { fill: "none", stroke: "var(--accent)", strokeOpacity: 0.45, strokeWidth: 1.5, strokeDasharray: "4 5" };
  return (
    <>
      <svg viewBox="0 0 640 200" className="absolute inset-0 hidden size-full sm:block" aria-hidden="true">
        <path id="scim-a" d="M130 72 C 160 72, 160 96, 190 96" {...wire} />
        <path id="scim-b" d="M130 138 C 160 138, 160 112, 190 112" {...wire} />
        <path id="scim-c" d="M300 104 L 350 104" {...wire} />
        <path id="scim-d" d="M480 104 L 530 104" {...wire} />
        <Packets path="scim-a" dur={2.6} color="var(--accent-2)" />
        <Packets path="scim-b" dur={2.6} color="var(--accent-3)" />
        <Packets path="scim-c" dur={1.3} />
        <Packets path="scim-d" dur={1.3} />
        <Node x={20} y={55} w={110} title="Entra ID" />
        <Node x={20} y={121} w={110} title="Okta" />
        <Node x={190} y={83} w={110} title="Auth0" sub="SCIM 2.0" />
        <Node x={350} y={83} w={130} title="EventBridge" sub="SQS · Scala" />
        <Node x={530} y={83} w={95} title="Nitro" sub="users" />
        <text x="415" y="168" textAnchor="middle" fontSize="10" className="fill-subtle font-mono">
          create · update · deactivate · reactivate
        </text>
      </svg>

      <svg viewBox="0 0 320 214" className="absolute inset-0 size-full sm:hidden" aria-hidden="true">
        <path id="scim-m-a" d="M100 77 C 115 77, 115 110, 130 110" {...wire} />
        <path id="scim-m-b" d="M100 147 C 115 147, 115 124, 130 124" {...wire} />
        <path id="scim-m-c" d="M206 110 C 218 110, 218 76, 230 76" {...wire} />
        <path id="scim-m-d" d="M270 98 L 270 150" {...wire} />
        <Packets path="scim-m-a" dur={2.2} color="var(--accent-2)" />
        <Packets path="scim-m-b" dur={2.2} color="var(--accent-3)" />
        <Packets path="scim-m-c" dur={1.4} />
        <Packets path="scim-m-d" dur={1.4} />
        <Node x={14} y={60} w={86} title="Entra ID" />
        <Node x={14} y={130} w={86} title="Okta" />
        <Node x={130} y={96} w={76} title="Auth0" sub="SCIM 2.0" />
        <Node x={230} y={56} w={80} title="Events" sub="SQS · Scala" />
        <Node x={230} y={150} w={80} title="Nitro" sub="users" />
        <text x="160" y="207" textAnchor="middle" fontSize="9" className="fill-subtle font-mono">
          create · update · deactivate · reactivate
        </text>
      </svg>
    </>
  );
}

function Regions() {
  return (
    <svg viewBox="0 0 300 176" className="absolute inset-0 size-full" aria-hidden="true">
      <defs>
        <linearGradient id="route" x1="0" x2="1">
          <stop offset="0" stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--accent-3)" />
        </linearGradient>
      </defs>
      <path id="arc" d="M70 108 C 120 48, 180 48, 230 108" fill="none" stroke="url(#route)" strokeWidth="1.5" strokeDasharray="4 5" />
      <Packets path="arc" dur={3} count={3} />
      {[
        { x: 70, label: "EU" },
        { x: 230, label: "US" },
      ].map((r) => (
        <g key={r.label}>
          <circle cx={r.x} cy="108" r="22" fill="var(--bg)" stroke="var(--line)" />
          <circle cx={r.x} cy="108" r="22" fill="none" stroke="var(--accent)" strokeOpacity=".35" />
          <text x={r.x} y="112" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-fg font-mono">
            {r.label}
          </text>
        </g>
      ))}
      <text x="150" y="152" textAnchor="middle" fontSize="9" className="fill-subtle font-mono">
        sessions · preferences · account moves
      </text>
    </svg>
  );
}

const SCHEDULE = [
  { when: "*/15", name: "support watcher", out: "draft reply" },
  { when: "Mon 09", name: "ghost-user audit", out: "diff vs last week" },
  { when: "Mon 10", name: "SCIM setup check", out: "who skipped a step" },
];

/** The three scheduled agents, as a small run table. */
function Agents() {
  return (
    <div className="relative size-full px-5 pt-11 font-mono text-[11px]">
      <div className="rounded-lg border border-line bg-bg/60 px-3 py-2">
        {SCHEDULE.map((s, i) => (
          <p key={s.name} className="flex items-center gap-2 py-0.5">
            <span
              className={`size-1.5 shrink-0 rounded-full bg-accent ${i === 0 ? "animate-pulse motion-reduce:animate-none" : "opacity-60"}`}
            />
            <span className="w-11 shrink-0 text-subtle">{s.when}</span>
            <span className="truncate text-fg">{s.name}</span>
            <span className="ml-auto hidden truncate text-subtle sm:inline">→ {s.out}</span>
          </p>
        ))}
      </div>
      <p className="mt-2 text-xs text-subtle">read-only · a human sends every answer</p>
    </div>
  );
}
