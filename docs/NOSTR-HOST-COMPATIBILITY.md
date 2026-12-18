# Nostr app surfaces and signer compatibility

## Decision summary

Build 0xDAO as a responsive web application first, with a normal browser/PWA fallback. Add Nostr discovery and embedding progressively. Do not make an evolving applet proposal a hard dependency for all users.

The app must feature-detect host capabilities and show a useful fallback instead of assuming every Nostr client behaves alike.

## Relevant NIPs and standards

| Standard | Use in 0xDAO | Priority / status |
|---|---|---|
| NIP-01 | Core event model for Nostr events and relay interaction | Foundational Nostr protocol; use through a client library |
| NIP-19 | Parse and display npub/nprofile identifiers and shareable pointers | Required for UX helpers; not an authentication method |
| NIP-07 | Host/browser signer interface (window.nostr) for public key and event signing | First web-login integration where injected; optional capability |
| NIP-46 | Remote signer / bunker support | Recommended secondary signer path where host supports it |
| NIP-55 | Android signer application interface | Useful Android fallback where a compatible signer app and client flow are available |
| NIP-05 | Human-readable identifier verification | Optional profile convenience only; never proof of key possession by itself |
| NIP-5A | Static websites (nSites) distributed through Blossom assets | Optional Nostr-native hosting/discovery route; draft/optional |
| NIP-5D | Nostr Web Applets (napplets) and shell communication | Experimental integration target; do not make MVP depend on it |
| NIP-58 | Badge display/issuance | Future option for contribution recognition; not part of DAO authorization |
| NIP-42 | Relay authentication | Only if a chosen relay requires it; not an app login replacement |

Do not add a new event kind for wallet linking in the MVP. NIP-05 is not authentication; a pasted wallet address or public profile field does not prove control. NIP-58 badges are not wallet proofs or governance permissions.

## Distinguish NIP-5A from NIP-5D

- **NIP-5A nSite:** describes static sites hosted using Blossom assets and signed manifests. It is suitable for publishing/discovering a static web distribution of 0xDAO, subject to host support.
- **NIP-5D napplet:** proposes an interactive applet and shell communication mechanism. It is still an evolving proposal in the sources reviewed, so message formats, capability declarations and host support may change. In a sandboxed napplet, do not assume direct window.nostr access; use the host's documented, permissioned bridge when available.

These are not interchangeable. An ordinary responsive website can be opened in an in-app browser; a static nSite is a distribution/discovery route; an interactive napplet relies on host runtime support.

## Client compatibility snapshot (must be re-tested by version)

### Amethyst
Public Amethyst release information for v1.13.0 describes an in-app browser, NIP-5A nSites, NIP-5D napplets, and consent-gated NIP-07 login for nSites. It also describes sandboxing and per-account permission controls. This makes Amethyst a strong early test target, but we must test the actual installed version and each capability rather than assume all release builds match the announcement.

### Ditto
Ditto's publisher has documented opening nSites and Nostr web apps inside the app. The available source does not establish that every Ditto version implements the full NIP-5D shell bridge or the same signer capabilities as Amethyst. Verify NIP-07, NIP-5D and wallet launch behaviour separately.

### Other clients and messaging apps
Treat Vector, Armada and other clients as unverified until we record a specific app version and demonstrate:
- applet/nSite opening;
- signer capability and permission prompt;
- TON wallet launch / return path;
- EVM and Solana wallet launch / return path;
- deep-link handling and session persistence.

## Signer and wallet boundaries

- Nostr signers: use host-mediated NIP-07, NIP-46 or NIP-55 only when actually provided.
- TON wallet: use TonConnect and server-verify TON Proof for wallet ownership.
- EVM wallet: use Sign-In with Ethereum (EIP-4361) or another wallet-standard flow with domain, chain, nonce and expiry checks.
- Solana wallet: use Sign In With Solana where ownership proof is needed.
- Nostr identity and blockchain wallet identity stay separate. A Nostr signature cannot prove control of a TON/EVM/Solana wallet; a wallet signature cannot prove control of a Nostr key.

## Security model for embedded apps

- Use the narrowest host capability needed.
- Never place Nostr secret keys, wallet seeds, private keys or XDAO bearer JWTs in the applet.
- Do not expose host signer APIs to an iframe or WebView unless that is explicitly part of the host's supported security design.
- Treat applet content, API responses and remote DAO metadata as untrusted.
- Bind challenges to domain, chain, address, operation, nonce and expiry; verify signatures server-side.
- Provide visible permission states and a revoke/disconnect screen.
- Keep private wallet-to-Nostr associations off public profile metadata by default. Give the user a clear choice before publishing a link on Nostr.

## Verification matrix to maintain

For every app/client version, record:

| Capability | Test evidence |
|---|---|
| Opens ordinary 0xDAO web app | URL and app version |
| Opens NIP-5A nSite | Manifest, source/hash, app version |
| Opens NIP-5D napplet | Manifest kind, negotiated capabilities, host version |
| Nostr login | Signer type, prompt, successful challenge |
| TON connect and TON Proof | Wallet, domain, server verification result |
| EVM sign-in | Wallet, chain ID, SIWE verification |
| Solana sign-in | Wallet, cluster, SIWS verification |
| Return from external wallet | Deep link and session recovery |
| Account/wallet switching | Correct refresh of permissions and DAO list |
| Revocation | Signer permissions and linked-wallet association removed |

## Current source references

- NIP-07: https://github.com/nostr-protocol/nips/blob/master/07.md
- NIP-55: https://github.com/nostr-protocol/nips/blob/master/55.md
- NIP-5A: https://github.com/nostr-protocol/nips/blob/master/5A.md
- NIP index: https://github.com/nostr-protocol/nips
- Amethyst release announcement: https://nostr.com/nevent1qvzqqqqqqypzp25sgue9vq76e48czssfx4newdtxmca3ug9gj4tmw2xrhexx4pztqqs02jzr4a3e0auw88a8tklrklmau98trrz0n3twvrncyk3vvu2hrxccthu4a
- Ditto app / nSite support: https://soapbox.pub/blog/ditto-updates-april-2026
- NIP-5D proposal status and discussion: https://nostrcompass.org/en/topics/nip-5d/
- TON Proof verification: https://docs.ton.org/applications/ton-connect/how-to/ton-proof
- Sign-In with Ethereum: https://eips.ethereum.org/EIPS/eip-4361
- Solana authentication: https://solana.com/developers/docs/frontend/messages-and-auth

## Status

This is a dated compatibility and architecture note, not a certification of any Nostr client. Re-check the current NIP proposal and client versions before each release.
