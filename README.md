# nxtirfan-portfolio

Personal portfolio of **M Irfan Al Hakim**, live at [https://nxtirfan.tech](https://nxtirfan.tech). Calm editorial layout with a light default theme, optional matte dark mode, and restrained **Niigo (25:00)** plum accents.

## Stack

- **Astro `6.4.8`** (static multi-page build, optimized WebP image pipeline, `@astrojs/sitemap`)
- **Tailwind CSS `4.2.4`** (`@tailwindcss/vite`, CSS-first `@theme` config)
- **TypeScript (`strict`)**
- **Self-hosted variable fonts:** Geist & Geist Mono (`@fontsource-variable/*`)
- **SEO & link previews:** canonical URLs, `robots.txt`, sitemap, and `public/og-image.png` (`1200×630`)
- Note: `"overrides": { "vite": "7.3.8" }` keeps `@tailwindcss/vite` aligned with Astro 6 on Node `v22.17+`.

## Routes

- `/` — Work-first homepage with transparent Shinonome Ena hero art, interactive Attendify walkthrough, Kaggle RSNA Silver Medal showcase, SMDS journal feature, and background summary
- `/work/attendify` — Cloud deployment case study on AWS EC2 & multi-screenshot gallery
- `/work/rsna-knee` — Kaggle Silver Medal (Rank 272 / 6,299) breakdown, pipeline & verification link
- `/work/smds` — Published flood susceptibility research metrics, methodology & DOI
- `/about` — Experience timeline, education, MTCNA certification, other competitions & grouped stack
- `/404` — Not found page

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deployment

Deployed automatically to GitHub Pages via `.github/workflows/deploy.yml` on push to `main`, served at `https://nxtirfan.tech` with custom email `irfan@nxtirfan.tech` (Zoho Mail).
