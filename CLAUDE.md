# SPL Consulting — homepage samples

Next.js App Router sandbox for three SPL Consulting homepage redesign samples. Stack: Bun, TypeScript, Tailwind CSS v4, shadcn/ui, next-themes.

## Commands

| Command | Purpose |
|---|---|
| `bun run dev` | Dev server |
| `bun run build` | Production build |
| `bun run lint` | ESLint |
| `bunx tsc --noEmit` | Type check |
| Tests | TBD (none configured) |

## Read before any work

- @brand_manifest.ts
- @docs/PRD.md
- @docs/ARCHITECTURE.md
- @docs/DESIGN.md
- @docs/MEMORY.md
- @docs/RULES.md
- @docs/TASKS.md
- @docs/SECURITY.md

## Never break

1. Simplicity first (KISS + YAGNI).
2. No source file over 120 lines (shadcn `components/ui/` exempt).
3. No secrets in code or client bundles.
4. Nothing outside `PRD.md` scope.
5. Update `TASKS.md` and docs after every change; verify before claiming done.
