import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../providers/app_providers.dart';
import '../../shared/enums/app_enums.dart';
import '../../shared/layouts/adaptive_role_scaffold.dart';
import 'dashboard/admin_dashboard_view.dart';
import 'product_monitoring/admin_products_view.dart';
import 'report_management/admin_reports_view.dart';
import 'seller_management/admin_sellers_view.dart';
import 'user_management/admin_users_view.dart';

class AdminShell extends ConsumerStatefulWidget {
  const AdminShell({super.key, this.initialTab = 0});

  final int initialTab;

  @override
  ConsumerState<AdminShell> createState() => _AdminShellState();
}

class _AdminShellState extends ConsumerState<AdminShell> {
  late int _tabIndex;

  @override
  void initState() {
    super.initState();
    _tabIndex = widget.initialTab.clamp(0, 4);
  }

  @override
  Widget build(BuildContext context) {
    final pendingSellers = ref
        .watch(storesProvider)
        .where((s) => s.verificationStatus == VerificationStatus.pending)
        .length;
    final openReports = ref
        .watch(reportsProvider)
        .where((r) =>
            r.status == ReportStatus.pending ||
            r.status == ReportStatus.underReview)
        .length;

    final pages = [
      AdminDashboardView(onNavigateTab: (i) => setState(() => _tabIndex = i)),
      const AdminSellersView(),
      const AdminProductsView(),
      const AdminUsersView(),
      const AdminReportsView(),
    ];

    return AdaptiveRoleScaffold(
      roleLabel: 'Admin',
      selectedIndex: _tabIndex,
      onDestinationSelected: (i) => setState(() => _tabIndex = i),
      destinations: [
        const RoleNavDestination(
          label: 'Dashboard',
          icon: Icons.dashboard_outlined,
          selectedIcon: Icons.dashboard_rounded,
        ),
        RoleNavDestination(
          label: 'Sellers',
          icon: Icons.verified_user_outlined,
          selectedIcon: Icons.verified_user_rounded,
          badgeCount: pendingSellers,
        ),
        const RoleNavDestination(
          label: 'Products',
          icon: Icons.inventory_2_outlined,
          selectedIcon: Icons.inventory_2_rounded,
        ),
        const RoleNavDestination(
          label: 'Users',
          icon: Icons.group_outlined,
          selectedIcon: Icons.group_rounded,
        ),
        RoleNavDestination(
          label: 'Reports',
          icon: Icons.flag_outlined,
          selectedIcon: Icons.flag_rounded,
          badgeCount: openReports,
        ),
      ],
      body: pages[_tabIndex],
    );
  }
}
