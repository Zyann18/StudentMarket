import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/constants/app_colors.dart';
import '../../../core/responsive/breakpoints.dart';
import '../../../data/models/store_model.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/enums/app_enums.dart';
import '../../../shared/widgets/common_widgets.dart';
import '../../../shared/widgets/product_card.dart';

class BuyerExploreView extends ConsumerStatefulWidget {
  const BuyerExploreView({
    super.key,
    this.initialQuery = '',
    this.initialCategoryId,
  });

  final String initialQuery;
  final String? initialCategoryId;

  @override
  ConsumerState<BuyerExploreView> createState() => _BuyerExploreViewState();
}

class _BuyerExploreViewState extends ConsumerState<BuyerExploreView> {
  late final TextEditingController _searchController;
  String? _selectedCategoryId;
  bool _inStockOnly = false;
  int? _maxPrice;
  ProductSortOption _sortOption = ProductSortOption.newest;

  @override
  void initState() {
    super.initState();
    _searchController = TextEditingController(text: widget.initialQuery);
    _selectedCategoryId = widget.initialCategoryId;
  }

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  void _resetFilters() {
    setState(() {
      _searchController.clear();
      _selectedCategoryId = null;
      _inStockOnly = false;
      _maxPrice = null;
      _sortOption = ProductSortOption.newest;
    });
  }

  StoreModel? _findStore(List<StoreModel> stores, String id) {
    for (final s in stores) {
      if (s.id == id) return s;
    }
    return null;
  }

  @override
  Widget build(BuildContext context) {
    final categories = ref.watch(categoriesProvider);
    final allProducts = ref.watch(productsProvider);
    final stores = ref.watch(storesProvider);
    final query = _searchController.text.trim().toLowerCase();

    final filtered = allProducts.where((p) {
      if (query.isNotEmpty &&
          !p.name.toLowerCase().contains(query) &&
          !p.description.toLowerCase().contains(query)) {
        return false;
      }
      if (_selectedCategoryId != null && p.categoryId != _selectedCategoryId) {
        return false;
      }
      if (_inStockOnly && !p.isInStock) {
        return false;
      }
      if (_maxPrice != null && p.price > _maxPrice!) {
        return false;
      }
      return true;
    }).toList();

    switch (_sortOption) {
      case ProductSortOption.newest:
        filtered.sort((a, b) => b.createdAt.compareTo(a.createdAt));
      case ProductSortOption.priceLowToHigh:
        filtered.sort((a, b) => a.price.compareTo(b.price));
      case ProductSortOption.priceHighToLow:
        filtered.sort((a, b) => b.price.compareTo(a.price));
      case ProductSortOption.highestRated:
        filtered.sort((a, b) => b.rating.compareTo(a.rating));
    }

    return LayoutBuilder(
      builder: (context, constraints) {
        final width = constraints.maxWidth;
        final padding = AppBreakpoints.pagePadding(width);
        final columns = AppBreakpoints.productGridColumns(width);

        return Padding(
          padding: padding,
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 1280),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    padding: const EdgeInsets.all(14),
                    decoration: BoxDecoration(
                      color: AppColors.white,
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: AppColors.border),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        TextField(
                          controller: _searchController,
                          onChanged: (_) => setState(() {}),
                          decoration: InputDecoration(
                            hintText: 'Search products by name or keyword...',
                            prefixIcon: const Icon(Icons.search_rounded),
                            suffixIcon: _searchController.text.isNotEmpty
                                ? IconButton(
                                    tooltip: 'Clear search',
                                    icon: const Icon(Icons.close_rounded),
                                    onPressed: () {
                                      _searchController.clear();
                                      setState(() {});
                                    },
                                  )
                                : null,
                          ),
                        ),
                        const SizedBox(height: 12),
                        Wrap(
                          spacing: 8,
                          runSpacing: 8,
                          crossAxisAlignment: WrapCrossAlignment.center,
                          children: [
                            ChoiceChip(
                              label: const Text('All'),
                              selected: _selectedCategoryId == null,
                              onSelected: (_) =>
                                  setState(() => _selectedCategoryId = null),
                            ),
                            ...categories.map(
                              (c) => ChoiceChip(
                                label: Text(c.name),
                                selected: _selectedCategoryId == c.id,
                                onSelected: (_) =>
                                    setState(() => _selectedCategoryId = c.id),
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 12),
                        Wrap(
                          spacing: 12,
                          runSpacing: 10,
                          crossAxisAlignment: WrapCrossAlignment.center,
                          children: [
                            FilterChip(
                              label: const Text('In stock only'),
                              selected: _inStockOnly,
                              onSelected: (v) =>
                                  setState(() => _inStockOnly = v),
                            ),
                            SizedBox(
                              width: 175,
                              child: DropdownButtonFormField<int?>(
                                key: ValueKey(_maxPrice),
                                initialValue: _maxPrice,
                                decoration: const InputDecoration(
                                  labelText: 'Max Price',
                                  isDense: true,
                                ),
                                items: const [
                                  DropdownMenuItem<int?>(
                                    value: null,
                                    child: Text('Any price'),
                                  ),
                                  DropdownMenuItem<int?>(
                                    value: 50000,
                                    child: Text('Under Rp 50.000'),
                                  ),
                                  DropdownMenuItem<int?>(
                                    value: 100000,
                                    child: Text('Under Rp 100.000'),
                                  ),
                                  DropdownMenuItem<int?>(
                                    value: 200000,
                                    child: Text('Under Rp 200.000'),
                                  ),
                                ],
                                onChanged: (v) =>
                                    setState(() => _maxPrice = v),
                              ),
                            ),
                            SizedBox(
                              width: 195,
                              child: DropdownButtonFormField<ProductSortOption>(
                                key: ValueKey(_sortOption),
                                initialValue: _sortOption,
                                decoration: const InputDecoration(
                                  labelText: 'Sort by',
                                  isDense: true,
                                ),
                                items: ProductSortOption.values
                                    .map(
                                      (s) => DropdownMenuItem(
                                        value: s,
                                        child: Text(s.label),
                                      ),
                                    )
                                    .toList(),
                                onChanged: (v) {
                                  if (v != null) setState(() => _sortOption = v);
                                },
                              ),
                            ),
                            TextButton.icon(
                              onPressed: _resetFilters,
                              icon: const Icon(Icons.refresh_rounded, size: 16),
                              label: const Text('Reset'),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 12),
                  Text(
                    'Showing ${filtered.length} of ${allProducts.length} campus listings',
                    style: Theme.of(context).textTheme.bodySmall,
                  ),
                  const SizedBox(height: 12),
                  Expanded(
                    child: filtered.isEmpty
                        ? EmptyStateView(
                            icon: Icons.search_off_rounded,
                            title: 'No matching products',
                            message:
                                'No campus products matched your current search or filter settings.',
                            actionLabel: 'Clear Filters',
                            onAction: _resetFilters,
                          )
                        : GridView.builder(
                            gridDelegate:
                                SliverGridDelegateWithFixedCrossAxisCount(
                              crossAxisCount: columns,
                              crossAxisSpacing: 12,
                              mainAxisSpacing: 12,
                              childAspectRatio: 0.72,
                            ),
                            itemCount: filtered.length,
                            itemBuilder: (context, index) {
                              final product = filtered[index];
                              return ProductCard(
                                product: product,
                                store: _findStore(stores, product.storeId),
                                onTap: () => context
                                    .push('/buyer/product/${product.id}'),
                              );
                            },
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
