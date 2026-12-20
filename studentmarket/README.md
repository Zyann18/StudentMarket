# StudentMarket (Mockup Mode)

**Your Campus, Your Marketplace.**

StudentMarket is a frontend-only, responsive university marketplace mockup built with **Flutter**, **Dart**, **Material 3**, **Riverpod**, **GoRouter**, **flutter_dotenv**, and **SharedPreferences**.

No backend, REST API, or cloud database is required. All data and workflows run locally using predefined mock repositories.

## Features by Role
- **Buyer**: Home dashboard, Explore with search/category/price/availability/sort filters, Product Detail with gallery & reviews, Seller Profile, local Chat, and Seller Registration application.
- **Seller**: Dashboard with live stock/order metrics, Product CRUD, Stock management (prevents negative stock), Order workflow, Buyer Messages, and Store Profile editor.
- **Admin**: Dashboard with calculated metrics, Seller verification (Approve / Reject with reason + mock document previews), Product monitoring & removal, User management with simulated suspension, and Report handling.
- **Demo Mode**: Role selector dropdown on Login Screen (`Login as`) backed by `.env.local`, plus a clearly labeled **Switch Demo Role** menu inside the app.

## Documentation
- [Application Flow](docs/APPLICATION_FLOW.md)
- [Use Case Summary](docs/USE_CASE.md)
- [Mock Data & Persistence](docs/MOCK_DATA.md)
- [Three-Person Team Tasks](docs/TEAM_TASKS.md)
- [Setup Guide](docs/SETUP_GUIDE.md)
