import { motion, useReducedMotion } from "motion/react";
import { Maximize2 } from "lucide-react";
import { useContent, type Project, type ProjectId } from "../content";
import { ScimDemo } from "./ScimDemo";
import { useSlideView } from "./SlideView";
import { SpotlightCard } from "./ui/SpotlightCard";

/** A project with its illustration on top. SCIM's is a demo you can play; the others are drawings. */
export function ProjectCard({ project: p }: { project: Project }) {
  const { work } = useContent();
  const viewer = useSlideView();
  const slide = p.slide;
  const kind = (
    <span className="rounded-full border border-line bg-bg/80 px-2.5 py-0.5 font-mono text-xs tracking-wide text-muted uppercase backdrop-blur">
      {work.kinds[p.id]}
    </span>
  );
  const slideButton = slide && (
    <button
      type="button"
      onClick={(e) => viewer.open(slide, e.currentTarget)}
      aria-label={`${work.viewSlide}: ${p.title}`}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-bg/80 px-2.5 py-0.5 text-xs text-muted backdrop-blur transition hover:border-fg/25 hover:text-fg"
    >
      {work.viewSlide}
      <Maximize2 aria-hidden="true" className="size-3" />
    </button>
  );
  const wash = <div aria-hidden="true" className="absolute inset-0 bg-linear-to-br from-accent/10 via-transparent to-accent-3/10" />;

  return (
    <SpotlightCard className="group flex h-full flex-col overflow-hidden">
      {p.id === "scim" ? (
        <div className="relative border-b border-line">
          {wash}
          <div className="relative flex items-center justify-between gap-3 p-3">
            {kind}
            {slideButton}
          </div>
          <ScimDemo />
        </div>
      ) : (
        <div className="relative h-44 overflow-hidden border-b border-line">
          {wash}
          <Visual id={p.id} />
          <span className="absolute top-3 left-3">{kind}</span>
        </div>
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

function Visual({ id }: { id: Exclude<ProjectId, "scim"> }) {
  switch (id) {
    case "migration":
      return <Migration />;
    case "regions":
      return <Regions />;
    case "agents":
      return <Agents />;
  }
}

/** The reverse check from the article: start from every live user, account for each one. */
const LEDGER = [
  ["live users", "1,235,873"],
  ["found by id", "1,235,424"],
  ["found by email", "65"],
  ["not found, explained", "384"],
  ["never migrated", "0"],
] as const;

function Migration() {
  return (
    <div aria-hidden="true" className="relative size-full px-5 pt-11 font-mono text-[11px]">
      <div className="rounded-lg border border-line bg-bg/60 px-3 py-2">
        {LEDGER.map(([label, value], i) => (
          <motion.p
            key={label}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.25 }}
            className={`flex justify-between gap-3 py-px tabular-nums ${i === LEDGER.length - 1 ? "mt-1 border-t border-line pt-1 text-accent" : ""}`}
          >
            <span className={i === LEDGER.length - 1 ? "" : "text-subtle"}>{label}</span>
            <span className={i === LEDGER.length - 1 ? "font-semibold" : "text-fg"}>{value}</span>
          </motion.p>
        ))}
      </div>
    </div>
  );
}

function Packets({ path, dur, count = 2, color = "var(--accent)" }: { path: string; dur: number; count?: number; color?: string }) {
  // SMIL animation ignores the CSS setting, so check it here.
  if (useReducedMotion()) return null;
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
  { when: "Mon 09", name: "ghost-user audit", out: "what’s new" },
  { when: "Mon 10", name: "SCIM setup check", out: "who skipped" },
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
            <span className="ml-auto hidden truncate text-subtle sm:inline lg:hidden xl:inline">→ {s.out}</span>
          </p>
        ))}
      </div>
      <p className="mt-2 text-xs text-subtle">read-only · a human sends every answer</p>
    </div>
  );
}
