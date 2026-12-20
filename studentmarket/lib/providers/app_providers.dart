import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../core/constants/app_constants.dart';
import '../core/services/demo_auth_service.dart';
import '../data/models/chat_model.dart';
import '../data/models/order_model.dart';
import '../data/models/product_model.dart';
import '../data/models/report_model.dart';
import '../data/models/review_model.dart';
import '../data/models/store_model.dart';
import '../data/models/user_model.dart';
import '../data/repositories/auth_repository.dart';
import '../data/repositories/chat_repository.dart';
import '../data/repositories/order_repository.dart';
import '../data/repositories/product_repository.dart';
import '../data/repositories/report_repository.dart';
import '../data/repositories/seller_repository.dart';
import '../shared/enums/app_enums.dart';

// Core infrastructure providers
final sharedPreferencesProvider = Provider<SharedPreferences>((ref) {
  throw UnimplementedError('sharedPreferencesProvider must be overridden in main.dart');
});

final demoAuthServiceProvider = Provider<DemoAuthService>((ref) {
  return const DemoAuthService();
});

// Repository providers
final authRepositoryProvider = Provider<AuthRepository>((ref) {
  return AuthRepository(ref.read(demoAuthServiceProvider));
});

final productRepositoryProvider = Provider<ProductRepository>((ref) {
  return ProductRepository();
});

final sellerRepositoryProvider = Provider<SellerRepository>((ref) {
  return SellerRepository();
});

final orderRepositoryProvider = Provider<OrderRepository>((ref) {
  return OrderRepository();
});

final chatRepositoryProvider = Provider<ChatRepository>((ref) {
  return ChatRepository();
});

final reportRepositoryProvider = Provider<ReportRepository>((ref) {
  return ReportRepository();
});

// Auth State
class AuthState {
  const AuthState({
    this.user,
    this.activeRole,
    this.onboardingDone = false,
    this.rememberMe = true,
    this.lastAttemptedUsername = '',
    this.errorMessage,
  });

  final UserModel? user;
  final UserRole? activeRole;
  final bool onboardingDone;
  final bool rememberMe;
  final String lastAttemptedUsername;
  final String? errorMessage;

  bool get isAuthenticated => user != null && activeRole != null;

  AuthState copyWith({
    UserModel? user,
    bool clearUser = false,
    UserRole? activeRole,
    bool clearRole = false,
    bool? onboardingDone,
    bool? rememberMe,
    String? lastAttemptedUsername,
    String? errorMessage,
    bool clearError = false,
  }) {
    return AuthState(
      user: clearUser ? null : (user ?? this.user),
      activeRole: clearRole ? null : (activeRole ?? this.activeRole),
      onboardingDone: onboardingDone ?? this.onboardingDone,
      rememberMe: rememberMe ?? this.rememberMe,
      lastAttemptedUsername:
          lastAttemptedUsername ?? this.lastAttemptedUsername,
      errorMessage: clearError ? null : (errorMessage ?? this.errorMessage),
    );
  }
}

class AuthNotifier extends StateNotifier<AuthState> {
  AuthNotifier(this._repo, this._prefs) : super(_initialState(_repo, _prefs));

  final AuthRepository _repo;
  final SharedPreferences _prefs;

  static AuthState _initialState(AuthRepository repo, SharedPreferences prefs) {
    final onboardingDone = prefs.getBool(AppConstants.prefOnboardingDone) ?? false;
    final rememberMe = prefs.getBool(AppConstants.prefRememberMe) ?? true;
    final savedRoleName = prefs.getString(AppConstants.prefSessionRole);
    final savedEmail = prefs.getString(AppConstants.prefSessionEmail) ?? '';

    if (rememberMe && savedRoleName != null) {
      final matching = UserRole.values.where((r) => r.name == savedRoleName);
      if (matching.isNotEmpty) {
        final role = matching.first;
        final user = repo.getDemoAccountForRole(role);
        return AuthState(
          user: user,
          activeRole: role,
          onboardingDone: onboardingDone,
          rememberMe: rememberMe,
          lastAttemptedUsername: savedEmail.isNotEmpty ? savedEmail : user.email,
        );
      }
    }

    return AuthState(
      onboardingDone: onboardingDone,
      rememberMe: rememberMe,
      lastAttemptedUsername: savedEmail,
    );
  }

  Future<void> completeOnboarding() async {
    await _prefs.setBool(AppConstants.prefOnboardingDone, true);
    state = state.copyWith(onboardingDone: true);
  }

  Future<bool> login({
    required String username,
    required String password,
    required bool rememberMe,
  }) async {
    final normalizedUser = username.trim();
    final matchedRole = _repo.validateCredentials(normalizedUser, password);

    if (matchedRole == null) {
      state = state.copyWith(
        lastAttemptedUsername: normalizedUser,
        rememberMe: rememberMe,
        errorMessage:
            'Invalid username or password. Select a demo role or check .env.local credentials.',
      );
      return false;
    }

    final user = _repo.getDemoAccountForRole(matchedRole);
    if (user.status == AccountStatus.suspended) {
      state = state.copyWith(
        lastAttemptedUsername: normalizedUser,
        errorMessage: 'This demo account is currently suspended.',
      );
      return false;
    }

    await _prefs.setBool(AppConstants.prefRememberMe, rememberMe);
    if (rememberMe) {
      await _prefs.setString(AppConstants.prefSessionRole, matchedRole.name);
      await _prefs.setString(AppConstants.prefSessionEmail, user.email);
    } else {
      await _prefs.remove(AppConstants.prefSessionRole);
      await _prefs.remove(AppConstants.prefSessionEmail);
    }

    state = state.copyWith(
      user: user,
      activeRole: matchedRole,
      rememberMe: rememberMe,
      lastAttemptedUsername: user.email,
      clearError: true,
    );
    return true;
  }

  /// Demonstration-only role switch that replaces the active local mock session.
  Future<void> switchDemoRole(UserRole targetRole) async {
    final user = _repo.getDemoAccountForRole(targetRole);
    if (state.rememberMe) {
      await _prefs.setString(AppConstants.prefSessionRole, targetRole.name);
      await _prefs.setString(AppConstants.prefSessionEmail, user.email);
    }
    state = state.copyWith(
      user: user,
      activeRole: targetRole,
      lastAttemptedUsername: user.email,
      clearError: true,
    );
  }

  void openApprovedSellerDashboard() {
    if (state.user == null) return;
    state = state.copyWith(activeRole: UserRole.seller, clearError: true);
  }

  void clearError() {
    state = state.copyWith(clearError: true);
  }

  Future<void> logout() async {
    await _prefs.remove(AppConstants.prefSessionRole);
    state = state.copyWith(
      clearUser: true,
      clearRole: true,
      clearError: true,
    );
  }
}

final authProvider = StateNotifierProvider<AuthNotifier, AuthState>((ref) {
  return AuthNotifier(
    ref.read(authRepositoryProvider),
    ref.read(sharedPreferencesProvider),
  );
});

// Users list (Admin management)
class UsersNotifier extends StateNotifier<List<UserModel>> {
  UsersNotifier(this._repo) : super(_repo.getAllUsers());

  final AuthRepository _repo;

  void toggleSuspension(String userId) {
    final current = state.firstWhere((u) => u.id == userId);
    final next = current.status == AccountStatus.active
        ? AccountStatus.suspended
        : AccountStatus.active;
    _repo.updateAccountStatus(userId, next);
    state = _repo.getAllUsers();
  }

  void assignStoreToUser(String userId, String storeId, {UserRole? role}) {
    _repo.assignStore(userId, storeId, role: role);
    state = _repo.getAllUsers();
  }
}

final usersProvider = StateNotifierProvider<UsersNotifier, List<UserModel>>((ref) {
  return UsersNotifier(ref.read(authRepositoryProvider));
});

// Categories
final categoriesProvider = Provider<List<CategoryModel>>((ref) {
  return ref.read(productRepositoryProvider).getCategories();
});

// Products
class ProductsNotifier extends StateNotifier<List<ProductModel>> {
  ProductsNotifier(this._repo) : super(_repo.getAllProducts());

  final ProductRepository _repo;

  void addProduct(ProductModel product) {
    _repo.addProduct(product);
    state = _repo.getAllProducts();
  }

  void updateProduct(ProductModel product) {
    _repo.updateProduct(product);
    state = _repo.getAllProducts();
  }

  void deleteProduct(String productId) {
    _repo.deleteProduct(productId);
    state = _repo.getAllProducts();
  }

  void updateStock(String productId, int newStock) {
    _repo.updateStock(productId, newStock);
    state = _repo.getAllProducts();
  }

  void refresh() {
    state = _repo.getAllProducts();
  }
}

final productsProvider =
    StateNotifierProvider<ProductsNotifier, List<ProductModel>>((ref) {
  return ProductsNotifier(ref.read(productRepositoryProvider));
});

// Reviews
class ReviewsNotifier extends StateNotifier<List<ReviewModel>> {
  ReviewsNotifier(this._repo, this._productsNotifier)
      : super(_repo.getAllReviews());

  final ProductRepository _repo;
  final ProductsNotifier _productsNotifier;

  void addReview({
    required String productId,
    required String userId,
    required String userName,
    required int rating,
    required String comment,
  }) {
    final review = ReviewModel(
      id: 'rev_${DateTime.now().microsecondsSinceEpoch}',
      productId: productId,
      userId: userId,
      userName: userName,
      rating: rating.clamp(1, 5),
      comment: comment.trim(),
      createdAt: DateTime.now(),
    );
    _repo.addReview(review);
    state = _repo.getAllReviews();
    _productsNotifier.refresh();
  }
}

final reviewsProvider =
    StateNotifierProvider<ReviewsNotifier, List<ReviewModel>>((ref) {
  return ReviewsNotifier(
    ref.read(productRepositoryProvider),
    ref.read(productsProvider.notifier),
  );
});

// Stores & Seller Applications
class StoresNotifier extends StateNotifier<List<StoreModel>> {
  StoresNotifier(this._repo, this._usersNotifier) : super(_repo.getAllStores());

  final SellerRepository _repo;
  final UsersNotifier _usersNotifier;

  StoreModel submitApplication(StoreModel store) {
    final saved = _repo.submitApplication(store);
    _usersNotifier.assignStoreToUser(store.ownerUserId, store.id);
    state = _repo.getAllStores();
    return saved;
  }

  void updateStore(StoreModel store) {
    _repo.updateStore(store);
    state = _repo.getAllStores();
  }

  void approveStore(String storeId) {
    final updated = _repo.verifyStore(
      storeId: storeId,
      status: VerificationStatus.approved,
    );
    _usersNotifier.assignStoreToUser(
      updated.ownerUserId,
      updated.id,
      role: UserRole.seller,
    );
    state = _repo.getAllStores();
  }

  void rejectStore(String storeId, String reason) {
    _repo.verifyStore(
      storeId: storeId,
      status: VerificationStatus.rejected,
      rejectionReason: reason.trim(),
    );
    state = _repo.getAllStores();
  }
}

final storesProvider =
    StateNotifierProvider<StoresNotifier, List<StoreModel>>((ref) {
  return StoresNotifier(
    ref.read(sellerRepositoryProvider),
    ref.read(usersProvider.notifier),
  );
});

// Orders
class OrdersNotifier extends StateNotifier<List<OrderModel>> {
  OrdersNotifier(this._repo) : super(_repo.getAllOrders());

  final OrderRepository _repo;

  void addOrder(OrderModel order) {
    _repo.addOrder(order);
    state = _repo.getAllOrders();
  }

  void updateStatus(String orderId, OrderStatus status) {
    _repo.updateOrderStatus(orderId, status);
    state = _repo.getAllOrders();
  }
}

final ordersProvider =
    StateNotifierProvider<OrdersNotifier, List<OrderModel>>((ref) {
  return OrdersNotifier(ref.read(orderRepositoryProvider));
});

// Chats & Messages
class ChatState {
  const ChatState({
    required this.conversations,
    required this.messages,
  });

  final List<ConversationModel> conversations;
  final List<ChatMessageModel> messages;

  List<ChatMessageModel> messagesFor(String conversationId) {
    return messages
        .where((m) => m.conversationId == conversationId)
        .toList()
      ..sort((a, b) => a.sentAt.compareTo(b.sentAt));
  }
}

class ChatNotifier extends StateNotifier<ChatState> {
  ChatNotifier(this._repo)
      : super(
          ChatState(
            conversations: _repo.getAllConversations(),
            messages: _repo.getAllMessages(),
          ),
        );

  final ChatRepository _repo;

  ConversationModel ensureConversation({
    required String buyerUserId,
    required String buyerName,
    required String storeId,
    required String storeName,
    required String productName,
  }) {
    final conv = _repo.ensureConversation(
      buyerUserId: buyerUserId,
      buyerName: buyerName,
      storeId: storeId,
      storeName: storeName,
      productName: productName,
    );
    state = ChatState(
      conversations: _repo.getAllConversations(),
      messages: _repo.getAllMessages(),
    );
    return conv;
  }

  void sendMessage({
    required String conversationId,
    required String senderUserId,
    required String senderName,
    required String text,
    required bool isFromBuyer,
  }) {
    if (text.trim().isEmpty) return;
    _repo.sendMessage(
      conversationId: conversationId,
      senderUserId: senderUserId,
      senderName: senderName,
      text: text,
      isFromBuyer: isFromBuyer,
    );
    state = ChatState(
      conversations: _repo.getAllConversations(),
      messages: _repo.getAllMessages(),
    );
  }

  void markRead(String conversationId) {
    _repo.markRead(conversationId);
    state = ChatState(
      conversations: _repo.getAllConversations(),
      messages: _repo.getAllMessages(),
    );
  }
}

final chatProvider = StateNotifierProvider<ChatNotifier, ChatState>((ref) {
  return ChatNotifier(ref.read(chatRepositoryProvider));
});

// Reports
class ReportsNotifier extends StateNotifier<List<ReportModel>> {
  ReportsNotifier(this._repo) : super(_repo.getAllReports());

  final ReportRepository _repo;

  void addReport(ReportModel report) {
    _repo.addReport(report);
    state = _repo.getAllReports();
  }

  void updateReport({
    required String reportId,
    required ReportStatus status,
    String? adminNotes,
  }) {
    _repo.updateReport(
      reportId: reportId,
      status: status,
      adminNotes: adminNotes,
    );
    state = _repo.getAllReports();
  }
}

final reportsProvider =
    StateNotifierProvider<ReportsNotifier, List<ReportModel>>((ref) {
  return ReportsNotifier(ref.read(reportRepositoryProvider));
});

// Active seller store resolved cleanly for both demo Seller and newly approved Buyer
final activeSellerStoreProvider = Provider<StoreModel?>((ref) {
  final auth = ref.watch(authProvider);
  final stores = ref.watch(storesProvider);
  final user = auth.user;
  if (user == null) return null;

  for (final store in stores) {
    if (store.ownerUserId == user.id) return store;
  }
  // Fallback to default approved demo store when switching role to Seller.
  if (auth.activeRole == UserRole.seller) {
    for (final store in stores) {
      if (store.id == 'store_kopi_kantin') return store;
    }
  }
  return null;
});
