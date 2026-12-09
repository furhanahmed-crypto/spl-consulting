# Tasks

Tracked against `PRD.md`, `ARCHITECTURE.md` and `DESIGN.md`.

## Done

| Task | Notes |
|---|---|
| Scaffold Next.js (App Router, TS, Tailwind, Bun, `src/`) | create-next-app |
| Init shadcn + apply tweakcn theme | registry theme applied to `globals.css` |
| Add Card + Button | shadcn |
| Wire Libre Baskerville + Young Serif | `layout.tsx` + CSS tokens |
| next-themes dark default + toggle | `ThemeProvider`, `ThemeToggle` |
| Hub `/` with three sample cards (no links) | `page.tsx` |
| Scrape splcg.com: logo, mark, icons, images, contact, copy | `public/brand`, `public/images`, `src/constants/brandContent.ts` |
| Favicon, apple icon, SEO metadata, OG/Twitter, Organization JSON-LD | `src/app/icon.png`, `apple-icon.png`, `favicon.ico`, `layout.tsx` |
| `legalName` set to "SPL Consulting" | Per splcg.com privacy policy |
| Brand + docs foundation | `brand_manifest.ts`, `docs/*`, `CLAUDE.md`, `README.md`, `.env.example` |
| Sample One phase 1: glass header (scroll progress, mobile Sheet) + restrained hero (top light, stars, two-line headline, lit horizon, `HeroPlaceholder` rising on scroll) | `src/components/sample-one/header/`, `hero/`, `horizon.tsx`, `stars.tsx` |
| Sample One: Lenis smooth scroll synced to the GSAP ticker; every effect gated by `prefers-reduced-motion` | `smooth-scroll.tsx`, `src/lib/motion.ts` |
| Sample One phase 2: trust band (count-up stats, client marquee), pinned horizontal services reel, Oracle sticky story, PROPEL wordmark scrub + 8 phases, industries | `trust/`, `services/`, `oracle/`, `propel/`, `industries/` |
| Sample One: no photos or icon images; reusable image placeholders + line icons | `placeholders/` (`MediaPlaceholder`, `HeroPlaceholder`, `ServicesPlaceholder`, `CaseStudyPlaceholder`, `IndustryPlaceholder`), `content-icons.ts` |
| Sample One: white light effects everywhere; industry cards with placeholder backgrounds | `sample-one.css`, `horizon.tsx`, `industries/` |
| Sample One: reusable `ParallaxBackdrop` (drifting watermark), `SpotlightList`, `SectionHeading`, `CtaLink`, `useSectionMotion` | `src/components/sample-one/`, `src/hooks/useSectionMotion.ts` |
| Sample One phase 3: sticky case-study stack with receding, dimming cards | `case-studies/` |
| Sample One phase 4: "horizon rise" ending (headline lights word by word, horizon climbs, CTA arrives; pinned on desktop) and watermark footer | `ending/`, `footer/` |
| Section copy, PROPEL phases, Oracle and case-study summaries from splcg.com | `src/constants/sectionCopy.ts`, `propel.ts`, `caseStudies.ts` |
| `constants/routes.ts` | `ROUTES.home`, `ROUTES.sampleOne` |
| Hub card 01 links to Sample One with preview captured from the production build (recaptured after the restyle) | `public/samples/sample-one-preview.png`, `src/app/page.tsx` |
| Heading token fixed to Young Serif | `--font-heading` in `globals.css` |

## Pending

| Task | Linked | Status |
|---|---|---|
| Route Sample Two homepage | PRD R2, ARCHITECTURE | Pending |
| Route Sample Three homepage | PRD R2, ARCHITECTURE | Pending |
| Link hub cards 02 and 03 to sample routes | PRD R1/R7 | Pending |
| Add Sample Two/Three to `constants/routes.ts` | RULES, ARCHITECTURE | Pending |
| Replace Sample One placeholders with final photography | DESIGN | Pending |
| Confirm PROPEL letter meanings with SPL (not published on splcg.com) | brand content | Pending |
| Add typecheck script / CI if needed | README | Pending |
| Tests | TBD if required | Pending |

## Order of work (suggested)

1. Confirm remaining brand TBDs.
2. Build Sample One end-to-end.
3. Build Sample Two and Three with shared tokens, distinct layouts.
4. Wire hub cards; polish a11y and responsive passes.
