import { motion, useReducedMotion } from "motion/react";
import { useContent } from "../content";

/** Dublin is on the left and China on the right, as on a map. Not to scale. */
const STOPS = [
  { x: 262, y: 126, year: "2000" },
  { x: 326, y: 108, year: "2018" },
  { x: 40, y: 58, year: "2023" },
];
const HOP = "M262 126 Q 290 94 326 108";
const FLIGHT = "M326 108 C 264 6, 132 -6, 40 58";

/** The route from Hubei to Jiangsu to Dublin, drawn when it first comes into view. */
export function JourneyMap() {
  const { places } = useContent().journey;
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 360 166" role="img" aria-label={places.join(" → ")} className="mt-10 w-full max-w-md">
      <defs>
        <pattern id="journey-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="var(--line)" />
        </pattern>
        <linearGradient id="journey-line" gradientUnits="userSpaceOnUse" x1="330" x2="40" y1="0" y2="0">
          <stop offset="0" stopColor="var(--accent-3)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <rect width="360" height="166" fill="url(#journey-dots)" />
      {[HOP, FLIGHT].map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="url(#journey-line)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: i ? 1.6 : 0.5, delay: i ? 0.8 : 0.3, ease: "easeInOut" }}
        />
      ))}
      {!reduce && (
        <circle r="3" fill="var(--fg)">
          <animateMotion dur="5s" repeatCount="indefinite" path={FLIGHT} />
        </circle>
      )}
      {STOPS.map((s, i) => (
        <g key={s.year}>
          <circle cx={s.x} cy={s.y} r="5" fill="var(--bg)" stroke={i === 2 ? "var(--accent)" : "var(--accent-3)"} strokeWidth="2" />
          <text x={s.x} y={s.y + 20} textAnchor="middle" fontSize="11" fontWeight="600" className="fill-fg font-mono">
            {places[i]}
          </text>
          <text x={s.x} y={s.y + 33} textAnchor="middle" fontSize="9.5" className="fill-subtle font-mono">
            {s.year}
          </text>
        </g>
      ))}
    </svg>
  );
}
