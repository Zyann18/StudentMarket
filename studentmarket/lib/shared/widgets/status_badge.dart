import 'package:flutter/material.dart';

import '../../core/constants/app_colors.dart';
import '../enums/app_enums.dart';

class StatusBadge extends StatelessWidget {
  const StatusBadge({
    super.key,
    required this.label,
    required this.backgroundColor,
    required this.foregroundColor,
    this.icon,
  });

  final String label;
  final Color backgroundColor;
  final Color foregroundColor;
  final IconData? icon;

  factory StatusBadge.verification(VerificationStatus status) {
    switch (status) {
      case VerificationStatus.approved:
        return const StatusBadge(
          label: 'Verified',
          backgroundColor: AppColors.successLight,
          foregroundColor: AppColors.success,
          icon: Icons.verified_rounded,
        );
      case VerificationStatus.pending:
        return const StatusBadge(
          label: 'Pending',
          backgroundColor: AppColors.warningLight,
          foregroundColor: AppColors.warning,
          icon: Icons.schedule_rounded,
        );
      case VerificationStatus.rejected:
        return const StatusBadge(
          label: 'Rejected',
          backgroundColor: AppColors.errorLight,
          foregroundColor: AppColors.error,
          icon: Icons.cancel_outlined,
        );
    }
  }

  factory StatusBadge.order(OrderStatus status) {
    switch (status) {
      case OrderStatus.pending:
        return StatusBadge(
          label: status.label,
          backgroundColor: AppColors.warningLight,
          foregroundColor: AppColors.warning,
        );
      case OrderStatus.accepted:
      case OrderStatus.processing:
      case OrderStatus.readyForPickup:
        return StatusBadge(
          label: status.label,
          backgroundColor: AppColors.infoLight,
          foregroundColor: AppColors.info,
        );
      case OrderStatus.completed:
        return StatusBadge(
          label: status.label,
          backgroundColor: AppColors.successLight,
          foregroundColor: AppColors.success,
        );
      case OrderStatus.cancelled:
        return StatusBadge(
          label: status.label,
          backgroundColor: AppColors.errorLight,
          foregroundColor: AppColors.error,
        );
    }
  }

  factory StatusBadge.report(ReportStatus status) {
    switch (status) {
      case ReportStatus.pending:
        return StatusBadge(
          label: status.label,
          backgroundColor: AppColors.warningLight,
          foregroundColor: AppColors.warning,
        );
      case ReportStatus.underReview:
        return StatusBadge(
          label: status.label,
          backgroundColor: AppColors.infoLight,
          foregroundColor: AppColors.info,
        );
      case ReportStatus.resolved:
        return StatusBadge(
          label: status.label,
          backgroundColor: AppColors.successLight,
          foregroundColor: AppColors.success,
        );
      case ReportStatus.rejected:
        return StatusBadge(
          label: status.label,
          backgroundColor: AppColors.errorLight,
          foregroundColor: AppColors.error,
        );
    }
  }

  factory StatusBadge.account(AccountStatus status) {
    switch (status) {
      case AccountStatus.active:
        return const StatusBadge(
          label: 'Active',
          backgroundColor: AppColors.successLight,
          foregroundColor: AppColors.success,
        );
      case AccountStatus.suspended:
        return const StatusBadge(
          label: 'Suspended',
          backgroundColor: AppColors.errorLight,
          foregroundColor: AppColors.error,
        );
    }
  }

  factory StatusBadge.demoMode() {
    return const StatusBadge(
      label: 'Demo Mode',
      backgroundColor: AppColors.primaryLight,
      foregroundColor: AppColors.primaryAccessible,
      icon: Icons.science_outlined,
    );
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: backgroundColor,
        borderRadius: BorderRadius.circular(6),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          if (icon != null) ...[
            Icon(icon, size: 13, color: foregroundColor),
            const SizedBox(width: 4),
          ],
          Flexible(
            child: Text(
              label,
              overflow: TextOverflow.ellipsis,
              style: TextStyle(
                fontSize: 11.5,
                fontWeight: FontWeight.w600,
                color: foregroundColor,
              ),
            ),
          ),
        ],
      ),
    );
  }
}
