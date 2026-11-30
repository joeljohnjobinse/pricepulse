# PricePulse Frontend

Modern retail pricing and sales analytics web application built with **Next.js 15**, **React 19**, **TypeScript**, and **Tailwind CSS**.

## Features

- **POS & Billing**: Interactive Point-of-Sale terminal with multi-item carts, discounts, tax calculations, and printable receipts.
- **Product & Inventory Management**: Live catalog management with automatic stock deductions upon checkout and low-stock reorder alerts.
- **Pricing & Competitors**: Real-time competitor price tracking (indexed vs simulated market data) and interactive price edit modal with margin protection.
- **Dual Operating Modes**:
  - **Demo Mode**: Fully functional client-side experience persisting state to `localStorage`.
  - **AWS Cloud Mode**: Integrates with AWS API Gateway / S3 data lake endpoints for live enterprise sync.
- **Resilient Data Loading**: Independent fetching of `/products` and `/transactions` — if transactions endpoint is unavailable, the product catalog still renders seamlessly with fallback seed data.

## Project Structure

```
Frontend/
├── app/
│   ├── globals.css          # Design system & styles
│   ├── layout.tsx           # Root metadata & layout
│   └── page.tsx             # Main interactive application
├── src/
│   ├── components/
│   │   ├── MetricCard.tsx   # Reusable metrics, badges & buttons
│   │   ├── PriceModal.tsx   # Manual price review & editing modal
│   │   ├── ReceiptModal.tsx # Checkout receipt modal
│   │   └── TransactionTable.tsx # Transaction history table
│   ├── lib/
│   │   ├── formatters.ts    # Currency & class helper utilities
│   │   └── seed-data.ts     # Initial demo products and transactions
│   └── types/
│       └── index.ts         # TypeScript definitions
├── next.config.ts           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript compiler configuration
```

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment (Optional for AWS Cloud Mode)
```bash
cp .env.example .env.local
```
Set `NEXT_PUBLIC_API_BASE_URL` to your deployed API Gateway endpoint URL (e.g. `https://xxxxxx.execute-api.us-east-1.amazonaws.com`).

### 3. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Typecheck & Build
```bash
npm run typecheck
npm run build
```
