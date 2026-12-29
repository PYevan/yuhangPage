# yuhangPage

Personal site of **Yuhang (Evan) Lian**, a software engineer in Dublin working on identity infrastructure and AI agents.

Live at **https://yuhang.me**

## Stack

- [Vite](https://vite.dev) + [React 19](https://react.dev) + TypeScript (strict)
- [Tailwind CSS v4](https://tailwindcss.com) with CSS-variable design tokens for light and dark themes
- [Motion](https://motion.dev) for scroll reveals, counters and layout animation
- Self-hosted Geist and Geist Mono fonts (no third-party requests)

## Features

- Interactive dot-field hero (canvas) that reacts to the cursor and pauses when off-screen
- A playable replay of a real SCIM bug (Entra ID sending "False" as a string) on the SCIM project card
- A replayed agent session: my support-rota agent picking up a new question, checking logs and the setup guide, and drafting a reply
- Articles at `/writing/<slug>/`, each a real page with its own share image (`npm run og`) and structured data, plus `rss.xml` and `sitemap.xml` written at build time
- Talk slides that open full size (images in `public/talks/`)
- English and 中文: switch with the `中` / `EN` button or `⌘K`; the choice is remembered and shareable as `?lang=zh`
- `⌘K` / `Ctrl+K` command menu for navigation and quick actions
- Light and dark themes with a circular reveal (View Transitions API), saved per visitor
- Respects `prefers-reduced-motion`; keyboard and screen-reader friendly

## Editing content

Page text lives in [`src/content/en.tsx`](src/content/en.tsx) and [`src/content/zh.tsx`](src/content/zh.tsx), one file per language with the same shape (checked by the `Content` type in [`types.ts`](src/content/types.ts), so a missing translation fails the build). Email and links that don't change with language are in [`shared.ts`](src/content/shared.ts). Article slugs, dates and the English titles used for share tags and the RSS feed are in [`posts.ts`](src/content/posts.ts); the article text is in [`posts.en.ts`](src/content/posts.en.ts) and [`posts.zh.ts`](src/content/posts.zh.ts), plain data so the build can also write the English text into each article's static page for readers without JavaScript.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173/
npm run build      # type-check and build to dist/
npm run preview    # serve the production build
```

## Deploy

GitHub Pages serves the `gh-pages` branch at the custom domain in [`public/CNAME`](public/CNAME) (DNS is at Namecheap). To publish:

```bash
npm run deploy
```

