# yuhangPage

Personal site of **Yuhang (Evan) Lian**, a software engineer in Dublin working on identity infrastructure and AI agents.

Live at **https://pyevan.github.io/yuhangPage/**

## Stack

- [Vite](https://vite.dev) + [React 19](https://react.dev) + TypeScript (strict)
- [Tailwind CSS v4](https://tailwindcss.com) with CSS-variable design tokens for light and dark themes
- [Motion](https://motion.dev) for scroll reveals, counters and layout animation
- Self-hosted Geist, Geist Mono and Instrument Serif fonts (no third-party requests)

## Features

- Interactive dot-field hero (canvas) that reacts to the cursor and pauses when off-screen
- A replayed agent session showing how scimbot answers a support question
- `⌘K` / `Ctrl+K` command menu for navigation and quick actions
- Light and dark themes with a circular reveal (View Transitions API), saved per visitor
- Respects `prefers-reduced-motion`; keyboard and screen-reader friendly
- Images are resized WebP with location metadata stripped

## Editing content

Everything on the page comes from [`src/data/profile.ts`](src/data/profile.ts): bio, stats, experience, projects, skills, timeline and photos. Images live in `public/img/`.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173/yuhangPage/
npm run build      # type-check and build to dist/
npm run preview    # serve the production build
```

## Deploy

GitHub Pages serves the `gh-pages` branch. To publish:

```bash
npm run deploy
```
