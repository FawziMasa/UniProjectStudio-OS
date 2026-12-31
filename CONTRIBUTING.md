# Contributing to the foundation

## Local environment

Use a short, user-owned development path separate from synced folders, database storage, backups, shared data and production services. Keep private material outside the checkout. On Windows use a standard PowerShell session with Git and a supported Node installation on PATH. Never change execution policy to run a project script. Use npm.cmd if needed. On Unix use a standard shell. Verify `git --version`, `node --version`, `npm --version` and the selected Python version. Match .node-version and the package manager pin in package.json.

Open the repository root in a trusted editor. VS Code with EditorConfig, ESLint, Prettier and the workspace TypeScript version is a suggested setup. Review extensions before installing. Use UTF-8 and LF. No shared profiles, absolute paths or editor credentials in Git.

## Reproduce and review

Follow [README.md](README.md). Use a compatible Chromium installation and its OS libraries. Playwright manages the preferred binary. On a restricted runner set PLAYWRIGHT_BROWSERS_PATH to a writable cache outside Git for both install and verification. To test an existing compatible binary instead, set PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH to its executable and record the version. Never attach to a personal browser profile. Use npm_config_cache for an alternate npm cache.

The default build installs with lifecycle hooks disabled. Release pin changes require lockfile review, clean installation, license inspection, audit and a full rerun. Check that the lock uses registry HTTPS and integrity digests. Never use forced audit fixes, bypass TLS or run a remote installation script. Prisma version reporting can fetch an engine on first use. Keep the CLI local to its workspace and avoid commands that generate, introspect, reset or migrate.

## Workflow

1. Select an existing issue in [Phase 1](https://github.com/FawziMasa/UniProjectStudio-OS/milestone/1) and verify dependencies. Keep public summaries free of confidential requirements.
2. Per the owner’s current instruction, work directly on main after a fast-forward pull. Commit focused changes with the milestone and issue number. Do not rewrite shared history.
3. Stage only intended paths. Inspect `git diff --cached`, run `git diff --cached --check` and the README commands. The Python check reads the index. Filename and text rules catch selected indicators only. Manually review all content, including archives and binary additions. Never publish a suspected secret to demonstrate a failure.
4. Update traceability, evidence, status and changelog. For direct commits on main, record test results, risks, unresolved decisions and a rollback approach in the linked issue. Use a pull request when requested by the owner. Check hosted results separately. Record unavailable checks as pending.
5. Report sensitive findings privately to the owner. Stop publication, revoke affected credentials through authorized channels and coordinate cleanup. Deleting a file in a later commit cannot undo disclosure.
