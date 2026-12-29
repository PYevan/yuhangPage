import type { ReactNode } from "react";

/** The one accent word in the hero heading, in solid accent colour. */
export const Glow = ({ children }: { children: ReactNode }) => <span className="whitespace-nowrap text-accent">{children}</span>;

/** Keeps a phrase on one line where it fits, so Chinese headings break between phrases, not mid-word. */
export const Nb = ({ children }: { children: ReactNode }) => <span className="inline-block max-w-full">{children}</span>;
