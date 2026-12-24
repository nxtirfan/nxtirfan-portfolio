# Portfolio Design & UX PRD — M. Irfan Al Hakim

## 1. Goal & Audience
A calm, credible, work-first engineering portfolio serving three readers in the first 5 seconds:
- **Recruiters & hiring managers** evaluating Backend AI, cloud/DevOps, and data science internships.
- **Technical reviewers & SMB program hosts** (e.g., Anthropic/Claude partner workshops) checking domain legitimacy and real shipped work.
- **Academic collaborators** inspecting published research metadata and methodology.

Non-goal: re-creating a SaaS landing page or duplicating a PDF resume line-by-line on `/`.

## 2. Visual System & Color Rules
- **Theme:** Light default (crisp paper readability) with an optional matte dark mode toggle (`:root.dark`).
- **Brand Hue (Niigo Plum):** Single restrained brand hue derived from Nightcord at 25:00 (`#6d3f85` on light, `#9a74b8` / `#c6a8df` on dark). Deep Niigo charcoal footer (`#130f1e`).
- **Ratio:** ~90% neutral surface/ink, ~8% hairline dividers (`--line`), ~2% brand accent (logo mark, single highlighted headline phrase, active underline bar, primary CTA).
- **Forbidden (anti-slop rules):**
  - No neon glows, radial color blobs, or colored drop shadows on every card.
  - No thick offset shadows or hollow giant section numbers (`01 / 02 / 03`).
  - No pill/badge soup or competing status chips above every heading.

## 3. Typography Rules
- **Primary typeface:** `Geist Variable` (95%+ of UI copy, headings, buttons, nav, captions, lists).
- **Monospace typeface:** `Geist Mono Variable` **strictly reserved for:**
  - Interactive step indices (`01`, `02`, `03`)
  - URLs / identifiers in window chrome (`attendify-app.xyz`)
  - Numeric table/chart values (`tabular-nums`)
- **Scale & hierarchy:**
  - Hero `H1`: `clamp(2.4rem, 5.2vw, 4.1rem)`, weight `650`, tracking `-0.05em`, line-height `1.06`.
  - Section `H2`: `clamp(1.85rem, 3.2vw, 2.65rem)`, weight `600`, tracking `-0.042em`.
  - Lead prose: `17px–19px`, `--secondary`, max-width `38rem`.
  - Body/UI copy: `14px–16px`, normal sentence case.
- **Anti-clutter copy rules:**
  - Never spam small uppercase monospace eyebrows (`10px–11px`) as decoration.
  - Never chain metadata with middle-dot (`·`) separators across cards or headers. Write plain phrases or put items on separate lines.

## 4. Section Architecture & Rhythm (`/`)
Alternating calm surface bands separated by single `1px solid var(--line)` rules (never double adjacent borders):

| Band | Surface | Layout | Purpose |
| --- | --- | --- | --- |
| Header | `--page` (sticky) | 3-col (`1fr auto 1fr`) | Name, `Home / Work / About`, theme toggle, single `Contact` CTA. |
| Hero | `--page` + subtle fading grid | 2-col split (`1.12fr : 0.88fr`) | Plain positioning statement + 2 quiet actions left; transparent duotone plum line-art (Shinonome Ena contour) with balanced top/bottom padding, 4-edge outer fade, and 4 smaller asymmetric translucent planes behind the portrait right. Zero emoji stickers, zero out-of-context counters. |
| Anchor Strip | `--surface` (`border-block`) | 3-col jump strip | Replaces marketing logo marquees with real work anchors: Attendify, SMDS Paper, FlyRank & BPS. |
| Attendify | `--page` | Asymmetric `2fr : 3fr` split | Interactive 3-step walkthrough (`Admin dashboard`, `Live monitoring`, `AWS architecture`) driving an elevated browser window. |
| Published Research | `--surface` (`border-t`) | Asymmetric `0.82fr : 1.18fr` split | Large stacked heading left; single clean research card with metric bars and DOI right. |
| Background | `--page` (`border-t`) | Open `0.82fr : 1.18fr` row | 3 crisp lines (FlyRank, BPS, UNNES) + link to `/about`. No boxed card wrappers. |
| Footer | `--footer-bg` (`#130f1e`) | Asymmetric `1.3fr : 1fr` | Email CTA, availability, `Work` and `Links` columns, copyright, `Back to top`. |

## 5. Dedicated Subpages
- `/work/attendify` — Architecture breakdown + 4-screen WebP gallery.
- `/work/smds` — Full paper metadata, Random Forest test metrics, 4-stage methodology, 7 benchmarked models.
- `/about` — Complete experience timeline, education, verified MTCNA certification, grouped tools/stack.
- `/404` — Clean error route returning to `/`.

## 6. Truthfulness & Media Rules
- Zero invented projects, clients, metrics, or filler demos.
- Every UI screenshot sits inside a clean frame with soft border matching the surface tone (never raw light PNG slapped on pure black).
- All static images are imported from `src/assets/` and optimized to WebP by Astro.
