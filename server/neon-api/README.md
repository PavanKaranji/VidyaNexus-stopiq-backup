# Vidya Nexus Neon API

Standalone Node API for the Neon/Postgres migration path.

Public hosting: follow [the Render/Vercel deployment checklist](../../docs/render-vercel-deployment.md).
Production requires Resend (`RESEND_API_KEY`, `EMAIL_FROM`, `WEB_APP_URL`) for
password setup/reset email, verified database TLS, and persistent upload storage.

Required local environment variables are read from the process environment or the repository root `.env.local`:

- `DATABASE_URL`: pooled Neon runtime connection string.
- `DATABASE_URL_DIRECT`: direct Neon connection string for migrations.
- `JWT_ACCESS_SECRET`: access-token signing secret.
- `REFRESH_TOKEN_PEPPER`: server-side HMAC pepper for refresh-token hashes.
- `PASSWORD_RESET_TOKEN_PEPPER`: server-side HMAC pepper for password reset/setup tokens.
- `PAYMENT_PROOF_STORAGE_ROOT`: filesystem root for payment proof screenshots; use a persistent Render disk in production. A later S3/R2 adapter can keep the same storage contract.
- `LEARNING_RESOURCE_STORAGE_ROOT`: filesystem root for learning-resource uploads, also on the persistent disk.
- `PORT`: optional, defaults to `4000`.

The Neon API owns authentication. Runtime requests must send a server-issued access token:

```text
Authorization: Bearer <access-token>
```

The guarded write route is `POST /api/guarded-mutation`, which ports the existing Phase 1 and Phase 2.1-2.3 guarded write path. Payment proof submission and review routes are exposed under `/fees/payment-submissions`.

Create the first platform admin with:

```sh
npm run seed:admin
```

## Attendance cutover

Migration `009_attendance_calendar.sql` adds mandatory tenant/AY keys, working calendars,
calendar history and immutable correction history. It aborts if attendance tables contain
rows requiring a backfill. Run a specific migration without applying later files:

```sh
node scripts/apply-neon-migrations.mjs --only 009_attendance_calendar.sql
```

REST routes under `/api/attendance` use server JWTs and database-derived callers:

- `GET /workspace`: scoped years/classes/roster and existing marks.
- `GET|POST /years/:yearId/calendar`: calendar read / Principal-only full replacement.
  Saves require both `workingWeekdays` (ISO Monday=1 through Sunday=7) and `overrides`.
- `POST /records`: mark attendance; tenant/AY comes from the class, never the client.
- `POST /records/:id/correct`: same assignment guard, non-empty `reason`, `expectedVersion`.
- `GET /students/:studentId?academicYearId=...`: records, corrections and weighted summary.

Daily teachers must be the class teacher; period teachers must own the exact timetable
slot. Same-branch Principal/Administrator management access is retained. Accountant,
parent and platform roles cannot mark or correct attendance. Retried identical marks
are idempotent; changed marks require an explicit correction. Database triggers require
actor/reason context and append the before/after audit within the same transaction.

The Principal setup sequence includes Working Calendar between Attendance Mode and
Classes. Daily percentages use elapsed AY working dates, with overrides 0 (holiday),
0.5 (half-day), or 1 (working day), and show unmarked weighted days separately.
No configured calendar means no percentage, not a fabricated zero.

**Not yet closed:** period percentages await the full timetable cutover. Half-day period
marking/corrections fail closed until policy defines which periods actually run on that
date. A 0.5 day weight alone is not a period schedule. Leave approval integration,
timetable/calendar cutovers and the remaining legacy screens are still pending.

## Flutter attendance development

The mobile login controller now uses Neon email/password login and rotating refresh
tokens in secure storage. It sends `X-Vidya-Client: mobile`; Principal shares the teacher
attendance experience. Phone OTP is disabled, and password setup/reset uses the existing
secure school-supplied link. The unported teacher tabs show unavailable states.

```sh
cd mobile
flutter run --dart-define=APP_ENV=development --dart-define=DEV_API_BASE_URL=http://127.0.0.1:4000
```

For Android emulator use the host-loopback address `http://10.0.2.2:4000`. Production
builds require `APP_ENV=production` and an HTTPS `PROD_API_BASE_URL`; no database or JWT
signing secrets belong in the mobile build. The local Flutter Chrome preview uses 5174;
`CORS_ORIGINS` overrides the default localhost 5173/5174 allowlist.
