import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/constants/app_colors.dart';
import '../../../core/responsive/breakpoints.dart';
import '../../../core/utils/formatters.dart';
import '../../../data/models/store_model.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/enums/app_enums.dart';
import '../../../shared/widgets/common_widgets.dart';
import '../../../shared/widgets/status_badge.dart';

class AdminSellersView extends ConsumerStatefulWidget {
  const AdminSellersView({super.key});

  @override
  ConsumerState<AdminSellersView> createState() => _AdminSellersViewState();
}

class _AdminSellersViewState extends ConsumerState<AdminSellersView> {
  final _searchController = TextEditingController();
  VerificationStatus? _statusFilter;

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  Future<void> _showSellerDetail(StoreModel store) async {
    final rejectReasonController = TextEditingController();
    await showDialog<void>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: Row(
          children: [
            Expanded(child: Text(store.name)),
            StatusBadge.verification(store.verificationStatus),
          ],
        ),
        content: SizedBox(
          width: 480,
          child: SingleChildScrollView(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisSize: MainAxisSize.min,
              children: [
                Text('Owner: ${store.ownerName}'),
                Text('Email: ${store.contactEmail}'),
                Text('Phone: ${store.contactPhone}'),
                Text('Category Focus: ${store.categoryFocus}'),
                Text('Pickup Location: ${store.pickupLocation}'),
                Text('Submitted: ${AppFormatters.shortDate(store.submittedAt)}'),
                const SizedBox(height: 10),
                Text(store.description),
                const SizedBox(height: 14),
                const Text(
                  'Submitted Documents (Mock Previews)',
                  style: TextStyle(fontWeight: FontWeight.w600),
                ),
                const SizedBox(height: 6),
                ...store.documentLabels.map(
                  (doc) => Container(
                    margin: const EdgeInsets.only(bottom: 6),
                    padding: const EdgeInsets.all(10),
                    decoration: BoxDecoration(
                      color: AppColors.background,
                      borderRadius: BorderRadius.circular(8),
                      border: Border.all(color: AppColors.border),
                    ),
                    child: Row(
                      children: [
                        const Icon(
                          Icons.description_outlined,
                          size: 18,
                          color: AppColors.primaryDark,
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: Text(doc, style: const TextStyle(fontSize: 12.5)),
                        ),
                      ],
                    ),
                  ),
                ),
                if (store.rejectionReason != null) ...[
                  const SizedBox(height: 10),
                  Text(
                    'Current rejection reason: ${store.rejectionReason}',
                    style: const TextStyle(color: AppColors.error),
                  ),
                ],
                if (store.verificationStatus == VerificationStatus.pending) ...[
                  const SizedBox(height: 12),
                  TextField(
                    controller: rejectReasonController,
                    decoration: const InputDecoration(
                      labelText: 'Rejection reason (required if rejecting)',
                      hintText: 'e.g., KTM image is blurry or expired',
                    ),
                  ),
                ],
              ],
            ),
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(dialogContext).pop(),
            child: const Text('Close'),
          ),
          if (store.verificationStatus == VerificationStatus.pending) ...[
            OutlinedButton(
              onPressed: () {
                final reason = rejectReasonController.text.trim();
                if (reason.isEmpty) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(
                      content: Text('Please enter a rejection reason first.'),
                    ),
                  );
                  return;
                }
                ref.read(storesProvider.notifier).rejectStore(store.id, reason);
                Navigator.of(dialogContext).pop();
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(content: Text('${store.name} marked as Rejected.')),
                );
              },
              child: const Text('Reject'),
            ),
            ElevatedButton(
              onPressed: () {
                ref.read(storesProvider.notifier).approveStore(store.id);
                Navigator.of(dialogContext).pop();
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(content: Text('${store.name} approved as Verified.')),
                );
              },
              child: const Text('Approve Seller'),
            ),
          ],
        ],
      ),
    );
    rejectReasonController.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final stores = ref.watch(storesProvider);
    final query = _searchController.text.trim().toLowerCase();

    final filtered = stores.where((s) {
      if (_statusFilter != null && s.verificationStatus != _statusFilter) {
        return false;
      }
      if (query.isNotEmpty &&
          !s.name.toLowerCase().contains(query) &&
          !s.ownerName.toLowerCase().contains(query)) {
        return false;
      }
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
              TextField(
                controller: _searchController,
                onChanged: (_) => setState(() {}),
                decoration: const InputDecoration(
                  hintText: 'Search seller store or owner name...',
                  prefixIcon: Icon(Icons.search_rounded),
                ),
              ),
              const SizedBox(height: 10),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  ChoiceChip(
                    label: Text('All (${stores.length})'),
                    selected: _statusFilter == null,
                    onSelected: (_) => setState(() => _statusFilter = null),
                  ),
                  ...VerificationStatus.values.map(
                    (st) => ChoiceChip(
                      label: Text(st.label),
                      selected: _statusFilter == st,
                      onSelected: (_) => setState(() => _statusFilter = st),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 14),
              Expanded(
                child: filtered.isEmpty
                    ? EmptyStateView(
                        icon: Icons.storefront_outlined,
                        title: 'No sellers found',
                        message: 'Try clearing the search query or status filter.',
                        actionLabel: 'Reset Filter',
                        onAction: () => setState(() {
                          _searchController.clear();
                          _statusFilter = null;
                        }),
                      )
                    : ListView.separated(
                        itemCount: filtered.length,
                        separatorBuilder: (_, __) => const SizedBox(height: 10),
                        itemBuilder: (context, index) {
                          final store = filtered[index];
                          return Container(
                            padding: const EdgeInsets.all(14),
                            decoration: BoxDecoration(
                              color: AppColors.white,
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(color: AppColors.border),
                            ),
                            child: Wrap(
                              spacing: 12,
                              runSpacing: 8,
                              alignment: WrapAlignment.spaceBetween,
                              crossAxisAlignment: WrapCrossAlignment.center,
                              children: [
                                Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    CircleAvatar(
                                      backgroundColor: Color(store.accentHex)
                                          .withValues(alpha: 0.16),
                                      child: Text(
                                        store.initials,
                                        style: TextStyle(
                                          fontWeight: FontWeight.w700,
                                          color: Color(store.accentHex),
                                        ),
                                      ),
                                    ),
                                    const SizedBox(width: 12),
                                    ConstrainedBox(
                                      constraints: const BoxConstraints(
                                        maxWidth: 420,
                                      ),
                                      child: Column(
                                        crossAxisAlignment:
                                            CrossAxisAlignment.start,
                                        children: [
                                          Text(
                                            store.name,
                                            style: const TextStyle(
                                              fontWeight: FontWeight.w600,
                                              fontSize: 14.5,
                                            ),
                                          ),
                                          Text(
                                            '${store.ownerName} • ${store.categoryFocus} • ${store.contactEmail}',
                                            overflow: TextOverflow.ellipsis,
                                            style: Theme.of(context)
                                                .textTheme
                                                .bodySmall,
                                          ),
                                        ],
                                      ),
                                    ),
                                  ],
                                ),
                                Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    StatusBadge.verification(
                                      store.verificationStatus,
                                    ),
                                    const SizedBox(width: 8),
                                    OutlinedButton(
                                      onPressed: () => _showSellerDetail(store),
                                      child: Text(
                                        store.verificationStatus ==
                                                VerificationStatus.pending
                                            ? 'Review & Verify'
                                            : 'Details',
                                      ),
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
