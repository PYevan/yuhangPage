import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { POST_META, POST_SLUGS, type PostSlug } from "./src/content/posts";
import { EN_POSTS } from "./src/content/posts.en";
import type { Block } from "./src/content/types";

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
  if (page.split('<div id="root"></div>').length !== 2) throw new Error('article-pages: expected one <div id="root"></div>');
  // Functions, so a "$" in an article is not read as a replacement pattern.
  return page
    .replace("</head>", () => `  ${articleJsonLd(slug, url, image)}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${staticArticle(slug)}</div>`);
}

const monthYear = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });

/** One block of an article as HTML, with the same classes as BlockView in Writing.tsx. */
function blockHtml(block: Block) {
  if ("h" in block) return `<h2 class="mt-10 mb-3 text-xl font-semibold tracking-tight">${escapeXml(block.h)}</h2>`;
  if ("code" in block)
    return `<pre class="my-6 overflow-x-auto rounded-xl border border-line bg-fg/[0.04] p-4 font-mono text-[13px] leading-relaxed"><code>${escapeXml(block.code)}</code></pre>`;
  if ("list" in block)
    return `<ul class="my-4 list-disc space-y-2.5 pl-5 leading-relaxed text-muted marker:text-accent">${block.list
      .map((item) => `<li>${escapeXml(item)}</li>`)
      .join("")}</ul>`;
  return `<p class="my-4 leading-relaxed text-pretty text-muted">${escapeXml(block.p)}</p>`;
}

/**
 * The article's full text in the page itself (English), for readers and tools that don't run
 * JavaScript. React replaces #root when it starts, and CSS hides this meanwhile where scripts run
 * (index.css), so browsers never show it.
 */
function staticArticle(slug: PostSlug) {
  const post = EN_POSTS.find((p) => p.slug === slug);
  if (!post) throw new Error(`article-pages: no English article for ${slug}`);
  const { tag, title, summary, minutes, date } = POST_META[slug];
  const others = EN_POSTS.filter((p) => p.slug !== slug)
    .map((p) => `<li><a href="/writing/${p.slug}/" class="hover:text-accent">${escapeXml(p.title)}</a></li>`)
    .join("");
  return [
    '<article class="static-article mx-auto max-w-2xl px-5 pt-8 pb-24 sm:px-8 sm:pt-12">',
    '<a href="/" class="text-sm text-muted hover:text-fg">← Yuhang Lian</a>',
    `<p class="mt-12 font-mono text-xs tracking-wide text-accent uppercase">${escapeXml(tag)} · <time datetime="${date}">${monthYear.format(new Date(`${date}T00:00:00Z`))}</time> · ${minutes} min read</p>`,
    `<h1 class="mt-4 text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">${escapeXml(title)}</h1>`,
    `<p class="mt-5 text-lg text-pretty text-muted">${escapeXml(summary)}</p>`,
    `<p class="mt-3 text-sm text-subtle">By Yuhang Lian, software engineer in Dublin</p>`,
    `<div class="mt-10 border-t border-line pt-8">${post.body.map(blockHtml).join("")}</div>`,
    `<nav aria-label="More writing" class="mt-16 border-t border-line pt-8"><h2 class="font-mono text-xs tracking-widest text-subtle uppercase">More writing</h2><ul class="mt-4 space-y-2">${others}</ul></nav>`,
    "</article>",
  ].join("");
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
