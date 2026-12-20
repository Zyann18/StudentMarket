# Three-Person Team Task Distribution

All three members coordinate shared models, naming conventions, and repository interfaces before building dependent modules.

Recommended Git branches:
- `main`
- `develop`
- `feature/frontend`
- `feature/mock-data`
- `feature/integration`

## Member 1: Frontend and UI/UX
- Design system and brand tokens
- Splash screen, Onboarding, Login screen
- Buyer interface (Home, Explore, Product Detail, Seller Profile, Chat, Reviews, Profile)
- Seller interface (Dashboard, Products, Stock, Orders, Messages, Store)
- Admin interface (Dashboard, Sellers, Products, Users, Reports)
- Responsive layouts and reusable widgets

Main folders:
- `lib/features/`
- `lib/shared/`
- `lib/core/theme/`
- `assets/`

## Member 2: Mock Data and State Management
- Demo authentication service
- Environment configuration (`.env.local`, `.env.example`, `demo_config.dart`)
- Dummy users, stores, products, orders, chats, messages, reviews, reports
- Mock repositories
- Riverpod providers and state notifiers

Main folders:
- `lib/data/`
- `lib/providers/`
- `lib/core/config/`
- `lib/core/services/`

## Member 3: Application Integration and Testing
- Project architecture and routing (`go_router`)
- Role-based navigation guards
- Demo role switcher
- Seller verification workflow integration
- Responsive and functional testing
- Documentation and build preparation

Main folders:
- `lib/core/routing/`
- `lib/core/responsive/`
- `lib/features/demo/`
- `docs/`
- `test/`
