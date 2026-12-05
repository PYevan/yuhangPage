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
const escapeXml = (s: string) => escapeAttr(s).replace(/>/g, "&gt;");

/** Newest first. */
const POSTS_BY_DATE = [...POST_SLUGS].sort((a, b) => POST_META[b].date.localeCompare(POST_META[a].date));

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
  const page = swaps.reduce((h, [pattern, value]) => swap(h, pattern, value), html);
  if (page.split("</head>").length !== 2) throw new Error("article-pages: expected one </head>");
  return page.replace("</head>", `  ${articleJsonLd(slug, url, image)}\n  </head>`);
}

/** schema.org BlogPosting, so search engines and assistants can read the article's facts without running the page. */
function articleJsonLd(slug: PostSlug, url: string, image: string) {
  const { title, summary, date } = POST_META[slug];
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: summary,
    datePublished: date,
    dateModified: date,
    url,
    mainEntityOfPage: url,
    image,
    inLanguage: "en",
    author: { "@type": "Person", name: "Yuhang Lian", url: `${SITE}/` },
  };
  // "<" escaped so the JSON can never close the script tag.
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

/** RSS 2.0 feed of the articles (English titles and summaries). */
function rss() {
  const items = POSTS_BY_DATE.map((slug) => {
    const { title, summary, date } = POST_META[slug];
    const url = `${SITE}/writing/${slug}/`;
    return [
      "    <item>",
      `      <title>${escapeXml(title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${new Date(`${date}T00:00:00Z`).toUTCString()}</pubDate>`,
      `      <description>${escapeXml(summary)}</description>`,
      "    </item>",
    ].join("\n");
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Yuhang Lian · Writing</title>
    <link>${SITE}/</link>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Short articles on identity infrastructure and AI agents, from my work at Nitro.</description>
    <language>en</language>
${items.join("\n")}
  </channel>
</rss>
`;
}

/**
 * GitHub Pages has no rewrites, so give every article a real index.html at /writing/<slug>/,
 * with its own share tags, list every page in sitemap.xml, and write the RSS feed.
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
      // The home page changes with every build; an article on its publish date.
      const today = new Date().toISOString().slice(0, 10);
      const urls = [
        { loc: `${SITE}/`, lastmod: today },
        ...POST_SLUGS.map((slug) => ({ loc: `${SITE}/writing/${slug}/`, lastmod: POST_META[slug].date })),
      ];
      await writeFile(
        join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`)
          .join("\n")}\n</urlset>\n`,
      );
      await writeFile(join(outDir, "rss.xml"), rss());
    },
  };
}

// Served from https://yuhang.me (GitHub Pages, custom domain set by public/CNAME)
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss(), cloudflareAnalytics(), articlePages()],
});
