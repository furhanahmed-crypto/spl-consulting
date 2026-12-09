# Memory

Long-term decisions and lessons. Update when something important changes.

## Decisions

| Date | Decision | Reason |
|---|---|---|
| 2026-12-09 | Project is a Next.js sandbox for **three SPL homepage redesign samples**, not a full site rebuild | Stakeholder comparison before committing |
| 2026-12-09 | Brand fonts: **Libre Baskerville** (body), **Young Serif** (headings) | Explicit product request |
| 2026-12-09 | Theme tokens from tweakcn registry `cmjdtxxwx000004js1dnu5qq9` | Provided by team as design foundation |
| 2026-12-09 | Dark mode default; `enableSystem={false}` | Requested one-line dark-first setup |
| 2026-12-09 | Hub `/` shows three non-linked sample cards until routes exist | Foundations first |
| 2026-12-09 | Real assets pulled from splcg.com into `public/`; content in `src/constants/brandContent.ts` | Samples use real SPL services and imagery |
| 2026-12-09 | One logo file (`/brand/logo.png`) for both themes | Colour wordmark on transparent bg works on light and dark; the tagline logo has black text, light-only |
| 2026-12-09 | Site set `robots: noindex` | Client-review samples must not be indexed |

## Lessons

- shadcn CLI `base` option is `radix` (not older `nova` flag alone); init failed until corrected.
- Live site [splcg.com](https://splcg.com/) is WordPress; this repo does not mirror its stack.

- Favicon source on splcg.com is only 64px; `icon.png`, `apple-icon.png`, `favicon.ico` were cropped from the logo's "P" mark at higher resolution.
- Real brand facts: slogan "Empowering Excellence", founded 2010, UK phone +44 782 887 4060, stats 150+ Oracle experts, 30+ customers, 50+ certifications, 16+ years, 45+ projects.

## Constraints

- No inventing brand facts: missing values stay `TBD` in `brand_manifest.ts`.
- No database / auth in current PRD scope.
- Soft file limit: 120 lines per source file (`RULES.md`); generated `components/ui/` exempt.
