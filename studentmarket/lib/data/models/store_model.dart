import '../../shared/enums/app_enums.dart';

class StoreModel {
  const StoreModel({
    required this.id,
    required this.ownerUserId,
    required this.ownerName,
    required this.name,
    required this.description,
    required this.categoryFocus,
    required this.contactPhone,
    required this.contactEmail,
    required this.pickupLocation,
    required this.verificationStatus,
    required this.rating,
    required this.totalCompletedOrders,
    required this.submittedAt,
    required this.accentHex,
    this.rejectionReason,
    this.documentLabels = const [
      'Student ID Card (KTM) - Demo Preview',
      'Active Enrollment Proof - Demo Preview',
    ],
  });

  final String id;
  final String ownerUserId;
  final String ownerName;
  final String name;
  final String description;
  final String categoryFocus;
  final String contactPhone;
  final String contactEmail;
  final String pickupLocation;
  final VerificationStatus verificationStatus;
  final double rating;
  final int totalCompletedOrders;
  final DateTime submittedAt;
  final int accentHex;
  final String? rejectionReason;
  final List<String> documentLabels;

  bool get isVerified => verificationStatus == VerificationStatus.approved;

  String get initials {
    final parts = name.trim().split(RegExp(r'\s+'));
    if (parts.isEmpty) return 'ST';
    if (parts.length == 1) return parts.first.substring(0, 1).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  StoreModel copyWith({
    String? id,
    String? ownerUserId,
    String? ownerName,
    String? name,
    String? description,
    String? categoryFocus,
    String? contactPhone,
    String? contactEmail,
    String? pickupLocation,
    VerificationStatus? verificationStatus,
    double? rating,
    int? totalCompletedOrders,
    DateTime? submittedAt,
    int? accentHex,
    String? rejectionReason,
    bool clearRejectionReason = false,
    List<String>? documentLabels,
  }) {
    return StoreModel(
      id: id ?? this.id,
      ownerUserId: ownerUserId ?? this.ownerUserId,
      ownerName: ownerName ?? this.ownerName,
      name: name ?? this.name,
      description: description ?? this.description,
      categoryFocus: categoryFocus ?? this.categoryFocus,
      contactPhone: contactPhone ?? this.contactPhone,
      contactEmail: contactEmail ?? this.contactEmail,
      pickupLocation: pickupLocation ?? this.pickupLocation,
      verificationStatus: verificationStatus ?? this.verificationStatus,
      rating: rating ?? this.rating,
      totalCompletedOrders: totalCompletedOrders ?? this.totalCompletedOrders,
      submittedAt: submittedAt ?? this.submittedAt,
      accentHex: accentHex ?? this.accentHex,
      rejectionReason: clearRejectionReason
          ? null
          : (rejectionReason ?? this.rejectionReason),
      documentLabels: documentLabels ?? this.documentLabels,
    );
  }
}
