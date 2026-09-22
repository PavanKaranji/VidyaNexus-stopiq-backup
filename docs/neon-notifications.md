# Neon inbox and FCM transport

Neon owns notification content, recipients, read/receipt timestamps, dispatch
idempotency, device registrations and the push outbox. No Firebase Auth or Data
Connect is used in this path. Principal/Administrator notices target active
parents derived from same-branch students, never client-supplied recipient IDs.

## Server configuration

Set separately for development and production:

- `FCM_ENABLED=true` to start the outbox worker with the API server.
- `FCM_PROJECT_ID` to the intended Firebase Messaging project.
- `GOOGLE_APPLICATION_CREDENTIALS` to a private service-account JSON file outside
  the repository for local development. In production use Application Default
  Credentials/workload identity with permission to send FCM messages.

With FCM disabled, inbox writes continue and queued pushes remain pending. Do
not describe this as push delivery. Never commit credentials or use production
credentials in development.

## Mobile configuration

Android uses its native Firebase Messaging configuration. iOS requires its own
Firebase/APNs configuration. Flutter web requires the public build definitions
`FCM_API_KEY`, `FCM_APP_ID`, `FCM_SENDER_ID`, `FCM_PROJECT_ID`, and `FCM_VAPID_KEY`,
plus a configured Messaging service worker before web push can be enabled.
The inbox remains usable without push permission or configuration.

## Delivery semantics

Notice POST retries reuse a request UUID. A transaction inserts each recipient's
inbox item once and queues active devices. Worker leases use SKIP LOCKED, recover
after five minutes, and retry transient failures with bounded exponential delay.
After ten attempts, or an invalid device token, delivery is marked failed.
FCM acceptance is recorded separately from client receipt and read timestamps.
An ambiguous network failure can cause a repeated push, but never a repeated
inbox item. Push payloads contain only a generic prompt and notification ID;
content is fetched from the JWT-protected inbox.

Device/session ownership is checked again before sending. Revoked session
chains, inactive school membership and changed device accounts cancel delivery.
Push token refresh errors are visible in the inbox. Only an authorized inbox
recipient can acknowledge or mark an item read.

## Verification

`npm run test:notifications` covers idempotency, recipient/branch checks,
registration identity, acknowledgements, retry and revoked-session cancellation.
Real FCM delivery must additionally be verified on a configured physical device;
unit tests or provider acceptance alone do not prove device receipt.
