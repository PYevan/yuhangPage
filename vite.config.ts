import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { POST_SLUGS } from "./src/content/posts";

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

/** GitHub Pages has no rewrites, so give every article a real index.html at /writing/<slug>/. */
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
        await writeFile(join(dir, "index.html"), html);
      }
    },
  };
}

// Served from https://yuhang.me (GitHub Pages, custom domain set by public/CNAME)
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss(), cloudflareAnalytics(), articlePages()],
});
