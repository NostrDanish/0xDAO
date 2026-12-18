# XDAO reference flow and 0xDAO product requirements

**Purpose:** Turn the supplied XDAO mobile screenshots and official XDAO TON documentation into a functional scope for 0xDAO. The screenshots are visual references; official documentation is the source of truth for documented XDAO behaviour. This is not a claim of partnership or endorsement.

## Product direction

0xDAO is a Nostr-first client/experience for discovering and interacting with DAOs supported by XDAO. It should preserve the useful XDAO information architecture and chain-native governance behaviour while making Nostr the primary identity presented to the user.

It is not a replacement DAO protocol, a new wallet, or an authority over XDAO. Use official XDAO APIs, published contract interfaces and chain state where permitted. Do not copy unpublished app code or assume an official integration exists.

## Reference screens and required behaviour

### 1. Home / profile

The supplied screenshots show a profile-style home with account status and campaign or onboarding tasks.

**0xDAO direction**
- Make the Nostr identity the primary profile: display name, npub/short pubkey, signer status and account switch.
- Show a separate list of connected wallets with chain, shortened address, verification state, last verification and disconnect action.
- Preserve useful account tasks: create/join a DAO, become a GP where relevant, review pending actions and open campaign information.
- Keep optional legacy XDAO/Telegram account linking only for existing XDAO features or entitlements that demonstrably require it. Do not make Telegram the default login for new 0xDAO users.

### 2. DAOs directory

The XDAO TON guide documents search by DAO name, address or token symbol; All / Mine / LP Holder filters; a Create action; active-vote counts; and a separate Pending DAOs area.

**0xDAO direction**
- Search by name, address and token symbol.
- Filters: All, My DAOs, LP-holder DAOs. Do not conflate GP governance rights with LP economic/payout rights.
- Separate pending deployments from confirmed on-chain DAOs.
- Show DAO name, logo, chain, address, active proposal count, and the user's verified relationship to that DAO.
- DAO creation is shown only when supported by the connected chain, XDAO integration path and user permissions.

### 3. DAO detail

The official XDAO TON guide describes a variable tab set depending on DAO status, installed plugins and the user's GP status.

Preserve these sections where the DAO supports them:
- Overview — DAO identity, configuration and summary.
- Votes — proposals; visibility and actions depend on GP rights.
- DAO Balance — TON, jettons and NFTs.
- Settings — GP holders and voting weight; LP holders.
- Plugins — installed modules and their status.
- Crowdfunding — only where enabled.
- Distributions — where the Mass Payout plugin is installed.

The UI must make role boundaries clear. LP ownership is not voting power; GP ownership is the governance role described by XDAO.

### 4. Votes and proposals

The supplied screenshots show a cross-DAO vote list and individual proposal status/progress.

**0xDAO direction**
- Aggregate proposals across the DAOs linked to the active Nostr identity's verified wallets.
- Show DAO, proposal title/type, active/passed/failed/expired status, current votes or consensus progress, deadline and user's eligibility.
- Explain why a user cannot vote (wrong wallet, no GP balance, expired proposal, unsupported network, or unavailable data).
- A vote is never submitted by Nostr identity alone. The applicable wallet signs the chain transaction after the user reviews it.

### 5. Crowdfunding and distributions

The official navigation guide says Crowdfunding appears when the user has active contributions. XDAO user documentation describes contribution, LP claim, refunds and LP distributions.

**0xDAO direction**
- Preserve a contextual Crowdfunding tab when relevant rather than permanently crowding the bottom navigation.
- Show campaign terms, soft/hard cap, dates, status and accepted asset.
- Show contribution history and whether LP claim or refund is available.
- Show distributions and claimable amounts only from authoritative DAO/plugin state.
- Every contribution, claim or refund is an explicit wallet transaction.

### 6. Airdrop and legacy account entitlements

This is a special compatibility case. XDAO's published TON airdrop guide says historic eligibility is tied to the Telegram account and TON wallet used for the relevant snapshot. It also describes registering a Solana destination address and confirming the action with TON Proof.

**0xDAO direction**
- Do not silently replace Telegram identity with Nostr for historic airdrop eligibility.
- Provide an optional, clearly labelled **Link existing XDAO account** path only if XDAO's supported flow requires it.
- Show whether the user is viewing a legacy XDAO entitlement, a wallet-based DAO role, or a new 0xDAO identity link. These are different records.
- A TON Proof linking a destination address to an existing XDAO account is not automatically proof that the user controls that destination chain's private key. If 0xDAO independently claims Solana wallet ownership, require a separate Solana Sign-In With Solana proof.
- Never promise that a Nostr login can migrate or restore an XDAO snapshot entitlement without XDAO confirmation.

### 7. Wallet manager

The supplied screenshots show a connected-wallet panel; the official XDAO TON guide documents TonConnect connection and disconnection.

**0xDAO direction**
- Permit multiple explicitly linked wallets across supported chains, subject to each chain's wallet connector.
- Show address, network/chain ID, proof state, verification date and which DAOs/permissions are associated with that wallet.
- Disconnect or revoke each wallet independently.
- Switching a wallet must refresh DAO rights and proposals; do not carry permissions from the previous address.
- Do not infer wallet ownership from a typed address, Nostr profile text, NIP-05 identifier or Telegram username.

## Proposed navigation

Keep the familiar XDAO model where it makes sense:
- Home — Nostr identity, connected wallets, activity and account tasks.
- DAOs — directory, filters and pending deployments.
- Crowdfunding — contextual when the user has relevant activity or a DAO supports it.
- Votes — proposals across the user's DAOs.
- Airdrop — only when a supported campaign/entitlement is available.

Account and wallet management should be reachable from Home/profile. DAO-specific tabs remain inside each DAO.

## Identity and authorization boundaries

Keep these independent:
1. Nostr identity authenticates the user's Nostr account and client permissions.
2. Chain wallet proof establishes control of a specific wallet address on a specific network.
3. XDAO/contract state establishes GP, LP, DAO membership, proposal eligibility and treasury permissions.
4. Any legacy Telegram/XDAO account link is only for XDAO flows that explicitly depend on it.

No layer should impersonate another. A verified Nostr identity must not grant treasury rights; a connected wallet must not be assumed to have GP rights without checking the DAO.

## Integration constraints

- XDAO TON documents TonConnect for wallet connection and TON Proof for wallet authentication. Transactions are prepared by the app and signed by the connected wallet.
- The documented XDAO TON API is read-only and DAO-scoped; requests require a DAO bearer JWT for the DAO in the request path. That token must never be embedded in public applet/browser code.
- Before a public app can read arbitrary DAOs through that API, obtain XDAO's guidance on a supported public third-party authorization model. Do not proxy a DAO's private bearer token through a shared 0xDAO server without explicit authority and a defined secret-handling model.
- If read access cannot be safely authorized, investigate published on-chain contracts, indexers and XDAO-approved endpoints instead. Preserve source, chain and freshness labels.
- Use the official contract interfaces and viewers where appropriate; inspect file-level licenses before copying code.

## Implementation order

### Phase 0 — scope and compatibility
- Confirm target client versions and how each exposes Nostr applets, signers and external wallets.
- Obtain a test DAO, supported API access and XDAO integration guidance.
- Map each screen to an authoritative data source and an action/signing path.
- Agree the exact visual tokens from additional XDAO screenshots or screen recordings.

### Phase 1 — Nostr-first shell
- Launch as an ordinary responsive web app first.
- Add NIP-07 where a host supplies it; support NIP-46 and/or NIP-55 only where the host/device supports them.
- Build the Home/profile, connected-wallet list and read-only DAO directory using test data.
- Publish to an nSite / compatible Nostr app surface only after host compatibility is tested.

### Phase 2 — verified wallet linking
- TON: TonConnect + server-verified TON Proof.
- EVM: SIWE / EIP-4361 with domain, chain ID, nonce and expiration validation.
- Solana: SIWS where Solana ownership proof is needed.
- Test nonce replay, wrong domain, wrong chain, expired proofs, wallet switch, unlink and account switch.

### Phase 3 — read-only XDAO experience
- DAO list, DAO details, holders/roles, proposals, balances, plugin state and crowdfunding read views.
- Show data source and freshness.
- Keep a feature matrix for what is available through official API, public chain data or an approved integration.

### Phase 4 — user-approved governance
- Voting, crowdfunding, distributions, claims and DAO management only through official supported transaction paths.
- Display exact chain, DAO, proposal/action, recipient/contract, amount and network before wallet approval.
- Test on testnets/test DAOs; do not route production funds through an unaudited integration.

### Phase 5 — multi-client rollout
- Test standalone browser/PWA, Amethyst, Ditto and additional clients separately.
- Publish per-client versions, capabilities and known limitations.
- Treat applet specifications still under active development as optional enhancements, not hard dependencies.

## Acceptance criteria for a public beta

- Nostr login works without exposing nsec/private keys.
- User can connect, verify, switch and revoke wallets independently.
- DAO membership and vote eligibility are derived from the correct wallet and authoritative DAO state.
- Read views identify their data source and freshness.
- No XDAO bearer tokens or wallet secrets ship to the client.
- Legacy entitlements are not silently lost or misrepresented.
- Every write action is user-reviewed and wallet-signed.
- Client compatibility and failure states are documented.
- No feature is described as production-ready until independently tested.

## Official references

- XDAO TON navigation: https://docs.xdao.app/ton/getting-started/mini-app/
- XDAO TON wallet connection: https://docs.xdao.app/ton/getting-started/connect-wallet/
- XDAO TON wallet architecture: https://docs.xdao.app/ton/architecture/wallets-and-tonconnect/
- XDAO TON user guide: https://docs.xdao.app/ton/users-guide/
- XDAO TON airdrop flow: https://docs.xdao.app/ton/use-cases/airdrop-campaign/
- XDAO TON API: https://docs.xdao.app/ton/api/
- XDAO DAO API: https://docs.xdao.app/ton/api/dao/
- XDAO token/API-token management: https://docs.xdao.app/ton/guides-for-managers/dao-page/tokens/

## Status

Functional specification derived from the five user-supplied screenshots and official XDAO documentation reviewed on 2026-12-18. No executable integration, compatibility certification, XDAO partnership or production readiness is claimed.
