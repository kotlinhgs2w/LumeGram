# LumeGram development progress

Last updated: 2026-12-06

Status vocabulary:
- **Implemented** — code exists in the repository.
- **In progress** — partially implemented.
- **Not implemented** — no implementation yet.
- **Needs infrastructure** — requires an external project/service configuration.
- **Tested** — verified by an actual test; never inferred from code presence.

## Phase 1 — Foundation

| Item | Status | Evidence / next action |
|---|---|---|
| GitHub repository | Implemented | Public repository confirmed: kotlinhgs2w/LumeGram |
| Expo + TypeScript scaffold | Implemented | package.json, app.json, tsconfig.json, app routes |
| Initial branded landing screen | Implemented | app/index.tsx; UI scaffold only |
| Supabase project | Needs infrastructure | Owner must create hosted project |
| Initial database migration | Implemented, not applied | supabase/migrations/20261206000100_foundation.sql |
| RLS foundation | Implemented, not tested | Policies included in migration; apply and verify |
| Android GitHub Actions workflow | Implemented, not run | .github/workflows/android-apk.yml |
| APK build | Not tested | Run workflow and inspect artifact |
| TypeScript / Expo checks | Not tested | Run CI workflow |

## Later phases

| Phase | Status |
|---|---|
| 2 — Authentication and profiles | Not implemented |
| 3 — Core messaging | Not implemented |
| 4 — Media | Not implemented |
| 5 — Groups | Not implemented |
| 6 — Channels | Not implemented |
| 7 — Calls | Not implemented; requires real WebRTC signaling and network testing |
| 8 — Stories | Not implemented |
| 9 — Extra features | Not implemented |
| 10 — Advanced features | Not implemented |
| 11 — Liquid Glass polish | Not implemented; current screen is only a foundation screen |
| 12 — Debug / Release APK | Workflow scaffolded; APK not built |
| 13 — QA | Not started |

## Known blockers

- A hosted Supabase project and local environment values are needed to test backend connectivity.
- Real calls may require TURN and/or SFU infrastructure; no successful call is claimed.
- Push notifications require platform credentials and device-level testing.
- Release signing requires owner-managed Android keystore material stored as CI secrets.
