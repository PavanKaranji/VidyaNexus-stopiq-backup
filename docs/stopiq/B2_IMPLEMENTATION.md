# StopIQ B2 ERP-side implementation

Historical B2 report. B2.1 changes, updated signing configuration and successful local PostgreSQL verification are recorded in [B21_REPORT.md](B21_REPORT.md); its results supersede the corresponding B2 gaps below.

Status (2026-12-05): implementation and local synthetic checks delivered on `stopiq-integration`; **PostgreSQL execution is not verified**. This is not staging approval. No deployment, cloud access, remote database connection, real credential, or real push was used. No StopIQ source or accepted contract was edited. Node checks/builds below were **run on Node 24.13.0**.

The authority is `../StopIq/docs/ERP_CONTRACT.md` version `1.0.0-b1` and its OpenAPI file. The nine methods and wire shapes are preserved. The user explicitly approved one exception to the initial additive-only rule: **default-off capture triggers on existing master/auth-session tables**, writing only new StopIQ tables. Existing columns, routes, primary roles, auth guards and tests are unchanged.

## Files by area

| Area | Files |
|---|---|
| API and service credential authorization | `server/neon-api/src/stopiq/routes.js`, `store.js`, `core.js` |
| Signed delivery worker | `server/neon-api/src/stopiq/worker.js` |
| Additive mounts only | `server/neon-api/src/app.js` (one mount), `index.js` (worker start/stop) |
| New tables/functions | `server/neon-api/migrations/020_stopiq_transport.sql` |
| Approved gated capture and relationship guards | `server/neon-api/migrations/021_stopiq_capture.sql` |
| Rollback | `server/neon-api/migrations/rollback/021_stopiq_capture.sql`, `020_stopiq_transport.sql` |
| API/crypto/contract/SQL/operator tests | `scripts/stopiq/api.test.cjs`, `contract.test.cjs`, `operations.test.cjs`, `local-postgres.test.cjs` |
| Synthetic fixtures and local HTTP harness | `scripts/stopiq/fixtures.cjs`, `harness.cjs` |
| Local tools | `scripts/stopiq/local-only.cjs`, `verify-existing.cjs`, `operator.cjs`, `migrate-local.cjs` |
| Handoff | this file, `LOCAL_REHEARSAL.md`, `STAGING_CHECKLIST.md` |

No dependency manifest, lockfile, existing migration or existing regression test changed. Installed dependencies were restored from existing npm/pub caches using offline mode; nothing was downloaded. Generated test/build output and `node_modules` are ignored.

## Endpoint inventory

Service prefix: `/api/integrations/stopiq/v1/tenants/:tenantId/branches/:branchId`.

| Method/path | Required authority |
|---|---|
| GET `/branch` | `transport.read` |
| GET `/students?limit=100&after=UUID&revision=N` | `transport.read` |
| GET `/students/:studentId/guardians` | `transport.read` |
| GET `/classes` | `transport.read` |
| GET `/students/:studentId/transport?academicYearId=UUID` | `transport.read` |
| POST `/transport-assignments` | `transport.assignment.write`, `Idempotency-Key` |
| GET `/staff?limit=50&after=UUID` | `transport.read` |
| GET `/identities/:subject` | `transport.identity.read` |
| POST `/api/integrations/stopiq/v1/identity/assertions` | Existing end-user ERP JWT + live session chain + current transport membership |

Service auth uses `Authorization: Bearer <random secret>` and `X-StopIQ-Key-Id`. Only SHA-256 of an independently generated 256-bit secret is stored; high entropy is required, not a human password. Each key has explicit scopes/capabilities, activation, expiry and revocation. Rotation preserves a stable principal so command retries survive rotation; the local operator allows same/narrower capabilities and caps the old key overlap at 24 hours. Create separate credentials per capability/scope rather than sharing a broad key. Server-side comparisons are timing-safe. A service secret cannot mint an end-user assertion.

SQL rate counters persist across API replicas: 2,000 authenticated service requests/principal/minute, 30 assertions/user/minute, 6,000 requests/IP/minute. IPs are hashed before storing limiter keys. Every recognized operation records scope, principal ID, operation and sanitized outcome in `stopiq_audit`. No secret, JWT, assertion, student name, response body or raw SQL/provider error is logged. Rate counters are separate from transactions that can fail, so rejected work still consumes quota. TLS, ingress request limits and audit/limiter retention remain operator configuration.

## Data and transaction behavior

Every master read includes the requested organization and branch. New tables carry composite scope keys; credential lookup and subject-wide revision counters are deliberately global server authorities, not unscoped client reads. The default database is never queried by a new client SDK; this is server-side PostgreSQL through the existing pool only after opt-in.

Responses normalize UUIDs; Firebase UID is `vn_<ERP users.id>`. Guardians are derived from `students.parent_id -> users.id`, restricted to active same-organization parents. No inference from phone/email/`parents.id`. Photos are null. Class names use `grade-section`; the complete branch list is capped at 2,000 with an explicit conflict above the cap. Exactly one active academic year is required for snapshot reads; ambiguous/missing years fail. Students retain inactive/history rows and use ascending exclusive UUID pagination (100 max). Each API operation uses a repeatable-read transaction; the gateway checks branch versions between pages and again before snapshot commit.

Assignment writes lock the branch, validate live scope/year/student and a **reviewed StopIQ route/stop catalog**, and atomically write links, capture revisions, outbox and idempotency result. The catalog is an approved local mapping, not a paid API lookup or an arbitrary client-supplied reference. Its revision is recorded at import; referenced rows are locked during assignment. Active assignments are unique per student/year. Transfers/exits/deletions tombstone old-scope links as inactive history. Duplicate commands return their original committed result; changed canonical content returns 409. Command identity is principal + organization + branch + key; link order is canonicalized. Commands are not automatically purged, preserving the replay window.

`stopiq_control.capture_enabled=false` is the database default. Approved AFTER triggers cover students, users, branches, organizations, classes, academic years and session revocation/deletion, plus the new link/membership tables. Disabled master-table triggers return immediately. Enrollment seeds only new revision tables. `stopiq_enable_capture()` briefly locks the master tables against writes, bootstraps current versions, then enables capture and marks scopes ready in one transaction. Capture never edits existing master rows. Reads fail closed when a scope is not ready. Outbox semantic fields are immutable; delivery state may change.

Transport capabilities are separate from `users.role`. Granting requires a real active branch `administrator` or `principal` recorded as grantor. Staff capabilities require an active same-branch, non-parent, non-platform ERP user. Parent capabilities require a real active child relationship. User deactivation, primary-role change or scope move revokes the old capability; restoration requires an explicit regrant. Memberships are revoked, not deleted, retaining inactive identity tombstones. Subject-wide monotonic counters cover scope, role, relationships, active state and session revocation. Inactive branches/organizations still allow scoped identity tombstone reads, even when snapshot reads are unavailable.

Assertion issuance validates the existing ERP JWT and follows live session successors, rejecting revoked/expired chains, missing successors, cycles and excessive depth. It then reads current DB authority; no caller-provided role, subject or guardian list is accepted. Ed25519 signatures use environment-only private keys, a key ID, issuer/audience, fresh UUID nonce and 60-second maximum expiry. Scope and key activation/retirement are checked before signing. More than 20 guardian links fails rather than silently truncating. The actual StopIQ bridge owns single-use nonce consumption and the five-minute Firebase grant, not a new ERP assertion-consumption endpoint.

Existing ERP login eligibility remains unchanged. A driver capability is assigned to an existing eligible ERP account/session; it does not make a maintenance user eligible for an existing mobile login that denies that primary role. Separate-app driver sign-in/renewal UX remains a later approved client integration task. B1's single active transport scope per UID also remains unchanged.

## Delivery behavior

The worker is separately gated and claims at most 20 rows using `FOR UPDATE SKIP LOCKED`, with two-minute leases. Each attempt signs the same semantic event using a fresh nonce/time; event IDs do not change. Requests have a five-second timeout, disallow redirects and send no ambient credentials. Only HTTP 200 acknowledges delivery. 408, 429, network errors and server failures retry with exponential backoff and jitter; other 4xx go to `status='dead'`. Retries stop after 12 attempts. Dead rows retain event/attempt/error metadata for reviewed redrive; they are not silently removed. A crash reclaims an expired lease. Duplicate delivery remains possible and is handled by StopIQ's accepted idempotent receiver.

The worker does not call FCM, Neon APIs or a Firebase SDK. Its only outbound destination is the explicitly configured StopIQ signed receiver. Delivery is **OFF by default**. Independent destination/ingress policy and alerting are staging gates.

## Verification results

All Node tests and builds below were **run on Node 24.13.0**:

- B2: **19 passed, 0 failed, 1 PostgreSQL suite skipped**. Covers route inventory, cross-tenant/branch rejection, credentials/capabilities, validation, rate limits/audit, idempotency, rollback wrapper behavior, live identity/session denial, outbox retry/dead-letter/nonce behavior, key windows, operator rotation, scoped SQL guards and migration inventory.
- StopIQ's **actual compiled HttpErpGateway and verifyErpContract** ran against B2 Express routes with 101 synthetic students, plus assignment, staff and identity operations. Its actual signature verifier and IdentityBridge checked expiry, successful exchange, replay rejection, foreign scope and current-state revocation using an in-memory Firebase persistence double. These are not PostgreSQL or Firebase emulator results.
- All **20 existing root test scripts pass with the feature flag OFF and ON** (159 Node test cases plus three legacy regression programs per state). The additional 8 school-route cases bring the total to 167 Node cases per state; web fee tests and API structural checks also pass in both states. Existing test source is unchanged.
- Web typecheck passes. Web build passes with an inert `https://synthetic-api.example.invalid` API setting and a non-loopback network guard; no deploy. The initial unset-config build correctly failed its existing required-API-URL guard.
- Flutter: existing **2 widget tests pass OFF and ON**; `flutter analyze --no-pub` reports no issues. Flutter runs used the cached Flutter/Dart toolchain, not Node; orchestration environment used Node 24.

Logs from the unchanged Node suite are under `/tmp/stopiq-b2-results`. They are local artifacts, not committed evidence of a remote environment.

## Unverified and remaining gates

1. **No PostgreSQL installed:** neither forward/rollback SQL nor trigger runtime, real transactional atomicity, database constraints, lease contention, concurrent assignment/transfer, master-edit failure behavior or locking performance was executed. Unit doubles and SQL inventory checks cannot establish those guarantees. Run `LOCAL_REHEARSAL.md` before staging; the included PostgreSQL suite must pass.
2. No real ERP data, live JWT session, actual service credential, actual signing key or cloud receiver was used. No actual Firebase project, IAM signer, APNs/FCM or production token acceptance was tested. B1 receivers are still emulator-only; staging binding needs a separately approved StopIQ change.
3. Existing ERP tests pass with the API flag on, but their fixture stores do not execute PostgreSQL triggers. This is not proof of unchanged latency/deadlock behavior when database capture is enabled.
4. Real multi-replica worker crash recovery, concurrent scope transfer and high-volume capture need the local DB and isolated-staging drills. Capture work can add write latency; rollback or failure should fail the whole ERP transaction when enabled, never commit an ERP change without its event.
5. Signing-key rotation, reverse-proxy TLS/rate controls, database role privileges, monitoring, replay/audit retention and recovery ownership need operator setup. Commands/tombstones/events are retained rather than silently deleted. Claim session renewal and transport-only login UX are outside this server-only patch.
