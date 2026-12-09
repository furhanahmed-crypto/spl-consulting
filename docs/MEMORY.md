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

| 2026-12-09 | `legalName` = "SPL Consulting" | Privacy policy on splcg.com names "SPL Consulting (doing business as SPL Consulting)"; footer uses "SPL". No Inc/LLC suffix published, so none invented |

| Date | Decision | Reason |
|---|---|---|
| 2026-12-09 | Sample One motion uses GSAP + Lenis (already in deps); no three.js | Keeps dependencies minimal |
| 2026-12-09 | Global header moved from `layout.tsx` into hub `page.tsx`; Sample One renders its own glass header | Sample routes need a different header |
| 2026-12-09 | Sample copy comes from splcg.com: PROPEL is 8 phases with steps (`src/constants/propel.ts`); section intros in `sectionCopy.ts` | User request: content derived from the live site. Letter meanings of PROPEL are not published |
| 2026-12-09 | (Superseded by real photos) No photos or site icon images in Sample One: reusable placeholders (`placeholders/`) and lucide line icons; logos and badges stay | Client request: placeholders show intended imagery and parallax until final art |
| 2026-12-09 | Visual tone is restrained (Aceternity-style reference): hairlines, low-alpha top light, stars, lit horizon arc, watermark text. No orange glows, 3D models or gradient text | Client found glows and the 3D hero childish |
| 2026-12-09 | Light/shadow effects are white (`--foreground`); orange only for actions, eyebrows and icons | Client: white shine reads premium |
| 2026-12-09 | Icons stay static (hairline tile + orange line icon; solid orange CTA tile). A wavy liquid fill was tried and rejected | Client feedback |
| 2026-12-09 | Primary changed to the logo orange `#f7ab1d`; logo red `#ff1e22` added as `--brand-red` (secondary accent, orange-to-red gradients) | Client: use both logo shades across sections |
| 2026-12-09 | Red only in gradients and tiny dots; no red chips, numbers or "+". PROPEL wordmark fills with the orange-to-red gradient behind a wavy edge that rolls left to right with scroll | Client: solid red looked like an alert |
| 2026-12-09 | Hero proof uses real figures only (30+ customers, 150+ experts, 50+ certifications) with client logos; no star rating | No published ratings to cite |
| 2026-12-09 | Three distinct directions: One = cinematic night sky; Two = editorial magazine (orange blocks, curtain reveals, giant type); Three = systems blueprint (dot grid, mono labels, beams, scroll-spy) | Stakeholders compare clearly different layouts and motion, same brand and content |
| 2026-12-09 | Sample Three headline uses a blur-to-sharp word reveal, not a character scramble | Client: random letters looked wrong |
| 2026-12-09 | Assistant is UI only: local state, fixed sample reply streamed per character, no network calls. Built on shadcn Popover (added `PopoverClose` export) | Client wants the experience shown before any integration |
| 2026-12-09 | Heading fonts differ per sample (One Ovo, Two Young Serif, Three Geist), swapped by scoping `--font-young-serif` | Stronger contrast between the three directions |
| 2026-12-09 | Theme share links use `?mode=`; a static inline script seeds next-themes' stored theme before paint. Hub cards are plain `<a>` so the script runs | Client shares dark and light links; soft navigation skipped the script |
| 2026-12-09 | (Superseded) Client logos shown as placeholders for now | Client later approved: real logos now used |
| 2026-12-09 | Pieces used by every sample live in `src/components/shared/`; everything else stays per sample | RULES: share only what is really shared |
| 2026-12-09 | The RPM meter was a creativity reference only. Ending is a "horizon rise" that completes the hero's dawn horizon | Client request; ties opening and closing together |
| 2026-12-09 | Case studies show no metrics; only splcg.com summaries | No outcomes are published; none invented |

| 2026-12-09 | Placeholders replaced by Unsplash stock photos (free commercial licence) chosen for dark, orange-toned fit; paths and alt text in `src/constants/photos.ts`, arrays follow the order of SERVICES / ORACLE_SOLUTIONS / INDUSTRIES / CASE_STUDIES / PROPEL_PHASES | Client: real images everywhere, matching theme |
| 2026-12-09 | 2026-12-10 | Photo rule: every image shows software, data, cloud, enterprise systems or teams at work, never literal sector imagery (cows, supplements, brakes were removed). Industry cards show technology in that sector; case studies show inventory, order and integration software | Client: SPL is an IT company; off-topic photos looked wrong |
| Superseded SPL site illustrations (service cards, industry/Oracle/PROPEL icons, old case images) deleted from `public/images` | Unused after the photo swap |
| 2026-12-09 | Client logos are SPL's own artwork (white tiles) shown as-is; names corrected: ACI Worldwide, Advance Auto Parts, NOV, USG Water Solutions | Names read from the logo artwork |

## Lessons

- Next 16 Cache Components: `new Date()` in a client component breaks prerender. Footer year reads via `useSyncExternalStore` (client snapshot only).
- SVG filters on a horizontal line vanish (zero-height bbox). Use `filterUnits="userSpaceOnUse"`.
- Round SVG coordinates computed with trig, or server/client attributes mismatch on hydration.
- Rotate SVG groups with the `transform` attribute; GSAP `svgOrigin` fought the SSR transform.

- shadcn CLI `base` option is `radix` (not older `nova` flag alone); init failed until corrected.
- Live site [splcg.com](https://splcg.com/) is WordPress; this repo does not mirror its stack.

- Favicon source on splcg.com is only 64px; `icon.png`, `apple-icon.png`, `favicon.ico` were cropped from the logo's "P" mark at higher resolution.
- Real brand facts: slogan "Empowering Excellence", founded 2010, UK phone +44 782 887 4060, stats 150+ Oracle experts, 30+ customers, 50+ certifications, 16+ years, 45+ projects.

## Constraints

- No inventing brand facts: missing values stay `TBD` in `brand_manifest.ts`.
- No database / auth in current PRD scope.
- Soft file limit: 120 lines per source file (`RULES.md`); generated `components/ui/` exempt.
