# Engineering instructions

These instructions apply throughout UniProjectStudio OS.

- Limit implementation to Phase 1. Use Architecture Baseline v1.3 and the approved Phase 1 scope for technical decisions. If a requirement is unavailable, record the dependency and continue independent work. Obtain authorization before starting a later phase.
- Work on a feature branch from current main. Preserve existing changes and the original MIT license. Keep the repository public.
- Check existing issues in the [Phase 1 milestone](https://github.com/FawziMasa/UniProjectStudio-OS/milestone/1) before creating tickets. Include acceptance checks and dependencies. Link the pull request and record actual results before closing a ticket.
- Keep confidential sources outside the checkout. Use synthetic test data and disposable databases. Never operate on existing databases or personal files as test fixtures. Never publish secrets, sensitive logs or private documents in Git, issues, CI or pull requests.
- Review staged paths and content. Run the checks in README.md plus the tests that exercise the changed behavior. Report failures, skipped checks and access blockers separately.
- Keep PROJECT_STATUS.md current, link work from ROADMAP.md and summarize changes in CHANGELOG.md. Update these instructions when build or test conventions change.
