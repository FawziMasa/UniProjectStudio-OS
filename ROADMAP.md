# Engineering roadmap

UPS-MEB-001 r1.0 defines 135 work packages across 12 stages. This public index preserves the ranges and stage order. Detailed requirements, individual future acceptance criteria and the decision register remain private. No estimates or delivery dates are assigned.

| Stage | Ticket range | Count | Planning dependency |
| --- | --- | --- | --- |
| 0 | P0-M01 … P0-M06 | 6 | Baseline review and governance remain tracked |
| 1 | P1-M01 … P1-M20 | 20 | Accepted with deferrals. See closeout. |
| 2 | P2-M01 … P2-M10 | 10 | Cloud persistence work verified. Target setup and final acceptance remain open. |
| 3 | P3-M01 … P3-M10 | 10 | Cloud identity/API/audit verified; final owner/target acceptance remains open. |
| 4 | P4-M01 … P4-M11 | 11 | Cloud shell/PWA verified; owner design and physical-device acceptance remain open. |
| 5 | P5-M01 … P5-M11 | 11 | Cloud operations verified; pending policy and final owner/target acceptance remain open. |
| 6 | P6-M01 … P6-M12 | 12 | Operational dependencies and jointly approved parameters |
| 7 | P7-M01 … P7-M10 | 10 | Storage survey, service and data contracts |
| 8 | P8-M01 … P8-M09 | 9 | Reconciled source data and approved definitions |
| 9 | P9-M01 … P9-M13 | 13 | Accepted cross-module contracts and device recovery plan |
| 10 | P10-M01 … P10-M13 | 13 | Integrated tests, operational review and separate launch decision |
| 11 | P11-M01 … P11-M10 | 10 | Accepted launch and maintenance handover |

## Phase 1 · accepted closeout

[Ticket evidence and next actions](docs/phase-1.md) · [Readiness review](docs/readiness.md)

Independent cloud checks can proceed alongside the private survey. Host-dependent decisions stay open. Each subsequent implementation phase requires explicit new owner authorization.

- [P1-M01 · Confirm Phase 1 boundaries](https://github.com/FawziMasa/UniProjectStudio-OS/issues/3)
- [P1-M02 · Initialize public working agreements](https://github.com/FawziMasa/UniProjectStudio-OS/issues/4)
- [P1-M03 · Exercise branch and review workflow](https://github.com/FawziMasa/UniProjectStudio-OS/issues/5)
- [P1-M04 · Screen public artifacts and resolve publication scope](https://github.com/FawziMasa/UniProjectStudio-OS/issues/6)
- [P1-M05 · Record Windows compatibility evidence](https://github.com/FawziMasa/UniProjectStudio-OS/issues/7)
- [P1-M06 · Assess storage and recovery headroom](https://github.com/FawziMasa/UniProjectStudio-OS/issues/8)
- [P1-M07 · Review existing MySQL installation safely](https://github.com/FawziMasa/UniProjectStudio-OS/issues/9)
- [P1-M08 · Evaluate private connectivity](https://github.com/FawziMasa/UniProjectStudio-OS/issues/10)
- [P1-M09 · Validate Git and GitHub workflow](https://github.com/FawziMasa/UniProjectStudio-OS/issues/11)
- [P1-M10 · Pin Node and npm](https://github.com/FawziMasa/UniProjectStudio-OS/issues/12)
- [P1-M11 · Standardize the editor workspace](https://github.com/FawziMasa/UniProjectStudio-OS/issues/13)
- [P1-M12 · Propose database isolation](https://github.com/FawziMasa/UniProjectStudio-OS/issues/14)
- [P1-M13 · Establish monorepo boundaries](https://github.com/FawziMasa/UniProjectStudio-OS/issues/15)
- [P1-M14 · Enable strict TypeScript and quality checks](https://github.com/FawziMasa/UniProjectStudio-OS/issues/16)
- [P1-M15 · Build a minimal NestJS health probe](https://github.com/FawziMasa/UniProjectStudio-OS/issues/17)
- [P1-M16 · Build a minimal React smoke page](https://github.com/FawziMasa/UniProjectStudio-OS/issues/18)
- [P1-M17 · Verify Prisma tools without a database](https://github.com/FawziMasa/UniProjectStudio-OS/issues/19)
- [P1-M18 · Run isolated smoke tests](https://github.com/FawziMasa/UniProjectStudio-OS/issues/20)
- [P1-M19 · Prepare CI and recovery procedures](https://github.com/FawziMasa/UniProjectStudio-OS/issues/21)
- [P1-M20 · Review Phase 1 acceptance evidence](https://github.com/FawziMasa/UniProjectStudio-OS/issues/22)

Phase 1 closes under [the owner acceptance record](docs/phase-1-closeout.md). The 135-ticket lifecycle remains the planning reference. [Environmental carryover #23](https://github.com/FawziMasa/UniProjectStudio-OS/issues/23) blocks dependent work. Phase 2 and Phase 3 now have owner implementation authorization for isolated development. Phase 4 was subsequently authorized below. Phase 5 was subsequently authorized below; phases 6–11 retain separate authorization gates.

## Phase 2 · cloud development recorded

- [P2-M01 · Reconcile ERD and dictionary](https://github.com/FawziMasa/UniProjectStudio-OS/issues/24) — [review complete](docs/phase-2-step-1.md), with implementation decisions open.
- [P2-M02 · Isolated database setup](https://github.com/FawziMasa/UniProjectStudio-OS/issues/25) — [cloud validation passed](docs/phase-2-step-2.md), Windows target acceptance blocked by #23.
- P2-M03–09 — cloud implementation and verification recorded in [the development report](docs/phase-2-development-report.md).
- P2-M10 — cloud recovery rehearsal passed; target readiness and final technical review remain open.
- The owner superseded one-step pacing with authorization to finish Phase 2. Phase 3 was separately authorized below.

## Phase 3 · cloud development verified

[Sanitized implementation](docs/phase-3-development-report.md) and [latest integrated verification](docs/phase-3-integrated-verification.md). All 10 tickets are managed in milestone 3. All feasible cloud verification, including the later fixes, passed: 69 backend/security checks and 35 database regressions. Owner acceptance remains open in #43.

- [P3-M01 · Module/configuration foundation](https://github.com/FawziMasa/UniProjectStudio-OS/issues/34) — cloud implementation and tests verified.
- [P3-M02 · REST/OpenAPI and validation](https://github.com/FawziMasa/UniProjectStudio-OS/issues/35) — cloud implementation and tests verified.
- [P3-M03 · Authentication and sessions](https://github.com/FawziMasa/UniProjectStudio-OS/issues/36) — cloud implementation and tests verified.
- [P3-M04 · Equal founder authorization](https://github.com/FawziMasa/UniProjectStudio-OS/issues/37) — cloud implementation and tests verified.
- [P3-M05 · Password reset and recovery](https://github.com/FawziMasa/UniProjectStudio-OS/issues/38) — cloud implementation and tests verified.
- [P3-M06 · Device/session registry and history](https://github.com/FawziMasa/UniProjectStudio-OS/issues/39) — cloud implementation and tests verified.
- [P3-M07 · Audit metadata](https://github.com/FawziMasa/UniProjectStudio-OS/issues/40) — cloud implementation and tests verified.
- [P3-M08 · Branding, settings and preferences](https://github.com/FawziMasa/UniProjectStudio-OS/issues/41) — cloud implementation and tests verified.
- [P3-M09 · Transactional/event boundary](https://github.com/FawziMasa/UniProjectStudio-OS/issues/42) — cloud implementation and tests verified.
- [P3-M10 · Security verification and exit review](https://github.com/FawziMasa/UniProjectStudio-OS/issues/43) — cloud verification and engineering review complete; final owner/target acceptance remains open.

Phase 4 was subsequently authorized below. Intended-host and earlier acceptance gates remain explicit; cloud results do not establish a production deployment.

## Phase 4 · cloud engineering verified

[Implementation, verification and all eleven ticket mappings](docs/phase-4-development-report.md). P4-M01–10 (#44–53) have verified private implementation evidence; #54 retains final owner design/device acceptance. Earlier target/recovery gates remain open. Phase 5 was subsequently authorized below.

## Phase 5 · cloud operations verified

[All eleven tickets, evidence and remaining gates](docs/phase-5-development-report.md). Eight isolated engineering work packages are verified; #55/#60 retain pending business-policy decisions and #65 retains final owner/target acceptance. Earlier readiness and owner gates remain open. Stop before Phase 6.
