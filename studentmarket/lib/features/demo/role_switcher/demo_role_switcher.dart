import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_constants.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/enums/app_enums.dart';

/// Demonstration-only role switcher.
///
/// Clearly labeled as "Switch Demo Role" so presenters can switch between
/// Buyer, Seller, and Admin accounts without logging out manually.
class DemoRoleSwitcher extends ConsumerWidget {
  const DemoRoleSwitcher({
    super.key,
    this.compact = false,
  });

  final bool compact;

  Future<void> _confirmAndSwitch(
    BuildContext context,
    WidgetRef ref,
    UserRole targetRole,
  ) async {
    final currentRole = ref.read(authProvider).activeRole;
    if (currentRole == targetRole) return;

    final confirmed = await showDialog<bool>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: const Text('Switch Demo Role'),
        content: Text(
          'End the current ${currentRole?.label ?? ''} demo session and load the '
          'preconfigured ${targetRole.label} demo account?\n\n'
          'Note: This feature is for mockup demonstration only.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(dialogContext).pop(false),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            onPressed: () => Navigator.of(dialogContext).pop(true),
            child: Text('Switch to ${targetRole.label}'),
          ),
        ],
      ),
    );

    if (confirmed == true) {
      await ref.read(authProvider.notifier).switchDemoRole(targetRole);
      if (context.mounted) {
        context.go(targetRole.homeRoute);
      }
    }
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final currentRole = ref.watch(authProvider).activeRole ?? UserRole.buyer;

    if (compact) {
      return PopupMenuButton<UserRole>(
        tooltip: 'Switch Demo Role',
        onSelected: (role) => _confirmAndSwitch(context, ref, role),
        itemBuilder: (context) => UserRole.values
            .map(
              (role) => PopupMenuItem<UserRole>(
                value: role,
                child: Row(
                  children: [
                    Icon(
                      role == currentRole
                          ? Icons.radio_button_checked_rounded
                          : Icons.radio_button_off_rounded,
                      size: 18,
                      color: role == currentRole
                          ? AppColors.primaryDark
                          : AppColors.textSecondary,
                    ),
                    const SizedBox(width: 8),
                    Text('${role.label} (${role.indonesianLabel})'),
                  ],
                ),
              ),
            )
            .toList(),
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
          decoration: BoxDecoration(
            color: AppColors.primaryLight,
            borderRadius: BorderRadius.circular(8),
            border: Border.all(color: AppColors.primary.withValues(alpha: 0.35)),
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Icon(
                Icons.swap_horiz_rounded,
                size: 16,
                color: AppColors.primaryAccessible,
              ),
              const SizedBox(width: 4),
              Text(
                currentRole.label,
                style: const TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w600,
                  color: AppColors.primaryAccessible,
                ),
              ),
            ],
          ),
        ),
      );
    }

    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: AppColors.background,
        borderRadius: BorderRadius.circular(AppConstants.radiusMd),
        border: Border.all(color: AppColors.borderStrong),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Row(
            children: [
              Icon(
                Icons.swap_horiz_rounded,
                size: 18,
                color: AppColors.primaryAccessible,
              ),
              SizedBox(width: 6),
              Text(
                'Switch Demo Role',
                style: TextStyle(
                  fontSize: 13.5,
                  fontWeight: FontWeight.w600,
                  color: AppColors.textPrimary,
                ),
              ),
            ],
          ),
          const SizedBox(height: 4),
          const Text(
            'Demonstration only. Replaces the active local mock session.',
            style: TextStyle(fontSize: 11.5, color: AppColors.textSecondary),
          ),
          const SizedBox(height: 10),
          DropdownButtonFormField<UserRole>(
            key: ValueKey(currentRole),
            initialValue: currentRole,
            decoration: const InputDecoration(
              labelText: 'Current Demo Role',
              isDense: true,
            ),
            items: UserRole.values
                .map(
                  (role) => DropdownMenuItem<UserRole>(
                    value: role,
                    child: Text('${role.label} (${role.indonesianLabel})'),
                  ),
                )
                .toList(),
            onChanged: (role) {
              if (role != null) _confirmAndSwitch(context, ref, role);
            },
          ),
        ],
      ),
    );
  }
}
