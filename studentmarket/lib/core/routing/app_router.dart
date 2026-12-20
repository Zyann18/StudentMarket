import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../features/admin/admin_shell.dart';
import '../../features/auth/login/login_screen.dart';
import '../../features/auth/onboarding/onboarding_screen.dart';
import '../../features/auth/splash/splash_screen.dart';
import '../../features/buyer/buyer_shell.dart';
import '../../features/buyer/chat/chat_detail_screen.dart';
import '../../features/buyer/products/product_detail_screen.dart';
import '../../features/buyer/seller_profile/seller_profile_screen.dart';
import '../../features/buyer/seller_registration/seller_registration_screen.dart';
import '../../features/seller/seller_shell.dart';
import '../../providers/app_providers.dart';
import '../../shared/enums/app_enums.dart';

class RouterNotifier extends ChangeNotifier {
  RouterNotifier(this._ref) {
    _ref.listen<AuthState>(authProvider, (_, __) => notifyListeners());
  }

  final Ref _ref;

  String? redirect(BuildContext context, GoRouterState state) {
    final auth = _ref.read(authProvider);
    final loc = state.matchedLocation;

    if (loc == '/splash') return null;

    if (!auth.isAuthenticated) {
      if (loc == '/onboarding' || loc == '/login') return null;
      return auth.onboardingDone ? '/login' : '/onboarding';
    }

    final role = auth.activeRole!;
    if (loc == '/login' || loc == '/onboarding' || loc == '/') {
      return role.homeRoute;
    }

    if (loc.startsWith('/admin') && role != UserRole.admin) {
      return role.homeRoute;
    }
    if (loc.startsWith('/seller') && role != UserRole.seller) {
      return role.homeRoute;
    }
    if (loc.startsWith('/buyer') && role != UserRole.buyer) {
      return role.homeRoute;
    }

    return null;
  }
}

final routerProvider = Provider<GoRouter>((ref) {
  final notifier = RouterNotifier(ref);

  return GoRouter(
    initialLocation: '/splash',
    refreshListenable: notifier,
    redirect: notifier.redirect,
    routes: [
      GoRoute(
        path: '/splash',
        builder: (context, state) => const SplashScreen(),
      ),
      GoRoute(
        path: '/onboarding',
        builder: (context, state) => const OnboardingScreen(),
      ),
      GoRoute(
        path: '/login',
        builder: (context, state) => const LoginScreen(),
      ),
      GoRoute(
        path: '/buyer',
        builder: (context, state) {
          final tab = int.tryParse(state.uri.queryParameters['tab'] ?? '') ?? 0;
          return BuyerShell(initialTab: tab);
        },
        routes: [
          GoRoute(
            path: 'product/:id',
            builder: (context, state) => ProductDetailScreen(
              productId: state.pathParameters['id']!,
            ),
          ),
          GoRoute(
            path: 'store/:id',
            builder: (context, state) => SellerProfileScreen(
              storeId: state.pathParameters['id']!,
            ),
          ),
          GoRoute(
            path: 'chat/:id',
            builder: (context, state) => ChatDetailScreen(
              conversationId: state.pathParameters['id']!,
              asBuyer: true,
            ),
          ),
          GoRoute(
            path: 'become-seller',
            builder: (context, state) => const SellerRegistrationScreen(),
          ),
        ],
      ),
      GoRoute(
        path: '/seller',
        builder: (context, state) {
          final tab = int.tryParse(state.uri.queryParameters['tab'] ?? '') ?? 0;
          return SellerShell(initialTab: tab);
        },
        routes: [
          GoRoute(
            path: 'chat/:id',
            builder: (context, state) => ChatDetailScreen(
              conversationId: state.pathParameters['id']!,
              asBuyer: false,
            ),
          ),
        ],
      ),
      GoRoute(
        path: '/admin',
        builder: (context, state) {
          final tab = int.tryParse(state.uri.queryParameters['tab'] ?? '') ?? 0;
          return AdminShell(initialTab: tab);
        },
      ),
    ],
  );
});
