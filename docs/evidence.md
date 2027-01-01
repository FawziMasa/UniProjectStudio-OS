# Phase 1 engineering evidence

**Cloud Linux x64 · 2026-12-30 UTC by runner clock · engineering agent · [PR #2](https://github.com/FawziMasa/UniProjectStudio-OS/pull/2)**

The private reference uses its own control date. Observations here use the execution clock. Results apply to the feature branch, with implementation through `a6b131d`. This initial cloud record is historical. Subsequent acceptance and reported Windows evidence are recorded below.

## Compatibility and checks

| Tickets | Command or observation | Result |
| --- | --- | --- |
| M01–03, M09 | Git 2.56.1, GH CLI 2.46.0, identity presence, HTTPS clone, authenticated API reads, issue and branch writes | Verified in cloud. Original main at `bbf2077`. Public visibility and MIT verified. GitHub reported main unprotected. No settings changed. |
| M04 | `python3 -m unittest discover -s tests -v`, `python3 scripts/check_repository.py`, `git diff --cached --check` | Python 3.12.14, six tests passed. Staged names, selected sensitive markers, original license and required documents checked. Manual review still required. |
| M10–13 | `npm ci --ignore-scripts`, `npm ls --all`, `npm audit` | Node 24.22.3, npm 11.19.1. Clean locked install and dependency tree passed. Audit reported zero known vulnerabilities at inspection time. M12 is design only. |
| M14 | `npm run verify` including pin, format, lint, type and build steps | TypeScript 5.9.3, ESLint 10.17.0, typescript-eslint 8.79.0, Prettier 3.10.3. All passed. |
| M15, M18 | `npm run test:api` and standalone `node backend/dist/main.js` with loopback HTTP request | NestJS 12.8.0, Jest 30.5.2, Supertest 7.3.2. Three tests passed. GET returned 200 and only the status field. POST and unversioned GET returned 404. |
| M16, M18 | `npm run test:web` against Vite preview | React 19.3.1, Vite 8.4.6, Playwright 1.66.1. Three widths passed at 375, 768 and 1440 px. Linux Chromium 156 and Playwright headless Chrome 161 exercised separately. |
| M17 | `npm run test:tools` | Prisma 7.10.1 reported its version and loaded the typed config. No client, schema, connection or MySQL compatibility test. |
| M19–20 | [Hosted checks](https://github.com/FawziMasa/UniProjectStudio-OS/pull/2/checks) | Run 52854201952 failed on npm audit after a newer glob advisory. That revision skipped browser installation and verification. The follow-up uses glob 15.0.20 and repeats local checks. Check the current head on GitHub. No restore drill, production release or signoff. |

## Diagnostics and limits

- The initial dependency audit flagged transitive packages. The foundation uses the Prisma 7 CLI and pins overrides for glob, minimatch, effect and mysql2. Keep testing the overrides, especially across major versions. Reassess when upstream packages change. The dependency audit is a point-in-time advisory check.
- The lock contains the per-package license inventory. `npm run check:tools` checks registry origins and integrity metadata and summarizes licenses across optional platforms. Two entries omit license metadata. The installed busboy 1.6.0 and streamsearch 1.1.0 LICENSE files contain MIT terms. Keep upstream notices. No legal certification is implied.
- The first Jest run could not load the framework's ESM dependencies. Enabling Node VM modules for Jest fixed loading. The experimental warning remains. Playwright initially left a stale Vite lock after shutdown. Graceful termination fixed the repeated-run failure. Two consecutive browser runs passed.
- The smoke checks do not measure product coverage, recovery time, business behavior, accessibility conformance or physical-device support. No AT suite is marked complete. The public-file checks cover only part of NT-12.

## Fresh-clone replay and audit follow-up

A fresh HTTPS clone at `a579718` completed the documented local install and verification, including all 12 tests. A subsequent audit found GHSA-ph72-6qx5-m2gq and GHSA-w4g8-mp59-hhc3 affecting glob 14.0.9. The override is updated to 15.0.20. A new clean install reported zero known vulnerabilities. Hosted verification remains a separate observation.

## Main integration · 2026-12-31

The owner directed integration and continued work on main. PR #2 merged at `2b6b4b2` with the passing head `137de5c`. [Run 52935560415](https://github.com/FawziMasa/UniProjectStudio-OS/actions/runs/52935560415) passed every step, including audit, browser installation and complete verification. Main push checks are separate from that result. This workflow direction does not close the remaining host survey or Phase 1 acceptance gates.

## Local-session handoff received · 2026-12-31

The owner supplied a private handoff from a separate Windows session. It reports host inventory confirmation, isolated use of the pinned Node/npm toolchain, a test browser, clean tracked source, and successful completion of six repository tests, three HTTP tests, three Chromium tests, dependency tree/audit, formatting, lint, strict types, both builds and Prisma configuration discovery. Global runtimes were reportedly unchanged. The agent corrected process-local npm launcher metadata to use the pinned tools.

These are local-session-reported results. The detailed test log referenced by the handoff was not supplied and this cloud agent did not rerun the Windows checks. The handoff and local paths remain private. This does not establish database connectivity, storage permissions, independent backups, a tested restore or private HTTPS. [Issue #23](https://github.com/FawziMasa/UniProjectStudio-OS/issues/23) retains those prerequisites. Phase 2 remains unauthorized.

## P2-M02 · isolated cloud database validation

[Step 2](phase-2-step-2.md) records 28 passing checks against a newly created official MySQL 8.4.13 container pinned by image digest. Tests verified distinct environment grants, permitted synthetic CRUD/DDL, denied cross-environment and administrative access, restart persistence and fixture cleanup. All new resources were scoped to the task. The instance was stopped with zero product/fixture tables remaining and its own data volume retained. Credentials and detailed resource records remain private.

These checks were executed separately from repository CI. CI does not reproduce this private database run. No Windows instance, protected data or existing authentication was accessed, no backup/restore evidence was established and P2-M03 has not started.

## Phase 3 cloud evidence

[The Phase 3 report](phase-3-development-report.md) maps tickets #34–43 to actual private implementation, 47 backend/security tests, 35 database regressions, migration/TLS/recovery, clean replay and non-root HTTPS restart. Detailed code and logs remain private. Six repository tests and the full public foundation verification, including three Chromium smoke cases, passed locally. Public hosted CI is distinct and is linked separately in #43. Owner/target acceptance remains open, and Phase 4 has not started.

## Current integrated Phase 3 evidence

[The full integrated run](phase-3-integrated-verification.md) includes all follow-up fixes and passed 69 backend/security checks, 35 database regressions, four migration/transport workflow groups, synthetic recovery and actual HTTPS cold restart. Runtime `fb320cf` and private source/evidence `1cf47f5` are linked to the machine-readable private record and owner packet. Public repository checks pass separately; hosted evidence is recorded in #43. Owner/Windows/recovery acceptance remains pending.

## Current Phase 4 evidence

Fresh private runtime `743e901` passed 69 backend/security, 35 database, 8 shell contract and 136 browser test cases (19 scoped skips), with migration/recovery/non-root HTTPS restart and zero known dependency vulnerabilities. [The report](phase-4-development-report.md) details the scope and caveats. Public scaffold CI is separate; #54 and earlier owner/target gates remain open.

## Current Phase 5 evidence

Fresh private runtime `f2698c5` passed 69 backend/security, 39 operational, 35 database, 8 contract and 231 browser cases (19 scoped skips), migration/recovery/HTTPS restart and locked install/audit/build. Core line/branch coverage: 99.89%/93.18%. [Scope and limits](phase-5-development-report.md). Public scaffold CI is separate. Policy/final gates #55/#60/#65 and earlier owner/target gates stay open.
