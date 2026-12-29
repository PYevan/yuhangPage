import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Heading in a sticky left column with the content beside it (desktop only). */
  split?: boolean;
  /** Hairline above the section; off where something above already draws one. */
  divider?: boolean;
  /** In the split layout, shown under the heading in the sticky column. */
  aside?: ReactNode;
  children: ReactNode;
};

export function Section({ id, index, eyebrow, title, intro, split = false, divider = true, aside, children }: Props) {
  const head = (
    <Reveal>
      <p className="font-mono text-xs tracking-widest text-subtle uppercase">
        <span className="text-accent">{index}</span> <span aria-hidden="true">/</span> {eyebrow}
      </p>
      <h2 id={`${id}-title`} className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-5 max-w-2xl text-lg text-pretty text-muted">{intro}</p>}
    </Reveal>
  );

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      {divider && (
        <div aria-hidden="true" className="absolute inset-x-5 top-0 h-px bg-linear-to-r from-transparent via-line to-transparent sm:inset-x-8">
          <div className="mx-auto h-px w-1/3 bg-linear-to-r from-transparent via-accent/50 to-transparent" />
        </div>
      )}
      {split ? (
        <div className="md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
          <div className="md:sticky md:top-28 md:self-start">
            {head}
            {aside}
          </div>
          <div className="mt-14 md:mt-3">{children}</div>
        </div>
      ) : (
        <>
          {head}
          <div className="mt-14">{children}</div>
        </>
      )}
    </section>
  );
}
