# 🔥 EmberDEX — Decentralized Exchange

A modern, production-style DEX web application inspired by Uniswap, featuring a stunning dark UI with crimson neon aesthetics and Three.js animated backgrounds.

## Architecture

```
ember-dex/
├── contracts/          # Solidity smart contracts
│   ├── EmberToken.sol  # ERC20 token implementation
│   ├── EmberPool.sol   # AMM pool (x * y = k)
│   └── LPToken.sol     # Liquidity provider token
├── scripts/            # Hardhat deployment scripts
├── test/               # Contract tests
├── backend/            # Node.js + Express API server
│   └── src/
│       ├── routes/     # API route handlers
│       └── index.ts    # Server entry point
└── frontend/           # Next.js 14 application
    └── src/
        ├── app/        # App Router pages
        ├── components/ # React components
        ├── hooks/      # Custom Web3 hooks
        ├── context/    # Providers (Wagmi, RainbowKit)
        ├── services/   # API client
        └── utils/      # Helpers, ABIs, constants
```

## Tech Stack

| Layer      | Technology                                    |
|------------|-----------------------------------------------|
| Frontend   | Next.js 14, React 18, TypeScript              |
| Styling    | TailwindCSS, Framer Motion, Three.js          |
| Web3       | Wagmi v2, Viem v2, RainbowKit                 |
| Contracts  | Solidity 0.8.19, OpenZeppelin 5.x             |
| Tooling    | Hardhat, Ethers.js                             |
| Backend    | Node.js, Express, TypeScript                  |

## Quick Start

### 1. Install Dependencies

```bash
# Root (contracts)
npm install

# Backend
cd backend && npm install

# Frontend
cd frontend && npm install
```

### 2. Start Local Blockchain

```bash
npx hardhat node
```

### 3. Deploy Contracts

```bash
npx hardhat run scripts/deploy.ts --network localhost
```

### 4. Start Backend

```bash
cd backend && npm run dev
```

### 5. Start Frontend

```bash
cd frontend && npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and connect MetaMask to `localhost:8545` (Chain ID: 31337).

## Smart Contracts

### EmberPool AMM

- **Constant Product Formula**: `x * y = k`
- **Swap Fee**: 0.3% (goes to LPs)
- **Functions**: `addLiquidity()`, `removeLiquidity()`, `swap()`, `getAmountOut()`, `getPrice()`

### Sample Tokens

- **EMBER** (🔥) — 1,000,000 total supply
- **BLAZE** (⚡) — 1,000,000 total supply

## Features

- Wallet connection via RainbowKit (MetaMask + WalletConnect)
- Token swap with live exchange rates and slippage settings
- Add/remove liquidity with LP share calculation
- Dashboard with TVL, volume, fees, and transaction history
- Pool details with reserve displays
- Three.js animated background with floating ember particles
- Glassmorphism UI with crimson neon glow effects
- Fully responsive (desktop + mobile)
- Toast notifications for transaction feedback
- Loading skeletons for async states

## Deployment to Sepolia

1. Copy `.env.example` to `.env` and fill in your keys
2. Run `npx hardhat run scripts/deploy.ts --network sepolia`
3. Update contract addresses in `frontend/src/utils/contracts.ts`

## License

MIT
