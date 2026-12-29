import type { ReactNode } from "react";
import type { PostSlug } from "../content/posts";

/** A small drawing of each article's point, for the top of its card. Decorative, so it stays in English. */
const VISUALS: Record<PostSlug, ReactNode> = {
  "three-agents": (
    <div className="grid grid-cols-[auto_auto] gap-x-6 gap-y-1">
      <span className="text-subtle">read</span>
      <span className="text-accent">✓ almost everything</span>
      <span className="text-subtle">change</span>
      <span className="text-warn">✗ nothing</span>
      <span className="text-subtle">send</span>
      <span className="text-fg">a human</span>
    </div>
  ),
  "counting-to-a-million": (
    <div className="text-center">
      <p className="text-3xl font-semibold text-fg tabular-nums">1,000</p>
      <p className="mt-1 text-subtle">
        results · 200 OK · <span className="text-warn">not all of them</span>
      </p>
    </div>
  ),
  "entra-false": (
    <p className="text-2xl font-semibold">
      <span className="text-warn">"False"</span> <span className="text-subtle">≠</span> <span className="text-accent">false</span>
    </p>
  ),
  "release-in-batches": (
    <div className="flex items-end gap-3">
      {[
        ["20", "h-5"],
        ["50", "h-9"],
        ["all", "h-16"],
      ].map(([size, height]) => (
        <div key={size} className="flex w-10 flex-col items-center gap-1">
          <div className={`w-full rounded-t bg-linear-to-t from-accent-3/30 to-accent/70 ${height}`} />
          <span className="text-subtle">{size}</span>
        </div>
      ))}
    </div>
  ),
};

export function PostVisual({ slug }: { slug: PostSlug }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-28 items-center justify-center border-b border-line bg-linear-to-br from-accent/10 via-transparent to-accent-3/10 font-mono text-xs"
    >
      {VISUALS[slug]}
    </div>
  );
}
