# P2-M01 · ERD and dictionary review

**Review complete; implementation decisions open.** [Issue #24](https://github.com/FawziMasa/UniProjectStudio-OS/issues/24) · [Phase 2 milestone](https://github.com/FawziMasa/UniProjectStudio-OS/milestone/2)

## Authorization and scope

The owner authorized Phase 2 execution one step at a time. This step reviews the proposed model in UPS-MEB-001 r1.0 / Architecture Baseline v1.3, DOC-04/05, traced to B-19. It stops after P2-M01. P2-M02 and later work have not started. Historical not-authorized statements in the source and Phase 1 records describe earlier control states.

The detailed source inventory, table review and decision log remain private. This document contains review totals and technical conclusions only. No schema, migration, connection, seed, credential or original application source is added.

## Source checks

| Check | Observation |
| --- | --- |
| Table inventory | 51 unique dictionary definitions match all 51 relationship-inventory entries. |
| Declared fields | 279 table-specific fields reviewed, excluding common columns defined in source prose. |
| Foreign keys | All 71 declarations target known tables; parent multiplicities match the inventory. Twenty-one references are nullable. |
| Drawn relationships | All 27 drawn edges in three selective diagrams are supported by the declared references. The two drawn optional one-to-one associations have corresponding uniqueness rules. |
| Index field references | All 63 explicit UQ/IX expressions reference known fields. Common primary keys and implicit database indexes are excluded from this count. |
| Type notation | Every declared field type parses within the source shorthand. This does not establish actual ORM/database type compatibility. |

A private source checker and manual review produced these observations. The parser was corrected to distinguish diagram node definitions from edge labels before the final checks passed. No missing table, unresolved FK target or parent-multiplicity mismatch was found by these checks. No database tests were run.

## Review findings

| ID | Clarification needed | Decision record | Affected scope |
| --- | --- | --- | --- |
| R01 | Explicit applicability of common metadata and mutable revisions | P2-ADR-02 | B-11/14/19, CR-15; P2-M03–07 |
| R02 | Consistency across related identity references and its enforcement layer | P2-ADR-03 | B-18, SUP-01/03, CR-17; P2-M03/07 |
| R03 | Singleton lifecycle meaning and its representation | P2-ADR-03 | SUP-18, B-19; P2-M03 |
| R04 | Generated ordering, deletion survival and restore metadata lifetime | P2-ADR-02 | B-11, CR-15/19; P2-M07/09/10 |
| R05 | Constraint ownership, aggregate enforcement and unsettled business parameters | P2-ADR-04 | B-09/17, SUP-05/10–14, CR-01–06/09; P2-M04/05/09 |
| R06 | Distinction between staged and verified metadata | P2-ADR-04 | B-07/13, SUP-15/16, CR-18; P2-M06 |
| R07 | Restrictions on audit payload population | P2-ADR-04 | B-18/20, CR-06/17; P2-M03/07 |

These are design clarifications and enforcement assignments. They do not change confirmed requirements or establish schema defects. The private review preserves source references, alternatives and proposed resolutions. No proposed schema deviation is adopted.

## Decision status

- **P2-ADR-01 — adopted review method.** Use field definitions and the complete relationship inventory for reconciliation, with confirmed requirements retaining precedence. Selective drawings may intentionally omit references. This procedure changes no product requirement.
- **P2-ADR-02 — proposed.** Resolve common revision policy, generated ordering and retained deletion/restore semantics before affected persistence implementation.
- **P2-ADR-03 — proposed.** Resolve relational enforcement and singleton representation before accepting the affected identity/settings schema.
- **P2-ADR-04 — proposed.** Map database constraints, transactional validation, state-dependent metadata and restricted audit population to explicit implementation and test responsibilities. Applicable business choices retain their original approval requirements.

Only the source review is complete. Schema acceptance, runtime constraints and pending technical/business decisions remain open. None of these entries supersedes the baseline ADRs.

## Stop and next dependency

Stop here as requested. The next roadmap ticket is P2-M02, approved isolated database setup. [Issue #23](https://github.com/FawziMasa/UniProjectStudio-OS/issues/23) still tracks access, storage, authentication and recovery prerequisites. No subsequent ticket or live database action is performed by this review.
