# Data Connect Deployment

**Retired: historical documentation only.** Firebase Auth, Data Connect, Storage,
and Cloud Functions are no longer application deployment targets. Their local
deployment entry points now fail closed; do not follow the commands below.
Use `npm run neon:migrate` for tracked Neon SQL and `npm run neon-api:start`
for the local API. Production deployment is a separate, not-yet-configured task.
FCM remains a transport used by the Neon notification worker, not a callable API.

Use the repository deploy command for Data Connect changes:

```sh
npm run deploy
```

The Firebase Data Connect schema does not track every Postgres invariant used by
Phase 2 fees. In particular, `fee_category` CHECK constraints and the
append-only `fee_ledger_entries` UPDATE/DELETE triggers are stored in
`dataconnect/sql/phase2_fee_invariants.sql`.

The wrapper runs `firebase deploy --only dataconnect --force`, reapplies that
SQL through Postgres, and then verifies the required constraints and triggers in
the catalog. It reads `DATA_CONNECT_DATABASE_URL` / `DATABASE_URL` from the
environment, or fetches the `DATA_CONNECT_DATABASE_URL` Firebase Functions
secret for the active project. The `--force` acknowledgement is intentional here
because guarded-only Data Connect operations were removed from the generated
connector surface. Do not run `firebase deploy --only dataconnect` directly for
normal deployments; it bypasses the invariant verification step.

If a manual Firebase deploy is ever used, run this immediately afterward:

```sh
npm run dataconnect:apply-fee-invariants
```

If `DATABASE_URL` / `DATA_CONNECT_DATABASE_URL` is not available in the local
environment, print the same flattened SQL and pipe or paste it into Firebase's
SQL shell:

```sh
npm run dataconnect:print-fee-invariants-sql | firebase dataconnect:sql:shell
```

Do not treat a Data Connect deploy as complete until the invariant script exits
successfully.
