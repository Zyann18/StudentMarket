# Setup Guide (StudentMarket Mockup Mode)

## Prerequisites
- Flutter SDK (`>=3.3.0`) installed and available on `PATH`
- Optional: Chrome (for web preview), Android Emulator, or Windows Desktop toolchain

## Installation & Run
```bash
cd studentmarket
flutter pub get
flutter run -d chrome   # or your target device
```

## Environment Configuration
`.env.local` is already created in `studentmarket/` and listed in `.gitignore`.
To recreate it from the template:
```bash
cp .env.example .env.local
```

Demo accounts configured in `.env.local`:
- **Buyer**: `buyer@studentmarket.test` / `Buyer123!`
- **Seller**: `seller@studentmarket.test` / `Seller123!`
- **Admin**: `admin@studentmarket.test` / `Admin123!`

> Note: Values bundled into a Flutter client asset are not secret. Never put real credentials or API keys in `.env.local`.

## Optional Local Fonts
If you want bundled offline font files instead of platform fallback, place `.ttf` files in `assets/fonts/` and register them under `fonts:` in `pubspec.yaml`:
- `Poppins` (SemiBold 600)
- `Inter` (Regular 400, Medium 500)

## Running Tests
```bash
flutter analyze
flutter test
```

## Responsive Testing Checklist
Verify layouts with no overflow or inaccessible navigation at:
- 320px
- 360px
- 390px
- 768px
- 1024px
- 1366px
- 1920px
