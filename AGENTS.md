# Engineering instructions

Scope covers the entire repository. Use UPS-MEB-001 revision 1.0 with Architecture Baseline v1.3 as the private reference. Only Phase 1 implementation has owner authorization. Planning may cover the full lifecycle. Keep subsequent implementation, including database connections and schemas, gated on explicit new authorization. A passing test, closed issue or proposed design cannot grant it.

1. Read PROJECT_STATUS.md, ROADMAP.md and [the ticket register](docs/phase-1.md). Preserve confirmed requirements. Treat designs as proposals and historical status as dated evidence. Record conflicts and keep unresolved decisions open.
2. Use a feature branch from current main or continue the assigned PR branch. Preserve existing work, public visibility and LICENSE. Never force push. Link the original ticket and requirement IDs in a reviewable PR.
3. Use disposable fixtures and loopback only. Never read or mutate personal files, existing databases or production resources for tests. Keep the internal reference, agreements, host survey, secrets and raw logs out of public issues, git history, CI and artifacts. Review staged paths and content before pushing.
4. Run the README checks and `git diff --cached --check`. Report commands, environment, outcomes and unrun checks separately. Use CONTRIBUTING.md for setup and test conventions.
5. Maintain status, evidence, changelog and traceability alongside changes. Record reviewer, risk, acceptance evidence and next action per ticket. Do not close acceptance gates without relevant approvals. The current publication clearance covers only sanitized Phase 1 scaffolding and public technical records.
