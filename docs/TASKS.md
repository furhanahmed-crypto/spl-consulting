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
| Sample One hero liveness: trusted badge (client logos + real stats), rotating specialty word, services ticker, orange-to-red comet on the horizon rim, white cursor light, floating chips | `hero/trusted-badge.tsx`, `rotating-word.tsx`, `capability-ticker.tsx`, `horizon.tsx` |
| Logo orange primary + `--brand-red` token used as secondary accent across sections | `globals.css`, `brand_manifest.ts` |
| Floating back-to-top button (bottom-right, scroll-progress ring) replaces the footer link | `src/components/sample-one/back-to-top.tsx` |
| Shared foundations extracted: `MediaPlaceholder`, `SmoothScroll`, `MobileNav`, content icons, `useCountUp`, `OFFICES` | `src/components/shared/`, `src/hooks/useCountUp.ts`, `src/constants/offices.ts` |
| Sample Two (editorial): masthead with live office clocks, inline-capsule headline, curtain reveals, magnetic CTA, ruled proof bar, services index with cursor preview, orange Oracle bento, zig-zag PROPEL timeline, velocity marquee, case accordion, full-orange closing band | `src/components/sample-two/`, `/samples/two` |
| Sample Three (systems): floating split header with scroll-spy, blur-to-sharp word reveal headline, integration beams into hero frame, metrics ledger, auto-advancing service tabs, Oracle spec grid with scan line, PROPEL scrollytelling, industries matrix, case carousel, converging-beam CTA | `src/components/sample-three/`, `/samples/three` |
| Hub cards 02 and 03 linked, previews captured from the production build | `public/samples/`, `src/app/page.tsx` |
| UI-only assistant on all three samples: shadcn Popover launcher, empty state with suggestions, thinking dots, letter-by-letter streamed sample reply, reset, Escape/outside close, reduced-motion instant reply | `src/components/shared/assistant/`, `src/constants/assistant.ts` |
| Per-sample heading fonts: One Ovo, Two Young Serif, Three Geist; Libre Baskerville body everywhere | `src/lib/fonts.ts`, `src/components/shared/font-scope.tsx` |
| `?mode=light|dark` share links (pre-paint script, toggle keeps URL in sync) | `src/lib/themeMode.ts`, `layout.tsx`, `theme-toggle.tsx` |
| Hub shows six cards (dark row, light row) with six previews | `src/app/page.tsx`, `src/components/hub/`, `public/samples/sample-*-{dark,light}.png` |
| Visible `border-border` on all image placeholders (not backgrounds); client logos replaced by `LogoPlaceholder` | `MediaPlaceholder.tsx`, `LogoPlaceholder.tsx` |
| Hub card 01 links to Sample One with preview captured from the production build (recaptured after the restyle) | `public/samples/sample-one-preview.png`, `src/app/page.tsx` |
| Heading token fixed to Young Serif | `--font-heading` in `globals.css` |
| All image placeholders replaced by real photos (Unsplash, dark/orange-toned) and real client logos; hub previews recaptured | `public/images/{hero,services,oracle,industries,case-studies,propel}`, `src/constants/photos.ts`, `MediaImage`, `LogoImage` |

## Pending

| Task | Linked | Status |
|---|---|---|
| Swap stock photography for SPL's own photography when available | DESIGN, `photos.ts` | Pending |
| Confirm PROPEL letter meanings with SPL (not published on splcg.com) | brand content | Pending |
| Add typecheck script / CI if needed | README | Pending |
| Connect the assistant to a real AI backend (needs API, auth, rate limiting per SECURITY.md) | PRD R8 | Pending |
| Tests | TBD if required | Pending |

## Order of work (suggested)

1. Confirm remaining brand TBDs.
2. Build Sample One end-to-end.
3. Build Sample Two and Three with shared tokens, distinct layouts.
4. Wire hub cards; polish a11y and responsive passes.
