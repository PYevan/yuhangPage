import { ArrowRight } from "lucide-react";
import { useContent } from "../content";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";
import { SpotlightCard } from "./ui/SpotlightCard";

export function Work() {
  const { work } = useContent();
  return (
    <Section id="work" index="02" eyebrow={work.eyebrow} title={work.title} intro={work.intro}>
      {work.jobs.map((job) => (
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
                    <li key={s} className="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-muted">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <ol className="divide-y divide-line">
                {job.highlights.map((h, i) => (
                  <li key={i} className="group flex gap-4 p-6 transition-colors hover:bg-fg/[0.02] md:px-9">
                    <span className="mt-0.5 font-mono text-xs text-subtle tabular-nums">0{i + 1}</span>
                    <div className="flex-1">
                      <p className="font-medium text-balance">{h.lead}</p>
                      <p className="mt-1 text-[15px] leading-relaxed text-pretty text-muted">{h.text}</p>
                    </div>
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
