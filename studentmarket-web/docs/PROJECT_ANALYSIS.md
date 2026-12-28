# Project Analysis & Migration Report

Inspection of the existing Flutter project in `studentmarket/` and its migration mapping to the Next.js web prototype in `studentmarket-web/`.

No Flutter commands were executed, and the original `studentmarket/` directory was left intact as the design and functional reference.

## 1. Existing Flutter Project (`studentmarket/`)

The Flutter project contains a complete **frontend-only mockup architecture** with 64 Dart files under `studentmarket/lib/`, 1 unit test file under `studentmarket/test/unit/`, and 5 documentation files under `studentmarket/docs/`.

### Core & Infrastructure (`lib/core/`, `lib/providers/`, `lib/shared/`)
- `lib/core/constants/app_colors.dart`: StudentMarket orange brand tokens (`#F47721`, `#D95D13`, `#FFF0E5`, `#FFFFFF`, `#FFF8F3`, `#252525`, `#626262`/`#777777`, `#EEEEEE`, `#2E9B65`, `#D94A4A`).
- `lib/core/constants/app_constants.dart`: App name, tagline (`Your Campus, Your Marketplace.`), low-stock threshold (`5`), spacing/radii, and `SharedPreferences` keys.
- `lib/core/theme/app_theme.dart`: Material 3 light theme configured for `Poppins` (headings) and `Inter` (body/buttons).
- `lib/core/config/demo_config.dart` & `lib/core/services/demo_auth_service.dart`: Reads `.env.local` demo accounts via `flutter_dotenv` and validates username + password together.
- `lib/core/routing/app_router.dart`: `go_router` role-based route guards for `/buyer`, `/seller`, and `/admin`.
- `lib/core/responsive/breakpoints.dart` & `lib/shared/layouts/adaptive_role_scaffold.dart`: Mobile `NavigationBar`, tablet `NavigationRail`, and desktop sidebar + top bar.
- `lib/providers/app_providers.dart`: Riverpod state notifiers wrapping local in-memory repositories.

### Data & Mock Layer (`lib/data/`)
- **Models**: `user_model.dart`, `product_model.dart`, `store_model.dart`, `order_model.dart`, `chat_model.dart`, `review_model.dart`, `report_model.dart`.
- **Mock Datasets**: 9 users (3 demo accounts), 7 categories, 5 stores (4 approved, 1 pending), 20 products, 10 orders, 5 conversations, 15 messages, 10 reviews, 5 reports.
- **Repositories**: `auth_repository.dart`, `product_repository.dart`, `seller_repository.dart`, `order_repository.dart`, `chat_repository.dart`, `report_repository.dart`.

### Role Modules (`lib/features/`)
- **Auth & Demo**: `splash_screen.dart`, `onboarding_screen.dart`, `login_screen.dart`, `demo_role_switcher.dart`.
- **Buyer**: `buyer_shell.dart` (Home), `buyer_explore_view.dart`, `product_detail_screen.dart`, `seller_profile_screen.dart`, `buyer_chat_list_view.dart`, `chat_detail_screen.dart`, `buyer_profile_view.dart`, `seller_registration_screen.dart`.
- **Seller**: `seller_shell.dart`, `seller_dashboard_view.dart`, `seller_products_view.dart` (CRUD + stock), `seller_orders_view.dart`, `seller_messages_view.dart`, `seller_store_view.dart`.
- **Admin**: `admin_shell.dart`, `admin_dashboard_view.dart`, `admin_sellers_view.dart`, `admin_products_view.dart`, `admin_users_view.dart`, `admin_reports_view.dart`.

## 2. Reusable Assets Inspection (`studentmarket/assets/`)

Inspection revealed that the Flutter asset folders currently contain only placeholder files (no raster images or bundled `.ttf` font files):
- `assets/fonts/README.md` (306 bytes, notes expected `Poppins` and `Inter` families)
- `assets/icons/.gitkeep` (48 bytes)
- `assets/images/logo/.gitkeep` (55 bytes)
- `assets/images/onboarding/.gitkeep` (47 bytes)
- `assets/images/products/.gitkeep` (56 bytes)
- `assets/images/stores/.gitkeep` (54 bytes)

### Substitution Strategy in `studentmarket-web/`
- **Typography**: Loaded `Poppins` and `Inter` cleanly via `next/font/google` in `src/app/layout.tsx`.
- **Icons & Logo**: Replaced Material icons and logo placeholder with crisp `lucide-react` icons in `src/components/shared/brand-logo.tsx` and `src/components/products/product-card.tsx`.
- **Product & Store Visuals**: Built color-coded category fallback cards plus client-side `FileReader` image upload previews on Seller Products, Store Profile, and Seller Registration forms.

## 3. Feature Status: Implemented vs. Incomplete in Flutter Source

| Area | Flutter Source Status | Web Prototype (`studentmarket-web/`) |
|---|---|---|
| Demo Login & `.env.local` | Implemented client-side (`flutter_dotenv`) | Rebuilt **server-side** via `/api/demo-login` (no `NEXT_PUBLIC_` secrets) |
| Data Persistence | Session prefs in `SharedPreferences`; edits in-memory only | Upgraded to full **Zustand + `localStorage`** persistence with **Reset Demo Data** |
| Buyer Module | Home, Explore, Detail, Seller Profile, Chat, Reviews, Registration | Fully rebuilt with App Router routes + simulated auto-replies in Chat |
| Seller Module | Dashboard, Product CRUD/Stock, Orders, Messages, Store Profile | Fully rebuilt with dedicated `/seller/stock` and `/seller/registration` pages + image previews |
| Admin Module | Dashboard (cards only), Sellers, Products, Users, Reports | Fully rebuilt with **Recharts** visualizations (`BarChart` + `PieChart`) |
| Splash / Onboarding | Implemented (`splash_screen.dart`, `onboarding_screen.dart`) | Replaced on web by instant auth-aware redirect at `/` to `/login` or role dashboard |
| Automated Tests | 1 unit test file (`demo_auth_and_repositories_test.dart`) | Verified via `npm run lint` and `npm run build` (25/25 routes) |

## 4. Architecture Mapping (Flutter → Next.js Web)

| Flutter (`studentmarket/`) | Next.js (`studentmarket-web/`) |
|---|---|
| `lib/core/constants/app_colors.dart` & `app_theme.dart` | `src/app/globals.css` & `src/app/layout.tsx` |
| `lib/core/services/demo_auth_service.dart` | `src/app/api/demo-login/route.ts` |
| `lib/data/models/*.dart` & `app_enums.dart` | `src/types/index.ts` |
| `lib/data/mock/*.dart` | `src/data/*.ts` |
| `lib/data/repositories/*.dart` & `app_providers.dart` | `src/stores/*.ts` (Zustand + `persist`) |
| `lib/shared/layouts/adaptive_role_scaffold.dart` | `src/components/navigation/role-shell.tsx` |
| `lib/features/demo/role_switcher/` | `src/components/demo/demo-role-switcher.tsx` |
| `lib/features/auth/login/` | `src/app/login/page.tsx` |
| `lib/features/buyer/` | `src/app/buyer/{dashboard,explore,products/[id],sellers/[id],chat,profile}/` & `/seller-registration` |
| `lib/features/seller/` | `src/app/seller/{dashboard,products,stock,orders,messages,store,registration}/` |
| `lib/features/admin/` | `src/app/admin/{dashboard,sellers,products,users,reports}/` |
