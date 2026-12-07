# B3 local rehearsal and staging prerequisites

6 December 2026. B3 only. Both repositories use `stopiq-integration`. All feature flags default OFF. No deployment, cloud access, Neon, downloads or real credentials were used. B2.1 changes already in the working tree are preserved.

## Local verification

Use installed Node 22 and PostgreSQL. These commands never source `.env` or use a real DATABASE_URL:

```sh
export PATH=/opt/homebrew/opt/node@22/bin:$PATH
cd ~/dev/StopIq/functions
npm run build
npm run lint
npm run test:contracts
cd ~/dev/VidyaNexusTheApp
npm run test:stopiq:b3
NODE_ENV=test node --require ./scripts/stopiq/local-only.cjs --test scripts/stopiq/api.test.cjs scripts/stopiq/operations.test.cjs scripts/stopiq/b21.test.cjs scripts/stopiq/contract.test.cjs
STOPIQ_TEST_LOG_DIR=/tmp/stopiq-b3-existing node scripts/stopiq/verify-existing.cjs
```

`rehearse-b3.cjs` requires already-installed binaries (default `/opt/homebrew/bin`, overridable by `STOPIQ_PG_BIN`). It creates a NEW temporary cluster listening only on 127.0.0.1, uses trust authentication for synthetic data, applies the migrations, runs the B3 and B2.1 PostgreSQL suites in fresh databases, tests rollback and stops its cluster in `finally`. It never downloads, attaches to an existing database, reads `.env`, or uses DATABASE_URL. Output identifies its temporary evidence directory. The tests invoke StopIQ's **actual compiled HTTP gateway** against the ERP API with PostgreSQL; compilation is a prerequisite.

## Migration and configuration sequence

1. Review `server/neon-api/migrations/023_stopiq_access.sql` after 020–022 and `rollback/023_stopiq_access.sql`. Forward migration adds `stopiq_access_control` (false by default), `stopiq_driver_registrations`, access-derived guardian reconciliation and guarded identity projection changes. Existing ERP tables/columns/roles remain intact; opt-in triggers write only StopIQ tables. Rollback removes B3 triggers/tables and restores B2.1 identity/guard functions, retaining original ERP data. B3 driver grants/history require a reviewed rollback mapping before any non-synthetic use; SQL rollback alone is not an operational history conversion.
2. Keep `STOPIQ_ENABLED`, `STOPIQ_ACCESS_ENABLED`, `STOPIQ_OUTBOX_DELIVERY_ENABLED`, web `VITE_STOPIQ_ACCESS_ENABLED`, capture and SQL access all OFF until scope/catalog/key review. B3 installation alone neither grants access nor enables capture. Existing parent memberships are recalculated explicitly when enabling B3.
3. In an explicitly authorized **isolated staging** phase, use the existing scoped service-credential/key-rotation procedure. Identity and outbox keys stay separate. Service-only driver assertion needs `transport.identity.read` and exact organization/branch scopes. Public access endpoints require a live ERP session of an active same-branch `administrator` or `principal`; platform admins and transport capability alone do not authorize these changes. Retain trusted-ingress limiter configuration from B2.1.
4. Enable capture only after enrollment/catalog verification, then enable `stopiq_access_control.access_enabled` and run `SELECT stopiq_sync_parents(organization_id, branch_id)` for each enrolled scope in a reviewed transaction. Enable ERP/API and web flags separately. The local B3 tests exercise this sequence with synthetic records. Do not run such SQL on Neon for this task.
5. The web route `/transport-access` registers driver name and E.164 phone, grants/revokes driver/admin capability and pages through current/inactive grants. Registering the same scoped phone returns the same subject; a phone change uses a new registration after explicit old-grant revocation. Existing ERP staff driver grants require an E.164 ERP phone. Parent capabilities cannot be manually granted from this screen/API: current-year active assignment and actual active guardian relationship derive them.

## Contract extension

Authoritative files are StopIQ `docs/ERP_CONTRACT.md` and `docs/erp.openapi.json`, now 1.1.0-b3 (17 operations across ERP and StopIQ). New scoped ERP paths:

- GET `/access?limit=50&after=UUID`, maximum 100, live branch-admin ERP session.
- POST `/access/grants` `{subject,role:driver|transport_admin,active}`, same authority.
- POST `/access/drivers` `{name,phone}`, same authority, registration + grant in one transaction.
- POST `/identity/driver-assertions` `{phone}`, service-only identity-read scope. StopIQ derives phone from verified Firebase phone auth, never from an untrusted app field.

Admin session/scoped actor checks, mutations and success audit use one transaction. Driver phone resolution locks registration/credential rows and checks current identity. Names/phones remain ERP data; outbox contains IDs/revisions only. Standalone driver UUIDs reside in the transport registration table, not a new ERP primary role/account. They map to `vn_<uuid>` in Firebase. B3 `/staff` projection lists registered eligible drivers; review old staffId/history mappings before cutover.

## Results (all Node checks run on Node 22.23.5)

- Existing 167 Node ERP test cases: pass with both flags OFF and both ON; original expectations unchanged. Existing legacy programs, web fee checks and API structural checks pass in both states.
- 27 API/signing/contract/B2.1 regression tests: pass.
- Real PostgreSQL 16.16: 8 B3 tests and 12 B2/B2.1 tests pass, including both forward/rollback paths. No remote database was touched.
- React typecheck and enabled B3 development bundle: pass using synthetic `http://127.0.0.1:4010`. Production deployment build and browser interaction were not tested.
- StopIQ verification and all client/device limitations are recorded in `~/dev/StopIq/docs/B3_REPORT.md`.

## Important remaining gates

ERP commit and Firebase revocation are not atomic: the durable outbox plus five-minute transport lease bounds propagation, and re-exchange checks live ERP authority. The emulator proves writes are denied after outbox processing and after expiry. A stronger zero-delay-from-SQL-commit guarantee is **not** implemented; resolve that requirement before staging enablement. The client keeps a confirmed-revocation upload latch closed; regrant/phone reauthorization and worker restart are deliberate recovery steps.

No real ERP login/SMS/APNs/attestation, browser UI, background mobile auth persistence or live Render ingress test was run. StopIQ still deliberately refuses non-demo exchange runtime execution; staging signer/IAM/App Check/CORS/configuration require a separate reviewed binding. Enable only a newly isolated Firebase/ERP staging environment, never either production project. Keep real pushes disabled.
