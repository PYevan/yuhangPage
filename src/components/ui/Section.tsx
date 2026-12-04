import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
};

export function Section({ id, index, eyebrow, title, intro, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <Reveal>
        <p className="font-mono text-xs tracking-widest text-subtle uppercase">
          <span className="text-accent">{index}</span> <span aria-hidden="true">/</span> {eyebrow}
        </p>
        <h2 id={`${id}-title`} className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          {title}
        </h2>
        {intro && <p className="mt-5 max-w-2xl text-lg text-pretty text-muted">{intro}</p>}
      </Reveal>
      <div className="mt-14">{children}</div>
    </section>
  );
}

/** Serif italic accent word inside a heading. */
export const Em = ({ children }: { children: ReactNode }) => (
  <em className="font-serif font-normal tracking-normal italic">{children}</em>
);
