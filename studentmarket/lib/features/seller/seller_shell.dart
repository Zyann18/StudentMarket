import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../providers/app_providers.dart';
import '../../shared/enums/app_enums.dart';
import '../../shared/layouts/adaptive_role_scaffold.dart';
import 'dashboard/seller_dashboard_view.dart';
import 'messages/seller_messages_view.dart';
import 'orders/seller_orders_view.dart';
import 'products/seller_products_view.dart';
import 'store_management/seller_store_view.dart';

class SellerShell extends ConsumerStatefulWidget {
  const SellerShell({super.key, this.initialTab = 0});

  final int initialTab;

  @override
  ConsumerState<SellerShell> createState() => _SellerShellState();
}

class _SellerShellState extends ConsumerState<SellerShell> {
  late int _tabIndex;

  @override
  void initState() {
    super.initState();
    _tabIndex = widget.initialTab.clamp(0, 4);
  }

  @override
  Widget build(BuildContext context) {
    final store = ref.watch(activeSellerStoreProvider);
    final orders = ref.watch(ordersProvider);
    final pendingOrders = store == null
        ? 0
        : orders
            .where((o) =>
                o.storeId == store.id && o.status == OrderStatus.pending)
            .length;
    final unreadChats = store == null
        ? 0
        : ref
            .watch(chatProvider)
            .conversations
            .where((c) => c.storeId == store.id)
            .fold<int>(0, (sum, c) => sum + c.unreadCount);

    final pages = [
      SellerDashboardView(onNavigateTab: (i) => setState(() => _tabIndex = i)),
      const SellerProductsView(),
      const SellerOrdersView(),
      const SellerMessagesView(),
      const SellerStoreView(),
    ];

    return AdaptiveRoleScaffold(
      roleLabel: 'Seller',
      selectedIndex: _tabIndex,
      onDestinationSelected: (i) => setState(() => _tabIndex = i),
      destinations: [
        const RoleNavDestination(
          label: 'Dashboard',
          icon: Icons.dashboard_outlined,
          selectedIcon: Icons.dashboard_rounded,
        ),
        const RoleNavDestination(
          label: 'Products',
          icon: Icons.inventory_2_outlined,
          selectedIcon: Icons.inventory_2_rounded,
        ),
        RoleNavDestination(
          label: 'Orders',
          icon: Icons.receipt_long_outlined,
          selectedIcon: Icons.receipt_long_rounded,
          badgeCount: pendingOrders,
        ),
        RoleNavDestination(
          label: 'Messages',
          icon: Icons.chat_bubble_outline_rounded,
          selectedIcon: Icons.chat_bubble_rounded,
          badgeCount: unreadChats,
        ),
        const RoleNavDestination(
          label: 'Store',
          icon: Icons.storefront_outlined,
          selectedIcon: Icons.storefront_rounded,
        ),
      ],
      body: pages[_tabIndex],
    );
  }
}
