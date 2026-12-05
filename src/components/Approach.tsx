import { Flag, Mic, Radar, ShieldCheck } from "lucide-react";
import { useContent } from "../content";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";
import { SpotlightCard } from "./ui/SpotlightCard";

/** One icon per principle, in the order the content lists them. */
const ICONS = [Flag, Radar, ShieldCheck, Mic];

export function Approach() {
  const { approach } = useContent();
  return (
    <Section id="approach" index="03" eyebrow={approach.eyebrow} title={approach.title} intro={approach.intro}>
      <div className="grid gap-4 md:grid-cols-2">
        {approach.principles.map((p, i) => {
          const Icon = ICONS[i % ICONS.length]!;
          return (
            <Reveal key={p.title} delay={(i % 2) * 0.06}>
              <SpotlightCard className="flex h-full flex-col p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-10 place-items-center rounded-xl border border-line bg-accent/10 text-accent">
                    <Icon className="size-[18px]" />
                  </span>
                  <span className="rounded-full border border-line px-2.5 py-0.5 text-right font-mono text-[10px] tracking-wide text-subtle uppercase">
                    {p.proof}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-pretty text-muted">{p.text}</p>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-16">
        <p className="font-mono text-xs tracking-widest text-subtle uppercase">{approach.lessonsTitle}</p>
      </Reveal>
      <ol className="mt-4 grid md:grid-cols-2 md:gap-x-12">
        {approach.lessons.map((l, i) => (
          <li key={l.text} className="border-t border-line">
            <Reveal delay={(i % 2) * 0.05} className="flex gap-4 py-5">
              <span className="font-mono text-sm text-accent tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="leading-relaxed text-pretty">{l.text}</p>
                <p className="mt-1 font-mono text-xs text-subtle">{l.source}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
