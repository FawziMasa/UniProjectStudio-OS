# Changelog

## Unreleased · Phase 1

Engineering reference adopted — UPS-MEB-001 revision 1.0, Architecture Baseline v1.3. No baseline requirement was changed.

- Linked the 20 Phase 1 issues to a sanitized lifecycle index, evidence record, decision references and exit review.
- Added contribution guidance, agent instructions, review templates, repository checks and ignore rules. Retained the original MIT license.
- Pinned the development toolchain and four private npm workspaces. Added strict type checks, lint, formatting and dependency verification.
- Added a NestJS liveness check, a React rendering page and Prisma tooling without a schema or database connection.
- Added Jest, Supertest and Playwright smoke checks, graceful preview teardown and a read-only GitHub Actions workflow. Documented recovery preparations.

No application release or deployment is recorded. Phase 1 foundation acceptance is recorded below.

### Fixed

- Updated the glob override to 15.0.20 after hosted audit detected new advisories. Repeated clean installation and verification.

### Integration

- Merged PR #2 into main at the owner’s direction and updated contribution instructions for direct main commits. Recorded successful hosted checks for the foundation. At integration, the Phase 1 host survey and acceptance remained open.

### Phase 1 acceptance · 2026-12-31

- Recorded owner acceptance, finalized all 20 milestone dispositions and documented the closeout on main.
- Carried the four unrun host survey tickets and related readiness dependencies to follow-up #23. Deferred checks retain their unverified status.
- Kept Phase 2 and subsequent implementation gated on separate authorization.

### Readiness handoff review · 2026-12-31

- Recorded local-session-reported Windows scaffold verification and isolated toolchain alignment, with the detailed log pending independent review.
- Updated #23 prerequisites for writable storage, authenticated database inspection, independent recovery and availability/private connectivity. Kept the source handoff and host-specific evidence private.
- Preserved the accepted Phase 1 closeout and the Phase 2 implementation boundary.

### Final Phase 1 record

- Reconciled the closeout with successful hosted evidence and verified individual disposition of all 20 engineering tickets.
- Retained the outstanding environmental prerequisites in #23 and recorded the limits of the reported local evidence. No application or operational configuration changed.

## Phase 2 · P2-M01 review

- Recorded explicit owner authorization for incremental Phase 2 execution and completed only the ERD/dictionary reconciliation step.
- Reviewed the complete proposed inventory and its references. Recorded seven design clarifications and four decision records, with detailed evidence kept private.
- Added a sanitized source-check summary and preserved pending schema decisions and #23 prerequisites. No database, schema, migration or subsequent step was started.

## Phase 2 · P2-M02 cloud validation

- Created a dedicated disposable MySQL dev/test validation instance with private credentials, separate schemas and scoped identities. Passed 28 isolation, privilege, restart and cleanup checks.
- Retained the stopped task-owned instance and its data for later revalidation; added no product tables or production configuration.
- Recorded target setup as blocked by #23. No existing Windows database or service was changed, and no later step was started.

## Phase 2 · remaining development

- Implemented the private 51-model persistence foundation, baseline migration, synthetic fixtures and technical decision register. Public main retains sanitized reports under the current publication boundary.
- Passed 35 database tests, repeated migration/status/drift checks, generated-client type checking, strict TLS workflow checks and a synthetic isolated recovery rehearsal.
- Preserved final Windows readiness, source publication and technical acceptance gates. No Phase 3 service, existing Windows database change or production deployment was performed.

## Phase 3 · cloud identity/API/audit development

- Recorded explicit owner authorization and managed all 10 engineering tickets (#34–43). Kept Phase 4 and later implementation unauthorized.
- Privately implemented NestJS modules, generated REST/OpenAPI, validated DTOs, equal founder application access, sessions/recovery/device controls, append-only metadata audit, branding/settings/preferences and post-commit authenticated metadata events.
- Passed 47 backend/security tests, 35 database regressions, migration/TLS/recovery and real non-root HTTPS enrollment/startup/restart checks. Reproduced the final runtime source from a clean installation in a new disposable instance.
- Recorded measured compiled-runtime coverage, actual defect fixes, private source commits and explicit threat/acceptance limits. Public repository checks passed locally; hosted results are recorded separately.
- Preserved public visibility and the original MIT license. Detailed source remains private; #23/#25/#33 and Phase 3 final review #43 retain their gates. No existing Windows data/settings or real account was changed.

## Phase 3 corrective review

- Fixed rejected CSRF writes extending session idle lifetime; accepted writes revalidate before refresh. Private source revision `c8b7a99`.
- Passed seven focused guard regressions and one real MySQL regression, plus strict compilation. Recorded verification limits separately from the earlier full-suite/coverage evidence.
- Refreshed private handoff archives and retained outstanding Windows/recovery/acceptance gates. No Phase 4 work began.

## Phase 3 input-validation follow-up

- Reject reserved JSON keys before DTO transformation, including nested body/query keys, while preserving safe values. Private revision `3244099`.
- Passed nine focused input/HTTPS tests and seven guard regressions with strict compilation. No database service or Windows access; no new full-suite/coverage claim. Updated private handoff packages.

## Phase 3 TLS key-permission fix

- Reject group/world permission bits on TLS private-key files before reading them. Private revision `fb320cf`.
- Passed five focused synthetic-filesystem tests and strict compilation; no existing permissions changed. Windows ACL validation and full-suite/replay/coverage remain outside this patch check. Refreshed the private handoff.

## Phase 3 integrated verification

- Completed a clean-install, fresh-instance combined run after all three follow-up security fixes. All 69 backend/security checks and 35 database regressions passed, with migration/TLS/recovery and actual non-root HTTPS cold-restart authentication.
- Recorded current coverage scope, dependency audit, source identity and engineering review. Prepared a private owner acceptance packet and refreshed the source/history handoff. No further application fix was needed.
- Closed the combined-regression gap while retaining #43 owner acceptance and #23/#25/#33 target/recovery gates. Existing Windows data/settings were untouched. Phase 4 remains unauthorized.

## Phase 4 · private shell engineering verified

- Recorded explicit Phase 4 authorization and managed eleven work packages (#44–54). Preserved the source-publication boundary and original public MIT license.
- Implemented the private responsive React shell, identity/settings screens, four sample layouts, table/form/command patterns and guarded preferences. Added a test HTTPS PWA with public-shell-only caching and versioned local metadata.
- Fixed mobile scroll containment/search labeling, setting-save/loading races, explicit empty profile JSON and exact secure WebSocket CSP compatibility.
- Recorded fresh cross-engine browser/accessibility and complete backend/database/recovery/restart evidence. Kept owner design/physical-device and earlier target/recovery gates open. Stop before Phase 5.

## Phase 5 · private operational development

- Implemented actual customer/order/task/calendar APIs and responsive quick/full-page forms, table/board views, saved views and authenticated search in private source. Managed all eleven tickets (#55–65).
- Added atomic operation receipts, annual-reference/state/child concurrency guards, exact prices/date-only contracts, metadata audit/events and safe late-response handling. Preserved linked financial records and later-phase boundaries.
- Fresh verification passed 69 backend/security, 39 operational, 35 database, 8 contract and 231 browser cases (19 scoped skips), with migration/recovery/non-root HTTPS restart. Core operational line/branch coverage: 99.89%/93.18%.
- Left both owner-unapproved numeric policies unset. #55/#60/#65 and earlier target/recovery/device/owner gates remain open. Private delivery and sanitized public evidence preserve the original MIT license and public visibility. No Phase 6 or production implementation.
