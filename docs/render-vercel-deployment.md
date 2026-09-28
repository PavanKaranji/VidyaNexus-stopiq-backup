# Render + Vercel deployment

Keep the existing Neon database and all data. No reset, reseed, export/import, or
financial-data rewrite is part of this deployment. Render runs the API; Vercel
serves the static web build. FCM remains optional push transport only.

## 1. Render configuration

Push the reviewed commit to the repository connected to hosting. Choose/reserve a
Vercel project name first so its stable web origin is known (do not deploy it yet).
Use that intended HTTPS origin below, then confirm it after the web deploy.

Create a **paid Node Web Service**, single instance, repository root directory
(not `server/neon-api`), with:

- Build command: `npm ci`
- Start command: `npm run neon-api:start`
- Health check: `/healthz` (process liveness, not a database readiness probe)
- Pre-deploy command: `npm run neon:migrate`, after reviewing pending migrations.
  The existing 18 recorded migrations are skipped; do not run seed/reset commands.
- Persistent disk mount: `/var/data`. The disk is not available during build or
  pre-deploy, only at runtime. Do not store uploads under the repository checkout.
- Node version: `NODE_VERSION=24.13.0` (the verified local baseline).

Set these Render environment variables. None belong in Vercel or browser code.

| Variable | Value |
| --- | --- |
| `NODE_ENV` | `production` |
| `HOST` | `0.0.0.0` |
| `PORT` | Let Render supply it; the server reads it |
| `TRUST_PROXY_HOPS` | `1`, for Render's single trusted ingress |
| `DATABASE_URL` | Existing Neon **pooled** URL, same database, TLS enabled |
| `DATABASE_URL_DIRECT` | Existing Neon **non-pooler** URL for migrations |
| `JWT_ACCESS_SECRET` | Independent strong secret, at least 32 characters |
| `REFRESH_TOKEN_PEPPER` | Independent strong secret, at least 32 characters |
| `PASSWORD_RESET_TOKEN_PEPPER` | Independent strong secret, at least 32 characters |
| `CORS_ORIGINS` | Exact stable Vercel HTTPS origin, no trailing slash; comma-separated if multiple |
| `WEB_APP_URL` | Same stable web origin, used to construct emailed links |
| `RESEND_API_KEY` | Resend API key authorized to send from your verified domain |
| `EMAIL_FROM` | For example `Vidya Nexus <no-reply@your-verified-domain>` |
| `PAYMENT_PROOF_STORAGE_ROOT` | `/var/data/payment-proofs` |
| `LEARNING_RESOURCE_STORAGE_ROOT` | `/var/data/learning-resources` |
| `FCM_ENABLED` | `false` initially; the Neon inbox still works |

Generate each secret separately with `openssl rand -hex 32` and store it only in
the dashboard/secret manager. New signing/pepper secrets invalidate existing local
sessions and outstanding reset links, not users or their passwords. Dev must use
different secrets. Production does not load `.env.local`.

Optional tuning retains defaults: `DATABASE_POOL_MAX=8`,
`ACCESS_TOKEN_TTL_SECONDS=900`, `REFRESH_TOKEN_TTL_DAYS=30`,
`PASSWORD_RESET_TTL_MINUTES=30`, `LOGIN_RATE_LIMIT_WINDOW_MINUTES=15`,
`PASSWORD_SETUP_TTL_HOURS=72` (optional override; first-time invitations only),
`LOGIN_EMAIL_FAILURE_LIMIT=5`, `LOGIN_IP_FAILURE_LIMIT=20`,
`LOGIN_ACCOUNT_LOCK_FAILURES=10`, `LOGIN_ACCOUNT_LOCK_MINUTES=15`.
Password-email requests are limited to 5/email and 20/IP per 15 minutes in Neon.
Migration `019_setup_invitation_audit.sql` is additive and must run before the new
platform invitation routes serve requests. Resends are scoped to never-activated
branch users, revoke prior unused setup tokens, and record actor/target/branch/time.
Platform invitation endpoints never return tokens, even in development. Configure
Resend locally to exercise actual delivery; active users use Forgot password.
For later push enablement only: `FCM_ENABLED=true`, `FCM_PROJECT_ID`, and
`GOOGLE_APPLICATION_CREDENTIALS` pointing to a Render secret file.

In Resend, verify your sending domain and required DNS records before enabling
public onboarding. Use a real sender on that domain, not a test sender restricted
to your own address. Setup/reset emails contain single-use links to `/login` with
the token in the URL fragment, not in HTTP access logs. Provider failures return
a visible 503 and invalidate that request's token; a successful API response means
Resend accepted the message, not that inbox delivery is guaranteed.

## 2. Deploy the API

Deploy the reviewed commit. Confirm startup logs show `0.0.0.0` and Render's port,
then `GET https://YOUR-API.onrender.com/healthz` returns `200 {"ok":true}`.
An unauthenticated `POST /api/guarded-mutation` must return 401.
Save this public API origin for the web build. Never use `localhost` here.

Both runtime and migration connections verify the database certificate and
hostname. URL `sslmode` options cannot override that policy. Do not add
`NODE_TLS_REJECT_UNAUTHORIZED=0`, a TLS verification bypass, or a local DB fallback.
The current two database URLs were verified against Neon, not local Postgres.

## 3. Vercel configuration and deploy

Import the same repository; root directory **`web`**, framework **Vite**,
install command `npm ci`, build command `npm run build`, output directory `dist`.
Select Node 24.x. Set Production environment:

```text
VITE_NEON_API_BASE_URL=https://YOUR-API.onrender.com
```

This is the final variable name. There is no `VITE_API_BASE_URL` alias. The build
rejects missing, loopback, or non-HTTPS production API origins. Development still
defaults to `http://127.0.0.1:4000`. Do not put DB/JWT/Resend credentials in any
`VITE_*` variable. Preview environments should use an isolated staging API, or be
left unconfigured so builds fail closed rather than accessing production data.

Deploy. `web/vercel.json` handles SPA deep links, including emailed `/login` links.
Changing the API URL requires a new web build, not just an API restart.

## 4. Finalize CORS and email origin

Set Render `CORS_ORIGINS` to the actual stable Vercel origin and `WEB_APP_URL` to
that same origin; redeploy/restart if the reserved name differed. Add only explicit
trusted origins, not `*` or every preview subdomain. Confirm browser preflight to
`/auth/login` returns 204 with that exact `Access-Control-Allow-Origin`.

Trust one proxy hop only. Do not expose the Node port independently of Render's
ingress. Verify requests from two different client IPs are distinguished in the
login-attempt records and a caller-supplied leftmost `X-Forwarded-For` value cannot
replace the real client IP. Additional proxy layers need a reviewed trust policy.

## 5. Copy existing uploads (no DB migration/reset)

Before opening the public app, pause local upload writes and back up both local
upload roots (defaults `.local/payment-proofs` and `.local/learning-resources`,
or your configured paths). Copy **their contents**, preserving every relative
path/storage key, to the corresponding directories under `/var/data` using
Render's SSH/SCP access. Use checksums and file counts to verify the copy. Do not
rewrite DB storage keys, publish files as static URLs, or commit uploads to Git.
The existing authenticated screenshot/resource routes remain the access boundary.

Keep the local copy until remote downloads are verified. Filesystem storage means
one API instance with this attached disk; horizontal scaling needs a later shared
object-store adapter. Back up disk files separately from Neon and test restores.
Render disks do not support zero-downtime deployments; brief deploy interruptions
are different from free-tier idle sleep. A paid service is required for the disk
and no idle spin-down.

## 6. Final verification before public use

- Existing platform and branch accounts log in; role/branch denial still works.
- Reset an account you control: receive the actual email, open it, set password,
  log in, then prove the link cannot be reused. Repeat setup with an approved new
  test account. Check Resend delivery/bounce logs. Local mocked delivery tests do
  not replace this real provider check.
- Reload `/platform` and a school deep link directly; no Vercel 404 or loopback API
  request. Parent/teacher web login remains blocked; mobile API access unchanged.
- Download an existing payment screenshot and learning resource after file copy;
  verify foreign-parent/branch access remains denied. Test a new upload persists
  across an API restart without altering existing financial records.
- Read existing students, fees, receipts, attendance and notifications; verify
  that all existing data remains present. Do not run destructive smoke/reset jobs.
- Review/disable known synthetic smoke accounts deliberately before admitting real
  users; this preparation did not delete accounts or change their passwords.
- Set up API error monitoring, Neon and disk backups, and Resend delivery alerts.

## Dependency review

Compatible security patches are locked for API and web packages. SheetJS uses its
official 0.20.3 distribution rather than the abandoned npm 0.18.5 release; Vite is
updated to patched 6.4.3. Remaining root audit findings are moderate transitive
`uuid` buffer APIs through optional Firebase Admin Firestore/Storage dependencies.
The API uses only Firebase Admin app/messaging for optional FCM; it does not call
the affected uuid v3/v5/v6 buffer APIs. FCM starts disabled. A Firebase Admin major
upgrade is a separate follow-up, not hidden behind `npm audit fix --force`.

References: [Render web services](https://render.com/docs/web-services),
[persistent disks](https://render.com/docs/disks),
[free-tier limitations](https://render.com/docs/free),
[Vercel Vite routing](https://vercel.com/docs/frameworks/frontend/vite),
[Resend sending domains](https://resend.com/docs/dashboard/domains/introduction).
