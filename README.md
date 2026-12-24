# nxtirfan-portfolio

Personal portfolio of **M. Irfan Al Hakim** — work-first dark product UI inspired by Linear/Raycast with a subtle **Niigo (25:00)** violet-obsidian palette.

## Stack

- **Astro `6.4.8`** (static multi-page build, optimized WebP image pipeline)
- **Tailwind CSS `4.2.4`** (`@tailwindcss/vite`, CSS-first `@theme` config)
- **TypeScript (`strict`)**
- **Self-hosted variable fonts:** Geist & Geist Mono (`@fontsource-variable/*`)
- Note: `"overrides": { "vite": "7.3.8" }` keeps `@tailwindcss/vite` aligned with Astro 6 on Node `v22.17+`.

## Routes

- `/` — Work-first homepage with interactive product showcases (`Dashboard UI ↔ AWS Arch` for Attendify, `Metrics ↔ Pipeline` for SMDS) + compact context bento
- `/work/attendify` — Full cloud deployment case study & multi-screenshot product gallery
- `/work/smds` — Published flood susceptibility research breakdown & metrics
- `/about` — Experience timeline, education, MTCNA verification & grouped stack
- `/404` — Not found page

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```
