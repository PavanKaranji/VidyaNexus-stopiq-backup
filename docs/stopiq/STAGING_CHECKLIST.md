> B3 update: see [B3_RUNBOOK.md](B3_RUNBOOK.md) for migration 023, default-off access flags, local PostgreSQL rehearsal and current staging gates.

# B2/B2.1 staging prerequisites — nothing deployed

This is an ordered owner checklist, not authorization to access a service. B2 was confined to local synthetic tests. StopIQ staging must use a **new isolated Firebase project**; local work uses `demo-stopiq`. Do not reuse an existing production ERP/Neon database, Firebase project, user session or credential for rehearsal.

1. **Pass the local PostgreSQL gate.** Run `LOCAL_REHEARSAL.md`, inspect forward/rollback results, then run the concurrent-client drills. Review trigger overhead, deadlocks and transaction retries against the real PostgreSQL version. Keep deployment blocked until this passes.
2. **Create isolated staging fixtures yourself after separate approval.** Use a synthetic-only ERP database and separate API deployment, plus the newly isolated StopIQ Firebase project. Keep real data and production network destinations inaccessible. No such resources were created or inspected here.
3. **Approve DB privileges and rollback ownership.** Apply 020, 021, then 022 to the isolated ERP schema with a migration identity. Do not grant client/service consumers direct DB access. The API needs existing read privileges plus new table/functions access; capture executes with the existing writer's privileges, so that writer must be able to write the new version/outbox tables. Do not add SECURITY DEFINER or bypass tenancy to fix privileges. Back up new records before rollback and name the migration/backup owner. Confirm migration ledger handling.
4. **Enroll explicit synthetic scopes and review authority.** Seed scoped branch/student versions, exactly one active year, approved route/stop catalog, and capabilities. Grantors are branch administrator/principal. Platform roles are not automatic transport operators. Driver capability does not change the existing mobile/web primary-role eligibility. Review parent relationships and the single-active-transport-scope-per-UID limitation before multi-branch trials.
5. **Provision service credentials through the approved operator process.** Generate random secrets with at least 256 bits of entropy. Store SHA-256 hashes and explicit tenant/branch/capability scopes in ERP; inject raw secrets only into the isolated StopIQ server environment. Use separate read, assignment and identity credentials. Set activation, finite expiry, revocation and rotation owner. Keep any overlap bounded (local helper uses 24 hours, 30-day new-key expiry). Never put a service secret in Flutter/web or source control.
6. **Provision Ed25519 signing keys and trust yourself.** Inject separate identity and outbox private keys only into ERP environment/secret binding. Each purpose must have distinct key material and key IDs, and verifier entries must allow exactly one purpose. Follow `KEY_ROTATION.md`. Configure matching public keys in StopIQ with issuer, audience, purposes, scope and activation/retirement. No key files were generated or committed by B2; test keys are ephemeral. Keep old/new public verification keys during a bounded rotation window. Check server clock synchronization.
7. **Bind the isolated StopIQ receiver separately.** B1 endpoints intentionally refuse non-emulator operation and use a synthetic signer. A later approved StopIQ change must bind real isolated-project token signing, ingress/App Check/network policy and registered scopes. Merely setting B2's URL is not sufficient for staging and must not weaken B1's isolation guards.
8. **Configure secure ingress and retention.** Require HTTPS, approved CORS origins for assertion acquisition, correct proxy hops and verified `STOPIQ_TRUSTED_INGRESS_CIDRS` (see `B21_REPORT.md`), ingress body/rate limits and controlled outbound destination. Service endpoints remain server-to-server. Assign retention and purge jobs for hashed-IP limiter rows (old windows), audit records, delivered outbox and command replay/tombstone history. Preserve commands/tombstones at least 90 days and longer than any supported retry/restore window; this patch does not auto-delete them. Do not delete pending/dead events or unexpired commands. Assertion nonce receipts are currently retained indefinitely; do not add a TTL to their numeric `expiresAt` field. Any future cleanup must retain receipts beyond TTL + skew and be separately reviewed. Decide the final school privacy retention policy separately.
9. **Enable in order and observe.** Start with all flags OFF. Enroll and import reviewed fixtures, run atomic capture bootstrap, verify new revisions/outbox, enable the API, test reads/assignment/assertions against synthetic identities, then enable the delivery worker to the isolated receiver. Monitor pending age, dead rows, signature errors, 403/409/429/503 rates, API latency and capture latency. Test receiver outage, duplicates and crash recovery before pilot.
10. **Complete client integration separately.** Implement separate-app assertion acquisition, renewal before the five-minute grant expires, logout/cache handling and approved driver sign-in UX. B2 adds server issuance only; it does not change ERP login guards or ship new client screens. Test actual isolated Firebase acceptance and revocation on devices before release.

## Environment settings

All booleans require the literal string `true`; omitted values are OFF.

| Setting | Meaning |
|---|---|
| `STOPIQ_ENABLED` | Mounts only the nine new API routes; prerequisite for delivery worker |
| `STOPIQ_OUTBOX_DELIVERY_ENABLED` | Starts the separate signed HTTP relay; default OFF |
| `STOPIQ_OUTBOX_URL` | Explicit signed StopIQ receiver URL; HTTPS except local loopback; no embedded credentials, query, fragment or redirects |
| `STOPIQ_IDENTITY_KEY_ID`, `STOPIQ_OUTBOX_KEY_ID` | Distinct active signing key IDs for the two purposes |
| `STOPIQ_IDENTITY_PRIVATE_KEY`, `STOPIQ_OUTBOX_PRIVATE_KEY` | Distinct Ed25519 PKCS#8 environment secrets; never files in the repository/logs |
| `STOPIQ_IDENTITY_AUDIENCE`, `STOPIQ_OUTBOX_AUDIENCE` | Explicit `stopiq:<isolated-project-id>` audience for each purpose |
| `STOPIQ_IDENTITY_SCOPES`, `STOPIQ_OUTBOX_SCOPES` | Each JSON allowlist contains exact `{tenantId,branchId}` pairs |
| `STOPIQ_IDENTITY_NOT_BEFORE`, `STOPIQ_IDENTITY_NOT_AFTER` | Integer Unix seconds; entire 60-second identity assertion must fit |
| `STOPIQ_OUTBOX_NOT_BEFORE`, `STOPIQ_OUTBOX_NOT_AFTER` | Independent signing window for outbox envelopes |
| `TRUST_PROXY_HOPS` | `0` direct; `1` only for the reviewed single Render ingress |
| `STOPIQ_TRUSTED_INGRESS_CIDRS` | Required with proxy mode: comma-separated verified ingress socket-peer CIDRs; no catch-all `/0` |

The existing API's JWT, database TLS, CORS and proxy settings remain unchanged. Do not copy production values. B2 local helpers use only `STOPIQ_LOCAL_DATABASE_URL` plus `STOPIQ_CONFIRM_LOCAL_SYNTHETIC=yes`, reject ambient database URLs, and never load `.env.local`. They cannot provision a remote staging DB. A later approved staging operator must execute equivalent reviewed parameterized provisioning within that isolated environment.

The database flag `stopiq_control.capture_enabled` is independent of process environment because existing ERP writer transactions do not inherit a Node feature flag. It defaults false. Both default-off controls are deliberate: API-off hides endpoints; capture-off makes approved master triggers no-ops. Turning only API-off does **not** stop capture if an operator previously enabled the database flag.

## Kill switches and redrive

- Stop delivery: `STOPIQ_OUTBOX_DELIVERY_ENABLED=false` and restart/roll the API process. Allow the current bounded request to finish; pending rows remain. Capture can stay on to preserve changes during an outage.
- Hide the API: `STOPIQ_ENABLED=false` and restart. Existing ERP routes keep their original handlers. Already-issued StopIQ grants have the B1 maximum five-minute lease; this is not instant erasure of downloaded data.
- Emergency stop database capture: an authorized operator sets `stopiq_control.capture_enabled=false` in the isolated database. API reads fail closed. This creates a capture gap; run the atomic bootstrap/reconciliation before reenabling, and audit capabilities changed during the gap. Do not assume a temporary deactivation followed by reactivation while capture was off was observed.
- Rollback: stop API/delivery, export new transport/history/audit/outbox/command state, run 022, 021, then 020 rollback in one transaction. Existing ERP rows stay; new transport records are removed. Reapply and restore only after validating revisions and replay state.
- Redrive: after fixing the cause, review a dead event and reset only delivery status/attempts/next-attempt/lease fields. Preserve event ID, entity, scope, subject/student, revision and occurredAt. The immutable-event trigger rejects semantic edits. Do not fabricate a new event to evade receiver replay checks. No generic unauthenticated redrive endpoint exists.

## Required staging evidence still absent

Local PostgreSQL migration/rollback, credential race and audit atomicity were verified in B2.1; equivalent isolated-staging execution and concurrent capture/assignment/scope moves remain unverified; multi-worker lease recovery; real key rotation; live JWT session changes; actual isolated Firebase signing and rules; sustained load; ingress/network isolation; client renewal/logout/background behavior. The passing unit and in-memory contract tests do not establish these claims.
