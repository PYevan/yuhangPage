/**
 * Article slugs. Each one is served at /writing/<slug>/: the build writes a copy of
 * index.html there (see vite.config.ts), so the address works when opened directly.
 */
export const POST_SLUGS = ["three-agents", "counting-to-a-million", "entra-false", "release-in-batches"] as const;

export type PostSlug = (typeof POST_SLUGS)[number];

/**
 * English tag, title and summary of each article, and its publish date (YYYY-MM-DD, the same in
 * every language). The English page shows them, and the build writes them into the article page's
 * share tags and share image (scripts/og-images.mjs).
 */
export const POST_META: Record<PostSlug, { tag: string; title: string; summary: string; minutes: number; date: string }> = {
  "three-agents": {
    tag: "AI agents · Built",
    title: "Three agents that watch production",
    summary:
      "I handed my most repetitive checks to scheduled Claude agents. They can read almost everything and change nothing, and I send every answer myself.",
    minutes: 4,
    date: "2026-12-05",
  },
  "counting-to-a-million": {
    tag: "Migration · Data",
    title: "Counting to 1.24 million",
    summary:
      "I proposed finishing our Auth0 migration within 2026. Finishing meant proving it: two traps nearly made the numbers lie, and one question changed how we checked.",
    minutes: 4,
    date: "2026-12-05",
  },
  "entra-false": {
    tag: "SCIM · Debugging",
    title: "The day Entra said “False”",
    summary:
      "Deactivations from Microsoft Entra ID were silently ignored. Two small assumptions in our code, and a third layer we didn't control.",
    minutes: 3,
    date: "2026-12-05",
  },
  "release-in-batches": {
    tag: "Tech talk · Lessons",
    title: "Test more, think wider, release in batches",
    summary:
      "The one slide I'd keep from my SCIM tech talk: four things that went wrong after launch, and what I now do before any release.",
    minutes: 3,
    date: "2026-12-05",
  },
};
