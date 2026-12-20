import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/constants/app_colors.dart';
import '../../core/responsive/breakpoints.dart';
import '../../core/utils/formatters.dart';
import '../../data/models/product_model.dart';
import '../../data/models/store_model.dart';
import '../../providers/app_providers.dart';
import '../../shared/layouts/adaptive_role_scaffold.dart';
import '../../shared/widgets/common_widgets.dart';
import '../../shared/widgets/product_card.dart';
import 'chat/buyer_chat_list_view.dart';
import 'products/buyer_explore_view.dart';
import 'profile/buyer_profile_view.dart';

class BuyerShell extends ConsumerStatefulWidget {
  const BuyerShell({super.key, this.initialTab = 0});

  final int initialTab;

  @override
  ConsumerState<BuyerShell> createState() => _BuyerShellState();
}

class _BuyerShellState extends ConsumerState<BuyerShell> {
  late int _tabIndex;
  String? _exploreInitialQuery;
  String? _exploreInitialCategory;

  @override
  void initState() {
    super.initState();
    _tabIndex = widget.initialTab.clamp(0, 3);
  }

  void _openExplore({String? query, String? categoryId}) {
    setState(() {
      _exploreInitialQuery = query;
      _exploreInitialCategory = categoryId;
      _tabIndex = 1;
    });
  }

  @override
  Widget build(BuildContext context) {
    final user = ref.watch(authProvider).user;
    final conversations = ref.watch(chatProvider).conversations;
    final unread = conversations
        .where((c) => user == null || c.buyerUserId == user.id)
        .fold<int>(0, (sum, c) => sum + c.unreadCount);

    final pages = [
      _BuyerHomeView(
        onSearch: (q) => _openExplore(query: q),
        onSelectCategory: (catId) => _openExplore(categoryId: catId),
        onViewAll: () => _openExplore(),
      ),
      BuyerExploreView(
        key: ValueKey('explore_${_exploreInitialQuery ?? ''}_${_exploreInitialCategory ?? ''}'),
        initialQuery: _exploreInitialQuery ?? '',
        initialCategoryId: _exploreInitialCategory,
      ),
      const BuyerChatListView(),
      const BuyerProfileView(),
    ];

    return AdaptiveRoleScaffold(
      roleLabel: 'Buyer',
      selectedIndex: _tabIndex,
      onDestinationSelected: (i) => setState(() => _tabIndex = i),
      destinations: [
        const RoleNavDestination(
          label: 'Home',
          icon: Icons.home_outlined,
          selectedIcon: Icons.home_rounded,
        ),
        const RoleNavDestination(
          label: 'Explore',
          icon: Icons.search_outlined,
          selectedIcon: Icons.search_rounded,
        ),
        RoleNavDestination(
          label: 'Chat',
          icon: Icons.chat_bubble_outline_rounded,
          selectedIcon: Icons.chat_bubble_rounded,
          badgeCount: unread,
        ),
        const RoleNavDestination(
          label: 'Profile',
          icon: Icons.person_outline_rounded,
          selectedIcon: Icons.person_rounded,
        ),
      ],
      body: pages[_tabIndex],
    );
  }
}

class _BuyerHomeView extends ConsumerStatefulWidget {
  const _BuyerHomeView({
    required this.onSearch,
    required this.onSelectCategory,
    required this.onViewAll,
  });

  final ValueChanged<String> onSearch;
  final ValueChanged<String> onSelectCategory;
  final VoidCallback onViewAll;

  @override
  ConsumerState<_BuyerHomeView> createState() => _BuyerHomeViewState();
}

class _BuyerHomeViewState extends ConsumerState<_BuyerHomeView> {
  final _searchController = TextEditingController();

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  StoreModel? _findStore(List<StoreModel> stores, String storeId) {
    for (final s in stores) {
      if (s.id == storeId) return s;
    }
    return null;
  }

  @override
  Widget build(BuildContext context) {
    final user = ref.watch(authProvider).user;
    final categories = ref.watch(categoriesProvider);
    final products = ref.watch(productsProvider);
    final stores = ref.watch(storesProvider);

    final featured = products.where((p) => p.isFeatured).toList();
    final popular = products.where((p) => p.isPopular).toList();
    final recent = List<ProductModel>.of(products)
      ..sort((a, b) => b.createdAt.compareTo(a.createdAt));
    final recommended = List<ProductModel>.of(products)
      ..sort((a, b) => b.rating.compareTo(a.rating));

    return LayoutBuilder(
      builder: (context, constraints) {
        final width = constraints.maxWidth;
        final padding = AppBreakpoints.pagePadding(width);
        final columns = AppBreakpoints.productGridColumns(width);

        Widget buildGrid(List<ProductModel> items) {
          return GridView.builder(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: columns,
              crossAxisSpacing: 12,
              mainAxisSpacing: 12,
              childAspectRatio: 0.72,
            ),
            itemCount: items.length,
            itemBuilder: (context, index) {
              final product = items[index];
              return ProductCard(
                product: product,
                store: _findStore(stores, product.storeId),
                onTap: () => context.push('/buyer/product/${product.id}'),
              );
            },
          );
        }

        return SingleChildScrollView(
          padding: padding,
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 1280),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(20),
                    decoration: BoxDecoration(
                      color: AppColors.white,
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: AppColors.border),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Hello, ${user?.name ?? 'Student'}',
                          style: Theme.of(context).textTheme.headlineSmall,
                        ),
                        const SizedBox(height: 4),
                        Text(
                          'Discover items sold by verified students around ${user?.faculty ?? 'your campus'}.',
                          style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                                color: AppColors.textSecondary,
                              ),
                        ),
                        const SizedBox(height: 16),
                        Row(
                          children: [
                            Expanded(
                              child: TextField(
                                controller: _searchController,
                                textInputAction: TextInputAction.search,
                                onSubmitted: widget.onSearch,
                                decoration: const InputDecoration(
                                  hintText:
                                      'Search textbooks, iced coffee, USB-C hub...',
                                  prefixIcon: Icon(Icons.search_rounded),
                                ),
                              ),
                            ),
                            const SizedBox(width: 10),
                            ElevatedButton(
                              onPressed: () =>
                                  widget.onSearch(_searchController.text),
                              child: const Text('Search'),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 22),
                  SectionHeader(
                    title: 'Categories',
                    subtitle: 'Browse campus essentials by category',
                    actionLabel: 'Explore all',
                    onAction: widget.onViewAll,
                  ),
                  const SizedBox(height: 10),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: categories
                        .map(
                          (cat) => ActionChip(
                            avatar: Icon(
                              cat.kind.icon,
                              size: 16,
                              color: AppColors.primaryDark,
                            ),
                            label: Text(cat.name),
                            onPressed: () => widget.onSelectCategory(cat.id),
                          ),
                        )
                        .toList(),
                  ),
                  const SizedBox(height: 26),
                  SectionHeader(
                    title: 'Featured Products',
                    subtitle: 'Highlighted listings from campus sellers',
                    actionLabel: 'See all',
                    onAction: widget.onViewAll,
                  ),
                  const SizedBox(height: 12),
                  buildGrid(featured.take(columns).toList()),
                  const SizedBox(height: 28),
                  SectionHeader(
                    title: 'Recently Added',
                    subtitle: 'Newest items listed by students',
                    actionLabel: 'Sort by newest',
                    onAction: widget.onViewAll,
                  ),
                  const SizedBox(height: 12),
                  buildGrid(recent.take(columns).toList()),
                  const SizedBox(height: 28),
                  SectionHeader(
                    title: 'Popular Campus Products',
                    subtitle: 'Frequently checked items across faculties',
                  ),
                  const SizedBox(height: 12),
                  SizedBox(
                    height: 112,
                    child: ListView.separated(
                      scrollDirection: Axis.horizontal,
                      itemCount: popular.length,
                      separatorBuilder: (_, __) => const SizedBox(width: 12),
                      itemBuilder: (context, index) {
                        final item = popular[index];
                        final store = _findStore(stores, item.storeId);
                        final accent = Color(item.accentHex);
                        return InkWell(
                          onTap: () => context.push('/buyer/product/${item.id}'),
                          borderRadius: BorderRadius.circular(12),
                          child: Container(
                            width: 280,
                            padding: const EdgeInsets.all(12),
                            decoration: BoxDecoration(
                              color: AppColors.white,
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(color: AppColors.border),
                            ),
                            child: Row(
                              children: [
                                Container(
                                  width: 68,
                                  height: 68,
                                  decoration: BoxDecoration(
                                    color: accent.withValues(alpha: 0.12),
                                    borderRadius: BorderRadius.circular(10),
                                  ),
                                  child: Icon(
                                    item.visualKind.icon,
                                    color: accent,
                                    size: 28,
                                  ),
                                ),
                                const SizedBox(width: 12),
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    mainAxisAlignment: MainAxisAlignment.center,
                                    children: [
                                      Text(
                                        item.name,
                                        maxLines: 2,
                                        overflow: TextOverflow.ellipsis,
                                        style: const TextStyle(
                                          fontWeight: FontWeight.w600,
                                          fontSize: 13.5,
                                        ),
                                      ),
                                      const SizedBox(height: 4),
                                      Text(
                                        AppFormatters.currency(item.price),
                                        style: const TextStyle(
                                          color: AppColors.primaryAccessible,
                                          fontWeight: FontWeight.w700,
                                          fontSize: 13,
                                        ),
                                      ),
                                      if (store != null)
                                        Text(
                                          store.name,
                                          maxLines: 1,
                                          overflow: TextOverflow.ellipsis,
                                          style: const TextStyle(
                                            fontSize: 11.5,
                                            color: AppColors.textSecondary,
                                          ),
                                        ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                          ),
                        );
                      },
                    ),
                  ),
                  const SizedBox(height: 28),
                  SectionHeader(
                    title: 'Recommended for You',
                    subtitle: 'Top rated listings from local mock reviews',
                    actionLabel: 'Browse catalog',
                    onAction: widget.onViewAll,
                  ),
                  const SizedBox(height: 12),
                  buildGrid(recommended.take(columns).toList()),
                  const SizedBox(height: 12),
                ],
              ),
            ),
          ),
        );
      },
    );
  }
}
