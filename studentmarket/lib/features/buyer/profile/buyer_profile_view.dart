import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../core/constants/app_colors.dart';
import '../../../core/responsive/breakpoints.dart';
import '../../../data/models/store_model.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/enums/app_enums.dart';
import '../../../shared/widgets/status_badge.dart';
import '../../demo/role_switcher/demo_role_switcher.dart';

class BuyerProfileView extends ConsumerWidget {
  const BuyerProfileView({super.key});

  StoreModel? _findOwnStore(List<StoreModel> stores, String? userId) {
    if (userId == null) return null;
    for (final s in stores) {
      if (s.ownerUserId == userId) return s;
    }
    return null;
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final user = ref.watch(authProvider).user;
    final stores = ref.watch(storesProvider);
    final ownStore = _findOwnStore(stores, user?.id);

    return SingleChildScrollView(
      padding: AppBreakpoints.pagePadding(MediaQuery.sizeOf(context).width),
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 760),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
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
                          radius: 28,
                          backgroundColor: AppColors.primaryLight,
                          child: Text(
                            user?.initials ?? 'SM',
                            style: const TextStyle(
                              fontSize: 18,
                              fontWeight: FontWeight.w700,
                              color: AppColors.primaryAccessible,
                            ),
                          ),
                        ),
                        const SizedBox(width: 14),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                user?.name ?? 'Demo Buyer',
                                style: Theme.of(context).textTheme.titleLarge,
                              ),
                              Text(
                                user?.email ?? '',
                                style: Theme.of(context).textTheme.bodySmall,
                              ),
                            ],
                          ),
                        ),
                        StatusBadge.demoMode(),
                      ],
                    ),
                    const SizedBox(height: 16),
                    const Divider(),
                    const SizedBox(height: 12),
                    _InfoLine(label: 'Student ID', value: user?.studentId ?? '-'),
                    _InfoLine(
                      label: 'Study Program',
                      value: user?.studyProgram ?? '-',
                    ),
                    _InfoLine(label: 'Faculty', value: user?.faculty ?? '-'),
                    _InfoLine(label: 'Phone', value: user?.phone ?? '-'),
                  ],
                ),
              ),
              const SizedBox(height: 16),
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
                        Expanded(
                          child: Text(
                            'Seller Registration',
                            style: Theme.of(context).textTheme.titleMedium,
                          ),
                        ),
                        if (ownStore != null)
                          StatusBadge.verification(ownStore.verificationStatus),
                      ],
                    ),
                    const SizedBox(height: 6),
                    if (ownStore == null) ...[
                      const Text(
                        'Want to sell items on campus? Submit a store application for local Admin verification.',
                        style: TextStyle(color: AppColors.textSecondary),
                      ),
                      const SizedBox(height: 12),
                      ElevatedButton.icon(
                        onPressed: () => context.push('/buyer/become-seller'),
                        icon: const Icon(Icons.storefront_outlined, size: 18),
                        label: const Text('Apply to Become a Seller'),
                      ),
                    ] else if (ownStore.verificationStatus ==
                        VerificationStatus.pending) ...[
                      Text(
                        'Your application for "${ownStore.name}" is currently Pending Admin review. Switch to the Admin demo role to approve or reject it.',
                        style: const TextStyle(color: AppColors.textSecondary),
                      ),
                    ] else if (ownStore.verificationStatus ==
                        VerificationStatus.approved) ...[
                      Text(
                        'Congratulations! "${ownStore.name}" has been approved in the demo workflow.',
                        style: const TextStyle(color: AppColors.success),
                      ),
                      const SizedBox(height: 12),
                      ElevatedButton.icon(
                        onPressed: () {
                          ref
                              .read(authProvider.notifier)
                              .openApprovedSellerDashboard();
                          context.go('/seller');
                        },
                        icon: const Icon(Icons.dashboard_outlined, size: 18),
                        label: const Text('Open Seller Dashboard'),
                      ),
                    ] else ...[
                      Text(
                        'Application for "${ownStore.name}" was rejected.\n'
                        'Reason: ${ownStore.rejectionReason ?? 'No reason provided.'}',
                        style: const TextStyle(color: AppColors.error),
                      ),
                      const SizedBox(height: 12),
                      OutlinedButton(
                        onPressed: () => context.push('/buyer/become-seller'),
                        child: const Text('Update & Resubmit Application'),
                      ),
                    ],
                  ],
                ),
              ),
              const SizedBox(height: 16),
              const DemoRoleSwitcher(),
              const SizedBox(height: 16),
              OutlinedButton.icon(
                onPressed: () async {
                  await ref.read(authProvider.notifier).logout();
                  if (context.mounted) context.go('/login');
                },
                icon: const Icon(Icons.logout_rounded, size: 18),
                label: const Text('Logout'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _InfoLine extends StatelessWidget {
  const _InfoLine({required this.label, required this.value});

  final String label;
  final String value;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Row(
        children: [
          SizedBox(
            width: 120,
            child: Text(
              label,
              style: const TextStyle(
                color: AppColors.textSecondary,
                fontSize: 13,
              ),
            ),
          ),
          Expanded(
            child: Text(
              value,
              style: const TextStyle(
                fontWeight: FontWeight.w500,
                fontSize: 13.5,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
