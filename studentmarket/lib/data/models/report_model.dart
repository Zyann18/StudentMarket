import '../../shared/enums/app_enums.dart';

class ReportModel {
  const ReportModel({
    required this.id,
    required this.reporterUserId,
    required this.reporterName,
    required this.reportedProductId,
    required this.reportedProductName,
    required this.storeName,
    required this.reason,
    required this.description,
    required this.status,
    required this.createdAt,
    this.adminNotes,
  });

  final String id;
  final String reporterUserId;
  final String reporterName;
  final String reportedProductId;
  final String reportedProductName;
  final String storeName;
  final String reason;
  final String description;
  final ReportStatus status;
  final DateTime createdAt;
  final String? adminNotes;

  ReportModel copyWith({
    ReportStatus? status,
    String? adminNotes,
  }) {
    return ReportModel(
      id: id,
      reporterUserId: reporterUserId,
      reporterName: reporterName,
      reportedProductId: reportedProductId,
      reportedProductName: reportedProductName,
      storeName: storeName,
      reason: reason,
      description: description,
      status: status ?? this.status,
      createdAt: createdAt,
      adminNotes: adminNotes ?? this.adminNotes,
    );
  }
}
