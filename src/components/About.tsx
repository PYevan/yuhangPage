import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { about, profile, skills } from "../data/profile";
import { Reveal } from "./ui/Reveal";
import { Em, Section } from "./ui/Section";
import { SpotlightCard } from "./ui/SpotlightCard";

export function About() {
  const photoRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-30, 30]);

  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title={
        <>
          From marketing to <Em>machines</Em>: I like systems that people can trust.
        </>
      }
    >
      <div className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-14">
        <Reveal>
          <div ref={photoRef} className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line">
            <motion.img
              src={profile.portrait}
              alt="Yuhang Lian on a green steel bridge on a sunny day"
              loading="lazy"
              decoding="async"
              style={{ y, scale: 1.12 }}
              className="absolute inset-0 size-full object-cover object-[70%_60%]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-5 pt-16 text-white">
              <p className="font-serif text-2xl italic">Yuhang “Evan” Lian</p>
              <p className="font-mono text-xs text-white/70">Software Engineer · {profile.location}</p>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-8">
          {about.map((p, i) => (
            <Reveal key={i} delay={0.05 * i}>
              <p className="text-lg leading-relaxed text-pretty text-muted first-letter:text-fg">{p}</p>
            </Reveal>
          ))}

          <Reveal delay={0.1}>
            <SpotlightCard className="p-6">
              <p className="font-mono text-xs tracking-widest text-subtle uppercase">Right now</p>
              <ul className="mt-4 space-y-3">
                {profile.now.map((n) => (
                  <li key={n.label} className="flex gap-4 text-sm">
                    <span className="w-20 shrink-0 font-mono text-accent">{n.label}</span>
                    <span>{n.value}</span>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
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
      </div>
    </Section>
  );
}
