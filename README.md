# 0xDAO

**An open-source Nostr integration experiment for XDAO.**

0xDAO explores how XDAO governance and treasury experiences could become accessible from Nostr-compatible applications through Nostr Web Applets (where supported), while keeping Nostr identity, blockchain wallets, and DAO permissions separate.

> 0xDAO is an integration project—not a DAO, token, custodian, or authority over XDAO, 0xPrivacy, SIP-01, or any independent project.

## Why

People should be able to discover communities, inspect proposals, follow governance activity, and—where the relevant platform and wallet support it—participate without being forced into a single social platform or identity provider.

The project will investigate a reusable bridge between:

- Nostr identity and client-hosted application capabilities.
- XDAO's supported APIs and governance workflows.
- TON and EVM wallets for actions that require blockchain authorization.
- Nostr-compatible app surfaces, including clients that support web applets.

## Principles

1. **Open by default.** Publish source, interfaces, implementation notes, and limitations.
2. **No private-key collection.** Never request, transmit, or store a user's Nostr secret key or wallet seed phrase.
3. **Host-mediated signing.** Use the Nostr client's documented permission and signing interface. Do not assume an applet can access a global signer API.
4. **Wallet actions remain explicit.** A Nostr identity is not a blockchain wallet. Transactions must be reviewed and approved by the user's wallet.
5. **Least privilege.** Separate public read access from authenticated actions; request only the permissions needed.
6. **No protocol capture.** This project does not own, govern, or control Nostr, XDAO, SIP-01, 0xPrivacy, or participating projects.
7. **Replaceable dependencies.** XDAO, individual clients, chains, APIs, and hosting providers must remain replaceable.
8. **Honest compatibility.** Experimental NIPs and client-specific features must be labelled and tested; no universal support is implied.

## Initial scope

### Phase 0 — Feasibility and threat model

- Confirm the current XDAO API and integration terms with XDAO.
- Identify supported Nostr applet specifications and real client implementations.
- Document identity, signing, wallet, API-authentication, and transaction boundaries.
- Identify data exposed to the applet, host, API provider, and blockchain.
- Define a test environment and a minimal end-to-end acceptance test.

### Phase 1 — Read-only prototype

- Launch in a compatible Nostr client or standalone development shell.
- Display public DAO information where the XDAO API permits it.
- Display proposal and governance information.
- Clearly show source, freshness, and errors for retrieved data.
- Do not submit votes, move funds, or request broad wallet permissions.

### Phase 2 — User-authorized actions

Only after API access, client capabilities, and security review are confirmed:

- Add wallet connection through supported wallet standards.
- Show the exact action, chain, destination, and transaction data before approval.
- Submit governance actions only through documented XDAO mechanisms.
- Verify transaction results independently.
- Add clear cancellation, rejection, and failure states.

### Phase 3 — Multi-client and reusable integration

- Test each supported Nostr client independently.
- Publish a compatibility matrix.
- Extract reusable Nostr-to-governance adapter interfaces where justified.
- Consider other governance systems only after the XDAO integration is proven.

## Non-goals

- Creating a competing DAO platform.
- Issuing a token or selling governance rights.
- Custodying Nostr keys, wallet keys, or user funds.
- Treating Nostr identity as proof of legal identity or wallet ownership.
- Making XDAO a dependency of 0xPrivacy or SIP-01.
- Claiming that an experimental NIP is universally implemented.
- Automatically signing, voting, or transferring funds on a user's behalf.

## Security requirements

- Never ask users to paste private keys, seed phrases, or recovery codes.
- Keep secrets out of browser storage, logs, analytics, and error reports.
- Validate API responses and treat remote content as untrusted data.
- Use HTTPS and the official documented authentication flow.
- Enforce origin and capability boundaries required by the host client.
- Display transaction details before wallet approval.
- Include dependency, permission, and data-flow documentation before enabling write actions.
- Use testnets and test DAOs before any production transaction.
- Obtain an independent review before handling meaningful treasury actions.

## Proposed architecture

```text
Nostr client / applet host
          |
          | host-mediated identity and capabilities
          v
       0xDAO app
          |
          +------ Read-only XDAO API adapter
          |
          +------ Explicit wallet connection
          |                 |
          |                 v
          |            TON / EVM wallet
          |                 |
          |                 v
          |           XDAO contracts
          |
          +------ Optional Nostr event/discovery layer
```

The app should not hold private keys. The host mediates Nostr operations; the wallet mediates blockchain transactions. XDAO remains responsible for its own APIs and contracts.

## Repository status

**Status: concept / feasibility stage.** No production integration or security audit is claimed.

The first milestone is a documented, read-only proof of concept. Write actions remain out of scope until the required API access, client capabilities, and threat-model checks are verified.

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
