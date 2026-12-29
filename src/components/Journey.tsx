import { motion, useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";
import { useContent } from "../content";
import { JourneyMap } from "./JourneyMap";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

export function Journey() {
  const { journey } = useContent();
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });

  return (
    <Section id="journey" index="04" eyebrow={journey.eyebrow} title={journey.title} intro={journey.intro} split aside={<JourneyMap />}>
      <ol ref={listRef} className="relative ml-2 sm:ml-4">
        {/* Rail, filled in as you scroll */}
        <div aria-hidden="true" className="absolute top-2 bottom-2 left-0 w-px bg-line" />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: reduce ? 1 : scrollYProgress }}
          className="absolute top-2 bottom-2 left-0 w-px origin-top bg-linear-to-b from-accent via-accent-2 to-accent-3"
        />

        {journey.steps.map((step, i) => (
          <li key={i} className="relative pb-12 pl-8 last:pb-0 sm:pl-12">
            <span
              aria-hidden="true"
              className={`absolute top-1.5 -left-[5px] size-[11px] rounded-full border-2 border-bg ${
                i < 2 ? "bg-accent shadow-[0_0_0_4px_rgb(var(--glow)/0.15)]" : "bg-subtle"
              }`}
            />
            <Reveal className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-6">
              <p className="font-mono text-sm text-accent">{step.period}</p>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="text-sm text-subtle">{step.place}</p>
                <p className="mt-2 max-w-xl text-pretty text-muted">{step.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
