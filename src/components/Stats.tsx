import { useContent } from "../content";
import { CountUp } from "./ui/CountUp";
import { Reveal } from "./ui/Reveal";

export function Stats() {
  const { stats } = useContent();

  return (
    <div className="relative border-y border-line bg-card">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            key={i}
            delay={i * 0.07}
            className={`border-line px-5 py-10 sm:px-8 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="block text-4xl font-semibold tracking-tight sm:text-5xl">
                <CountUp to={s.value} decimals={s.decimals} prefix={s.prefix} suffix={s.suffix} />
              </span>
              <span aria-hidden="true" className="mt-2 block max-w-[16rem] text-sm text-pretty text-muted">
                {s.label}
              </span>
            </dd>
          </Reveal>
        ))}
      </dl>
    </div>
  );
}
