import { useContent, type ProjectId } from "../content";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

/** SCIM is the full-width feature card with the demo; the other three share the row below. */
const SPAN: Record<ProjectId, string> = {
  scim: "md:col-span-2 lg:col-span-3",
  migration: "",
  agents: "",
  regions: "md:col-span-2 lg:col-span-1",
};

export function Work() {
  const { work } = useContent();
  return (
    <Section id="work" index="02" eyebrow={work.eyebrow} title={work.title} intro={work.intro}>
      <Reveal className="-mt-6 mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 font-mono text-xs">
        <span className="text-fg">{work.company}</span>
        <span className="text-muted">{work.role}</span>
        <span className="text-accent">{work.period}</span>
        <span className="text-subtle">{work.location}</span>
      </Reveal>
      {/* #projects is kept for links shared when the projects had their own section. */}
      <div id="projects" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {work.projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 0.06} className={SPAN[p.id]}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="mt-6 max-w-3xl text-sm text-pretty text-muted">{work.also}</p>
      </Reveal>
    </Section>
  );
}
