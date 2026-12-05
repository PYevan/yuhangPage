import { useContent } from "../content";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

export function About() {
  const { about, skills } = useContent();

  return (
    <Section id="about" index="01" eyebrow={about.eyebrow} title={about.title} divider={false}>
      <div className="grid gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-14">
        <div className="flex flex-col gap-8">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.05 * i}>
              <p className="text-lg leading-relaxed text-pretty text-muted first-letter:text-fg">{p}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2 md:grid-cols-1">
            {skills.map((g) => (
              <div key={g.group}>
                <p className="font-mono text-xs tracking-widest text-subtle uppercase">{g.group}</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-full border border-line bg-card px-2.5 py-1 text-xs text-muted">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
