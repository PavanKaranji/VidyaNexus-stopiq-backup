# B2.1 purpose-separated Ed25519 rotation

This is a preparation/rehearsal runbook. It is not authorization to deploy, access cloud projects or use production secrets. Local tests generate ephemeral keys in memory. No real key was generated, fetched or rotated during B2.1.

## Required invariant

Use different Ed25519 key material and different globally unique `kid` values for:

- Identity assertions: signed `kind=identity`; verifier key entry `purposes:["identity"]`.
- Outbox envelopes: signed `kind=outbox`; verifier key entry `purposes:["outbox"]`.

`kind` is the existing signed purpose field; `aud` is the explicit audience. Each verifier checks both plus signature, time, issuer and scope. B2.1 rejects shared key material/IDs in ERP signing configuration. Do not put both purposes on a public-key entry, reuse a retired ID, or reuse the other purpose's key material. This policy applies to old and new keys during rotation. Public keys are supplied locally/configured by the operator; input-controlled remote JWKS URLs are not trusted.

ERP environment uses `STOPIQ_IDENTITY_` and `STOPIQ_OUTBOX_`, each with `KEY_ID`, `PRIVATE_KEY`, `AUDIENCE`, `SCOPES`, `NOT_BEFORE`, `NOT_AFTER`. Private key values are PKCS#8 PEM secrets injected at runtime, never source/logs. Audiences may both identify the same isolated transport project; purpose/key separation still applies. There is no fallback to the old shared `STOPIQ_SIGNING_*` configuration. Both purpose configurations must be valid when a signer is initialized. API assertion signing is lazy; the delivery worker initializes its signer when enabled. Restart/roll affected processes to change their loaded signing configuration.

## Planned rotation (one purpose at a time)

1. Identify the purpose, audience, exact allowed tenant/branch scopes, all issuer replicas, all verifier replicas and the person owning rollback. Verify clocks. Record old/new key IDs and activation/retirement times without private material.
2. Generate a new independent Ed25519 key in your approved secret-provisioning environment. Give it a new purpose-labelled unique ID, such as `identity-v2` or `outbox-v2`. Never rotate both purposes to the same key. Do not print or commit the private key.
3. **Update verifiers first.** Add the new public key alongside the old public key, with the same/narrower scopes, matching audience expectation and a singleton purpose allowlist. Set activation before the issuer switch and a finite retirement deadline that covers the overlap. Confirm every verifier instance has both public IDs.
4. Using synthetic local/staging fixtures only, verify old and new signatures for that purpose pass, wrong-purpose and wrong-audience signatures fail, and expiry/key-window checks still fail closed. The repository test `B2.1 rotation overlap accepts old/new kids per purpose and retires old keys` exercises the actual StopIQ verifier.
5. Switch only that purpose's ERP key ID/private key/window in the runtime environment. Keep the other purpose unchanged. Roll/restart issuers; record the last possible issuance by an old instance. Signing windows must contain the entire 60-second envelope lifetime.
6. Maintain an operational overlap of **at least 10 minutes after all old issuers have stopped**, extended when necessary for rollout/configuration propagation and in-flight requests. The absolute lower bound is last old issuance + **60-second TTL + 5-second issue skew + maximum propagation/in-flight delay**. A slow deployment can require longer than 10 minutes. Never extend token TTL for rotation.
7. Observe signature failures and outbox age/dead letters. Ensure no old issuer can resume accidentally. Retire/remove the old public key from all verifiers only after the window and checks complete. Revoke/remove the old private secret in the approved secret system. Retain audit metadata, not private keys in logs.
8. Repeat separately for the other purpose when needed. Rehearse retired-old rejection and current-new acceptance again.

Public-key entries retain the existing B1 shape:

```text
{ kid, publicKey, scopes:[{tenantId,branchId}],
  purposes:["identity"] OR ["outbox"], notBefore, notAfter }
```

The configured receiver audience remains `stopiq:<isolated-project-id>`. The actual B1 receivers remain emulator-only until a separately approved binding change; this runbook does not remove that guard.

## Moving from an old shared B2 key

No real shared key was provisioned by B2. If an operator has separately configured one, do not treat keeping it trusted for both purposes as a compliant rotation overlap. Pause its issuers, wait out the last envelope lifetime/skew/propagation window, remove the shared verifier key, install the two independent purpose-only keyrings, then resume with the B2.1 configuration. Ordinary old/new overlap applies only within an already separated purpose.

## Rollback / compromise

During a planned overlap, revert the issuer to the old key only if it is uncompromised and its window still covers new 60-second tokens. Both public keys stay accepted until the revised last-issuance window ends. Do not remove the new public key while already-issued new-key assertions can still arrive.

For suspected key compromise, retire that purpose's key immediately even if it breaks in-flight verification. Pause the affected issuer/delivery path, provision a fresh key and inspect logs/dead letters. An identity key incident and an outbox key incident are separate events; neither key authorizes the other purpose. Resume/redrive only after review, preserving original outbox event semantics. Existing Firebase grants require their own revocation response; retiring an assertion key alone does not erase a previously issued grant or cached data.

## Replay retention

The existing StopIQ bridge persists each assertion nonce and never purges it in repository code. Its numeric `expiresAt` is token-expiry metadata, not a TTL timestamp. The Firestore index configuration declares no TTL for these receipts. Retention therefore exceeds 60 seconds + 5 seconds skew in the repository implementation; the B2.1 contract test retains the nonce after `exp+6` and rejects the expired assertion. Do not enable a cloud TTL on `expiresAt`. If a future policy introduces cleanup, use a separate retention timestamp beyond the replay window, allow for operational clock uncertainty, and test cleanup boundaries. Actual cloud TTL settings were not inspected.
