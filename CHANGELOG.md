# Changelog

## Unreleased · Phase 1

Engineering reference adopted — UPS-MEB-001 revision 1.0, Architecture Baseline v1.3. No baseline requirement was changed.

- Linked the 20 Phase 1 issues to a sanitized lifecycle index, evidence record, decision references and exit review.
- Added contribution guidance, agent instructions, review templates, repository checks and ignore rules. Retained the original MIT license.
- Pinned the development toolchain and four private npm workspaces. Added strict type checks, lint, formatting and dependency verification.
- Added a NestJS liveness check, a React rendering page and Prisma tooling without a schema or database connection.
- Added Jest, Supertest and Playwright smoke checks, graceful preview teardown and a read-only GitHub Actions workflow. Documented recovery preparations.

No release, deployment or phase acceptance is recorded.

### Fixed

- Updated the glob override to 15.0.20 after hosted audit detected new advisories. Repeated clean installation and verification.

### Integration

- Merged PR #2 into main at the owner’s direction and updated contribution instructions for direct main commits. Recorded successful hosted checks for the foundation. Phase 1 host survey and acceptance remain open.
