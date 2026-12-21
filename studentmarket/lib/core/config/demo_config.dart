import 'package:flutter_dotenv/flutter_dotenv.dart';

/// Centralized reader for `.env.local` demonstration settings.
///
/// NOTE: Values bundled into a Flutter client are NOT secret.
/// Never store real production credentials or API keys here.
class DemoConfig {
  DemoConfig._();

  static String get appEnv => _read('APP_ENV', 'mockup');
  static bool get isDemoMode => _read('DEMO_MODE', 'true').toLowerCase() == 'true';

  static String get buyerUsername => _read('DEMO_BUYER_USERNAME', '');
  static String get buyerPassword => _read('DEMO_BUYER_PASSWORD', '');

  static String get sellerUsername => _read('DEMO_SELLER_USERNAME', '');
  static String get sellerPassword => _read('DEMO_SELLER_PASSWORD', '');

  static String get adminUsername => _read('DEMO_ADMIN_USERNAME', '');
  static String get adminPassword => _read('DEMO_ADMIN_PASSWORD', '');

  static bool get isConfigured =>
      buyerUsername.isNotEmpty &&
      buyerPassword.isNotEmpty &&
      sellerUsername.isNotEmpty &&
      sellerPassword.isNotEmpty &&
      adminUsername.isNotEmpty &&
      adminPassword.isNotEmpty;

  static String _read(String key, String fallback) {
    if (!dotenv.isInitialized) return fallback;
    return dotenv.env[key]?.trim() ?? fallback;
  }
}
