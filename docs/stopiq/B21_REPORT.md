# B2.1 hardening report

Completed local implementation and verification on `stopiq-integration`, 2026-12-06. All Node tests/checks below were **run on Node 24.13.0**. PostgreSQL tests used already-installed **PostgreSQL 16.16** in a newly initialized disposable `/tmp` cluster bound to a separate loopback port, with a synthetic-only database and role. No existing database, real `DATABASE_URL`, Neon, cloud resource, deployment, download or real credential was used. All feature flags still default OFF.

## Changes by requested item

| Item | Implementation and evidence |
|---|---|
| 1. Assignment transaction | Revalidate the service secret, activation/expiry/revocation, assignment capability and exact organization/branch grant inside the transaction. `FOR SHARE` locks both credential and scope-grant rows until commit; current DB time is checked after the locks. A changed principal fails closed. The success audit uses the same SQL transaction/client as links, versions, command journal and outbox. Size validation also precedes commit. |
| 2. Signing separation | Distinct Ed25519 material and IDs required for identity and outbox. `kind` remains the signed purpose discriminator and `aud` the signed audience, preserving the strict B1 wire shape. Separate environment settings have no shared-key fallback. Actual StopIQ verifier tests reject cross-purpose tokens, relabelled/re-signed outbox-key forgeries and wrong audiences; old/new IDs work during a per-purpose overlap. See `KEY_ROTATION.md`. |
| 3. Identity GET | New migration 022 adds `stopiq_read_identity`, a SQL STABLE function. GET compares live authority with the captured fingerprint and returns current state/tombstone, or retryable 503 when refresh is needed. It creates no identity counters and changes no identity/revision/outbox records. POST assertion issuance and existing capture/background work own refresh. Request audit and rate-counter writes remain operational accounting. |
| 4. Response/page bounds | ERP serializes and measures UTF-8 before commit/send: maximum **2,000,000 bytes**. Oversize returns 422 `response_too_large`, without sending the oversized body. Student pages max 100; staff pages max 50; complete class list max 2,000 with explicit conflict above the cap. Tests cover byte boundary, multibyte content and invalid page sizes. |
| 5. Trusted ingress/IP | StopIQ derives limiter identity from the socket peer, not blindly from Express `req.ip`. Direct mode ignores forwarding headers. Single-proxy mode requires an explicit trusted ingress CIDR allowlist; only a trusted immediate peer's rightmost X-Forwarded-For entry is used. Invalid/missing headers fall back to the peer bucket; IPv4-mapped IPv6 normalizes to IPv4 and IPv6 groups by /64. Model and end-to-end limiter spoof tests pass. Live Render remains an owner verification gate below. |
| 6. Replay lifetime | Repository review found no assertion-nonce purge job or declared Firestore TTL. Numeric `expiresAt` is assertion metadata, not an enforced deletion timestamp. The actual bridge test confirms the nonce remains after `exp+6` and the expired assertion is rejected. Thus repository retention exceeds TTL 60 + skew 5 seconds; external cloud TTL policy was not inspected. |
| 7. Contract | Explicitly authorized updates in StopIQ only to `docs/ERP_CONTRACT.md` and `docs/erp.openapi.json`, version `1.0.1-b2.1`: revoked service credential 401; principal/tenant/branch/key composite idempotency; GET business-state side-effect removal; separate signing keys; limits/rotation/replay policy. No StopIQ runtime source changed. |
| 8. Tests | New B2.1 unit/API/crypto/IP tests, actual gateway/verifier compatibility, and real local SQL race/audit/read-only checks. Existing 167 ERP Node cases pass with flags OFF and ON, with existing test sources unchanged. |

## Exact verification results

All results in this section were **run on Node 24.13.0** unless the database engine is explicitly named.

- B2/B2.1 unit/API/contract suite: **28 passed, 0 failed**. Its database parent test intentionally skips when no explicit local DB URL is supplied; it was executed separately below.
- Separate PostgreSQL-backed suite: **12 passed, 0 failed, 0 skipped** on PostgreSQL 16.16. This includes migration application, default-off capture, credential revocation between preliminary auth and transaction, a concurrent revoker blocked by assignment locks, locked scope-grant deletion, forced audit-constraint failure rolling back assignment/outbox/command, unchanged identity GET domain state, stale read denial and POST refresh, idempotency, master-change atomic capture, deactivation/session revocation, immutable events, and full reverse SQL preserving existing ERP tables/rows.
- **Actual StopIQ HttpErpGateway/shared contract tests passed against both** B2.1 Express routes with 101 in-memory synthetic students **and** the PostgreSQL-backed ERP API with synthetic rows. The in-memory case exercises pagination; the SQL case exercises real projections and queries. Neither is a live cloud test.
- Existing ERP suite: **167 Node test cases per flag state (OFF and ON)**, plus the three existing legacy regression programs, web fee tests and API structural checks in each state: **all passed**. No existing regression test expectations were changed.
- StopIQ OpenAPI contract checker: passed (11 operations including the two StopIQ receiver operations, references and identity/token schema checks).
- Syntax checks passed for 16 new/affected transport/tooling JS/CJS files; `git diff --check` passed.

Local logs: `/tmp/stopiq-b21-postgres.log` and `/tmp/stopiq-b21-existing/`. The disposable PostgreSQL server is shut down after verification; no local long-running service is required by this report. The stopped fixture data remains in its temporary directory for inspection, not as a deployment.

## Race semantics and audit boundary

A revocation committed before transactional revalidation denies the write. A revocation racing with an already locked/authorized assignment waits until that assignment commits/rolls back; it cannot retroactively revoke a transaction that serialized before it. A repeatable-read serialization conflict returns retryable 503; a retry then observes the revocation. Failure audit attempts may use a separate transaction after rollback, but every committed successful assignment has its success audit in the assignment transaction. Replay of an already committed idempotent command still revalidates current authority before returning its original result.

## Render setting and remaining live verification

The repository's deployment model is a single Render ingress that appends/overwrites the actual client address as the nearest/rightmost X-Forwarded-For entry. Local tests verify behavior under that model; they do not establish Render's actual current deployment/network topology.

Required settings when enabling StopIQ behind that reviewed ingress:

```text
TRUST_PROXY_HOPS=1
STOPIQ_TRUSTED_INGRESS_CIDRS=<verified immediate Render ingress socket-peer CIDRs>
```

Do not substitute a guessed private network, catch-all `/0`, or all internet addresses. Proxy mode without a CIDR allowlist fails configuration when the feature is enabled. Direct local mode uses `TRUST_PROXY_HOPS=0` and ignores forwarded headers. Existing non-StopIQ Express/auth behavior is unchanged; the new peer validation is specific to the StopIQ limiter.

Before staging approval, the operator must:

1. Confirm the Node port has no independent untrusted bypass and record actual ingress socket-peer ranges through approved provider/network configuration.
2. From controlled synthetic clients, send forged leftmost X-Forwarded-For entries and confirm the trusted ingress appends/overwrites the real client at the rightmost position. Verify limiter bucket remains stable. Check malformed/missing headers and mapped IPv4/IPv6 behavior.
3. Verify trusted peer ranges stay valid after restart/rollout; missing/mismatched ranges fall back to a shared peer bucket rather than accepting untrusted forwarded addresses. This can throttle legitimate clients and must be monitored.
4. Review the model anew if adding a CDN/extra proxy hop. Do not simply increase hop count or widen CIDRs.

No Render/cloud configuration or request was inspected or modified. Peer networks, header handling and network bypass prevention remain **unverified live settings**.

## Files changed

- ERP code: `server/neon-api/src/stopiq/core.js`, `routes.js`, `store.js`; new `ip.js`.
- Migration: new `server/neon-api/migrations/022_stopiq_read_identity.sql` and `migrations/rollback/022_stopiq_read_identity.sql`. Existing migrations 001–021 were not edited.
- Tests/tooling: new `scripts/stopiq/b21.test.cjs`; updated `api.test.cjs`, `contract.test.cjs`, `operations.test.cjs`, `fixtures.cjs`, `harness.cjs`, `local-postgres.test.cjs`, `migrate-local.cjs`. The original 167 ERP tests are unchanged.
- Docs: new `B21_REPORT.md`, `KEY_ROTATION.md`; updated historical B2 report pointer, `LOCAL_REHEARSAL.md` and `STAGING_CHECKLIST.md`.
- StopIQ: only `docs/ERP_CONTRACT.md` and `docs/erp.openapi.json` as explicitly requested.

Forward order on a reviewed local base is 020, 021, 022; rollback order is 022, 021, 020. For an existing B2 database, apply only 022 as the new migration; rollback only 022 to return to B2 (and restore the B2 application version). The local combined helper assumes a base through 019; it intentionally fails if those B2 tables already exist rather than guessing migration state. Both full forward and full rollback paths passed the synthetic SQL suite.

## Unverified / outside B2.1

Live Render ingress assumptions, external Firestore TTL/keyring settings, actual cloud signing/receiver binding, real-secret rotation, multi-replica rollout, sustained load, concurrent student transfers, background/mobile renewal UX and physical device behavior remain unverified. No deployment or staging activation is authorized by the passing local checks. Existing B2 deferred client-integration work remains deferred. Defaults for API, delivery and database capture remain OFF.
