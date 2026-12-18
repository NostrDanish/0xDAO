# Official upstreams and integration strategy

This document records the upstream sources reviewed for 0xDAO. It is an implementation note, not an endorsement or claim of partnership with XDAO.

## Official XDAO sources located

### XDAO EVM smart contracts

- Repository: https://github.com/xdao-app/xdao-evm-contracts
- Organization: https://github.com/xdao-app
- Default branch observed: `master`
- Purpose: official XDAO EVM smart-contract repository.
- The upstream README identifies core DAO contracts, optional modules, read-only viewers, interfaces, and audit materials.
- The README describes the same contracts being used across multiple EVM networks.

**Important licensing note:** the upstream repository's top-level LICENSE is Business Source License 1.1 and states a Change Date of 2024-07-25 with GPL-2.0-or-later as the Change License. The README also identifies file-level exceptions: `contracts/core/` as GPL-2.0-or-later, and `contracts/interfaces/`, `contracts/mocks/`, and `contracts/viewers/` as MIT. Verify the exact license header and history for every file and version before copying or modifying code. Preserve notices and licenses. Do not assume the whole repository has one uniform license.

### XDAO TON developer API

- API overview: https://docs.xdao.app/ton/api/
- DAO endpoints: https://docs.xdao.app/ton/api/dao/
- Wallet and TonConnect guide: https://docs.xdao.app/ton/architecture/wallets-and-tonconnect/
- Token management guide: https://docs.xdao.app/ton/guides-for-managers/dao-page/tokens/

The official documentation describes a read-only, DAO-scoped API for DAO details, holders, proposals, votes, crowdfunding campaigns, and LP masters. It also documents ready-to-sign TON deeplinks for selected actions.

**Critical integration constraint:** API requests require a DAO bearer JWT scoped to the DAO in the request path. The docs say tokens are created by eligible DAO GP holders, shown once, revocable, and limited in number. A DAO bearer token is a secret: never embed it in a public browser applet, commit it, expose it in client JavaScript, or log it. Before implementation, confirm with XDAO how a third-party public Nostr applet is expected to obtain authorized data safely. A small server-side adapter may be required, but it must not become a custody layer.

The TON docs describe wallet actions through TonConnect; the Nostr identity must remain separate from the TON wallet identity. Wallet transactions must be presented to and signed by the user's wallet.

## What we should build on

1. **Use official documented integration surfaces first.** Start with the XDAO TON API and documented deeplinks, subject to obtaining legitimate DAO-scoped authorization and clarifying public-app use with XDAO.
2. **Reuse official interfaces and read-only viewer concepts where useful.** For EVM support, inspect the official contract interfaces and viewers before writing duplicate ABI or data-decoding logic.
3. **Do not fork the whole XDAO application by default.** 0xDAO is a Nostr client/adapter, not a replacement XDAO frontend. A wholesale fork would add maintenance burden and could copy code that is unnecessary for the integration.
4. **Do not claim TON source code is available.** The official GitHub organization search located the EVM contracts repository and organization profile, but did not establish a public TON app/API implementation repository. Ask XDAO for the authoritative TON source or SDK if a code-level fork is needed.
5. **Keep an upstream map.** Record repository, commit/tag, file path, license, modifications, and upstream sync date for every copied component.
6. **Keep all signing external.** Nostr signing must be host-mediated; TON/EVM signing must happen through the user's wallet. 0xDAO must never collect seed phrases or private keys.

## Initial implementation boundary

The first milestone remains a read-only Nostr applet prototype. Before connecting to production API data:

- obtain a test DAO and a test/authorized API token through the documented XDAO process;
- agree with XDAO on whether and how third-party applets may use DAO-scoped API tokens;
- design a safe server-side token boundary if required, with per-DAO isolation, least privilege, secret rotation, and no token exposure to the browser;
- validate API response schemas and show data freshness and source;
- test with public/test data first.

Do not implement voting, treasury transfers, or other write actions until the official transaction flow, wallet support, and threat model are verified.

## Status

Reviewed official XDAO documentation and the public `xdao-app/xdao-evm-contracts` repository on 2026-12-18. No XDAO partnership, permission, private API access, TON source-code access, or production integration is implied.
