# yuhangPage

Personal site of **Yuhang (Evan) Lian**, a software engineer in Dublin working on identity infrastructure and AI agents.

Live at **https://yuhang.me**

## Stack

- [Vite](https://vite.dev) + [React 19](https://react.dev) + TypeScript (strict)
- [Tailwind CSS v4](https://tailwindcss.com) with CSS-variable design tokens for light and dark themes
- [Motion](https://motion.dev) for scroll reveals, counters and layout animation
- Self-hosted Geist, Geist Mono and Instrument Serif fonts (no third-party requests)

## Features

- Interactive dot-field hero (canvas) that reacts to the cursor and pauses when off-screen
- A replayed agent session: accounts-bot explaining why an Okta SCIM deactivation was dropped
- English and 中文: switch with the `中` / `EN` button or `⌘K`; the choice is remembered and shareable as `?lang=zh`
- `⌘K` / `Ctrl+K` command menu for navigation and quick actions
- Light and dark themes with a circular reveal (View Transitions API), saved per visitor
- Respects `prefers-reduced-motion`; keyboard and screen-reader friendly
- Images are resized WebP with location metadata stripped

## Editing content

Page text lives in [`src/content/en.tsx`](src/content/en.tsx) and [`src/content/zh.tsx`](src/content/zh.tsx), one file per language with the same shape (checked by the `Content` type in [`types.ts`](src/content/types.ts), so a missing translation fails the build). Email, links and photos that don't change with language are in [`shared.ts`](src/content/shared.ts). Images live in `public/img/`.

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
