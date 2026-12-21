import '../../shared/enums/app_enums.dart';
import '../mock/mock_reports.dart';
import '../models/report_model.dart';

class ReportRepository {
  ReportRepository() : _reports = List.of(mockReports);

  final List<ReportModel> _reports;

  List<ReportModel> getAllReports() => List.unmodifiable(_reports);

  ReportModel addReport(ReportModel report) {
    _reports.insert(0, report);
    return report;
  }

  ReportModel updateReport({
    required String reportId,
    required ReportStatus status,
    String? adminNotes,
  }) {
    final index = _reports.indexWhere((r) => r.id == reportId);
    if (index == -1) throw StateError('Report not found: $reportId');
    final updated = _reports[index].copyWith(
      status: status,
      adminNotes: adminNotes,
    );
    _reports[index] = updated;
    return updated;
  }
}
