# B3.1 — post-commit revocation delivery

Completed locally on 7 December 2026, Node 22.23.5. Scope is B3.1 only. No cloud, Neon, deployment, downloads or real credentials. Flags remain OFF by default.

Migration `server/neon-api/migrations/024_stopiq_revocation_nudge.sql` adds an empty-payload NOTIFY trigger to the StopIQ identity outbox, gated by the existing capture control. PostgreSQL delivers it after COMMIT; rollback emits nothing. Rollback is `server/neon-api/migrations/rollback/024_stopiq_revocation_nudge.sql`, applied before rolling back 023. Both directions were rehearsed against fresh local synthetic PostgreSQL.

`src/stopiq/wakeup.js` under `server/neon-api` holds a dedicated LISTEN session and reconnects every five seconds. The worker wakes a bounded identity lane using the same durable claims, signing, idempotency and retry/dead-letter state. Delivery still requires both existing `STOPIQ_ENABLED` and `STOPIQ_OUTBOX_DELIVERY_ENABLED` flags. Provision one session-capable pool connection for LISTEN when staging is later authorized; transaction pooling is unsuitable. Polling remains the fallback and no staging configuration was enabled here.

## Results and failure behavior

All JavaScript checks ran on Node 22.23.5: existing ERP suite **167/167 with flags OFF and 167/167 ON**, additional web fee/API structural checks pass, API/signing/contract/worker tests **30/30**, local B3 PostgreSQL **9/9**, B2.1 PostgreSQL regression **12/12**. The PostgreSQL run includes the StopIQ HTTP gateway against the real local ERP API and the signed receiver against demo-stopiq emulators. StopIQ Functions build/lint pass and its full emulator suite passes **86/86**.

Ten samples from COMMIT submission through signed receiver to cached Firebase RTDB token denial: **p50 30.9 ms, p95/max 110.0 ms**. Forced HTTP 503 recovers in **8.67 seconds**, retaining the pending event and committed revocation. Emergency Firebase cutoff in StopIQ: **p50 15.7 ms, p95/max 22.6 ms** over ten samples. These are local observations, not production SLAs.

A lost nudge falls back to the five-second poll; first retry is 5–9 seconds plus polling/processing. Crashed claims recover after the existing 120-second lease. Under sustained outage there is **no finite end-to-end bound**: backoff caps at 3,600 seconds plus up to four seconds jitter, with dead-letter retention after 12 attempts. The existing five-minute grant expiry is only a fallback for already-issued grants, not a hard commit-to-denial bound for in-flight exchanges. The new StopIQ emergency callable installs independent persistent data barriers and revokes refresh tokens; partial provider failures return unavailable and require retry.

## Reproduce

Use installed Node 22 on PATH, installed PostgreSQL tools, and cached demo-stopiq emulators. From StopIq/functions run the full command in `StopIq/docs/B3_1_REVOCATION.md`; it launches `STOPIQ_B31_EMULATORS=true node ~/dev/VidyaNexusTheApp/scripts/stopiq/rehearse-b3.cjs` inside emulators:exec. The runner creates and stops its own fresh temporary local cluster and accepts only demo-stopiq plus loopback emulator hosts. Without the emulator flag it measures signed HTTP fixture delivery only. For the existing suite: `node scripts/stopiq/verify-existing.cjs` from this repo. For targeted worker checks: `node --test scripts/stopiq/b31-worker.test.cjs`.

The authoritative report and raw timing evidence are `StopIq/docs/B3_1_REVOCATION.md` and `StopIq/docs/evidence/b31-revocation-latency.json`. Live Render LISTEN connection mode, cloud latency/backlog, real Firebase IAM/App Check bindings, device UX and operator emergency recovery remain unverified. No UI, login, maps or GPS behavior changed.
