# SpatialTechSolutions — UI/UX & Motion Audit

A single-page report site (Next.js + GSAP) presenting a UI/UX and motion audit of
[spatialtechsolutions.com](https://spatialtechsolutions.com/): current-state findings,
a cartographic identity + motion plan, competitor benchmarks, and a 3-phase roadmap.

## Tech

- **Next.js 14** (App Router) — deploys to Vercel with zero config
- **GSAP + ScrollTrigger** — hero entrance timeline, scroll reveals, count-up stats
- **Canvas** — the animated hero contour field and the "Living Map" signature
- No external fonts or CDNs — loads fully self-contained

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

## Deploy to Vercel

**Option A — Vercel CLI (fastest)**
```bash
npm i -g vercel
vercel          # preview URL
vercel --prod   # production URL to send to the client
```

**Option B — Git + Vercel dashboard**
1. Push this folder to a GitHub/GitLab repo.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. Framework preset auto-detects **Next.js**. Click **Deploy**. Done.

Vercel needs no extra settings — build command `next build` and output are detected automatically.

## Where to edit

| What | File |
|------|------|
| Page copy / markup | `lib/reportHtml.js` |
| Styles (colors, type, layout) | `app/globals.css` |
| Animations (GSAP, canvas, typed prompt) | `components/Report.jsx` |
| Title / meta / favicon | `app/layout.jsx`, `public/favicon.svg` |
| Screenshots | `public/hero-sts.jpg`, `public/felt.jpg`, `public/carto.jpg` |

> The page is marked `noindex` (it's a private client deliverable). Remove the `robots`
> field in `app/layout.jsx` if you ever want it publicly indexable.
