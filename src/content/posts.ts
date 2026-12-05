/**
 * Article slugs. Each one is served at /writing/<slug>/: the build writes a copy of
 * index.html there (see vite.config.ts), so the address works when opened directly.
 */
export const POST_SLUGS = ["three-agents", "counting-to-a-million", "entra-false", "release-in-batches"] as const;

export type PostSlug = (typeof POST_SLUGS)[number];
