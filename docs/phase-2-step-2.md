# P2-M02 · isolated database setup

**Cloud validation passed; target setup remains blocked.** [Issue #25](https://github.com/FawziMasa/UniProjectStudio-OS/issues/25) · B-03/14/18 · AT-B-03

The owner requested step 2 after the source review in #24. This step created and tested a separate cloud dev/test validation instance. The intended Windows setup still depends on #23. No P2-M03 or later implementation was performed.

The empty-schema and account state described below is the historical step-2 result. The task-owned instance was subsequently upgraded with the [Phase 2 persistence implementation](phase-2-development-report.md).

## Delivered validation target

- Official MySQL 8.4 LTS, observed server version 8.4.13. Image pinned to `mysql@sha256:40cbe63f35f4ebcf8261d4bf3eceabce8a7d0043fef38b36315206a0c91a60ea` after registry pull.
- A fresh task-owned container, named data volume and internal Docker network. No published ports or host directory mounts. Listener restricted to container loopback. No unrelated container attached to the new network.
- Two separate empty schemas for development and disposable testing, each with its own application and migration identity. No production schema or product tables.
- Application access limited to data reads/writes within its environment. Migration access additionally permits schema DDL only within its environment. Administrative access remains localhost-only, with no anonymous account.
- Private file-based credentials generated outside Git. No credential value appears in this document, source history or command-line arguments. Initialization SQL with account secrets removed after successful setup.

The instance uses a local Unix socket for validation. It requires secure transport, disables local file import and the unused additional protocol, and publishes no connection endpoint to the application. A later authorized step must revalidate the environment and arrange its appropriate development connection. The current setup does not configure the intended host or expose its database.

## Actual checks

The private provisioning/verification procedure completed 28 assertions. They cover:

| Area | Observed result |
| --- | --- |
| Initialization | Authenticated query reported the expected LTS family; two schemas had the intended UTF-8 settings. |
| Isolation | No published ports, bind mounts or unrelated network peers; only task-owned resources used. |
| Accounts | Four scoped identities with environment-only grants; localhost administration and no anonymous accounts. |
| Permitted operations | Both application identities performed synthetic CRUD. Both migration identities performed fixture create/alter/drop in their own schema. |
| Denied operations | Application DDL, cross-environment application reads, cross-environment migration DDL and administrative-table reads were rejected with access-denied errors. |
| Persistence | Restart retained credentials, separation and synthetic records. |
| Cleanup | Fixtures removed with scoped identities. Zero product/fixture tables remained; four scoped identities retained. |
| Lifecycle | Only the task-owned container was stopped after validation. Its data volume was retained. |

The private report records every assertion, resource identity and lifecycle instructions. Its credentials and source procedure remain private. This is a new-instance test with synthetic data. No existing Windows installation, account, data directory, service or network setting was contacted or changed by it. An authenticated server query against that host remains unrun.

## Reuse and remaining gates

Docker resources are labelled `ups.step=P2-M02`. The container is stopped. Verify the saved image, resource identities, private credentials and stopped state before reuse. Cloud resource persistence across reconnects or publication is not guaranteed. No backup or restore pass is claimed. Do not recreate credentials against retained data or delete data to resolve login issues.

Windows storage access, approved final database placement, secure existing-server inspection and independent recovery remain in #23. The new disposable instance does not depend on credentials to the existing server and grants no authority to reset them. Target acceptance for P2-M02 stays open. Stop before P2-M03 as requested.
