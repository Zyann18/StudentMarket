import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/constants/app_colors.dart';
import '../../../core/responsive/breakpoints.dart';
import '../../../core/utils/formatters.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/enums/app_enums.dart';
import '../../../shared/widgets/common_widgets.dart';
import '../../../shared/widgets/status_badge.dart';

class SellerDashboardView extends ConsumerWidget {
  const SellerDashboardView({super.key, required this.onNavigateTab});

  final ValueChanged<int> onNavigateTab;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final user = ref.watch(authProvider).user;
    final store = ref.watch(activeSellerStoreProvider);
    if (store == null) {
      return const EmptyStateView(
        icon: Icons.storefront_outlined,
        title: 'No seller store linked',
        message: 'Switch to the Seller demo account or submit a store application.',
      );
    }

    final products = ref
        .watch(productsProvider)
        .where((p) => p.storeId == store.id)
        .toList();
    final orders = ref
        .watch(ordersProvider)
        .where((o) => o.storeId == store.id)
        .toList()
      ..sort((a, b) => b.createdAt.compareTo(a.createdAt));

    final activeProducts = products.where((p) => p.isInStock).length;
    final lowStockProducts = products.where((p) => p.isLowStock).length;
    final outOfStockProducts = products.where((p) => !p.isInStock).length;
    final incomingOrders = orders
        .where((o) =>
            o.status == OrderStatus.pending ||
            o.status == OrderStatus.accepted ||
            o.status == OrderStatus.processing)
        .length;

    return LayoutBuilder(
      builder: (context, constraints) {
        final width = constraints.maxWidth;
        final statsCols = AppBreakpoints.statsGridColumns(width);

        return SingleChildScrollView(
          padding: AppBreakpoints.pagePadding(width),
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 1240),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    padding: const EdgeInsets.all(20),
                    decoration: BoxDecoration(
                      color: AppColors.white,
                      borderRadius: BorderRadius.circular(14),
                      border: Border.all(color: AppColors.border),
                    ),
                    child: Wrap(
                      spacing: 14,
                      runSpacing: 12,
                      alignment: WrapAlignment.spaceBetween,
                      crossAxisAlignment: WrapCrossAlignment.center,
                      children: [
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              'Welcome back, ${user?.name ?? store.ownerName}',
                              style: Theme.of(context).textTheme.headlineSmall,
                            ),
                            const SizedBox(height: 4),
                            Wrap(
                              spacing: 8,
                              runSpacing: 6,
                              crossAxisAlignment: WrapCrossAlignment.center,
                              children: [
                                Text(
                                  store.name,
                                  style: const TextStyle(
                                    fontWeight: FontWeight.w600,
                                    color: AppColors.textSecondary,
                                  ),
                                ),
                                StatusBadge.verification(
                                  store.verificationStatus,
                                ),
                              ],
                            ),
                          ],
                        ),
                        Wrap(
                          spacing: 8,
                          runSpacing: 8,
                          children: [
                            ElevatedButton.icon(
                              onPressed: () => onNavigateTab(1),
                              icon: const Icon(Icons.add_rounded, size: 18),
                              label: const Text('Manage Products'),
                            ),
                            OutlinedButton(
                              onPressed: () => onNavigateTab(2),
                              child: const Text('View Orders'),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 18),
                  GridView.count(
                    shrinkWrap: true,
                    physics: const NeverScrollableScrollPhysics(),
                    crossAxisCount: statsCols,
                    crossAxisSpacing: 12,
                    mainAxisSpacing: 12,
                    childAspectRatio: width < 520 ? 1.25 : 1.5,
                    children: [
                      StatCard(
                        label: 'Active Products',
                        value: '$activeProducts',
                        icon: Icons.check_circle_outline_rounded,
                        helper: '${products.length} total listings',
                        accentColor: AppColors.success,
                        accentBg: AppColors.successLight,
                      ),
                      StatCard(
                        label: 'Incoming Orders',
                        value: '$incomingOrders',
                        icon: Icons.receipt_long_outlined,
                        helper: '${orders.length} orders in mock store',
                      ),
                      StatCard(
                        label: 'Low Stock Items',
                        value: '$lowStockProducts',
                        icon: Icons.warning_amber_rounded,
                        helper: 'Threshold: 5 units or fewer',
                        accentColor: AppColors.warning,
                        accentBg: AppColors.warningLight,
                      ),
                      StatCard(
                        label: 'Out of Stock',
                        value: '$outOfStockProducts',
                        icon: Icons.remove_shopping_cart_outlined,
                        helper: 'Restock inside Products tab',
                        accentColor: AppColors.error,
                        accentBg: AppColors.errorLight,
                      ),
                    ],
                  ),
                  const SizedBox(height: 24),
                  SectionHeader(
                    title: 'Recent Orders & Activity',
                    subtitle: 'Latest local orders for ${store.name}',
                    actionLabel: 'Manage all',
                    onAction: () => onNavigateTab(2),
                  ),
                  const SizedBox(height: 10),
                  if (orders.isEmpty)
                    const EmptyStateView(
                      icon: Icons.receipt_outlined,
                      title: 'No orders yet',
                      message: 'New buyer requests will appear here automatically.',
                    )
                  else
                    ...orders.take(5).map(
                          (order) => Container(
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
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      Text(
                                        '${order.id} • ${order.productName}',
                                        maxLines: 1,
                                        overflow: TextOverflow.ellipsis,
                                        style: const TextStyle(
                                          fontWeight: FontWeight.w600,
                                        ),
                                      ),
                                      const SizedBox(height: 2),
                                      Text(
                                        '${order.buyerName} • ${order.quantity}x • ${AppFormatters.currency(order.totalAmount)} • ${AppFormatters.relativeTime(order.createdAt)}',
                                        style: Theme.of(context)
                                            .textTheme
                                            .bodySmall,
                                      ),
                                    ],
                                  ),
                                ),
                                const SizedBox(width: 10),
                                StatusBadge.order(order.status),
                              ],
                            ),
                          ),
                        ),
                ],
              ),
            ),
          ),
        );
      },
    );
  }
}
