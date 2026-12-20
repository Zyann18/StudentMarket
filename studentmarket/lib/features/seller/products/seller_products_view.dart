import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/constants/app_colors.dart';
import '../../../core/responsive/breakpoints.dart';
import '../../../core/utils/formatters.dart';
import '../../../core/validators/form_validators.dart';
import '../../../data/models/product_model.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/widgets/common_widgets.dart';
import '../../../shared/widgets/status_badge.dart';

class SellerProductsView extends ConsumerStatefulWidget {
  const SellerProductsView({super.key});

  @override
  ConsumerState<SellerProductsView> createState() => _SellerProductsViewState();
}

class _SellerProductsViewState extends ConsumerState<SellerProductsView> {
  String _stockFilter = 'all';

  Future<void> _showProductForm({ProductModel? existing}) async {
    final store = ref.read(activeSellerStoreProvider);
    final categories = ref.read(categoriesProvider);
    if (store == null) return;

    final formKey = GlobalKey<FormState>();
    final nameController = TextEditingController(text: existing?.name ?? '');
    final descController =
        TextEditingController(text: existing?.description ?? '');
    final priceController =
        TextEditingController(text: existing?.price.toString() ?? '');
    final stockController =
        TextEditingController(text: existing?.stock.toString() ?? '10');
    String categoryId = existing?.categoryId ?? categories.first.id;
    bool isAvailable = existing?.isAvailable ?? true;
    String condition = existing?.condition ?? 'New';

    final saved = await showDialog<bool>(
      context: context,
      builder: (dialogContext) => StatefulBuilder(
        builder: (context, setDialogState) => AlertDialog(
          title: Text(existing == null ? 'Add Product' : 'Edit Product'),
          content: SizedBox(
            width: 440,
            child: SingleChildScrollView(
              child: Form(
                key: formKey,
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    TextFormField(
                      controller: nameController,
                      decoration: const InputDecoration(labelText: 'Product Name'),
                      validator: (v) => FormValidators.requiredField(
                        v,
                        label: 'Product name',
                      ),
                    ),
                    const SizedBox(height: 12),
                    TextFormField(
                      controller: descController,
                      maxLines: 3,
                      decoration: const InputDecoration(labelText: 'Description'),
                      validator: (v) => FormValidators.requiredField(
                        v,
                        label: 'Description',
                      ),
                    ),
                    const SizedBox(height: 12),
                    Row(
                      children: [
                        Expanded(
                          child: TextFormField(
                            controller: priceController,
                            keyboardType: TextInputType.number,
                            decoration:
                                const InputDecoration(labelText: 'Price (Rp)'),
                            validator: (v) => FormValidators.positiveInt(
                              v,
                              label: 'Price',
                            ),
                          ),
                        ),
                        const SizedBox(width: 10),
                        Expanded(
                          child: TextFormField(
                            controller: stockController,
                            keyboardType: TextInputType.number,
                            decoration:
                                const InputDecoration(labelText: 'Stock'),
                            validator: (v) => FormValidators.nonNegativeInt(
                              v,
                              label: 'Stock',
                            ),
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    DropdownButtonFormField<String>(
                      key: ValueKey(categoryId),
                      initialValue: categoryId,
                      decoration: const InputDecoration(labelText: 'Category'),
                      items: categories
                          .map(
                            (c) => DropdownMenuItem(
                              value: c.id,
                              child: Text(c.name),
                            ),
                          )
                          .toList(),
                      onChanged: (v) {
                        if (v != null) setDialogState(() => categoryId = v);
                      },
                    ),
                    const SizedBox(height: 12),
                    DropdownButtonFormField<String>(
                      key: ValueKey(condition),
                      initialValue: condition,
                      decoration: const InputDecoration(labelText: 'Condition'),
                      items: const [
                        DropdownMenuItem(value: 'New', child: Text('New')),
                        DropdownMenuItem(
                          value: 'Like New',
                          child: Text('Like New'),
                        ),
                        DropdownMenuItem(
                          value: 'Good (Used)',
                          child: Text('Good (Used)'),
                        ),
                      ],
                      onChanged: (v) {
                        if (v != null) setDialogState(() => condition = v);
                      },
                    ),
                    const SizedBox(height: 8),
                    SwitchListTile(
                      contentPadding: EdgeInsets.zero,
                      title: const Text('Available for buyers'),
                      value: isAvailable,
                      onChanged: (v) => setDialogState(() => isAvailable = v),
                    ),
                  ],
                ),
              ),
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(dialogContext).pop(false),
              child: const Text('Cancel'),
            ),
            ElevatedButton(
              onPressed: () {
                if (formKey.currentState!.validate()) {
                  Navigator.of(dialogContext).pop(true);
                }
              },
              child: Text(existing == null ? 'Add Product' : 'Save Changes'),
            ),
          ],
        ),
      ),
    );

    if (saved == true) {
      final category = categories.firstWhere((c) => c.id == categoryId);
      final parsedStock = int.parse(stockController.text.trim());
      final product = ProductModel(
        id: existing?.id ?? 'prod_${DateTime.now().millisecondsSinceEpoch}',
        storeId: store.id,
        name: nameController.text.trim(),
        description: descController.text.trim(),
        price: int.parse(priceController.text.trim()),
        categoryId: categoryId,
        stock: parsedStock,
        isAvailable: parsedStock > 0 ? isAvailable : false,
        rating: existing?.rating ?? 5.0,
        reviewCount: existing?.reviewCount ?? 0,
        visualKind: category.kind,
        accentHex: existing?.accentHex ?? store.accentHex,
        createdAt: existing?.createdAt ?? DateTime.now(),
        condition: condition,
        isFeatured: existing?.isFeatured ?? false,
        isPopular: existing?.isPopular ?? false,
      );

      if (existing == null) {
        ref.read(productsProvider.notifier).addProduct(product);
      } else {
        ref.read(productsProvider.notifier).updateProduct(product);
      }
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(
              existing == null
                  ? 'Product added to local catalog.'
                  : 'Product updated in local catalog.',
            ),
          ),
        );
      }
    }

    nameController.dispose();
    descController.dispose();
    priceController.dispose();
    stockController.dispose();
  }

  Future<void> _confirmDelete(ProductModel product) async {
    final ok = await showDialog<bool>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: const Text('Delete Product'),
        content: Text('Remove "${product.name}" from local mock catalog?'),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(dialogContext).pop(false),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            style: ElevatedButton.styleFrom(backgroundColor: AppColors.error),
            onPressed: () => Navigator.of(dialogContext).pop(true),
            child: const Text('Delete'),
          ),
        ],
      ),
    );
    if (ok == true) {
      ref.read(productsProvider.notifier).deleteProduct(product.id);
    }
  }

  @override
  Widget build(BuildContext context) {
    final store = ref.watch(activeSellerStoreProvider);
    if (store == null) {
      return const EmptyStateView(
        icon: Icons.storefront_outlined,
        title: 'No store available',
        message: 'Switch to a verified Seller account to manage products.',
      );
    }

    final all = ref
        .watch(productsProvider)
        .where((p) => p.storeId == store.id)
        .toList();
    final filtered = all.where((p) {
      if (_stockFilter == 'low') return p.isLowStock;
      if (_stockFilter == 'out') return !p.isInStock;
      return true;
    }).toList();

    return Padding(
      padding: AppBreakpoints.pagePadding(MediaQuery.sizeOf(context).width),
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 1180),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Wrap(
                spacing: 10,
                runSpacing: 10,
                alignment: WrapAlignment.spaceBetween,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: [
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: [
                      ChoiceChip(
                        label: Text('All (${all.length})'),
                        selected: _stockFilter == 'all',
                        onSelected: (_) => setState(() => _stockFilter = 'all'),
                      ),
                      ChoiceChip(
                        label: Text(
                          'Low Stock (${all.where((p) => p.isLowStock).length})',
                        ),
                        selected: _stockFilter == 'low',
                        onSelected: (_) => setState(() => _stockFilter = 'low'),
                      ),
                      ChoiceChip(
                        label: Text(
                          'Out of Stock (${all.where((p) => !p.isInStock).length})',
                        ),
                        selected: _stockFilter == 'out',
                        onSelected: (_) => setState(() => _stockFilter = 'out'),
                      ),
                    ],
                  ),
                  ElevatedButton.icon(
                    onPressed: () => _showProductForm(),
                    icon: const Icon(Icons.add_rounded, size: 18),
                    label: const Text('Add Product'),
                  ),
                ],
              ),
              const SizedBox(height: 14),
              Expanded(
                child: filtered.isEmpty
                    ? EmptyStateView(
                        icon: Icons.inventory_2_outlined,
                        title: 'No products in this filter',
                        message: 'Add a new campus product or switch the stock filter.',
                        actionLabel: 'Add Product',
                        onAction: () => _showProductForm(),
                      )
                    : ListView.separated(
                        itemCount: filtered.length,
                        separatorBuilder: (_, __) => const SizedBox(height: 10),
                        itemBuilder: (context, index) {
                          final product = filtered[index];
                          final accent = Color(product.accentHex);
                          return Container(
                            padding: const EdgeInsets.all(14),
                            decoration: BoxDecoration(
                              color: AppColors.white,
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(color: AppColors.border),
                            ),
                            child: Wrap(
                              spacing: 12,
                              runSpacing: 10,
                              crossAxisAlignment: WrapCrossAlignment.center,
                              children: [
                                Container(
                                  width: 52,
                                  height: 52,
                                  decoration: BoxDecoration(
                                    color: accent.withValues(alpha: 0.12),
                                    borderRadius: BorderRadius.circular(10),
                                  ),
                                  child: Icon(
                                    product.visualKind.icon,
                                    color: accent,
                                  ),
                                ),
                                ConstrainedBox(
                                  constraints: const BoxConstraints(
                                    minWidth: 180,
                                    maxWidth: 360,
                                  ),
                                  child: Column(
                                    crossAxisAlignment:
                                        CrossAxisAlignment.start,
                                    children: [
                                      Text(
                                        product.name,
                                        style: const TextStyle(
                                          fontWeight: FontWeight.w600,
                                          fontSize: 14.5,
                                        ),
                                      ),
                                      const SizedBox(height: 2),
                                      Text(
                                        AppFormatters.currency(product.price),
                                        style: const TextStyle(
                                          color: AppColors.primaryAccessible,
                                          fontWeight: FontWeight.w700,
                                        ),
                                      ),
                                      const SizedBox(height: 4),
                                      if (!product.isInStock)
                                        const StatusBadge(
                                          label: 'Out of Stock',
                                          backgroundColor: AppColors.errorLight,
                                          foregroundColor: AppColors.error,
                                        )
                                      else if (product.isLowStock)
                                        const StatusBadge(
                                          label: 'Low Stock',
                                          backgroundColor:
                                              AppColors.warningLight,
                                          foregroundColor: AppColors.warning,
                                        )
                                      else
                                        const StatusBadge(
                                          label: 'Available',
                                          backgroundColor:
                                              AppColors.successLight,
                                          foregroundColor: AppColors.success,
                                        ),
                                    ],
                                  ),
                                ),
                                Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    IconButton(
                                      tooltip: 'Decrease stock',
                                      icon: const Icon(
                                        Icons.remove_circle_outline_rounded,
                                      ),
                                      onPressed: product.stock > 0
                                          ? () => ref
                                              .read(productsProvider.notifier)
                                              .updateStock(
                                                product.id,
                                                product.stock - 1,
                                              )
                                          : null,
                                    ),
                                    Text(
                                      'Stock: ${product.stock}',
                                      style: const TextStyle(
                                        fontWeight: FontWeight.w600,
                                      ),
                                    ),
                                    IconButton(
                                      tooltip: 'Increase stock',
                                      icon: const Icon(
                                        Icons.add_circle_outline_rounded,
                                      ),
                                      onPressed: () => ref
                                          .read(productsProvider.notifier)
                                          .updateStock(
                                            product.id,
                                            product.stock + 1,
                                          ),
                                    ),
                                  ],
                                ),
                                Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    IconButton(
                                      tooltip: 'Edit product',
                                      icon: const Icon(Icons.edit_outlined),
                                      onPressed: () =>
                                          _showProductForm(existing: product),
                                    ),
                                    IconButton(
                                      tooltip: 'Delete product',
                                      icon: const Icon(
                                        Icons.delete_outline_rounded,
                                        color: AppColors.error,
                                      ),
                                      onPressed: () => _confirmDelete(product),
                                    ),
                                  ],
                                ),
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
