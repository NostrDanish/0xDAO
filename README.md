# 0xDAO

**An open-source Nostr-first integration experiment for XDAO.**

0xDAO explores how XDAO governance and treasury experiences could become accessible from Nostr-compatible applications, with Nostr as the user's primary identity and TON/EVM/Solana wallets remaining separately verified for chain actions.

> 0xDAO is an integration project—not a DAO, token, custodian, or authority over XDAO, 0xPrivacy, SIP-01, or any independent project.

## Product direction

Users should be able to open 0xDAO inside a compatible Nostr client (or a normal browser/PWA), authenticate with Nostr, explicitly link one or more chain wallets, inspect their DAOs and proposals, and perform supported actions through the relevant wallet. The project must not require Telegram as the default identity for new 0xDAO users.

Existing XDAO features or historic entitlements may still depend on a Telegram/XDAO account. Preserve an optional legacy-link path where XDAO confirms it is required; do not claim a Nostr login automatically migrates old account entitlements.

## Principles

1. **Open by default.** Publish source, interfaces, implementation notes, and limitations.
2. **No private-key collection.** Never request, transmit, or store a user's Nostr secret key or wallet seed phrase.
3. **Host-mediated Nostr signing.** Use the Nostr client's documented permission and signing interface. Do not assume an applet can access a global signer API.
4. **Wallet ownership is separate.** A Nostr identity is not a TON/EVM/Solana wallet. Each wallet must prove control on its own chain.
5. **DAO permissions come from authoritative state.** Nostr login or wallet linking alone does not grant GP rights, voting power or treasury permissions.
6. **Transactions remain explicit.** Present the exact action and let the user's wallet sign it.
7. **No protocol capture.** This project does not own, govern, or control Nostr, XDAO, SIP-01, 0xPrivacy, or participating projects.
8. **Replaceable dependencies.** XDAO, individual clients, chains, APIs, and hosting providers must remain replaceable.
9. **Honest compatibility.** Experimental NIPs and client-specific features must be labelled and tested; no universal support is implied.

## Documentation

- [Official upstream sources and integration strategy](docs/UPSTREAMS.md)
- [Nostr-first identity and wallet linking](docs/IDENTITY-AND-LOGIN.md)
- [XDAO reference screen flow and product requirements](docs/SCREEN-FLOW-AND-REFERENCE.md)
- [Nostr app surfaces and signer compatibility](docs/NOSTR-HOST-COMPATIBILITY.md)

## Initial implementation sequence

### Phase 0 — feasibility, upstreams and threat model
- Confirm official XDAO API/contract integration rules and obtain a test DAO.
- Confirm the authorized way to use DAO-scoped API access from a public Nostr app.
- Record supported Nostr host, signer and wallet capabilities by app version.
- Define the legacy Telegram/XDAO account-link boundary.

### Phase 1 — Nostr-first shell and read-only views
- Launch as a responsive web app with a standalone browser/PWA fallback.
- Add Nostr login where the host exposes a supported signer.
- Add wallet list and DAO directory views using test data.
- Add NIP-5A / NIP-5D distribution only where the target host supports it.

### Phase 2 — verified wallets and DAO data
- Add TonConnect + server-verified TON Proof.
- Add EVM SIWE and Solana SIWS where required.
- Add authorized read-only DAO/proposal/holder views.
- Refresh permissions whenever the active wallet changes.

### Phase 3 — user-approved governance
- Add voting, crowdfunding, claims and other supported actions only after XDAO integration paths are confirmed.
- Require explicit wallet approval and independent verification of transaction results.
- Test on test networks/test DAOs and complete a security review before production use.

## Non-goals

- Creating a competing DAO platform.
- Issuing a token or selling governance rights.
- Custodying Nostr keys, wallet keys, or user funds.
- Treating Nostr identity as proof of legal identity or wallet ownership.
- Making XDAO a dependency of 0xPrivacy or SIP-01.
- Claiming that an experimental NIP is universally implemented.
- Automatically signing, voting, or transferring funds on a user's behalf.

## Repository status

**Status: early frontend prototype.** The repository now includes a responsive read-only interface, local preview server, DAO search/filter helpers and unit tests. DAO/proposal records are sample data; live XDAO API access, authenticated Nostr challenges, wallet linking and transactions are not implemented. No production integration, security audit or official XDAO partnership is claimed.

### Run locally

Requirements: Node.js 20 or newer.

```bash
npm test
npm start
```

Then open `http://localhost:4173`. The preview intentionally uses sample data. A compatible NIP-07 signer can expose the public key for interface testing, but this is not yet a server-authenticated login session. Wallet connection and all write actions remain disabled.

## Contributing

Issues and pull requests are welcome. Please include:
- The client and version tested.
- The relevant NIP or host capability.
- Reproduction steps.
- Expected and actual behaviour.
- Sanitized logs (never secrets or private keys).

## Relationship to 0xPrivacy

0xDAO is inspired by the 0xPrivacy principles of privacy, user autonomy, open infrastructure, and decentralization. It is an independent integration experiment. Its existence does not grant 0xPrivacy control over XDAO, Nostr, SIP-01, or any participating project.

## Disclaimer

This repository is experimental software, not financial, legal, or security advice. Do not connect a wallet holding meaningful funds to an unaudited build.
