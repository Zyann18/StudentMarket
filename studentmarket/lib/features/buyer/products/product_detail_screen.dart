import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/constants/app_colors.dart';
import '../../../core/responsive/breakpoints.dart';
import '../../../core/utils/formatters.dart';
import '../../../data/models/order_model.dart';
import '../../../data/models/product_model.dart';
import '../../../data/models/report_model.dart';
import '../../../data/models/store_model.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/enums/app_enums.dart';
import '../../../shared/widgets/common_widgets.dart';
import '../../../shared/widgets/product_card.dart';
import '../../../shared/widgets/status_badge.dart';

class ProductDetailScreen extends ConsumerStatefulWidget {
  const ProductDetailScreen({super.key, required this.productId});

  final String productId;

  @override
  ConsumerState<ProductDetailScreen> createState() => _ProductDetailScreenState();
}

class _ProductDetailScreenState extends ConsumerState<ProductDetailScreen> {
  int _selectedGalleryIndex = 0;
  int _selectedRating = 5;
  final _reviewController = TextEditingController();

  @override
  void dispose() {
    _reviewController.dispose();
    super.dispose();
  }

  ProductModel? _findProduct(List<ProductModel> products) {
    for (final p in products) {
      if (p.id == widget.productId) return p;
    }
    return null;
  }

  StoreModel? _findStore(List<StoreModel> stores, String storeId) {
    for (final s in stores) {
      if (s.id == storeId) return s;
    }
    return null;
  }

  void _startChat(ProductModel product, StoreModel store) {
    final user = ref.read(authProvider).user;
    if (user == null) return;
    final conv = ref.read(chatProvider.notifier).ensureConversation(
          buyerUserId: user.id,
          buyerName: user.name,
          storeId: store.id,
          storeName: store.name,
          productName: product.name,
        );
    context.push('/buyer/chat/${conv.id}');
  }

  Future<void> _requestOrder(ProductModel product, StoreModel store) async {
    final user = ref.read(authProvider).user;
    if (user == null) return;
    final noteController = TextEditingController(
      text: 'Pickup at ${store.pickupLocation}',
    );
    int qty = 1;

    final confirmed = await showDialog<bool>(
      context: context,
      builder: (dialogContext) => StatefulBuilder(
        builder: (context, setDialogState) => AlertDialog(
          title: const Text('Request Campus Pickup Order'),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(product.name, style: const TextStyle(fontWeight: FontWeight.w600)),
              const SizedBox(height: 8),
              Row(
                children: [
                  const Text('Quantity:'),
                  const Spacer(),
                  IconButton(
                    icon: const Icon(Icons.remove_circle_outline),
                    onPressed: qty > 1
                        ? () => setDialogState(() => qty--)
                        : null,
                  ),
                  Text('$qty', style: const TextStyle(fontWeight: FontWeight.w600)),
                  IconButton(
                    icon: const Icon(Icons.add_circle_outline),
                    onPressed: qty < product.stock
                        ? () => setDialogState(() => qty++)
                        : null,
                  ),
                ],
              ),
              Text(
                'Total: ${AppFormatters.currency(qty * product.price)}',
                style: const TextStyle(
                  fontWeight: FontWeight.w700,
                  color: AppColors.primaryAccessible,
                ),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: noteController,
                decoration: const InputDecoration(
                  labelText: 'Pickup note',
                ),
              ),
            ],
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(dialogContext).pop(false),
              child: const Text('Cancel'),
            ),
            ElevatedButton(
              onPressed: () => Navigator.of(dialogContext).pop(true),
              child: const Text('Submit Demo Order'),
            ),
          ],
        ),
      ),
    );

    if (confirmed == true) {
      ref.read(ordersProvider.notifier).addOrder(
            OrderModel(
              id: 'ORD-${DateTime.now().millisecondsSinceEpoch % 10000}',
              storeId: store.id,
              buyerUserId: user.id,
              buyerName: user.name,
              productId: product.id,
              productName: product.name,
              quantity: qty,
              unitPrice: product.price,
              status: OrderStatus.pending,
              pickupNote: noteController.text.trim(),
              createdAt: DateTime.now(),
            ),
          );
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('Demo order submitted to seller order list.'),
          ),
        );
      }
    }
    noteController.dispose();
  }

  Future<void> _reportProduct(ProductModel product, StoreModel store) async {
    final user = ref.read(authProvider).user;
    if (user == null) return;
    final descController = TextEditingController();
    String reason = 'Incomplete Specification';

    final submitted = await showDialog<bool>(
      context: context,
      builder: (dialogContext) => StatefulBuilder(
        builder: (context, setDialogState) => AlertDialog(
          title: const Text('Report Listing'),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              DropdownButtonFormField<String>(
                key: ValueKey(reason),
                initialValue: reason,
                decoration: const InputDecoration(labelText: 'Reason'),
                items: const [
                  DropdownMenuItem(
                    value: 'Incomplete Specification',
                    child: Text('Incomplete Specification'),
                  ),
                  DropdownMenuItem(
                    value: 'Incorrect Category',
                    child: Text('Incorrect Category'),
                  ),
                  DropdownMenuItem(
                    value: 'Out of Stock Availability',
                    child: Text('Out of Stock Availability'),
                  ),
                  DropdownMenuItem(
                    value: 'Inappropriate Content',
                    child: Text('Inappropriate Content'),
                  ),
                ],
                onChanged: (v) {
                  if (v != null) setDialogState(() => reason = v);
                },
              ),
              const SizedBox(height: 12),
              TextField(
                controller: descController,
                maxLines: 3,
                decoration: const InputDecoration(
                  labelText: 'Description',
                  hintText: 'Explain what should be reviewed by campus admin...',
                ),
              ),
            ],
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(dialogContext).pop(false),
              child: const Text('Cancel'),
            ),
            ElevatedButton(
              onPressed: () => Navigator.of(dialogContext).pop(true),
              child: const Text('Submit Report'),
            ),
          ],
        ),
      ),
    );

    if (submitted == true) {
      ref.read(reportsProvider.notifier).addReport(
            ReportModel(
              id: 'REP-${DateTime.now().millisecondsSinceEpoch % 10000}',
              reporterUserId: user.id,
              reporterName: user.name,
              reportedProductId: product.id,
              reportedProductName: product.name,
              storeName: store.name,
              reason: reason,
              description: descController.text.trim().isEmpty
                  ? 'Submitted for campus admin review.'
                  : descController.text.trim(),
              status: ReportStatus.pending,
              createdAt: DateTime.now(),
            ),
          );
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('Report submitted to Admin report queue.'),
          ),
        );
      }
    }
    descController.dispose();
  }

  void _submitReview(ProductModel product) {
    final user = ref.read(authProvider).user;
    if (user == null) return;
    final comment = _reviewController.text.trim();
    if (comment.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Please write a short review first.')),
      );
      return;
    }

    ref.read(reviewsProvider.notifier).addReview(
          productId: product.id,
          userId: user.id,
          userName: user.name,
          rating: _selectedRating,
          comment: comment,
        );
    _reviewController.clear();
    setState(() => _selectedRating = 5);
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Review added to local product data.')),
    );
  }

  @override
  Widget build(BuildContext context) {
    final products = ref.watch(productsProvider);
    final stores = ref.watch(storesProvider);
    final categories = ref.watch(categoriesProvider);
    final allReviews = ref.watch(reviewsProvider);

    final product = _findProduct(products);
    if (product == null) {
      return Scaffold(
        appBar: AppBar(title: const Text('Product Detail')),
        body: EmptyStateView(
          icon: Icons.inventory_2_outlined,
          title: 'Product not found',
          message: 'This listing may have been removed in the local demo state.',
          actionLabel: 'Back to Explore',
          onAction: () => context.pop(),
        ),
      );
    }

    final store = _findStore(stores, product.storeId);
    final categoryName = categories
        .firstWhere(
          (c) => c.id == product.categoryId,
          orElse: () => categories.last,
        )
        .name;
    final reviews = allReviews.where((r) => r.productId == product.id).toList()
      ..sort((a, b) => b.createdAt.compareTo(a.createdAt));

    final isWide =
        MediaQuery.sizeOf(context).width >= AppBreakpoints.smallDesktop;

    final gallery = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          decoration: BoxDecoration(
            color: AppColors.white,
            borderRadius: BorderRadius.circular(14),
            border: Border.all(color: AppColors.border),
          ),
          child: ProductVisualArt(
            product: product,
            aspectRatio: 4 / 3,
            iconSize: 64,
            label: product.imageLabels[_selectedGalleryIndex],
          ),
        ),
        const SizedBox(height: 10),
        Row(
          children: List.generate(
            product.imageLabels.length,
            (i) => Padding(
              padding: const EdgeInsets.only(right: 8),
              child: ChoiceChip(
                label: Text(product.imageLabels[i]),
                selected: _selectedGalleryIndex == i,
                onSelected: (_) => setState(() => _selectedGalleryIndex = i),
              ),
            ),
          ),
        ),
      ],
    );

    final details = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            StatusBadge(
              label: categoryName,
              backgroundColor: AppColors.primaryLight,
              foregroundColor: AppColors.primaryAccessible,
            ),
            StatusBadge(
              label: product.isInStock
                  ? 'In Stock (${product.stock})'
                  : 'Out of Stock',
              backgroundColor:
                  product.isInStock ? AppColors.successLight : AppColors.errorLight,
              foregroundColor:
                  product.isInStock ? AppColors.success : AppColors.error,
            ),
            StatusBadge(
              label: product.condition,
              backgroundColor: AppColors.background,
              foregroundColor: AppColors.textPrimary,
            ),
          ],
        ),
        const SizedBox(height: 12),
        Text(
          product.name,
          style: Theme.of(context).textTheme.headlineMedium,
        ),
        const SizedBox(height: 8),
        Text(
          AppFormatters.currency(product.price),
          style: const TextStyle(
            fontSize: 22,
            fontWeight: FontWeight.w700,
            color: AppColors.primaryAccessible,
          ),
        ),
        const SizedBox(height: 8),
        Row(
          children: [
            const Icon(Icons.star_rounded, size: 18, color: AppColors.warning),
            const SizedBox(width: 4),
            Text(
              '${product.rating.toStringAsFixed(1)} (${reviews.length} reviews)',
              style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 13.5),
            ),
          ],
        ),
        const SizedBox(height: 16),
        Text(
          product.description,
          style: Theme.of(context).textTheme.bodyLarge,
        ),
        const SizedBox(height: 18),
        if (store != null)
          Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: AppColors.white,
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: AppColors.border),
            ),
            child: Row(
              children: [
                CircleAvatar(
                  radius: 22,
                  backgroundColor: Color(store.accentHex).withValues(alpha: 0.16),
                  child: Text(
                    store.initials,
                    style: TextStyle(
                      fontWeight: FontWeight.w700,
                      color: Color(store.accentHex),
                    ),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Flexible(
                            child: Text(
                              store.name,
                              overflow: TextOverflow.ellipsis,
                              style: const TextStyle(
                                fontWeight: FontWeight.w600,
                                fontSize: 14.5,
                              ),
                            ),
                          ),
                          const SizedBox(width: 6),
                          StatusBadge.verification(store.verificationStatus),
                        ],
                      ),
                      const SizedBox(height: 2),
                      Text(
                        '${store.ownerName} • ${store.pickupLocation}',
                        style: Theme.of(context).textTheme.bodySmall,
                      ),
                    ],
                  ),
                ),
                TextButton(
                  onPressed: () => context.push('/buyer/store/${store.id}'),
                  child: const Text('Profile'),
                ),
              ],
            ),
          ),
        const SizedBox(height: 18),
        if (store != null)
          Wrap(
            spacing: 10,
            runSpacing: 10,
            children: [
              ElevatedButton.icon(
                onPressed: product.isInStock
                    ? () => _requestOrder(product, store)
                    : null,
                icon: const Icon(Icons.shopping_bag_outlined, size: 18),
                label: const Text('Request Order'),
              ),
              OutlinedButton.icon(
                onPressed: () => _startChat(product, store),
                icon: const Icon(Icons.chat_bubble_outline_rounded, size: 18),
                label: const Text('Chat Seller'),
              ),
              TextButton.icon(
                onPressed: () => _reportProduct(product, store),
                icon: const Icon(Icons.flag_outlined, size: 18),
                label: const Text('Report'),
              ),
            ],
          ),
      ],
    );

    return Scaffold(
      appBar: AppBar(title: const Text('Product Detail')),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: AppBreakpoints.pagePadding(MediaQuery.sizeOf(context).width),
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 1120),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  if (isWide)
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Expanded(flex: 5, child: gallery),
                        const SizedBox(width: 28),
                        Expanded(flex: 6, child: details),
                      ],
                    )
                  else ...[
                    gallery,
                    const SizedBox(height: 20),
                    details,
                  ],
                  const SizedBox(height: 32),
                  const Divider(),
                  const SizedBox(height: 20),
                  Text(
                    'Rate & Review Product',
                    style: Theme.of(context).textTheme.titleLarge,
                  ),
                  const SizedBox(height: 12),
                  Container(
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
                            const Text('Your rating:'),
                            const SizedBox(width: 8),
                            ...List.generate(
                              5,
                              (i) => IconButton(
                                tooltip: 'Rate ${i + 1} star',
                                icon: Icon(
                                  i < _selectedRating
                                      ? Icons.star_rounded
                                      : Icons.star_outline_rounded,
                                  color: AppColors.warning,
                                ),
                                onPressed: () =>
                                    setState(() => _selectedRating = i + 1),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 8),
                        TextField(
                          controller: _reviewController,
                          maxLines: 2,
                          decoration: const InputDecoration(
                            hintText: 'Share your honest campus buyer review...',
                          ),
                        ),
                        const SizedBox(height: 10),
                        ElevatedButton(
                          onPressed: () => _submitReview(product),
                          child: const Text('Submit Review'),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 16),
                  if (reviews.isEmpty)
                    const Text(
                      'No reviews yet for this listing. Be the first to rate it.',
                      style: TextStyle(color: AppColors.textSecondary),
                    )
                  else
                    ...reviews.map(
                      (r) => Container(
                        margin: const EdgeInsets.only(bottom: 10),
                        padding: const EdgeInsets.all(14),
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
                                    r.userName,
                                    style: const TextStyle(
                                      fontWeight: FontWeight.w600,
                                    ),
                                  ),
                                ),
                                ...List.generate(
                                  5,
                                  (i) => Icon(
                                    i < r.rating
                                        ? Icons.star_rounded
                                        : Icons.star_outline_rounded,
                                    size: 16,
                                    color: AppColors.warning,
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 4),
                            Text(r.comment),
                            const SizedBox(height: 4),
                            Text(
                              AppFormatters.shortDate(r.createdAt),
                              style: Theme.of(context).textTheme.bodySmall,
                            ),
                          ],
                        ),
                      ),
                    ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
