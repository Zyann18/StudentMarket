import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/constants/app_colors.dart';
import '../../../core/responsive/breakpoints.dart';
import '../../../data/models/store_model.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/widgets/common_widgets.dart';
import '../../../shared/widgets/product_card.dart';
import '../../../shared/widgets/status_badge.dart';

class SellerProfileScreen extends ConsumerWidget {
  const SellerProfileScreen({super.key, required this.storeId});

  final String storeId;

  StoreModel? _findStore(List<StoreModel> stores) {
    for (final s in stores) {
      if (s.id == storeId) return s;
    }
    return null;
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final stores = ref.watch(storesProvider);
    final products = ref
        .watch(productsProvider)
        .where((p) => p.storeId == storeId)
        .toList();
    final store = _findStore(stores);

    if (store == null) {
      return Scaffold(
        appBar: AppBar(title: const Text('Seller Profile')),
        body: EmptyStateView(
          icon: Icons.store_mall_directory_outlined,
          title: 'Store not found',
          message: 'This seller profile could not be found in local mock data.',
          actionLabel: 'Go Back',
          onAction: () => context.pop(),
        ),
      );
    }

    return Scaffold(
      appBar: AppBar(title: Text(store.name)),
      body: SafeArea(
        child: LayoutBuilder(
          builder: (context, constraints) {
            final columns =
                AppBreakpoints.productGridColumns(constraints.maxWidth);
            return SingleChildScrollView(
              padding: AppBreakpoints.pagePadding(constraints.maxWidth),
              child: Center(
                child: ConstrainedBox(
                  constraints: const BoxConstraints(maxWidth: 1120),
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
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              children: [
                                CircleAvatar(
                                  radius: 30,
                                  backgroundColor:
                                      Color(store.accentHex).withValues(alpha: 0.16),
                                  child: Text(
                                    store.initials,
                                    style: TextStyle(
                                      fontSize: 20,
                                      fontWeight: FontWeight.w700,
                                      color: Color(store.accentHex),
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 14),
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      Wrap(
                                        spacing: 8,
                                        runSpacing: 6,
                                        crossAxisAlignment:
                                            WrapCrossAlignment.center,
                                        children: [
                                          Text(
                                            store.name,
                                            style: Theme.of(context)
                                                .textTheme
                                                .headlineSmall,
                                          ),
                                          StatusBadge.verification(
                                            store.verificationStatus,
                                          ),
                                        ],
                                      ),
                                      const SizedBox(height: 4),
                                      Text(
                                        'Managed by ${store.ownerName} • ${store.categoryFocus}',
                                        style: Theme.of(context)
                                            .textTheme
                                            .bodySmall,
                                      ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 14),
                            Text(store.description),
                            const SizedBox(height: 14),
                            Wrap(
                              spacing: 18,
                              runSpacing: 8,
                              children: [
                                Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    const Icon(
                                      Icons.star_rounded,
                                      size: 18,
                                      color: AppColors.warning,
                                    ),
                                    const SizedBox(width: 4),
                                    Text(
                                      store.rating > 0
                                          ? '${store.rating.toStringAsFixed(1)} rating'
                                          : 'No ratings yet',
                                      style: const TextStyle(
                                        fontWeight: FontWeight.w600,
                                      ),
                                    ),
                                  ],
                                ),
                                Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    const Icon(
                                      Icons.location_on_outlined,
                                      size: 18,
                                      color: AppColors.textSecondary,
                                    ),
                                    const SizedBox(width: 4),
                                    Text(store.pickupLocation),
                                  ],
                                ),
                                Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    const Icon(
                                      Icons.inventory_2_outlined,
                                      size: 18,
                                      color: AppColors.textSecondary,
                                    ),
                                    const SizedBox(width: 4),
                                    Text('${products.length} listings'),
                                  ],
                                ),
                              ],
                            ),
                            const SizedBox(height: 16),
                            ElevatedButton.icon(
                              onPressed: () {
                                final user = ref.read(authProvider).user;
                                if (user == null) return;
                                final conv = ref
                                    .read(chatProvider.notifier)
                                    .ensureConversation(
                                      buyerUserId: user.id,
                                      buyerName: user.name,
                                      storeId: store.id,
                                      storeName: store.name,
                                      productName: products.isNotEmpty
                                          ? products.first.name
                                          : 'General inquiry',
                                    );
                                context.push('/buyer/chat/${conv.id}');
                              },
                              icon: const Icon(
                                Icons.chat_bubble_outline_rounded,
                                size: 18,
                              ),
                              label: const Text('Chat Seller'),
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(height: 24),
                      SectionHeader(
                        title: 'Store Listings',
                        subtitle: '${products.length} items from ${store.name}',
                      ),
                      const SizedBox(height: 12),
                      if (products.isEmpty)
                        const EmptyStateView(
                          icon: Icons.inventory_2_outlined,
                          title: 'No listings yet',
                          message:
                              'This seller has not published any products in the demo catalog.',
                        )
                      else
                        GridView.builder(
                          shrinkWrap: true,
                          physics: const NeverScrollableScrollPhysics(),
                          gridDelegate:
                              SliverGridDelegateWithFixedCrossAxisCount(
                            crossAxisCount: columns,
                            crossAxisSpacing: 12,
                            mainAxisSpacing: 12,
                            childAspectRatio: 0.72,
                          ),
                          itemCount: products.length,
                          itemBuilder: (context, index) => ProductCard(
                            product: products[index],
                            store: store,
                            onTap: () => context
                                .push('/buyer/product/${products[index].id}'),
                          ),
                        ),
                    ],
                  ),
                ),
              ),
            );
          },
        ),
      ),
    );
  }
}
