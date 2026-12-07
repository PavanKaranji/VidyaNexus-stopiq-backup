> B3 update: see [B3_RUNBOOK.md](B3_RUNBOOK.md) for migration 023, default-off access flags, local PostgreSQL rehearsal and current staging gates.

# Local-only B2/B2.1 rehearsal

No command here should use a real `DATABASE_URL`, Neon connection, real credential or remote endpoint. Do not use `npm run neon:migrate`: that existing script can read `.env.local`. The new helpers never load environment files and reject remote hosts. B2.1 ran the database suite successfully against an isolated temporary PostgreSQL 16.16 cluster: 12 checks passed, including migrations and rollback. No existing database was used. See `B21_REPORT.md` for the exact evidence and remaining staging gates.

## Already-executed checks

From `~/dev/VidyaNexusTheApp`, using the existing Node 24 toolchain:

```sh
NODE_ENV=test node --require ./scripts/stopiq/local-only.cjs --test scripts/stopiq/*.test.cjs
node scripts/stopiq/verify-existing.cjs
```

The first command runs synthetic API, contract and operator tests; the database suite prints SKIP without explicit local configuration. The second runs unchanged ERP tests OFF and ON with a scrubbed environment and loopback-only sockets, then real Express API structural checks without starting `index.js`, workers, `.env` loading or a DB pool connection. Neither command contacts a cloud project. Test keys and service secrets are generated inside fixtures in memory.

Contract tests default to the sibling `../StopIq/functions/lib` from B1. `STOPIQ_REPO=/absolute/local/path/StopIq` can override it. StopIQ's compiled code and installed dependencies must exist; no test automatically builds, installs or edits that repo. The normal HTTP contract test uses B2 route handlers and an in-memory repository; the separately gated PostgreSQL suite uses the SQL repository.

Other checks executed here:

```sh
cd web
npm run typecheck
VITE_NEON_API_BASE_URL=https://synthetic-api.example.invalid NODE_OPTIONS='--require=../scripts/stopiq/local-only.cjs' npm run build
cd ../mobile
FLUTTER_SUPPRESS_ANALYTICS=true CI=true STOPIQ_ENABLED=false flutter test --no-pub
FLUTTER_SUPPRESS_ANALYTICS=true CI=true STOPIQ_ENABLED=true flutter test --no-pub
FLUTTER_SUPPRESS_ANALYTICS=true CI=true flutter analyze --no-pub
```

Use installed/cached dependencies. This work restored npm dependencies with `npm ci --offline --ignore-scripts --no-audit --no-fund` and Flutter dependencies with `flutter pub get --offline`; no network install is part of this handoff.

## Owner-run PostgreSQL test (required before staging)

When you have a local PostgreSQL with `pgcrypto`, create a **new, empty, disposable database** named exactly `stopiq_b2_test` on loopback. Use a local test-only role. The test rejects a nonempty public schema instead of destroying anything. It applies the existing ERP migrations 001–019 to this disposable database, applies B2/B2.1 020/021/022, inserts synthetic records, exercises the SQL repository/HTTP gateway/capture/identity revocation, and rolls back only B2 objects. Existing ERP tables and synthetic rows remain so rollback preservation can be asserted.

Example, after choosing your local test role (do not paste a real URL):

```sh
cd ~/dev/VidyaNexusTheApp
createdb --host=127.0.0.1 --username=local_test stopiq_b2_test
export STOPIQ_LOCAL_DATABASE_URL='postgresql://local_test@127.0.0.1:5432/stopiq_b2_test'
export STOPIQ_CONFIRM_LOCAL_SYNTHETIC=yes
env -u DATABASE_URL -u DATABASE_URL_DIRECT NODE_ENV=test node --require ./scripts/stopiq/local-only.cjs --test scripts/stopiq/local-postgres.test.cjs
```

If local authentication requires a password, use a throwaway local-test password in this local-only variable. The guard rejects query parameters, non-loopback hosts and any database name other than `stopiq_b2_test`. The script supplies `ssl:false` only for this local fixture. It never falls back to ambient DB settings. Do not point a tunnel/proxy on loopback at a remote database; this is for a PostgreSQL instance actually running locally.

The database suite must show no skipped SQL parent test and all its subtests passing. If it fails, save the local result and fix/review the migration before any staging run. The local B2.1 run passed; replay it on your chosen local PostgreSQL version. Wider concurrent transfer/load/failure scenarios remain separate gates.

After inspecting the retained synthetic rows, recreate the disposable database yourself for a fresh full-suite run. No automated test drops an existing database. A separate concurrent-client drill is still required: simultaneous assignment/transfer, role revocation during assertion issuance, two outbox workers, worker death after receiver acceptance, and capture bootstrap during an ERP write. Verify either one atomic success or a retryable transaction conflict, with no partial link/outbox commit.

## Forward and rollback files

Forward order:

1. `server/neon-api/migrations/020_stopiq_transport.sql`: new tables, revision/tombstone functions and enrollment; default capture OFF.
2. `server/neon-api/migrations/021_stopiq_capture.sql`: approved default-off master/auth capture triggers, new-table guards, atomic bootstrap and immutable events.
3. `server/neon-api/migrations/022_stopiq_read_identity.sql`: read-only STABLE identity projection; POST/capture retain refresh ownership.

Rollback order:

1. `server/neon-api/migrations/rollback/022_stopiq_read_identity.sql`: remove only the new read-only function.
2. `server/neon-api/migrations/rollback/021_stopiq_capture.sql`: disable capture, remove only the StopIQ triggers/functions.
3. `server/neon-api/migrations/rollback/020_stopiq_transport.sql`: remove only new StopIQ tables/functions; no CASCADE and no master row changes.

For a synthetic local database already initialized through 019, apply all three B2/B2.1 files atomically using:

```sh
env -u DATABASE_URL -u DATABASE_URL_DIRECT node scripts/stopiq/migrate-local.cjs up
```

Before rolling back, stop the API/worker and export the new transport link, membership, command, identity, audit and outbox records to a controlled local backup if you need them. Rollback deletes those **new** records; it never reverses a previously committed legitimate ERP master edit. Then:

```sh
env -u DATABASE_URL -u DATABASE_URL_DIRECT node scripts/stopiq/migrate-local.cjs down
```

Both commands require the confirmed loopback variables above and run one transaction. They do not manage `schema_migrations`; these are local rehearsal helpers. Any later approved deployment must use the reviewed deployment migration ledger and record/remove 020/021/022 IDs consistently after successful forward/rollback. Rollback files live in a subdirectory so the existing top-level forward migration runner cannot accidentally apply them.

## Operator rehearsal

`operator.cjs` is also strictly local. It supports `enroll`, `grant`, `revoke`, `credential-create`, `credential-rotate`, `credential-revoke`, `catalog-import`. Inputs are JSON in `STOPIQ_OPERATOR_INPUT`; the actor must be an active same-branch administrator/principal. It writes only new StopIQ tables, hashes the environment credential, writes an audit record, and commits atomically. No secrets are printed. It is a local rehearsal helper, not an exposed management endpoint or a production provisioning command.

Input fields:

| Operation | JSON fields in addition to `tenantId`, `branchId`, `actor` |
|---|---|
| enroll | none |
| grant | `subject`, `role` = transport_admin/driver/parent |
| revoke | `subject` |
| credential-create | `keyId`, `capabilities` array; secret in `STOPIQ_NEW_SERVICE_SECRET` |
| credential-rotate | `keyId`, `oldKeyId`, same/narrower `capabilities`; new secret in environment |
| credential-revoke | `keyId` |
| catalog-import | `academicYearId`, positive integer `revision`, `stops:[{routeId,stopId}]` |

Use the actual synthetic UUIDs from the fixture, not arbitrary production IDs. Generate a throwaway secret locally only if needed for a manual fixture; never commit it. Call `env -u DATABASE_URL -u DATABASE_URL_DIRECT node scripts/stopiq/operator.cjs <operation>` after setting the local variables. Revoke old credentials after confirming rotation; overlapping keys share a principal so idempotency survives.

Capture enabling is a deliberate operator step after the forward migrations, enrolled scopes, reviewed reference catalog and capability fixtures:

```sql
BEGIN;
SELECT stopiq_enable_capture();
COMMIT;
```

Run this SQL only in the confirmed synthetic local database. It locks ERP master writes briefly to close the bootstrap/capture gap. API and delivery flags are independent; enabling database capture does not start a server or make an outbound request.
