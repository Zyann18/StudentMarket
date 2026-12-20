import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../core/constants/app_colors.dart';
import '../../../core/responsive/breakpoints.dart';
import '../../../core/utils/formatters.dart';
import '../../../data/models/report_model.dart';
import '../../../providers/app_providers.dart';
import '../../../shared/enums/app_enums.dart';
import '../../../shared/widgets/common_widgets.dart';
import '../../../shared/widgets/status_badge.dart';

class AdminReportsView extends ConsumerStatefulWidget {
  const AdminReportsView({super.key});

  @override
  ConsumerState<AdminReportsView> createState() => _AdminReportsViewState();
}

class _AdminReportsViewState extends ConsumerState<AdminReportsView> {
  ReportStatus? _statusFilter;

  Future<void> _reviewReport(ReportModel report) async {
    ReportStatus selectedStatus = report.status;
    final notesController =
        TextEditingController(text: report.adminNotes ?? '');

    final saved = await showDialog<bool>(
      context: context,
      builder: (dialogContext) => StatefulBuilder(
        builder: (context, setDialogState) => AlertDialog(
          title: Text('Review ${report.id}'),
          content: SizedBox(
            width: 460,
            child: SingleChildScrollView(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(
                    report.reportedProductName,
                    style: const TextStyle(fontWeight: FontWeight.w600),
                  ),
                  Text('Store: ${report.storeName}'),
                  Text('Reporter: ${report.reporterName}'),
                  Text('Reason: ${report.reason}'),
                  const SizedBox(height: 8),
                  Text(report.description),
                  const SizedBox(height: 14),
                  DropdownButtonFormField<ReportStatus>(
                    key: ValueKey(selectedStatus),
                    initialValue: selectedStatus,
                    decoration: const InputDecoration(labelText: 'Report Status'),
                    items: ReportStatus.values
                        .map(
                          (st) => DropdownMenuItem(
                            value: st,
                            child: Text(st.label),
                          ),
                        )
                        .toList(),
                    onChanged: (v) {
                      if (v != null) setDialogState(() => selectedStatus = v);
                    },
                  ),
                  const SizedBox(height: 12),
                  TextField(
                    controller: notesController,
                    maxLines: 3,
                    decoration: const InputDecoration(
                      labelText: 'Admin Notes',
                      hintText: 'Add review findings or resolution note...',
                    ),
                  ),
                ],
              ),
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(dialogContext).pop(false),
              child: const Text('Cancel'),
            ),
            ElevatedButton(
              onPressed: () => Navigator.of(dialogContext).pop(true),
              child: const Text('Update Report'),
            ),
          ],
        ),
      ),
    );

    if (saved == true) {
      ref.read(reportsProvider.notifier).updateReport(
            reportId: report.id,
            status: selectedStatus,
            adminNotes: notesController.text.trim(),
          );
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text('${report.id} updated to ${selectedStatus.label}.'),
          ),
        );
      }
    }
    notesController.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final reports = ref.watch(reportsProvider);
    final filtered = _statusFilter == null
        ? reports
        : reports.where((r) => r.status == _statusFilter).toList();

    return Padding(
      padding: AppBreakpoints.pagePadding(MediaQuery.sizeOf(context).width),
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 1180),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  ChoiceChip(
                    label: Text('All (${reports.length})'),
                    selected: _statusFilter == null,
                    onSelected: (_) => setState(() => _statusFilter = null),
                  ),
                  ...ReportStatus.values.map(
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
                        icon: Icons.flag_outlined,
                        title: 'No reports in this status',
                        message: 'Select All to view every submitted report.',
                        actionLabel: 'Show All Reports',
                        onAction: () => setState(() => _statusFilter = null),
                      )
                    : ListView.separated(
                        itemCount: filtered.length,
                        separatorBuilder: (_, __) => const SizedBox(height: 10),
                        itemBuilder: (context, index) {
                          final report = filtered[index];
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
                                        '${report.id} • ${report.reportedProductName}',
                                        style: const TextStyle(
                                          fontWeight: FontWeight.w600,
                                          fontSize: 15,
                                        ),
                                      ),
                                    ),
                                    StatusBadge.report(report.status),
                                  ],
                                ),
                                const SizedBox(height: 4),
                                Text(
                                  '${report.reason} • ${report.storeName} • By ${report.reporterName} • ${AppFormatters.shortDate(report.createdAt)}',
                                  style: Theme.of(context).textTheme.bodySmall,
                                ),
                                const SizedBox(height: 6),
                                Text(report.description),
                                if (report.adminNotes != null &&
                                    report.adminNotes!.isNotEmpty) ...[
                                  const SizedBox(height: 8),
                                  Container(
                                    width: double.infinity,
                                    padding: const EdgeInsets.all(10),
                                    decoration: BoxDecoration(
                                      color: AppColors.background,
                                      borderRadius: BorderRadius.circular(8),
                                    ),
                                    child: Text(
                                      'Admin note: ${report.adminNotes}',
                                      style: const TextStyle(fontSize: 12.5),
                                    ),
                                  ),
                                ],
                                const SizedBox(height: 10),
                                OutlinedButton(
                                  onPressed: () => _reviewReport(report),
                                  child: const Text('Review & Update Status'),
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
