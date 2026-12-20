import '../config/demo_config.dart';
import '../../shared/enums/app_enums.dart';

/// Centralized demo authentication service.
///
/// Validates username and password together against `.env.local` values
/// loaded through [DemoConfig]. Never trusts a dropdown selection alone.
class DemoAuthService {
  const DemoAuthService();

  UserRole? authenticate({
    required String username,
    required String password,
  }) {
    final normalizedUser = username.trim().toLowerCase();
    final trimmedPass = password;

    if (normalizedUser.isEmpty || trimmedPass.isEmpty) {
      return null;
    }

    if (normalizedUser == DemoConfig.buyerUsername.toLowerCase() &&
        trimmedPass == DemoConfig.buyerPassword) {
      return UserRole.buyer;
    }

    if (normalizedUser == DemoConfig.sellerUsername.toLowerCase() &&
        trimmedPass == DemoConfig.sellerPassword) {
      return UserRole.seller;
    }

    if (normalizedUser == DemoConfig.adminUsername.toLowerCase() &&
        trimmedPass == DemoConfig.adminPassword) {
      return UserRole.admin;
    }

    return null;
  }

  DemoCredentials credentialsForRole(UserRole role) {
    switch (role) {
      case UserRole.buyer:
        return DemoCredentials(
          username: DemoConfig.buyerUsername,
          password: DemoConfig.buyerPassword,
        );
      case UserRole.seller:
        return DemoCredentials(
          username: DemoConfig.sellerUsername,
          password: DemoConfig.sellerPassword,
        );
      case UserRole.admin:
        return DemoCredentials(
          username: DemoConfig.adminUsername,
          password: DemoConfig.adminPassword,
        );
    }
  }
}

class DemoCredentials {
  const DemoCredentials({
    required this.username,
    required this.password,
  });

  final String username;
  final String password;
}
