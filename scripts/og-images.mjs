// Share images (1200×630) for each article: public/og/<slug>.png.
// Run with `npm run og` after changing an article's tag, title or reading time.
// Needs Node 23+ (it imports a .ts file) and rsvg-convert (`brew install librsvg`).
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { POST_META, POST_SLUGS } from "../src/content/posts.ts";

const OUT = "public/og";
// Roughly how many characters of the title fit on one line at TITLE_SIZE.
const TITLE_SIZE = 76;
const LINE_CHARS = 28;

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Greedy word wrap; titles are short, so two or three lines at most. */
function wrap(text, max) {
  const lines = [];
  let line = "";
  for (const word of text.split(" ")) {
    if (line && (line + " " + word).length > max) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  return [...lines, line];
}

function svg({ tag, title, minutes }) {
  const lines = wrap(title, LINE_CHARS);
  if (lines.length > 3) throw new Error(`Title too long for the share image: ${title}`);
  const lineHeight = 88;
  // Centre the tag and title between the header (ends ~134) and the rule (500).
  const blockHeight = 62 + lines.length * lineHeight;
  const top = 134 + (366 - blockHeight) / 2;
  const titleLines = lines
    .map((l, i) => `<text xml:space="preserve" x="80" y="${top + 62 + (i + 1) * lineHeight - 18}" font-family="Helvetica Neue" font-weight="700" font-size="${TITLE_SIZE}" letter-spacing="-2.5" fill="#fafaf9">${escape(l)}</text>`)
    .join("\n  ");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g1" cx="0.82" cy="0.12" r="0.55">
      <stop offset="0" stop-color="#7c6cf0" stop-opacity="0.45"/>
      <stop offset="1" stop-color="#7c6cf0" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="0.1" cy="1" r="0.6">
      <stop offset="0" stop-color="#34d399" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#34d399" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="t" x1="0" x2="1">
      <stop offset="0" stop-color="#34d399"/>
      <stop offset="0.5" stop-color="#60a5fa"/>
      <stop offset="1" stop-color="#a78bfa"/>
    </linearGradient>
    <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.3" fill="#ffffff" fill-opacity="0.07"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="#08080b"/>
  <rect width="1200" height="630" fill="url(#dots)"/>
  <rect width="1200" height="630" fill="url(#g1)"/>
  <rect width="1200" height="630" fill="url(#g2)"/>

  <g transform="translate(80 78)">
    <rect width="56" height="56" rx="16" fill="#fafaf9"/>
    <text x="28" y="37" text-anchor="middle" font-family="Helvetica Neue" font-weight="700" font-size="22" fill="#08080b">YL</text>
    <text x="76" y="36" font-family="Menlo" font-size="22" fill="#a1a1aa">yuhang.me/writing</text>
  </g>

  <rect x="80" y="${top}" width="56" height="4" rx="2" fill="url(#t)"/>
  <text x="80" y="${top + 44}" font-family="Menlo" font-size="22" letter-spacing="1" fill="#34d399">${escape(tag.toUpperCase())}</text>
  ${titleLines}

  <rect x="80" y="500" width="1040" height="1" fill="#ffffff" fill-opacity="0.12"/>
  <text x="80" y="552" font-family="Menlo" font-size="21" fill="#a1a1aa">Yuhang Lian · Software Engineer, Dublin</text>
  <text x="1120" y="552" text-anchor="end" font-family="Menlo" font-size="21" fill="#a1a1aa">${minutes} min read</text>
</svg>
`;
}

mkdirSync(OUT, { recursive: true });
const work = mkdtempSync(join(tmpdir(), "og-"));
for (const slug of POST_SLUGS) {
  const file = join(work, `${slug}.svg`);
  writeFileSync(file, svg(POST_META[slug]));
  execFileSync("rsvg-convert", ["-w", "1200", "-h", "630", "-o", join(OUT, `${slug}.png`), file]);
  console.log(`${OUT}/${slug}.png`);
}
