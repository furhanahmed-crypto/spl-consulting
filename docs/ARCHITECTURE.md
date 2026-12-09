# Architecture

## Stack

| Layer | Choice |
|---|---|
| Runtime | Bun |
| Framework | Next.js App Router (React 19) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 + CSS variables in `src/app/globals.css` |
| UI | shadcn/ui (radix-nova) |
| Themes | `next-themes` (`class`, default `dark`) |
| Brand data | Root `brand_manifest.ts` |

No database, auth provider or external API in current scope. See `PRD.md`.

## Structure

```
src/
  app/                 # routes and layouts
  components/          # UI (theme + shadcn under ui/)
  lib/                 # shared helpers (e.g. cn)
brand_manifest.ts      # brand source of truth
public/brand|images/   # logo, mark, OG image, badges, service/industry/client/case-study images
src/constants/brandContent.ts  # real SPL services, industries, stats, clients
src/constants/{propel,caseStudies,sectionCopy,routes}.ts  # PROPEL phases, case studies, section copy, routes
src/components/sample-one/     # Sample One sections (header, hero, trust, services, oracle, propel, industries, case-studies, ending, footer)
src/hooks/useSectionMotion.ts  # scroll reveal + parallax
src/lib/motion.ts              # GSAP + ScrollTrigger registration, motion media queries
docs/                  # product and engineering docs
```

Folders such as `hooks/`, `services/`, `constants/`, `types/` are added only when needed (`RULES.md`).

## Routes (current + planned)

| Route | Status | Role |
|---|---|---|
| `/` | Done (hub shell) | Three sample cards |
| `/samples/one` | Done | Homepage sample 1 (cinematic, dark-first) |
| `/samples/two` | Planned | Homepage sample 2 |
| `/samples/three` | Planned | Homepage sample 3 |

Routes live in `src/constants/routes.ts`.

## Data flow

1. Static React pages render brand copy from `brand_manifest.ts` where needed.
2. Theme class on `<html>` from `next-themes`.
3. Visual tokens from `globals.css` (tweakcn theme).

No server actions, APIs or persistence yet.

## Integrations

| Integration | Status |
|---|---|
| Google Fonts via `next/font` (Libre Baskerville, Young Serif) | Done |
| tweakcn / shadcn theme registry | Applied once at setup |
| Live splcg.com | Reference only; not wired |

## Technical decisions

| Decision | Reason |
|---|---|
| App Router + `src/` | Matches create-next-app defaults for this repo |
| Dark default, `enableSystem={false}` | Product request for predictable dark-first samples |
| No CMS | Samples are code-owned explorations |
| Brand in root TS object | One importable source; see `RULES.md` |
