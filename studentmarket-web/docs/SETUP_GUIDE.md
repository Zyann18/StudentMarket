# Setup Guide (StudentMarket Web Prototype)

## Prerequisites
- Node.js 20+ (tested with Node 24)
- npm 10+

## Install & Run
```bash
cd studentmarket-web
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Configuration
`.env.local` is already created in `studentmarket-web/` and excluded from Git.
To create it from scratch:
```bash
cp .env.example .env.local
```

Demo accounts:
- **Buyer**: `buyer@studentmarket.local` / `Buyer123!`
- **Seller**: `seller@studentmarket.local` / `Seller123!`
- **Admin**: `admin@studentmarket.local` / `Admin123!`

> Important: Demo login is validated server-side inside `/api/demo-login` using non-`NEXT_PUBLIC_` environment variables. This prototype flow is for academic demonstrations only and is not production authentication.

## Build & Lint
```bash
npm run lint
npm run build
npm start
```
