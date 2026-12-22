<p align="center">
  <img src="public/titan-logo.svg" alt="Titan DeFi" width="80" />
</p>

<h1 align="center">Titan DeFi</h1>

<p align="center">
  Web app for Titan DeFi: swap, liquidity, staking, borrowing, governance and a faucet on Uniswap V4, in one interface.
</p>

<p align="center">
  <strong>Sepolia testnet demo, contracts unaudited. Test tokens only, no real funds.</strong>
</p>

> [!WARNING]
> Titan now lives only at [titan.pzza.works](https://titan.pzza.works). The old domain, `titandefi.org`, is being retired and anyone can buy it once its registration runs out. Never connect a wallet there.

<p align="center">
  <a href="https://titan.pzza.works"><img src="https://img.shields.io/badge/app-titan.pzza.works-243025" alt="Live App" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/pzzaworks/titan-app" alt="License: MIT" /></a>
  <a href="https://github.com/pzzaworks/titan-app/discussions"><img src="https://img.shields.io/github/discussions/pzzaworks/titan-app" alt="GitHub Discussions" /></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-000000?logo=next.js&logoColor=white" alt="Next.js" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript" /></a>
</p>

## Screenshots

| Swap | Add liquidity |
| --- | --- |
| ![Titan DeFi swap](.github/screenshots/swap.jpg) | ![Titan DeFi add liquidity](.github/screenshots/liquidity.jpg) |

## Overview

Titan DeFi is an experimental DeFi app on the Ethereum Sepolia testnet. It puts the main DeFi building blocks behind a single interface: token swaps and liquidity on Uniswap V4 pools, TITAN staking, liquid staking with governance voting power, a collateralized stablecoin, on-chain governance and a testnet faucet. The live app runs at [titan.pzza.works](https://titan.pzza.works).

The project is split into two repositories:

| Repository | Description |
| --- | --- |
| [titan-app](https://github.com/pzzaworks/titan-app) (this repo) | Next.js web app |
| [titan-contracts](https://github.com/pzzaworks/titan-contracts) | Solidity contracts (Foundry) |

## Features

- **Swap** - Trade TITAN, ETH and WETH through a TITAN/WETH Uniswap V4 pool, with slippage settings and price impact.
- **Liquidity** - Add and remove liquidity in the Uniswap V4 pool, manage positions and collect fees.
- **Earn** - Stake TITAN and earn TITAN rewards, with no lockup period.
- **sTITAN** - Deposit TITAN to mint sTITAN, a liquid staking token whose exchange rate grows with rewards and that carries governance voting power.
- **Borrow** - Deposit TITAN as collateral and borrow tUSD, the Titan stablecoin.
- **Governance** - Create proposals and vote with sTITAN.
- **Faucet** - Claim TITAN test tokens on Sepolia, once every 24 hours per address.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router) and React 19
- TypeScript
- Tailwind CSS 4, Radix UI primitives, Framer Motion
- [wagmi](https://wagmi.sh/) and [viem](https://viem.sh/) for chain access
- [Reown AppKit](https://reown.com/appkit) for wallet connection
- Uniswap V4 SDK, Universal Router SDK and SDK Core

Exact versions are pinned in [`package.json`](package.json).

## Requirements

- Node.js 22 (the version used by the [`Dockerfile`](Dockerfile))
- pnpm 9 (the repository ships a `pnpm-lock.yaml`)
- A Reown project ID from [cloud.reown.com](https://cloud.reown.com)
- A browser wallet with some Sepolia ETH for gas

## Getting started

```bash
git clone https://github.com/pzzaworks/titan-app.git
cd titan-app
pnpm install
cp .env.example .env.local   # then set NEXT_PUBLIC_REOWN_PROJECT_ID
pnpm dev
```

Open [http://localhost:3200](http://localhost:3200). Connect a wallet on Sepolia and start at the Faucet page to get TITAN test tokens for the other flows.

## Configuration

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_REOWN_PROJECT_ID` | Yes | Reown (WalletConnect) project ID used by the wallet modal. See [`.env.example`](.env.example). |

The analytics script is only loaded in production builds. The `/api/rybbit` proxy route reads optional `RYBBIT_ORIGIN_HOST`, `RYBBIT_PROXY_HOST` and `RYBBIT_PROXY_PORT` variables; they are not needed for local development.

## Contracts

The app is configured for Ethereum Sepolia (chain ID 11155111). Contract addresses live in [`src/config/index.ts`](src/config/index.ts):

| Contract | Address |
| --- | --- |
| TitanToken (TITAN) | [`0xC673006330aF18FEaa6eb5c190a9Be74865b0F34`](https://sepolia.etherscan.io/address/0xC673006330aF18FEaa6eb5c190a9Be74865b0F34) |
| Earn | [`0xa489c27280cE7a4beB9ff8B7dC8639026D2637F4`](https://sepolia.etherscan.io/address/0xa489c27280cE7a4beB9ff8B7dC8639026D2637F4) |
| StakedTitan (sTITAN) | [`0x474C0A029df67ee21FdE59759dB3AD80c49F3e27`](https://sepolia.etherscan.io/address/0x474C0A029df67ee21FdE59759dB3AD80c49F3e27) |
| Governor | [`0x79C8d515eC3Ffc85232feFDb4bfDfeA18833cf64`](https://sepolia.etherscan.io/address/0x79C8d515eC3Ffc85232feFDb4bfDfeA18833cf64) |
| Faucet | [`0x108Fff5d5a9B29545fed8B1b5106FDC55f9d3362`](https://sepolia.etherscan.io/address/0x108Fff5d5a9B29545fed8B1b5106FDC55f9d3362) |
| SwapRouter | [`0x806c2873Fad025B2da02dA5b70F6FC71645229c7`](https://sepolia.etherscan.io/address/0x806c2873Fad025B2da02dA5b70F6FC71645229c7) |
| LiquidityRouter | [`0x92BCC26C5b6f3124ab034fDC7D19bB9895061725`](https://sepolia.etherscan.io/address/0x92BCC26C5b6f3124ab034fDC7D19bB9895061725) |
| TitanUSD (tUSD) | [`0xF0aa02Ee7cE6971082b72c6800069b72521A1F26`](https://sepolia.etherscan.io/address/0xF0aa02Ee7cE6971082b72c6800069b72521A1F26) |
| Vault | [`0x77c7AEa612CBF37c4fEDdc8f21B56A3F267e065b`](https://sepolia.etherscan.io/address/0x77c7AEa612CBF37c4fEDdc8f21B56A3F267e065b) |

The same file also holds the Uniswap V4 PoolManager, PositionManager, Universal Router, Quoter, StateView, Permit2 and WETH addresses used on Sepolia. Contract sources are in [titan-contracts](https://github.com/pzzaworks/titan-contracts).

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server on port 3200 |
| `pnpm build` | Refresh the sitemap `lastmod` manifest, then build for production |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint |
| `pnpm lastmod` | Regenerate `src/lib/lastmod-manifest.json` for the sitemap |
| `pnpm indexnow` | Submit the live sitemap URLs of titan.pzza.works to IndexNow |

## Project structure

```text
src/
  app/          Routes (swap, liquidity, earn, stitan, borrow, governance, faucet), SEO and API routes
  components/   Page, feature and UI components
  config/       Chain, contract and token configuration
  hooks/        wagmi hooks for each protocol feature
  lib/          ABIs, formatting, wagmi setup and SEO helpers
scripts/        Sitemap lastmod and IndexNow scripts
```

## Deployment

The app builds as a Next.js standalone server. The [`Dockerfile`](Dockerfile) takes the Reown project ID as a build argument and serves on port 3000:

```bash
docker build --build-arg NEXT_PUBLIC_REOWN_PROJECT_ID=your_project_id -t titan-app .
docker run -p 3000:3000 titan-app
```

The image also includes `scripts/indexnow.mjs`, which the production deployment runs after each release to notify search engines.

## Community

- Questions and ideas: [GitHub Discussions](https://github.com/pzzaworks/titan-app/discussions)
- Bugs and feature requests: [GitHub Issues](https://github.com/pzzaworks/titan-app/issues)

## Contributing

Contributions are welcome. For larger changes, open an issue or a discussion first so the approach can be agreed on. Before opening a pull request, run `pnpm lint` and `pnpm build` and make sure both pass. Contract changes belong in [titan-contracts](https://github.com/pzzaworks/titan-contracts).

## Security

Titan DeFi is a testnet demo. The contracts have not been audited and should not be used with real funds. Please do not report security issues in public issues or discussions. Report them privately through [GitHub private vulnerability reporting](https://github.com/pzzaworks/titan-app/security/advisories/new) instead.

## License

Released under the [MIT License](LICENSE).
