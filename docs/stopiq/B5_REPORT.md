# B5 ERP identity discovery

Both repositories remain on `stopiq-integration`. The investigation, contract amendment, exact test results, file list, native evidence and limitations are in sibling `../StopIq/docs/B5_REPORT.md`. Source of truth: `../StopIq/docs/ERP_CONTRACT.md` and `../StopIq/docs/erp.openapi.json`.

Additive access-enabled endpoints: POST `/api/integrations/stopiq/v1/identity/login`, POST `/identity/options` under the same prefix, and service-scoped POST `/tenants/{tenantId}/branches/{branchId}/identity/driver-option`. The access-enabled assertion request now selects a server-derived `scopeKey`, rejects client tenant/branch/role/subject fields and reloads current DB authority. Existing login routes, primary roles and channel guards are unchanged. Both existing integration flags and the SQL access gate remain OFF by default. No migration or deployment is part of B5.

Node 22.23.5: existing ERP suite 167 passed with flags OFF and 167 with ON; 31 integration/cross-repo tests passed; disposable local PostgreSQL rehearsal 10 B3/B5 + 12 B2 tests passed. The real StopIQ HTTP gateway ran against both the synthetic loopback API fixtures and the local Postgres-backed API. No Neon, cloud project, real database URL or credentials were used.

From StopIq, stop its owned demo and run `./scripts/check-all`. It discovers this repo as `../VidyaNexusTheApp`, uses installed tools only and refuses non-loopback test connections. Native iOS/physical GPS/live SMS/push and production/staging bindings remain unverified.
