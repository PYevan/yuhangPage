import { ArrowRight } from "lucide-react";
import { experience } from "../data/profile";
import { Reveal } from "./ui/Reveal";
import { Em, Section } from "./ui/Section";
import { SpotlightCard } from "./ui/SpotlightCard";

export function Work() {
  return (
    <Section
      id="work"
      index="02"
      eyebrow="Work"
      title={
        <>
          The <Em>quiet</Em> infrastructure behind every sign-in.
        </>
      }
      intro="Identity is the part of a product nobody notices until it breaks. My job is making sure it doesn't, for more than a million users and the companies that manage them."
    >
      {experience.map((job) => (
        <Reveal key={job.company}>
          <SpotlightCard className="overflow-hidden">
            <div className="grid md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
              <div className="border-b border-line p-7 md:border-r md:border-b-0 md:p-9">
                <p className="font-mono text-xs text-accent">{job.period}</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">{job.company}</h3>
                <p className="mt-1 text-muted">{job.role}</p>
                <p className="mt-1 font-mono text-xs text-subtle">{job.location}</p>
                <p className="mt-6 text-sm leading-relaxed text-pretty text-muted">{job.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {job.stack.map((s) => (
                    <li key={s} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <ol className="divide-y divide-line">
                {job.highlights.map((h, i) => (
                  <li key={i} className="group flex gap-4 p-6 transition-colors hover:bg-fg/[0.02] md:px-9">
                    <span className="mt-0.5 font-mono text-xs text-subtle tabular-nums">0{i + 1}</span>
                    <p className="flex-1 leading-relaxed text-pretty">{h}</p>
                    <ArrowRight className="mt-1 size-4 shrink-0 -translate-x-2 text-accent opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                  </li>
                ))}
              </ol>
            </div>
          </SpotlightCard>
        </Reveal>
      ))}
    </Section>
  );
}
