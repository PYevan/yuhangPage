import type { ComponentPropsWithoutRef, MouseEvent } from "react";

/** A bordered card whose glow follows the cursor (see .spotlight in index.css). */
export function SpotlightCard({ className = "", onMouseMove, ...rest }: ComponentPropsWithoutRef<"div">) {
  const track = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    onMouseMove?.(e);
  };
  return (
    <div
      onMouseMove={track}
      className={`spotlight rounded-2xl border border-line bg-card backdrop-blur-sm transition-colors ${className}`}
      {...rest}
    />
  );
}
