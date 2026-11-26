# productshowcase — 3D Product Showcase (Next.js)

A product showcase web app built with Next.js 16, React 19 and TypeScript. Its main visual piece is a 3D cube scene component (`app/CubeScene.tsx`, ~17 KB) inside the App Router page — a showcase-style landing experience rather than a plain product list.

## Tech stack

- Next.js 16 (App Router, `app/` directory) + React 19
- TypeScript
- Tailwind CSS 4 (via `@tailwindcss/postcss`)
- ESLint (Next.js config)

## How to run

```bash
git clone https://github.com/ApnaShashank/productshowcase.git
cd productshowcase
npm install
npm run dev
```

Open http://localhost:3000 in your browser. Other scripts:

```bash
npm run build  # production build
npm start      # run the production build
npm run lint   # lint
```

## Project structure

- `app/` — Next.js App Router files, including `CubeScene.tsx` (the 3D cube scene), `page`/`layout` and `globals.css`
- `public/` — static assets
- `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs` — project configuration
- `vercel.json` — Vercel deployment configuration

## Author

**Shashank Gupta** — [GitHub](https://github.com/ApnaShashank) · [Portfolio](https://shashankqoder.vercel.app)
