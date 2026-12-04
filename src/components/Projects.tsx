import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../data/profile";
import { Reveal } from "./ui/Reveal";
import { Em, Section } from "./ui/Section";
import { SpotlightCard } from "./ui/SpotlightCard";

const SPAN: Record<string, string> = {
  scimbot: "md:col-span-4",
  "Claude Code for the team": "md:col-span-2",
};

export function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Projects"
      title={
        <>
          Things I've built, from <Em>agents</Em> to maps.
        </>
      }
      intro="Recent work leans into LLM agents and developer tooling. The older ones come from my MSc at UCD."
    >
      <div className="grid gap-4 md:grid-cols-6">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.06} className={SPAN[p.title] ?? "md:col-span-2"}>
            <ProjectCard project={p} wide={SPAN[p.title] === "md:col-span-4"} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

const KIND_LABEL: Record<Project["kind"], string> = {
  agent: "AI agent",
  tooling: "Dev tooling",
  infra: "Infrastructure",
  academic: "MSc project",
};

function ProjectCard({ project: p, wide }: { project: Project; wide: boolean }) {
  return (
    <SpotlightCard className="group flex h-full flex-col overflow-hidden">
      <div className={`relative overflow-hidden border-b border-line ${wide ? "h-56" : "h-44"}`}>
        <Visual project={p} />
        <span className="absolute top-3 left-3 rounded-full border border-line bg-bg/80 px-2.5 py-0.5 font-mono text-[10px] tracking-wide text-muted uppercase backdrop-blur">
          {KIND_LABEL[p.kind]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
        <p className="mt-0.5 text-sm text-accent">{p.tagline}</p>
        <p className="mt-4 text-sm leading-relaxed text-pretty text-muted">{p.description}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <li key={s} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
              {s}
            </li>
          ))}
        </ul>
        {p.href && (
          <a
            href={p.href}
            target="_blank"
            rel="noreferrer"
            className="mt-auto inline-flex items-center gap-1 self-start pt-6 text-sm font-medium text-fg hover:text-accent"
          >
            {p.linkLabel ?? "View"}
            <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            <span className="sr-only">for {p.title}</span>
          </a>
        )}
      </div>
    </SpotlightCard>
  );
}

/** Each card gets a small illustration: a photo for MSc projects, a code-ish vignette for the rest. */
function Visual({ project: p }: { project: Project }) {
  if (p.image) {
    return (
      <img
        src={p.image}
        alt={`Screenshot of ${p.title}`}
        loading="lazy"
        decoding="async"
        className="size-full object-cover object-top transition duration-700 group-hover:scale-105"
      />
    );
  }

  const backdrop = "absolute inset-0 bg-linear-to-br from-accent/10 via-transparent to-accent-3/10";

  if (p.kind === "agent") {
    return (
      <div className="relative size-full p-5 pt-12 font-mono text-[11.5px] sm:px-8">
        <div className={backdrop} />
        <div className="relative space-y-2.5">
          <div className="flex items-start gap-2.5">
            <span className="grid size-6 shrink-0 place-items-center rounded-md bg-accent-2/20 text-[10px] text-accent-2">
              CX
            </span>
            <p className="rounded-lg rounded-tl-sm border border-line bg-bg/60 px-3 py-1.5">
              <span className="text-accent-2">@scimbot</span> Users show up via SCIM but can't sign in.
              Where do I start?
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <span className="grid size-6 shrink-0 place-items-center rounded-md bg-accent/20 text-[10px] text-accent">
              ⏺
            </span>
            <div className="rounded-lg rounded-tl-sm border border-line bg-bg/60 px-3 py-1.5">
              <p>SCIM creates the users; SSO signs them in. Check the SSO connection first, then the domain.</p>
              <p className="mt-1 text-subtle">↳ Q&amp;A page · troubleshooting tree · 1 code ref</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (p.kind === "tooling") {
    return (
      <div className="relative size-full p-5 pt-12 font-mono text-[11.5px] leading-relaxed">
        <div className={backdrop} />
        <pre className="relative text-muted">
          <span className="text-subtle">---</span>
          {"\n"}
          <span className="text-accent-3">name</span>: backend-style{"\n"}
          <span className="text-accent-3">description</span>: Use when changing{"\n"}
          {"  "}Scala services, DAOs or tests{"\n"}
          <span className="text-subtle">---</span>
          {"\n"}
          <span className="text-accent"># Typed errors, thin routes…</span>
        </pre>
      </div>
    );
  }

  // infra: two regions with records moving between them
  return (
    <div className="relative size-full">
      <div className={backdrop} />
      <svg viewBox="0 0 300 176" className="absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <linearGradient id="route" x1="0" x2="1">
            <stop offset="0" stopColor="var(--accent)" />
            <stop offset="1" stopColor="var(--accent-3)" />
          </linearGradient>
        </defs>
        <path id="arc" d="M70 108 C 120 48, 180 48, 230 108" fill="none" stroke="url(#route)" strokeWidth="1.5" strokeDasharray="4 5" />
        {[0, 1, 2].map((n) => (
          <circle key={n} r="3.5" fill="var(--accent)">
            <animateMotion dur="3s" begin={`${n}s`} repeatCount="indefinite">
              <mpath href="#arc" />
            </animateMotion>
          </circle>
        ))}
        {[
          { x: 70, label: "EU" },
          { x: 230, label: "US" },
        ].map((r) => (
          <g key={r.label}>
            <circle cx={r.x} cy="108" r="22" fill="var(--bg)" stroke="var(--line)" />
            <circle cx={r.x} cy="108" r="22" fill="none" stroke="var(--accent)" strokeOpacity=".35" />
            <text
              x={r.x}
              y="112"
              textAnchor="middle"
              className="fill-fg font-mono"
              fontSize="11"
              fontWeight="600"
            >
              {r.label}
            </text>
          </g>
        ))}
        <text x="150" y="150" textAnchor="middle" className="fill-subtle font-mono" fontSize="9">
          dry run ✓ · move account → verify
        </text>
      </svg>
    </div>
  );
}
