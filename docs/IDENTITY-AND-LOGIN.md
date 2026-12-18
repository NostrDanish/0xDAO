# Nostr-first identity and wallet linking

## Product intent

0xDAO should open as a Nostr-native experience inside a compatible Nostr client or web applet host. The user should authenticate with their Nostr identity first, not be forced through Telegram login. XDAO remains the DAO protocol/application infrastructure and source of DAO state; 0xDAO supplies the Nostr-facing identity, presentation, and integration layer.

This is an integration design proposal. It does not claim that XDAO currently supports Nostr login or that any particular Nostr client currently supports the required applet and wallet capabilities.

## Identity model: keep three things distinct

1. **Nostr identity** — the user's public key, authenticated through the host's Nostr signer (for example, a NIP-07 browser signer or NIP-46 remote signer where supported). The app must never ask for a nsec or private key.
2. **Wallet identities** — one or more TON/EVM addresses that the user explicitly links and proves control over. A Nostr pubkey is not itself a TON or EVM wallet.
3. **XDAO permissions and DAO membership** — determined by XDAO's authoritative DAO state and the relevant chain contracts/tokens. A linked wallet is not automatically a DAO member, GP holder, or authorized operator.

## Proposed user journey

1. User opens 0xDAO inside a Nostr client that supports the required applet/web-app capabilities.
2. The host provides the active Nostr public key and signing capability. 0xDAO displays the Nostr account and requests a signed, domain-bound login challenge.
3. User chooses **Link wallet** and selects TON or an EVM network.
4. The wallet performs its native ownership proof:
   - TON: use the supported TonConnect flow and the appropriate TON Proof / wallet authentication mechanism.
   - EVM: use a standard domain-bound wallet challenge such as Sign-In with Ethereum, with chain ID, nonce, issued-at and expiration checks.
5. 0xDAO verifies the proof server-side, checks chain/address normalization, and asks the user to confirm the exact Nostr-to-wallet association.
6. The association is stored with its provenance, chain, address, verification time, and revocation state. Prefer a user-controlled, portable signed attestation where a suitable Nostr event format and client support are agreed. A private app database may be used for an initial prototype, but it must not be presented as a universal Nostr identity standard.
7. 0xDAO queries XDAO's supported data sources and verifies actual DAO permissions from authoritative chain/API data. The interface shows which wallet grants which rights in which DAO.
8. Every transaction is constructed for the relevant wallet and presented for explicit signing by that wallet. Nostr login never silently authorizes a blockchain transaction.

## What this proves — and what it does not

A valid wallet signature proves control of that wallet for the challenge at that time, subject to the wallet and chain verification rules. A valid Nostr signature proves control of the Nostr signing key. Requiring both makes it substantially harder to impersonate a linked account by merely claiming a Telegram username or copying a wallet address.

It does **not** prove that the Nostr account and wallet belong to one unique human, prevent a user from creating multiple identities, or make cheating impossible. It proves cryptographic control and an explicitly consented association. Any reputation, uniqueness, or Sybil-resistance claim needs separate mechanisms and careful wording.

## Data and security requirements

- Never request, store, transmit, or log Nostr secret keys, wallet seed phrases, or private keys.
- Use host-mediated Nostr signing; feature-detect capabilities and fail closed if the host cannot provide them.
- Use one-time nonces, short expirations, domain/origin binding, replay protection, and server-side signature verification.
- Bind every wallet proof to the exact chain/network and address; do not treat the same address string on different chains as interchangeable.
- Make wallet associations visible, independently disconnectable, and revocable. Re-verification is required after a material change.
- Do not infer ownership from a profile field, username, NIP-05 identifier, Telegram ID, or an address pasted into a text box.
- Keep Nostr login, wallet linking, DAO membership checks, and transaction approval as separate states in both code and UI.
- Minimize stored personal data. Do not collect Telegram IDs unless a separately justified XDAO flow requires them and the user explicitly consents.
- Treat API tokens as server-side secrets; never ship XDAO DAO bearer JWTs to public applet/browser code.

## UI direction

The primary button should be **Continue with Nostr**. After login, show the Nostr identity card and a separate **Connected wallets** section. Each wallet row should show network, shortened address, proof status, last verification, and a disconnect action. DAO cards should then show verified membership/roles per linked wallet.

Do not copy XDAO's brand assets into a product identity or imply an official partnership. Use XDAO brand assets only within the published brand terms; ask permission for co-branding or use inside a product/domain name. The 0xDAO visual identity should be its own design, with clear attribution that it integrates with XDAO.

## Implementation sequence

### Phase 1 — capability and compatibility audit
- Confirm which Nostr applet/web-app standards the target clients implement.
- Confirm how each host exposes Nostr identity and signing.
- Confirm whether a TON wallet can be launched/connected from the host environment and whether the wallet supports the required TON Proof flow.
- Confirm EVM wallet-connect and message-signing options.
- Ask XDAO whether its current sessions, APIs, and product terms permit this third-party Nostr-first login/identity model.

### Phase 2 — identity proof prototype
- Implement Nostr challenge login only.
- Add wallet-link challenge verification for one test TON wallet and one test EVM wallet.
- Store revocable associations and test replay, wrong-domain, wrong-chain, expired-challenge, and account-switch cases.
- No DAO writes or treasury actions.

### Phase 3 — read-only DAO integration
- Resolve DAO data from XDAO's documented API and/or verified on-chain sources.
- Show DAO membership and permissions separately for each linked wallet.
- Show data source, chain, and freshness.

### Phase 4 — user-approved actions
- Add proposal/vote/transaction flows only after XDAO confirms the supported integration path and each target wallet flow is independently tested.
- Always display the network, DAO, action, destination, amount and relevant calldata/message summary before the wallet opens for signing.

## Open questions for XDAO

1. Can XDAO support or accept an external Nostr identity as an application-level account identifier while retaining wallet-based authorization?
2. Can an integration resolve DAO permissions from linked wallets without using Telegram identity?
3. What is the supported third-party session/API-token model for a public Nostr-hosted applet?
4. Which official TON and EVM SDKs, wallet flows, and UI components may integrators reuse?
5. Can XDAO provide a test DAO and sandbox/testnet integration environment?

## Current status

Design proposal only. No Nostr authentication, wallet linking, XDAO session integration, or transaction execution has been implemented or security-reviewed.
