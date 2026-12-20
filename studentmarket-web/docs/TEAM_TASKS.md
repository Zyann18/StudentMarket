# Three-Developer Team Task Distribution

Recommended Git branches:
- `main`
- `develop`
- `feature/buyer`
- `feature/seller`
- `feature/admin-integration`

## Member 1: Buyer Module & Shared UI
- Design system (`globals.css`, `components/ui/`)
- Login interface (`src/app/login/`)
- Shared navigation and product cards (`components/shared/`, `components/products/`, `components/navigation/`)
- Buyer Dashboard, Explore, Product Detail, Seller Profile, Chat, Profile

## Member 2: Seller Module
- Seller Dashboard
- Product CRUD (`src/app/seller/products/`)
- Stock Management (`src/app/seller/stock/`)
- Order Management (`src/app/seller/orders/`)
- Store Profile Management (`src/app/seller/store/`)
- Seller Messages (`src/app/seller/messages/`)
- Seller Registration Form (`src/app/seller-registration/`)

## Member 3: Admin Module & System Integration
- Next.js foundation and `.env.local` setup
- Server-side `/api/demo-login` Route Handler
- Zustand stores & `localStorage` persistence (`src/stores/`)
- Demo role switcher & Reset Demo Data
- Admin Dashboard (Recharts), Seller Verification, User Management, Product Monitoring, Report Management
- Documentation and integration testing
