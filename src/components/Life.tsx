import { Car, Coffee, Dumbbell, Landmark, UtensilsCrossed } from "lucide-react";
import { life } from "../data/profile";
import { Reveal } from "./ui/Reveal";

const ICONS = [Dumbbell, Coffee, Car, Landmark, UtensilsCrossed];
const TILT = ["-rotate-3", "rotate-2", "-rotate-1"];

export function Life() {
  return (
    <section aria-labelledby="life-title" className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 md:pb-32">
      <div className="grid grid-cols-1 items-center gap-12 rounded-3xl border border-line bg-card p-6 sm:p-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <Reveal>
          <p className="font-mono text-xs tracking-widest text-subtle uppercase">Off the clock</p>
          <h2 id="life-title" className="mt-4 text-3xl font-semibold tracking-tight">
            Lifting, latte art, and <em className="font-serif font-normal italic">long drives</em>.
          </h2>
          <p className="mt-4 text-muted">
            When I'm not debugging identity flows I'm at the gym, practising latte art, or going somewhere new.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {life.interests.map((label, i) => {
              const Icon = ICONS[i % ICONS.length]!;
              return (
                <li key={label} className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm text-muted">
                  <Icon className="size-3.5 text-accent" /> {label}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <div className="flex justify-center gap-3 sm:gap-5">
          {life.photos.map((ph, i) => (
            <Reveal key={ph.src} delay={i * 0.08} y={30} className={`w-[31%] max-w-40 ${i === 1 ? "mt-10" : ""}`}>
              <figure
                className={`${TILT[i]} w-full rounded-xl border border-line bg-bg p-1.5 pb-2 shadow-xl shadow-black/10 transition duration-500 hover:z-10 hover:scale-105 hover:rotate-0 dark:shadow-black/40`}
              >
                <img
                  src={ph.src}
                  alt={ph.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] w-full rounded-lg object-cover"
                />
                <figcaption className="mt-1.5 text-center font-serif text-sm italic text-muted">{ph.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
