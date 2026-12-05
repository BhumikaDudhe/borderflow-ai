# BorderFlow AI

**Autonomous Cross-Border Supplier Treasury & Local FX Payout Agent on Celo Mainnet**

- **Live Demo:** https://borderflow-ai-17vl.vercel.app/
- **Named User:** Rohan's Export Studio (Nagpur -> Sao Paulo, Lagos, Buenos Aires & Jakarta)
- **Agent Wallet (Celo Mainnet):** `0xc125CfD5E5D26Bcf4A077d1D4d4624a230B17485`
- **ERC-8004 Identity ID:** `#10252` (`0x8004A169FB4a3325136EB29fA0ceB6D2e539a432`)
- **ERC-8021 Attribution Tag:** `celo_9e5ba543f6d4`

---

## Why BorderFlow AI?

Mid-sized exporters like **Rohan's Export Studio** lose up to **4.2% + $35 per wire** and wait **3–5 business days** when settling overseas suppliers in emerging markets. BorderFlow AI replaces legacy SWIFT wires with an autonomous, policy-bounded treasury agent on **Celo Mainnet** that converts `USDT` into local stablecoins (`wBRL`, `cNGN`, `wARS`, `IDRX`) in seconds at **1 bps (0.01%)** FX spread.

---

## Hackathon Track Integrations

### 1. Track 1 — Stablecoin Corridors (Textile FX)
- Quotes and settles local currency stablecoin corridors (`USDT -> wBRL`, `cNGN`, `wARS`, `IDRX`) directly on Celo Mainnet.
- Includes an interactive **SWIFT vs. BorderFlow FX Savings Calculator** and a **$0.002 USDT x402** pay-per-request invoice compliance check.

### 2. Track 4 — Smart Agentic Wallets (Altana)
- Enforces non-custodial session key guardrails before any treasury movement:
  - **Strict USDT Spend Cap** (e.g., `$0.05 USDT` ceiling)
  - **Contract Allowlist** (restricted to Celo `USDT` and Textile FX Reactor contracts)
  - **Time-Bounded Expiry Window**
  - **One-Transaction Emergency Revoke**

### 3. On-Chain Identity & Attribution (ERC-8004 & ERC-8021)
- Registered on the Celo Mainnet ERC-8004 Identity Registry under portable **Agent ID `#10252`**.
- Every transaction appends ERC-8021 builder attribution tag **`celo_9e5ba543f6d4`** and streams live receipts to the **On-Chain Audit Ledger** via Celo RPC and Blockscout.

---

## Quick Start (Local Full-Stack Execution)

1. Install dependencies:
   ```bash
   npm install