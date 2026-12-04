import type { ReactNode } from "react";

/** Accent word inside a heading: serif italic in English, Songti (upright) in Chinese. */
export const Em = ({ children }: { children: ReactNode }) => (
  <em className="font-serif font-normal tracking-normal italic">{children}</em>
);

/** Gradient accent word. */
export const Glow = ({ children }: { children: ReactNode }) => <span className="text-gradient">{children}</span>;

/** Keeps a phrase on one line where it fits, so Chinese headings break between phrases, not mid-word. */
export const Nb = ({ children }: { children: ReactNode }) => <span className="inline-block max-w-full">{children}</span>;
