import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../core/constants/app_colors.dart';
import '../../core/responsive/breakpoints.dart';
import '../../features/demo/role_switcher/demo_role_switcher.dart';
import '../../providers/app_providers.dart';
import '../widgets/brand_logo.dart';
import '../widgets/status_badge.dart';

class RoleNavDestination {
  const RoleNavDestination({
    required this.label,
    required this.icon,
    required this.selectedIcon,
    this.badgeCount = 0,
  });

  final String label;
  final IconData icon;
  final IconData selectedIcon;
  final int badgeCount;
}

class AdaptiveRoleScaffold extends ConsumerWidget {
  const AdaptiveRoleScaffold({
    super.key,
    required this.roleLabel,
    required this.destinations,
    required this.selectedIndex,
    required this.onDestinationSelected,
    required this.body,
    this.topActions = const [],
  });

  final String roleLabel;
  final List<RoleNavDestination> destinations;
  final int selectedIndex;
  final ValueChanged<int> onDestinationSelected;
  final Widget body;
  final List<Widget> topActions;

  Widget _buildIcon(IconData icon, int badgeCount) {
    if (badgeCount <= 0) return Icon(icon);
    return Badge(
      label: Text('$badgeCount'),
      backgroundColor: AppColors.error,
      child: Icon(icon),
    );
  }

  Future<void> _logout(BuildContext context, WidgetRef ref) async {
    await ref.read(authProvider.notifier).logout();
    if (context.mounted) {
      context.go('/login');
    }
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final auth = ref.watch(authProvider);
    final user = auth.user;

    return LayoutBuilder(
      builder: (context, constraints) {
        final width = constraints.maxWidth;
        final isMobile = width < AppBreakpoints.tablet;
        final isTablet =
            width >= AppBreakpoints.tablet && width < AppBreakpoints.smallDesktop;

        final pageTitle = destinations[selectedIndex].label;

        if (isMobile) {
          return Scaffold(
            appBar: AppBar(
              title: const BrandLogo(size: 30),
              actions: [
                ...topActions,
                const Padding(
                  padding: EdgeInsets.only(right: 6),
                  child: Center(child: DemoRoleSwitcher(compact: true)),
                ),
                IconButton(
                  tooltip: 'Logout',
                  icon: const Icon(Icons.logout_rounded, size: 20),
                  onPressed: () => _logout(context, ref),
                ),
              ],
            ),
            body: SafeArea(child: body),
            bottomNavigationBar: NavigationBar(
              selectedIndex: selectedIndex,
              onDestinationSelected: onDestinationSelected,
              destinations: destinations
                  .map(
                    (d) => NavigationDestination(
                      icon: _buildIcon(d.icon, d.badgeCount),
                      selectedIcon: _buildIcon(d.selectedIcon, d.badgeCount),
                      label: d.label,
                    ),
                  )
                  .toList(),
            ),
          );
        }

        if (isTablet) {
          return Scaffold(
            body: SafeArea(
              child: Row(
                children: [
                  NavigationRail(
                    selectedIndex: selectedIndex,
                    onDestinationSelected: onDestinationSelected,
                    backgroundColor: AppColors.white,
                    indicatorColor: AppColors.primaryLight,
                    labelType: NavigationRailLabelType.all,
                    leading: const Padding(
                      padding: EdgeInsets.symmetric(vertical: 12),
                      child: BrandLogo(size: 34, showText: false),
                    ),
                    trailing: Expanded(
                      child: Align(
                        alignment: Alignment.bottomCenter,
                        child: Padding(
                          padding: const EdgeInsets.only(bottom: 12),
                          child: IconButton(
                            tooltip: 'Logout',
                            icon: const Icon(Icons.logout_rounded),
                            onPressed: () => _logout(context, ref),
                          ),
                        ),
                      ),
                    ),
                    destinations: destinations
                        .map(
                          (d) => NavigationRailDestination(
                            icon: _buildIcon(d.icon, d.badgeCount),
                            selectedIcon:
                                _buildIcon(d.selectedIcon, d.badgeCount),
                            label: Text(d.label),
                          ),
                        )
                        .toList(),
                  ),
                  const VerticalDivider(width: 1),
                  Expanded(
                    child: Column(
                      children: [
                        _TopBar(
                          title: pageTitle,
                          roleLabel: roleLabel,
                          userName: user?.name ?? 'Demo User',
                          userInitials: user?.initials ?? 'SM',
                          topActions: topActions,
                        ),
                        const Divider(height: 1),
                        Expanded(child: body),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          );
        }

        // Desktop persistent sidebar + top navigation
        return Scaffold(
          body: SafeArea(
            child: Row(
              children: [
                Container(
                  width: 248,
                  color: AppColors.white,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      const Padding(
                        padding: EdgeInsets.fromLTRB(18, 20, 18, 12),
                        child: BrandLogo(size: 34),
                      ),
                      Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 18),
                        child: Row(
                          children: [
                            StatusBadge(
                              label: roleLabel,
                              backgroundColor: AppColors.primaryLight,
                              foregroundColor: AppColors.primaryAccessible,
                            ),
                            const SizedBox(width: 6),
                            const StatusBadge(
                              label: 'Mockup',
                              backgroundColor: AppColors.background,
                              foregroundColor: AppColors.textSecondary,
                            ),
                          ],
                        ),
                      ),
                      const SizedBox(height: 16),
                      const Divider(height: 1),
                      Expanded(
                        child: ListView.builder(
                          padding: const EdgeInsets.all(12),
                          itemCount: destinations.length,
                          itemBuilder: (context, index) {
                            final item = destinations[index];
                            final selected = index == selectedIndex;
                            return Padding(
                              padding: const EdgeInsets.only(bottom: 4),
                              child: ListTile(
                                selected: selected,
                                selectedTileColor: AppColors.primaryLight,
                                shape: RoundedRectangleBorder(
                                  borderRadius: BorderRadius.circular(10),
                                ),
                                leading: _buildIcon(
                                  selected ? item.selectedIcon : item.icon,
                                  item.badgeCount,
                                ),
                                iconColor: selected
                                    ? AppColors.primaryAccessible
                                    : AppColors.textSecondary,
                                textColor: selected
                                    ? AppColors.primaryAccessible
                                    : AppColors.textPrimary,
                                title: Text(
                                  item.label,
                                  style: TextStyle(
                                    fontSize: 14,
                                    fontWeight: selected
                                        ? FontWeight.w600
                                        : FontWeight.w500,
                                  ),
                                ),
                                onTap: () => onDestinationSelected(index),
                              ),
                            );
                          },
                        ),
                      ),
                      const Divider(height: 1),
                      Padding(
                        padding: const EdgeInsets.all(12),
                        child: OutlinedButton.icon(
                          onPressed: () => _logout(context, ref),
                          icon: const Icon(Icons.logout_rounded, size: 18),
                          label: const Text('Logout'),
                        ),
                      ),
                    ],
                  ),
                ),
                const VerticalDivider(width: 1),
                Expanded(
                  child: Column(
                    children: [
                      _TopBar(
                        title: pageTitle,
                        roleLabel: roleLabel,
                        userName: user?.name ?? 'Demo User',
                        userInitials: user?.initials ?? 'SM',
                        topActions: topActions,
                      ),
                      const Divider(height: 1),
                      Expanded(child: body),
                    ],
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}

class _TopBar extends StatelessWidget {
  const _TopBar({
    required this.title,
    required this.roleLabel,
    required this.userName,
    required this.userInitials,
    required this.topActions,
  });

  final String title;
  final String roleLabel;
  final String userName;
  final String userInitials;
  final List<Widget> topActions;

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 64,
      color: AppColors.white,
      padding: const EdgeInsets.symmetric(horizontal: 24),
      child: Row(
        children: [
          Expanded(
            child: Text(
              title,
              overflow: TextOverflow.ellipsis,
              style: Theme.of(context).textTheme.titleLarge,
            ),
          ),
          ...topActions,
          const SizedBox(width: 8),
          const DemoRoleSwitcher(compact: true),
          const SizedBox(width: 12),
          CircleAvatar(
            radius: 17,
            backgroundColor: AppColors.primaryLight,
            child: Text(
              userInitials,
              style: const TextStyle(
                fontSize: 12,
                fontWeight: FontWeight.w600,
                color: AppColors.primaryAccessible,
              ),
            ),
          ),
          const SizedBox(width: 8),
          Column(
            mainAxisAlignment: MainAxisAlignment.center,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                userName,
                style: const TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w600,
                  color: AppColors.textPrimary,
                ),
              ),
              Text(
                roleLabel,
                style: const TextStyle(
                  fontSize: 11,
                  color: AppColors.textSecondary,
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
