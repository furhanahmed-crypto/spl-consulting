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
| Brand + docs foundation | `brand_manifest.ts`, `docs/*`, `CLAUDE.md`, `README.md`, `.env.example` |

## Pending

| Task | Linked | Status |
|---|---|---|
| Confirm legal entity name | brand_manifest `legalName` | Pending |
| Route Sample One homepage | PRD R2, ARCHITECTURE | Pending |
| Route Sample Two homepage | PRD R2, ARCHITECTURE | Pending |
| Route Sample Three homepage | PRD R2, ARCHITECTURE | Pending |
| Link hub cards to sample routes | PRD R1/R7 | Pending |
| Add `constants/routes.ts` once paths are fixed | RULES, ARCHITECTURE | Pending |
| Add typecheck script / CI if needed | README | Pending |
| Tests | TBD if required | Pending |

## Order of work (suggested)

1. Confirm remaining brand TBDs.
2. Build Sample One end-to-end.
3. Build Sample Two and Three with shared tokens, distinct layouts.
4. Wire hub cards; polish a11y and responsive passes.
