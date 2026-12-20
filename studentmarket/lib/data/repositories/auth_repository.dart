import '../../core/services/demo_auth_service.dart';
import '../../shared/enums/app_enums.dart';
import '../mock/mock_users.dart';
import '../models/user_model.dart';

class AuthRepository {
  AuthRepository(this._demoAuthService) : _users = List.of(mockUsers);

  final DemoAuthService _demoAuthService;
  final List<UserModel> _users;

  UserRole? validateCredentials(String username, String password) {
    return _demoAuthService.authenticate(username: username, password: password);
  }

  DemoCredentials credentialsForRole(UserRole role) {
    return _demoAuthService.credentialsForRole(role);
  }

  List<UserModel> getAllUsers() => List.unmodifiable(_users);

  UserModel getDemoAccountForRole(UserRole role) {
    switch (role) {
      case UserRole.buyer:
        return _users.firstWhere((u) => u.id == 'usr_buyer_demo');
      case UserRole.seller:
        return _users.firstWhere((u) => u.id == 'usr_seller_demo');
      case UserRole.admin:
        return _users.firstWhere((u) => u.id == 'usr_admin_demo');
    }
  }

  UserModel? findByEmail(String email) {
    final normalized = email.trim().toLowerCase();
    for (final user in _users) {
      if (user.email.toLowerCase() == normalized) return user;
    }
    return null;
  }

  UserModel updateAccountStatus(String userId, AccountStatus status) {
    final index = _users.indexWhere((u) => u.id == userId);
    if (index == -1) throw StateError('User not found: $userId');
    final updated = _users[index].copyWith(status: status);
    _users[index] = updated;
    return updated;
  }

  UserModel assignStore(String userId, String storeId, {UserRole? role}) {
    final index = _users.indexWhere((u) => u.id == userId);
    if (index == -1) throw StateError('User not found: $userId');
    final updated = _users[index].copyWith(
      storeId: storeId,
      role: role ?? _users[index].role,
    );
    _users[index] = updated;
    return updated;
  }
}
