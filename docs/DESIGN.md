# Design

Brand colours, fonts, name and contact live in [`brand_manifest.ts`](../brand_manifest.ts). This file describes how to use them in UI.

## Direction

Clean, minimal, enterprise consultancy feel. Serif body (Libre Baskerville) with Young Serif headings. Gold primary accent on near-black / white grounds. Prefer space and hierarchy over dense marketing chrome.

## Tokens

Source: `src/app/globals.css` (tweakcn theme). Do not invent parallel colour systems.

| Token role | Light | Dark | Brand hex (approx.) |
|---|---|---|---|
| Background | `--background` | `--background` | `#ffffff` / `#070707` |
| Foreground | `--foreground` | `--foreground` | `#0a0a0a` / `#eeeeee` |
| Primary | `--primary` | `--primary` | `#fba101` |
| Card | `--card` | `--card` | see CSS |
| Border / muted | `--border`, `--muted` | same | see CSS |

Radius base: `0.6rem`. Shadows and tracking follow CSS variables in `globals.css`.

## Sample One tone

Restrained and premium: thin hairline borders, a soft white light from the top, faint grid and stars, a white-rimmed horizon arc and giant faded watermark text. All light, glow and shadow effects use white (`--foreground`). Brand orange is reserved for primary actions, eyebrows and icons, and every section shows roughly 10–15% orange through numbering, the first chip, accent bars and divider lines beside text. No coloured glows, 3D toy shapes or gradient text. Images are placeholders (`src/components/sample-one/placeholders/`) until final photography exists.

## Logo and assets

- `BRAND.logo.light` / `.dark`: same transparent colour wordmark; use on any theme.
- `BRAND.logo.withTagline` has black text: light backgrounds only.
- Mark (`/brand/mark.png`) for compact spots. Icons in `src/app/` (`icon.png`, `apple-icon.png`, `favicon.ico`).
- Imagery lives in `public/images/*`; copy and paths in `src/constants/brandContent.ts`. Client logos and badges are SPL's own, from splcg.com.

## Typography

| Role | Font | Usage |
|---|---|---|
| Body / UI text | Libre Baskerville (`font-sans`) | Paragraphs, labels, nav |
| Headings | Young Serif (`font-heading`) | `h1`–`h6`, card titles |
| Mono | IBM Plex Mono (`font-mono`) | Code only if needed |

Loaded via `next/font` in `src/app/layout.tsx`.

## Spacing and layout

- Mobile-first.
- Hub: max width ~`max-w-5xl`, generous vertical padding.
- Sample pages: one clear hero composition first; avoid dashboard clutter (see project frontend rules).
- Prefer section rhythm over card grids in heroes.

## Components

- Use shadcn/ui (`Button`, `Card`, etc.).
- Theme toggle in the shared header.
- Cards on `/` are selectors only until sample routes exist.

## Themes

- `next-themes` with `attribute="class"`, `defaultTheme="dark"`.
- Toggle light ↔ dark; system preference disabled for now.

## Motion

- Subtle hover / focus only.
- Respect `prefers-reduced-motion`.
- No decorative motion required on the hub.

## Responsiveness

| Breakpoint | Expectation |
|---|---|
| Mobile | Single column; readable type; tap targets ≥ 44px where interactive |
| Tablet | 2-column card grid on hub |
| Desktop | 3-column hub; sample pages use full editorial layouts |

## Accessibility

Semantic HTML, visible focus, contrast against tokens, labeled controls (including theme toggle).
