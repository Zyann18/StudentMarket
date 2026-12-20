import '../../shared/enums/app_enums.dart';

class UserModel {
  const UserModel({
    required this.id,
    required this.name,
    required this.email,
    required this.role,
    required this.studyProgram,
    required this.faculty,
    required this.studentId,
    required this.phone,
    this.status = AccountStatus.active,
    this.storeId,
    this.joinedAt,
  });

  final String id;
  final String name;
  final String email;
  final UserRole role;
  final String studyProgram;
  final String faculty;
  final String studentId;
  final String phone;
  final AccountStatus status;
  final String? storeId;
  final DateTime? joinedAt;

  String get initials {
    final parts = name.trim().split(RegExp(r'\s+'));
    if (parts.isEmpty) return 'SM';
    if (parts.length == 1) return parts.first.substring(0, 1).toUpperCase();
    return (parts.first[0] + parts.last[0]).toUpperCase();
  }

  UserModel copyWith({
    String? id,
    String? name,
    String? email,
    UserRole? role,
    String? studyProgram,
    String? faculty,
    String? studentId,
    String? phone,
    AccountStatus? status,
    String? storeId,
    DateTime? joinedAt,
  }) {
    return UserModel(
      id: id ?? this.id,
      name: name ?? this.name,
      email: email ?? this.email,
      role: role ?? this.role,
      studyProgram: studyProgram ?? this.studyProgram,
      faculty: faculty ?? this.faculty,
      studentId: studentId ?? this.studentId,
      phone: phone ?? this.phone,
      status: status ?? this.status,
      storeId: storeId ?? this.storeId,
      joinedAt: joinedAt ?? this.joinedAt,
    );
  }
}
