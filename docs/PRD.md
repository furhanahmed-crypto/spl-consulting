# PRD — SPL Consulting homepage redesign samples

## Goal

Build three distinct homepage redesign samples for [SPL Consulting](https://splcg.com/) so stakeholders can compare directions before committing to a full site rebuild.

## Product

A Next.js marketing sandbox. `/` lists three sample cards. Each sample will become its own homepage route. Samples are visual/UX explorations, not a CMS or authenticated product.

## Requirements

| ID | Requirement | Priority |
|---|---|---|
| R1 | Hub at `/` with three cards: Sample One, Sample Two, Sample Three | Must |
| R2 | Each sample is a full homepage redesign for SPL Consulting | Must |
| R3 | Brand name, contact, fonts and colours come from `brand_manifest.ts` / design tokens | Must |
| R4 | Light and dark themes via `next-themes` (dark default) | Must |
| R5 | Mobile-first, accessible, shadcn/ui-based UI | Must |
| R6 | Sample content reflects real SPL services (Oracle, Salesforce, Data Analytics, etc.) | Must |
| R7 | Cards on `/` currently go nowhere until sample routes exist | Current |

## User stories

1. As a stakeholder, I open `/` and see three clear sample options.
2. As a stakeholder, I open a sample and judge layout, tone and hierarchy for a new SPL homepage.
3. As a developer, I reuse one brand and design system across all samples.

## Scope

### In

- Foundations: Next.js App Router, Tailwind, shadcn/ui, next-themes, fonts, tweakcn tokens
- Hub page with three sample cards
- Three homepage sample routes (planned)
- Shared brand docs and agent rules

### Out

- CMS, blog, auth, payments, cart
- Full multi-page site clone of splcg.com
- Backend / database
- Production deploy of live splcg.com (unless later tasked)

## Acceptance criteria

- [ ] `/` shows three labeled sample cards
- [ ] Dark mode default; light mode toggle works
- [ ] Brand values are not hardcoded outside `brand_manifest.ts` / CSS tokens
- [ ] Three sample homepages exist and are reachable (planned)
- [ ] Lint, typecheck and build pass
- [ ] Docs match what is implemented

## Success

Stakeholders can pick a preferred homepage direction from three working samples.
