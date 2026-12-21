import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/constants/app_colors.dart';
import '../../../core/responsive/breakpoints.dart';
import '../../../core/utils/formatters.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/enums/app_enums.dart';
import '../../../shared/widgets/common_widgets.dart';
import '../../../shared/widgets/status_badge.dart';
import '../../demo/role_switcher/demo_role_switcher.dart';

class AdminDashboardView extends ConsumerWidget {
  const AdminDashboardView({super.key, required this.onNavigateTab});

  final ValueChanged<int> onNavigateTab;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final users = ref.watch(usersProvider);
    final stores = ref.watch(storesProvider);
    final products = ref.watch(productsProvider);
    final reports = ref.watch(reportsProvider);

    final totalBuyers = users.where((u) => u.role == UserRole.buyer).length;
    final totalSellers = users.where((u) => u.role == UserRole.seller).length;
    final verifiedSellers = stores.where((s) => s.isVerified).length;
    final pendingSellers = stores
        .where((s) => s.verificationStatus == VerificationStatus.pending)
        .toList();
    final activeProducts = products.where((p) => p.isInStock).length;
    final openReports = reports
        .where((r) =>
            r.status == ReportStatus.pending ||
            r.status == ReportStatus.underReview)
        .toList();

    return LayoutBuilder(
      builder: (context, constraints) {
        final width = constraints.maxWidth;
        final statsCols = AppBreakpoints.statsGridColumns(width);

        return SingleChildScrollView(
          padding: AppBreakpoints.pagePadding(width),
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 1280),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Campus Marketplace Overview',
                    style: Theme.of(context).textTheme.headlineSmall,
                  ),
                  const SizedBox(height: 4),
                  Text(
                    'All statistics below are computed directly from the local mock repositories.',
                    style: Theme.of(context).textTheme.bodySmall,
                  ),
                  const SizedBox(height: 16),
                  GridView.count(
                    shrinkWrap: true,
                    physics: const NeverScrollableScrollPhysics(),
                    crossAxisCount: statsCols,
                    crossAxisSpacing: 12,
                    mainAxisSpacing: 12,
                    childAspectRatio: width < 520 ? 1.25 : 1.5,
                    children: [
                      StatCard(
                        label: 'Total Users',
                        value: '${users.length}',
                        icon: Icons.group_outlined,
                        helper: '$totalBuyers buyers • $totalSellers sellers',
                      ),
                      StatCard(
                        label: 'Verified Sellers',
                        value: '$verifiedSellers',
                        icon: Icons.verified_rounded,
                        helper: '${stores.length} total stores',
                        accentColor: AppColors.success,
                        accentBg: AppColors.successLight,
                      ),
                      StatCard(
                        label: 'Pending Applications',
                        value: '${pendingSellers.length}',
                        icon: Icons.schedule_rounded,
                        helper: 'Needs admin verification',
                        accentColor: AppColors.warning,
                        accentBg: AppColors.warningLight,
                      ),
                      StatCard(
                        label: 'Active Products',
                        value: '$activeProducts',
                        icon: Icons.inventory_2_outlined,
                        helper: '${products.length} total listings',
                      ),
                      StatCard(
                        label: 'Total Buyers',
                        value: '$totalBuyers',
                        icon: Icons.shopping_bag_outlined,
                      ),
                      StatCard(
                        label: 'Total Sellers',
                        value: '$totalSellers',
                        icon: Icons.storefront_outlined,
                      ),
                      StatCard(
                        label: 'Total Reports',
                        value: '${reports.length}',
                        icon: Icons.flag_outlined,
                        helper: '${openReports.length} open for review',
                        accentColor: AppColors.error,
                        accentBg: AppColors.errorLight,
                      ),
                    ],
                  ),
                  const SizedBox(height: 24),
                  SectionHeader(
                    title: 'Pending Seller Verifications',
                    subtitle: 'Approve or reject incoming student store applications',
                    actionLabel: 'Open Sellers',
                    onAction: () => onNavigateTab(1),
                  ),
                  const SizedBox(height: 10),
                  if (pendingSellers.isEmpty)
                    Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: AppColors.white,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: AppColors.border),
                      ),
                      child: const Text(
                        'All seller applications have been reviewed.',
                        style: TextStyle(color: AppColors.textSecondary),
                      ),
                    )
                  else
                    ...pendingSellers.map(
                      (s) => Container(
                        margin: const EdgeInsets.only(bottom: 10),
                        padding: const EdgeInsets.all(14),
                        decoration: BoxDecoration(
                          color: AppColors.white,
                          borderRadius: BorderRadius.circular(12),
                          border: Border.all(color: AppColors.border),
                        ),
                        child: Row(
                          children: [
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    s.name,
                                    style: const TextStyle(
                                      fontWeight: FontWeight.w600,
                                    ),
                                  ),
                                  Text(
                                    '${s.ownerName} • ${s.categoryFocus} • ${AppFormatters.shortDate(s.submittedAt)}',
                                    style: Theme.of(context).textTheme.bodySmall,
                                  ),
                                ],
                              ),
                            ),
                            StatusBadge.verification(s.verificationStatus),
                            const SizedBox(width: 8),
                            TextButton(
                              onPressed: () => onNavigateTab(1),
                              child: const Text('Review'),
                            ),
                          ],
                        ),
                      ),
                    ),
                  const SizedBox(height: 22),
                  SectionHeader(
                    title: 'Open Product Reports',
                    subtitle: 'Reports awaiting moderation notes',
                    actionLabel: 'Open Reports',
                    onAction: () => onNavigateTab(4),
                  ),
                  const SizedBox(height: 10),
                  if (openReports.isEmpty)
                    Container(
                      padding: const EdgeInsets.all(16),
                      decoration: BoxDecoration(
                        color: AppColors.white,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: AppColors.border),
                      ),
                      child: const Text(
                        'No pending or under-review reports.',
                        style: TextStyle(color: AppColors.textSecondary),
                      ),
                    )
                  else
                    ...openReports.map(
                      (r) => Container(
                        margin: const EdgeInsets.only(bottom: 10),
                        padding: const EdgeInsets.all(14),
                        decoration: BoxDecoration(
                          color: AppColors.white,
                          borderRadius: BorderRadius.circular(12),
                          border: Border.all(color: AppColors.border),
                        ),
                        child: Row(
                          children: [
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    '${r.id} • ${r.reportedProductName}',
                                    maxLines: 1,
                                    overflow: TextOverflow.ellipsis,
                                    style: const TextStyle(
                                      fontWeight: FontWeight.w600,
                                    ),
                                  ),
                                  Text(
                                    '${r.reason} • Reported by ${r.reporterName}',
                                    style: Theme.of(context).textTheme.bodySmall,
                                  ),
                                ],
                              ),
                            ),
                            StatusBadge.report(r.status),
                          ],
                        ),
                      ),
                    ),
                  const SizedBox(height: 22),
                  const DemoRoleSwitcher(),
                ],
              ),
            ),
          ),
        );
      },
    );
  }
}
