# BorderFlow AI

Autonomous cross-border supplier treasury and local FX payout agent built on Celo Mainnet for Rohan's Export Studio.

## What It Does
- Named User & Real Job: Helps Rohan's Export Studio convert USDT into local stablecoins (wBRL, cNGN, wARS, IDRX) and pay international suppliers in seconds.
- Track 1 - Stablecoin Corridors (Textile FX): Quotes and settles local stablecoin payouts across Celo Mainnet corridors (USDT -> wBRL / cNGN / wARS / IDRX).
- Track 4 - Altana Smart Agentic Wallets: Enforces non-custodial session key guardrails (USDT spend cap, contract allowlist, expiry timer, and 1-tx revoke).
- ERC-8004 & ERC-8021 Attribution: Registered on Celo Mainnet ERC-8004 Registry (ID #10252) with every transaction tagged (celo_9e5ba543f6d4).

## Quick Start
1. Run npm install
2. Create .env with PORT=3001, CELO_RPC_URL=https://forno.celo.org, ATTRIBUTION_TAG=celo_9e5ba543f6d4, AGENT_PRIVATE_KEY=0xYOUR_KEY
3. Run npm run dev and open http://localhost:5173