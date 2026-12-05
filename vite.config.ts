import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { POST_META, POST_SLUGS, type PostSlug } from "./src/content/posts";

/** Cloudflare Web Analytics (cookie-free). The token is public by design: it ships in every page. */
const CF_BEACON_TOKEN = "371ebc97eb7b4be0a8164b8668bcf4f4";

/** Production builds only, so local testing isn't counted as visits. `spa` counts article opens too. */
function cloudflareAnalytics(): Plugin {
  return {
    name: "cloudflare-analytics",
    apply: "build",
    transformIndexHtml: () => [
      {
        tag: "script",
        attrs: {
          defer: true,
          src: "https://static.cloudflareinsights.com/beacon.min.js",
          "data-cf-beacon": JSON.stringify({ token: CF_BEACON_TOKEN, spa: true }),
        },
        injectTo: "body",
      },
    ],
  };
}

const SITE = "https://yuhang.me";

const escapeAttr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** Swap one attribute value in index.html; fail the build if the tag has moved, rather than ship the home page's tags. */
function swap(html: string, pattern: RegExp, value: string) {
  if (!pattern.test(html)) throw new Error(`article-pages: no match for ${pattern}`);
  return html.replace(pattern, (_, before: string, after: string) => before + escapeAttr(value) + after);
}

/** index.html with an article's title, description, address and share image, so a shared link previews the article. */
function articleHtml(html: string, slug: PostSlug) {
  const { title, summary } = POST_META[slug];
  const url = `${SITE}/writing/${slug}/`;
  const image = `${SITE}/og/${slug}.png`;
  const meta = (attr: string) => new RegExp(`(<meta\\s+${attr}\\s+content=")[^"]*(")`);
  const swaps: [RegExp, string][] = [
    [/(<title>)[^<]*(<\/title>)/, `${title} · Yuhang Lian`],
    [meta('name="description"'), summary],
    [/(<link rel="canonical" href=")[^"]*(")/, url],
    [/(<link rel="alternate" hreflang="en" href=")[^"]*(")/, `${url}?lang=en`],
    [/(<link rel="alternate" hreflang="zh-CN" href=")[^"]*(")/, `${url}?lang=zh`],
    [meta('property="og:type"'), "article"],
    [meta('property="og:title"'), title],
    [meta('property="og:description"'), summary],
    [meta('property="og:url"'), url],
    [meta('property="og:image"'), image],
    [meta('property="og:image:alt"'), title],
    [meta('name="twitter:image"'), image],
  ];
  return swaps.reduce((h, [pattern, value]) => swap(h, pattern, value), html);
}

/**
 * GitHub Pages has no rewrites, so give every article a real index.html at /writing/<slug>/,
 * with its own share tags, and list every page in sitemap.xml.
 */
function articlePages(): Plugin {
  let outDir = "dist";
  return {
    name: "article-pages",
    apply: "build",
    configResolved: (config) => {
      outDir = config.build.outDir;
    },
    writeBundle: async () => {
      const html = await readFile(join(outDir, "index.html"), "utf8");
      for (const slug of POST_SLUGS) {
        const dir = join(outDir, "writing", slug);
        await mkdir(dir, { recursive: true });
        await writeFile(join(dir, "index.html"), articleHtml(html, slug));
      }
      const urls = [`${SITE}/`, ...POST_SLUGS.map((slug) => `${SITE}/writing/${slug}/`)];
      await writeFile(
        join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${u}</loc></url>`)
          .join("\n")}\n</urlset>\n`,
      );
    },
  };
}

// Served from https://yuhang.me (GitHub Pages, custom domain set by public/CNAME)
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss(), cloudflareAnalytics(), articlePages()],
});
