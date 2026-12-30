# Phase 1 architecture decision record

**P1-D05/D06 · proposed for technical review · B-19 · DOC-03/23**

Use one npm lockfile and four private workspaces. Separate repositories would require coordinating multiple dependency graphs for the same checks. A shared lock makes those changes reviewable together. Workspace names reserve boundaries without introducing domain code. This decision does not change the confirmed stack.

| Path | Current responsibility | Boundary |
| --- | --- | --- |
| frontend/ | React and Vite rendering check | Browser-safe imports only. No database, Node services or secrets. |
| backend/ | NestJS process liveness | A single read-only health route. No database or downstream health claim. |
| database/ | Prisma CLI and configuration discovery | No client, connection, models, migration or seed. |
| shared/ | Reserved package | Future validated wire types must remain independent of server and ORM code. |
| tests/ | Python repository fixtures, HTTP and rendering probes | Disposable, local, no operational records. |
| scripts/ | Staged repository checks | No credentials or provisioner. |
| demo/ | Synthetic fixture boundary | No active dataset. |
| docs/ | Public engineering summaries | Private specifications and decisions remain external. |
| .github/ | Review templates and read-only CI | No deployment credentials or target access. |

### Later compatibility review

The following proposals are planning constraints only. Retain the private decision register for parameters and signoff.

- **D07–09** — Use exact decimal serialization, stable internal identifiers and a separate centrally allocated display reference. Separate calendar dates from UTC instants. Version APIs, errors, cursors and persisted representations. Approve precision, indexing, migration compatibility and concurrency tests before implementation.
- **D10–12** — Keep writes behind shared validation and transactional services. Design retry-stable IDs, atomic groups, field ordering, tombstones, restore reconciliation and schema-aware queues before enabling offline writes. Require a trusted secure context. Verify session, revocation and local unlock limitations with real devices.
- **D13–14** — Separate metadata and stored bytes, use bounded staging and verify recovery against a matching manifest. Reserve space for failed operations and rollback.
- **D15–17** — Business parameters, legal review and retention remain private decisions. No default has been inferred.
- **D18** — Plan desktop keyboard navigation and a collapsible sidebar, compact mobile navigation with overflow, adaptable tables and personal preferences. Keep colors, spacing and focus states in accessible light-mode tokens. Support reduced motion. Numeric token values and breakpoints await review. No shell or navigation ships in Phase 1.

| Proposed validation target | Evidence now | Still required |
| --- | --- | --- |
| Desktop Chrome, Edge and Firefox | Linux Chromium rendering only | Actual Windows devices, keyboard, zoom, focus, contrast and reduced motion |
| Tablet Safari and Chromium | 768 px Chromium simulation only | Physical touch, rotation, installed mode and storage behavior |
| Phone Safari and Chrome | 375 px Chromium simulation only | Real secure contexts, reconnect, storage limits, device capabilities |
| Desktop Safari | Unrun | Confirm supported versions and hardware availability |

A viewport run does not establish browser support. Record browser build, OS, hardware, connectivity, representative fixture size and cold/warm measurements before evaluating performance or accessibility targets.
