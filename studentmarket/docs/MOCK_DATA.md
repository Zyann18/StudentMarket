# Mock Data & Persistence Overview

All data is defined locally in `lib/data/mock/` using stable, deterministic seed records with Indonesian student names, study programs, and Indonesian Rupiah (Rp) pricing.

## Seed Counts
- **Users (`mock_users.dart`)**: 9 users (including 3 primary demo accounts matching `.env.local`)
- **Categories (`mock_categories.dart`)**: 7 categories
- **Stores (`mock_stores.dart`)**: 5 stores (4 Approved, 1 Pending verification)
- **Products (`mock_products.dart`)**: 20 products across all 7 categories
- **Orders (`mock_orders.dart`)**: 10 orders across Pending, Accepted, Processing, Ready for Pickup, Completed, Cancelled
- **Conversations (`mock_chats.dart`)**: 5 conversations
- **Messages (`mock_messages.dart`)**: 15 messages
- **Reviews (`mock_reviews.dart`)**: 10 product reviews
- **Reports (`mock_reports.dart`)**: 5 reports across Pending, Under Review, Resolved, Rejected

## Persistence Boundary
- **Persisted via `SharedPreferences`**:
  - Onboarding completion (`sm_onboarding_done`)
  - Remember me toggle (`sm_remember_me`)
  - Active demo role (`sm_session_role`)
  - Last attempted demo email (`sm_session_email`)
- **Temporary in-memory state (resets on full app restart)**:
  - Added, edited, or deleted products and stock updates
  - Submitted orders and order status changes
  - Chat messages and read status
  - Product reviews and recalculated ratings
  - Seller applications and verification updates
  - User suspension toggles and report updates
