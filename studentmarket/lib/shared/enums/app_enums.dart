import 'package:flutter/material.dart';

enum UserRole {
  buyer,
  seller,
  admin;

  String get label {
    switch (this) {
      case UserRole.buyer:
        return 'Buyer';
      case UserRole.seller:
        return 'Seller';
      case UserRole.admin:
        return 'Admin';
    }
  }

  String get indonesianLabel {
    switch (this) {
      case UserRole.buyer:
        return 'Pembeli';
      case UserRole.seller:
        return 'Penjual';
      case UserRole.admin:
        return 'Admin';
    }
  }

  String get homeRoute {
    switch (this) {
      case UserRole.buyer:
        return '/buyer';
      case UserRole.seller:
        return '/seller';
      case UserRole.admin:
        return '/admin';
    }
  }
}

enum VerificationStatus {
  pending,
  approved,
  rejected;

  String get label {
    switch (this) {
      case VerificationStatus.pending:
        return 'Pending';
      case VerificationStatus.approved:
        return 'Approved';
      case VerificationStatus.rejected:
        return 'Rejected';
    }
  }
}

enum AccountStatus {
  active,
  suspended;

  String get label {
    switch (this) {
      case AccountStatus.active:
        return 'Active';
      case AccountStatus.suspended:
        return 'Suspended';
    }
  }
}

enum OrderStatus {
  pending,
  accepted,
  processing,
  readyForPickup,
  completed,
  cancelled;

  String get label {
    switch (this) {
      case OrderStatus.pending:
        return 'Pending';
      case OrderStatus.accepted:
        return 'Accepted';
      case OrderStatus.processing:
        return 'Processing';
      case OrderStatus.readyForPickup:
        return 'Ready for Pickup';
      case OrderStatus.completed:
        return 'Completed';
      case OrderStatus.cancelled:
        return 'Cancelled';
    }
  }
}

enum ReportStatus {
  pending,
  underReview,
  resolved,
  rejected;

  String get label {
    switch (this) {
      case ReportStatus.pending:
        return 'Pending';
      case ReportStatus.underReview:
        return 'Under Review';
      case ReportStatus.resolved:
        return 'Resolved';
      case ReportStatus.rejected:
        return 'Rejected';
    }
  }
}

enum ProductSortOption {
  newest,
  priceLowToHigh,
  priceHighToLow,
  highestRated;

  String get label {
    switch (this) {
      case ProductSortOption.newest:
        return 'Newest';
      case ProductSortOption.priceLowToHigh:
        return 'Price: Low to High';
      case ProductSortOption.priceHighToLow:
        return 'Price: High to Low';
      case ProductSortOption.highestRated:
        return 'Highest Rated';
    }
  }
}

enum ProductVisualKind {
  food,
  fashion,
  electronics,
  books,
  stationery,
  accessories,
  other;

  IconData get icon {
    switch (this) {
      case ProductVisualKind.food:
        return Icons.lunch_dining_rounded;
      case ProductVisualKind.fashion:
        return Icons.checkroom_rounded;
      case ProductVisualKind.electronics:
        return Icons.headphones_rounded;
      case ProductVisualKind.books:
        return Icons.menu_book_rounded;
      case ProductVisualKind.stationery:
        return Icons.edit_note_rounded;
      case ProductVisualKind.accessories:
        return Icons.watch_rounded;
      case ProductVisualKind.other:
        return Icons.inventory_2_rounded;
    }
  }
}
