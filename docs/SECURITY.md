# Security

## Current posture

This repo is a **static marketing sample** app. There is no authentication, authorization, database or user-generated content yet. See `PRD.md` and `ARCHITECTURE.md`.

## Auth and roles

| Topic | Status |
|---|---|
| Authentication | Not used |
| Authorization / roles | Not used |
| Sessions / cookies | Not used |
| `localStorage` for auth | Forbidden if auth is added later (`RULES.md`) |

If auth is ever added, define roles here first, enforce on the server by user id and role from the database, and never by email-string checks alone.

## Secrets

- No secrets required for local sample viewing today.
- Use `.env.local` for any future env values; never commit real credentials.
- Document variable **names** only in `.env.example`.
- Never expose server-only env vars to the client.

## Data protection

- No personal data collected by this app currently.
- Contact details shown on samples should match `brand_manifest.ts` (public company info).

## Known risks

| Risk | Mitigation |
|---|---|
| Copying production secrets into samples | Keep `.env*` out of git; use `.env.example` stubs only |
| Hardcoded brand / contact drift | Import from `brand_manifest.ts` |
| Future form endpoints without validation | Validate and rate-limit on server before shipping |

## Requirements (when expanding)

- Validate input at boundaries.
- Authorize every sensitive server action.
- Keep dependency surface minimal; audit new packages.
