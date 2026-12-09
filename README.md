# SPL Consulting — homepage samples

Next.js sandbox for **three homepage redesign samples** for [SPL Consulting](https://splcg.com/). The hub at `/` lists Sample One, Two and Three; sample routes are planned next.

## Features

- Dark-first light/dark themes (`next-themes`)
- shadcn/ui + tweakcn design tokens
- Libre Baskerville body, Young Serif headings
- Brand single source of truth in `brand_manifest.ts`

## Tech stack

Bun · Next.js App Router · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui · next-themes

## Setup

```bash
bun install
cp .env.example .env.local
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Name | Purpose | Where to get it |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Optional absolute site URL for metadata | Your deploy host / local URL |

No secrets required for local viewing today. See `docs/SECURITY.md`.

## Database

None. This project has no database or migrations (`docs/ARCHITECTURE.md`).

## Commands

| Command | Purpose |
|---|---|
| `bun run dev` | Start development server |
| `bun run build` | Production build |
| `bun run start` | Run production server |
| `bun run lint` | Lint |
| `bunx tsc --noEmit` | Type check |

## Project structure

```
brand_manifest.ts
CLAUDE.md
docs/
src/
  app/                 # routes, layout, globals.css
  components/          # theme + ui
  lib/
public/
```

## Docs

- Brand: [`brand_manifest.ts`](./brand_manifest.ts)
- Product: [`docs/PRD.md`](./docs/PRD.md)
- Architecture: [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)
- Design: [`docs/DESIGN.md`](./docs/DESIGN.md)
- Tasks: [`docs/TASKS.md`](./docs/TASKS.md)
- Rules: [`docs/RULES.md`](./docs/RULES.md)
