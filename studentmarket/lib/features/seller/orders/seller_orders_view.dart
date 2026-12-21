import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/constants/app_colors.dart';
import '../../../core/responsive/breakpoints.dart';
import '../../../core/utils/formatters.dart';
import '../../../data/models/order_model.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/enums/app_enums.dart';
import '../../../shared/widgets/common_widgets.dart';
import '../../../shared/widgets/status_badge.dart';

class SellerOrdersView extends ConsumerStatefulWidget {
  const SellerOrdersView({super.key});

  @override
  ConsumerState<SellerOrdersView> createState() => _SellerOrdersViewState();
}

class _SellerOrdersViewState extends ConsumerState<SellerOrdersView> {
  OrderStatus? _statusFilter;

  OrderStatus? _nextStatus(OrderStatus status) {
    switch (status) {
      case OrderStatus.pending:
        return OrderStatus.accepted;
      case OrderStatus.accepted:
        return OrderStatus.processing;
      case OrderStatus.processing:
        return OrderStatus.readyForPickup;
      case OrderStatus.readyForPickup:
        return OrderStatus.completed;
      case OrderStatus.completed:
      case OrderStatus.cancelled:
        return null;
    }
  }

  String _nextLabel(OrderStatus status) {
    switch (status) {
      case OrderStatus.pending:
        return 'Accept Order';
      case OrderStatus.accepted:
        return 'Start Processing';
      case OrderStatus.processing:
        return 'Mark Ready';
      case OrderStatus.readyForPickup:
        return 'Complete Order';
      case OrderStatus.completed:
      case OrderStatus.cancelled:
        return '';
    }
  }

  void _updateOrder(OrderModel order, OrderStatus next) {
    ref.read(ordersProvider.notifier).updateStatus(order.id, next);
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text('${order.id} updated to ${next.label}.')),
    );
  }

  @override
  Widget build(BuildContext context) {
    final store = ref.watch(activeSellerStoreProvider);
    if (store == null) {
      return const EmptyStateView(
        icon: Icons.receipt_long_outlined,
        title: 'No store available',
        message: 'Switch to a verified Seller account to manage orders.',
      );
    }

    final storeOrders = ref
        .watch(ordersProvider)
        .where((o) => o.storeId == store.id)
        .toList()
      ..sort((a, b) => b.createdAt.compareTo(a.createdAt));

    final filtered = _statusFilter == null
        ? storeOrders
        : storeOrders.where((o) => o.status == _statusFilter).toList();

    return Padding(
      padding: AppBreakpoints.pagePadding(MediaQuery.sizeOf(context).width),
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 1120),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  ChoiceChip(
                    label: Text('All (${storeOrders.length})'),
                    selected: _statusFilter == null,
                    onSelected: (_) => setState(() => _statusFilter = null),
                  ),
                  ...OrderStatus.values.map(
                    (status) => ChoiceChip(
                      label: Text(status.label),
                      selected: _statusFilter == status,
                      onSelected: (_) => setState(() => _statusFilter = status),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 14),
              Expanded(
                child: filtered.isEmpty
                    ? EmptyStateView(
                        icon: Icons.receipt_outlined,
                        title: 'No orders match this status',
                        message: 'Select All to inspect every mock order for your store.',
                        actionLabel: 'Show All Orders',
                        onAction: () => setState(() => _statusFilter = null),
                      )
                    : ListView.separated(
                        itemCount: filtered.length,
                        separatorBuilder: (_, __) => const SizedBox(height: 10),
                        itemBuilder: (context, index) {
                          final order = filtered[index];
                          final next = _nextStatus(order.status);
                          final canCancel = order.status == OrderStatus.pending ||
                              order.status == OrderStatus.accepted;
                          return Container(
                            padding: const EdgeInsets.all(16),
                            decoration: BoxDecoration(
                              color: AppColors.white,
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(color: AppColors.border),
                            ),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Row(
                                  children: [
                                    Expanded(
                                      child: Text(
                                        '${order.id} • ${order.productName}',
                                        style: const TextStyle(
                                          fontWeight: FontWeight.w600,
                                          fontSize: 15,
                                        ),
                                      ),
                                    ),
                                    StatusBadge.order(order.status),
                                  ],
                                ),
                                const SizedBox(height: 6),
                                Text(
                                  'Buyer: ${order.buyerName} • Qty: ${order.quantity} • Total: ${AppFormatters.currency(order.totalAmount)}',
                                  style: Theme.of(context).textTheme.bodyMedium,
                                ),
                                const SizedBox(height: 4),
                                Text(
                                  'Note: ${order.pickupNote} (${AppFormatters.dateTime(order.createdAt)})',
                                  style: Theme.of(context).textTheme.bodySmall,
                                ),
                                if (next != null || canCancel) ...[
                                  const SizedBox(height: 12),
                                  Wrap(
                                    spacing: 8,
                                    runSpacing: 8,
                                    children: [
                                      if (next != null)
                                        ElevatedButton(
                                          onPressed: () =>
                                              _updateOrder(order, next),
                                          child: Text(_nextLabel(order.status)),
                                        ),
                                      if (canCancel)
                                        OutlinedButton(
                                          onPressed: () => _updateOrder(
                                            order,
                                            OrderStatus.cancelled,
                                          ),
                                          child: const Text('Cancel Order'),
                                        ),
                                    ],
                                  ),
                                ],
                              ],
                            ),
                          );
                        },
                      ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
