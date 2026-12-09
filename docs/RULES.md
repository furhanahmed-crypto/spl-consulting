# Rules

Short, binding rules for SPL Consulting homepage samples. Clarity beats cleverness. Read `PRD.md`, `ARCHITECTURE.md`, `DESIGN.md` and `MEMORY.md` before changing an established decision.

## 1. Simplicity-First Engineering (KISS + YAGNI)

Write the simplest, clearest code that solves the problem correctly. Add no abstraction, layer or complexity it does not need.

| Principle | Meaning |
|---|---|
| **KISS** | Keep It Simple, Stupid. Prefer straightforward solutions. |
| **YAGNI** | You Aren't Gonna Need It. Build no abstractions or future-proofing that nothing needs yet. |
| **Occam's Razor** | Prefer the simplest solution that solves the problem well. |
| **Readable Code** | Beginners and other developers can understand the code easily. |
| **Pragmatic Engineering** | Handle real-world edge cases without overengineering. |

**Simplicity-first, beginner-friendly, production-ready code.** Simple never means lower quality.

- No unnecessary abstraction layers, wrappers or architectural layers.
- No overengineering or premature optimization.
- No unnecessary custom hooks, utilities or helper functions.
- No complex generic solution where a simple specific one works.
- Repetition is fine when it reads better. Reuse shared business logic when that keeps behaviour consistent.
- One function, one clear job.
- Prefer native language features and straightforward logic.
- Handle loading, error, empty, invalid and unexpected states, and expected failures, on purpose.
- Keep proper TypeScript types and production-level reliability.
- Refactor complex existing code into simple, understandable patterns.
- Follow existing conventions and the decisions in `MEMORY.md`.
- Prefer readability, reliability and maintainability over fewer lines.

## 2. File Size and Splitting

- **HARD RULE: no source file over 120 lines**, counting imports, blank lines and comments. This is a limit, not a target: split a file before it goes over.
- Extract meaningful child components, hooks, services, utilities, constants and types.
- Each file has one responsibility and makes sense on its own.
- Never create meaningless files or split cohesive logic just to meet the limit.
- Generated files (such as shadcn `components/ui/`) are exempt.

## 3. Naming

| Item | Convention | Example |
|---|---|---|
| Constants | `SCREAMING_SNAKE_CASE` | `API_BASE_URL` |
| Components and their files | `PascalCase` | `ProductCard.tsx` |
| Variables and functions | `camelCase` | `productList`, `calculateTotal()` |
| Custom hooks | `use` + camelCase | `useAuth.ts` |
| Object properties | `camelCase` | `firstName` |
| Types and interfaces | `PascalCase` | `ProductResponse` |
| Utility and service files | descriptive `camelCase` | `formatDate.ts` |
| Route segments | `kebab-case` | `product-details` |

- Use precise, meaningful names, not vague ones.
- Follow names the framework requires.

## 4. Architecture and Folders

| Folder | Holds |
|---|---|
| `app/` | App Router pages, layouts and route handlers |
| `components/` | Reusable UI, grouped by feature where useful |
| `hooks/` | Reusable React hooks |
| `services/` | API calls and external services |
| `utils/` | Pure helper functions |
| `constants/` | Shared constants and fixed definitions |
| `config/` | App and environment configuration |
| `types/` | Shared TypeScript types |
| `layouts/` | Shared layouts, only if the project needs them |

- Paths live under `src/` in this repo (`src/app`, `src/components`, …).
- Add another folder only when it clearly helps organize the code.
- Keep UI, business logic, data fetching and shared utilities apart.
- Keep feature code close to its feature. Move code to a shared folder only when it is really shared.
- Choose the simplest architecture that meets today's requirements. Add no pattern, dependency or layer without a need.

## 5. One Source of Truth

- Define each shared value in one place. API endpoints and methods go in `constants/api.ts`, and routes in `constants/routes.ts`.
- Brand values (name, contact details, links, colours, fonts) are imported from `brand_manifest.ts` in the root and never hardcoded.
- Put environment-specific values in environment variables. Never expose secrets or server-only variables to the client.
- Colours, fonts, spacing and radius come only from the `globals.css` tokens.
- Build similar features in the same way. Reuse existing utilities.
- Create a shared file when it improves consistency, not just to centralize everything.

## 6. UI/UX and Components

- Follow `DESIGN.md`. Prioritize polish, usability, accessibility and visual consistency.
- Build mobile-first and make every page work on mobile, tablet and desktop.
- Support light and dark themes with the shared tokens and `next-themes`.
- Use subtle motion only where it helps, and respect `prefers-reduced-motion`.
- Use shadcn/ui throughout, including `Select` instead of a native `<select>`. Prefer project components over raw HTML.
- Reuse shared layouts, navigation and common components.
- Keep components small. Avoid deep JSX nesting, prop drilling, tangled conditional rendering and extra wrappers.
- Every control works as its label says and gives clear feedback.
- Handle loading, empty, error, success and disabled states.
- Use semantic HTML, labels, keyboard navigation and visible focus. Add tooltips where they help.

## 7. Functions, State and Errors

- Give each function one task and a name that describes it.
- Use early returns, not nested conditions. Move complex conditions into well-named variables.
- Follow the React hook rules. Avoid unneeded state, effects and re-renders.
- Use the simplest state that works: React state, URL state, or server/session state. Avoid duplicated client state that has to be kept in sync.
- API calls go in services. Reusable stateful logic goes in hooks.
- Validate input at the boundaries and show the user clear feedback.
- Never swallow an error silently. Avoid redundant validation and unneeded defensive checks.

## 8. TypeScript and Quality

- Use strict TypeScript. Type parameters, return values, props and API responses.
- Do not use `any`. Avoid unneeded type assertions.
- Shared types go in `types/`. Feature types stay next to their feature.
- Use `as const` where it adds type safety.
- Add no dependency without a clear need. Delete unused code, files and dependencies.

## 9. Security and Scope

- Never expose secrets or server-only variables to the client or commit them to the repo. Real credentials are never committed. Document demo values in `README.md` only when appropriate.
- Validate input and authorize every sensitive action on the server. Never rely on UI restrictions alone.
- Authorize by user id and role from the database, never by comparing email strings. Roles are defined in `SECURITY.md` and enforced on the server.
- Use the auth provider's sessions and cookies, never `localStorage`, for auth sessions.
- Build nothing outside `PRD.md` scope (for example cart, checkout or payments) unless the PRD allows it. Add no provider or service before `TASKS.md` schedules it.
- Project-specific scope rules: no CMS, no auth, no database, no full multi-page clone of splcg.com, no payments; three homepage samples plus hub only unless PRD expands.
- Understand the impact before any destructive change.
- Never claim a feature works unless it is implemented and verified.

## 10. Docs and Workflow

- Understand the code and docs before changing anything.
- Work in small phases and keep the app running. Reuse working code. No unrelated refactors or scope creep.
- Keep `README.md`, `brand_manifest.ts` and every file in `docs/` consistent with the actual project. Record important decisions in `MEMORY.md`.
- Keep `TASKS.md` accurate: done work separate from pending work.

## 11. Definition of Done

- [ ] All requirements are implemented.
- [ ] Every source file is within 120 lines.
- [ ] Naming, folders and architecture rules are followed.
- [ ] Each function, component and module has one clear job.
- [ ] Shared values are centralized, and brand values come from `brand_manifest.ts`.
- [ ] The UI is consistent, responsive and accessible.
- [ ] Edge cases and loading, empty, error, success and disabled states are handled.
- [ ] Security, auth and scope rules are respected.
- [ ] Lint, type check, build and relevant tests pass.
- [ ] Docs and `TASKS.md` match the code.
- [ ] No unnecessary complexity, unused code or unrelated changes remain.

**Core principle:** choose the simplest well-structured solution that meets the requirements. Every file, function and abstraction has a purpose, is consistent, and a beginner can follow it. Never trade clarity for cleverness.
