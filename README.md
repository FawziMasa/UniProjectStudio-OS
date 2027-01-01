# UniProjectStudio OS

[Phase 1 is accepted with documented deferrals](docs/phase-1-closeout.md) and supplies a development workspace, a loopback NestJS liveness check and a static React rendering check. The Prisma configuration has no data source. This public scaffold contains no sign-in, business workflow, offline client or deployed service.

The Phase 2 persistence implementation is maintained in a private source package. [Its sanitized development report](docs/phase-2-development-report.md) records verified scope and outstanding acceptance gates.

The Phase 3 identity/API/audit backend and generated API contract are also maintained privately. [The Phase 3 report](docs/phase-3-development-report.md) and [integrated verification](docs/phase-3-integrated-verification.md) record all fixes tested together, fresh-instance evidence and the final review gate. The public foundation remains independently reproducible with the checks below.

The Phase 4 responsive shell and test PWA are also maintained privately. [The Phase 4 report](docs/phase-4-development-report.md) records verified browser/backend scope and remaining owner/device gates. Phase 5 was subsequently authorized for isolated private development.

The [Phase 5 operational report](docs/phase-5-development-report.md) records actual private Customers/Orders/Tasks/Calendar implementation, verification and pending policy/owner/target gates. Phase 6 remains unauthorized.

## Run the checks

Use Git, Python 3.10+, Node.js 24.22.3 and npm 11.19.1 from the repository root. No credentials, environment file or database are needed. The first run downloads packages, Prisma tooling and a Chromium test browser.

```sh
python3 -m unittest discover -s tests -v
python3 scripts/check_repository.py
npm ci --ignore-scripts
npm ls --all
npm audit
npx --no-install playwright install chromium
npm run verify
```

The verification command checks formatting, lint, strict types, both builds, Prisma configuration discovery, HTTP behavior and browser rendering. On Windows, use the installed Python 3 interpreter in place of `python3`. See [contribution instructions](CONTRIBUTING.md) for prerequisites and browser options.

After building, run `npm start -w backend` for `GET /api/v1/health` on loopback port 3000 or `npm run preview -w frontend` for the static page on loopback port 4173. Stop the preview before running Playwright. Both processes are local development tools.

## Engineering records

- [Project status](PROJECT_STATUS.md) and [Phase 1 ticket register](docs/phase-1.md)
- [Roadmap](ROADMAP.md), [architecture proposals](docs/architecture.md) and [readiness gates](docs/readiness.md)
- [Reproduction and evidence](docs/evidence.md), [agent instructions](AGENTS.md) and [changelog](CHANGELOG.md)

The repository retains the original [MIT license](LICENSE). Dependencies retain their respective licenses. Keep private source documents, operational data and configuration outside this public checkout.
