# Nostr-first identity and wallet linking

## Product intent

0xDAO should open as a Nostr-native experience inside a compatible Nostr client or web applet host, with a normal browser/PWA fallback. The user authenticates with their Nostr identity first. XDAO remains the DAO application, contract and data source; 0xDAO supplies the Nostr-facing identity, presentation and integration layer.

This is an integration design proposal. It does not claim that XDAO currently supports Nostr login or that every Nostr client supports the required applet, signer or wallet capabilities.

## Keep four things distinct

1. **Nostr identity** — the user's public key, authenticated through the host's signer (NIP-07, NIP-46 or NIP-55 where supported). Never ask for a nsec or private key.
2. **Wallet identities** — one or more TON/EVM/Solana addresses that the user explicitly links and proves control over on their respective chain.
3. **XDAO permissions and DAO membership** — determined by XDAO's authoritative API/chain state. A linked wallet is not automatically a DAO member, GP holder or authorized operator.
4. **Legacy XDAO account identity** — Telegram/XDAO account state may still be required for existing account-specific features, historical snapshots or entitlements. Keep this as an optional compatibility link where XDAO confirms it is needed; do not make it the default identity for new 0xDAO users.

## Proposed user journey

1. User opens 0xDAO as a normal web app/PWA, NIP-5A nSite, or a compatible interactive applet surface.
2. User presses **Continue with Nostr**. The host provides the active public key and signing capability. 0xDAO requests a short-lived, domain-bound challenge signature.
3. User chooses **Connect wallet** and selects a chain.
4. The wallet completes its native ownership proof:
   - **TON:** TonConnect with server-verified TON Proof (ton_proof), using a one-time backend nonce and expected app domain.
   - **EVM:** Sign-In with Ethereum (EIP-4361), validating domain, URI, chain ID, nonce, issued-at and expiration.
   - **Solana:** Sign In With Solana (SIWS) where Solana wallet ownership must be established.
5. 0xDAO verifies each proof server-side, normalizes the address for that chain and asks the user to confirm the exact Nostr-to-wallet association.
6. Store the association with chain, address, proof type, verification time and revocation state. Keep associations private by default; never silently publish wallet addresses in public Nostr profile metadata.
7. Query official XDAO or verifiable chain sources. Show which exact wallet grants which DAO rights.
8. Every write action is constructed for the relevant chain and shown to the user. The relevant wallet, not the Nostr signer, approves the transaction.

## Proof boundaries

A valid Nostr signature proves control of a Nostr signing key. A valid TON Proof, SIWE or SIWS challenge proves control of a specific wallet for a particular domain/chain and time, subject to the relevant standard and verification rules.

Requiring both provides a cryptographic association between keys. It does **not** prove the Nostr account and wallet belong to one unique human, prevent multiple identities, or make cheating impossible. Do not market the link as human uniqueness or Sybil resistance.

An address copied into a profile, typed into a form, or listed under NIP-05 is not a wallet ownership proof.

## Legacy XDAO / Telegram compatibility

XDAO's published TON guide describes the app as a Telegram Mini App and says historic airdrop eligibility is tied to the Telegram account and TON wallet used for the relevant snapshot. It also documents TON Proof for binding a destination Solana address to that XDAO account.

Therefore:
- Do not delete, overwrite or silently migrate the user's Telegram/XDAO identity.
- Do not claim a Nostr signature can restore a historic airdrop entitlement.
- Provide an optional legacy-link/migration path only using an XDAO-supported verification process.
- Keep the legacy account, Nostr identity and each chain wallet as separately labelled records.
- For a new Solana ownership claim, use SIWS separately; a TON Proof only proves control of the TON wallet involved in the XDAO flow.

Official reference: https://docs.xdao.app/ton/use-cases/airdrop-campaign/

## Nostr application surface

- **NIP-07:** use window.nostr only when the host explicitly injects and permission-gates it.
- **NIP-46:** support a remote signer where the host/user has one.
- **NIP-55:** support Android signer handoff where the client/device implements it.
- **NIP-5A:** optional nSite distribution for static site discovery/hosting.
- **NIP-5D:** experimental napplet/shell integration target. Do not assume it is finalized or supported in every client; use the host's documented message bridge, not direct private-key access.
- **NIP-19:** parse and display Nostr identifiers; it is not authentication.
- **NIP-05:** optional human-readable identity verification; it is not authentication.
- **NIP-58:** possible later contribution badges; never use badges as wallet proofs or DAO permissions.

Do not invent a new event kind for wallet linking in the MVP. Do not publish wallet associations publicly by default. A future portable signed association format requires separate privacy and interoperability design.

## Data and security requirements

- Never request, store, transmit or log Nostr secret keys, wallet seeds or private keys.
- Use host-mediated Nostr signing; feature-detect capabilities and fail closed if absent.
- Use one-time nonces, short expirations, domain/origin binding, replay protection and server-side signature verification.
- Bind every wallet proof to the exact network, domain, address and operation.
- Keep wallet associations visible, independently disconnectable and revocable.
- Refresh DAO permissions on account/wallet switch.
- Do not infer ownership from username, NIP-05, Telegram ID or an address pasted into a field.
- Treat XDAO DAO bearer JWTs as server-side secrets. Never ship them to public applet/browser code. The currently documented TON API is read-only and DAO-token-scoped; confirm with XDAO how a public third-party app should obtain authorized data.

## UI direction

Primary action: **Continue with Nostr**.

After login show:
- Active Nostr identity and signer status.
- A separate **Connected wallets** area, grouped by chain.
- Each wallet's shortened address, network, proof state, last verification and disconnect action.
- DAO cards that show actual GP / LP / other roles per wallet.
- An optional **Link existing XDAO account** control only when legacy XDAO features need it.

The XDAO visual references should inform layout and information hierarchy, but 0xDAO needs its own identity. Do not use XDAO logos or brand assets beyond published terms or without permission for co-branding.

## Implementation sequence

### Phase 0 — capability audit
- Confirm target clients and versions, applet/nSite support and signer capabilities.
- Confirm TonConnect/TON Proof, EVM wallet signature and Solana wallet return flows.
- Ask XDAO whether its session/API and product terms support third-party Nostr-first identity and public app access.
- Obtain a test DAO and test credentials through official channels.

### Phase 1 — Nostr login only
- Build Nostr challenge login using the host signer.
- Test wrong domain, expired challenge, replay, account switch and signer denial.
- No wallet transactions or DAO write actions.

### Phase 2 — wallet association
- Add TON Proof first, then EVM SIWE and Solana SIWS as required.
- Test wrong chain, wrong domain, expired proof, replay, account change and revocation.
- Keep wallet links private by default.

### Phase 3 — read-only DAO integration
- Resolve DAO details and permissions from official XDAO data and/or verifiable on-chain state.
- Display source, chain and freshness.
- Preserve GP/LP distinctions and legacy entitlement boundaries.

### Phase 4 — user-approved actions
- Add proposals/voting/crowdfunding only through documented XDAO transaction paths.
- Display exact action, chain, DAO, destination, amount and transaction summary before wallet approval.
- Verify results independently.

## Open questions for XDAO

1. Can XDAO accept an external Nostr identity as an application-level account identifier while retaining wallet-based authorization?
2. Can a public third-party client query DAO read data without exposing a DAO bearer JWT?
3. Can the existing Telegram-linked account be migrated or associated with an external Nostr identity using an official verification process?
4. Which official TON/EVM SDKs and UI components may integrators reuse?
5. Can XDAO provide a test DAO, sandbox or testnet integration environment?

## Current status

Design proposal only. No Nostr authentication, wallet linking, XDAO session integration or transaction execution has been implemented or security-reviewed.
