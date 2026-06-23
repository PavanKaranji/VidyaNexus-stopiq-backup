/// Model representing a daily work log entry created by teachers.
class DailyWorkLog {
  const DailyWorkLog({
    required this.logId,
    required this.date,
    required this.day,
    required this.schoolId,
    required this.grade,
    required this.section,
    required this.period,
    required this.subject,
    required this.teacherId,
    required this.teacherName,
    this.isSubstitution = false,
    required this.workDone,
    this.homeWork,
    required this.createdAt,
    this.createdByRole = 'teacher',
  });

  final String logId;
  final String date; // Format: 'YYYY-MM-DD'
  final String day; // e.g., 'Tuesday'
  final String schoolId;
  final String grade; // e.g., 'I', 'II', 'III'
  final String section; // e.g., 'A', 'B', 'C'
  final int period; // 1, 2, 3, etc.
  final String subject;
  final String teacherId;
  final String teacherName;
  final bool isSubstitution;
  final String workDone;
  final String? homeWork;
  final DateTime createdAt;
  final String createdByRole;

  factory DailyWorkLog.fromJson(Map<String, dynamic> json) {
    return DailyWorkLog(
      logId: json['logId'] as String? ?? '',
      date: json['date'] as String? ?? '',
      day: json['day'] as String? ?? '',
      schoolId: json['schoolId'] as String? ?? '',
      grade: json['grade'] as String? ?? '',
      section: json['section'] as String? ?? '',
      period: json['period'] as int? ?? 0,
      subject: json['subject'] as String? ?? '',
      teacherId: json['teacherId'] as String? ?? '',
      teacherName: json['teacherName'] as String? ?? '',
      isSubstitution: json['isSubstitution'] as bool? ?? false,
      workDone: json['workDone'] as String? ?? '',
      homeWork: json['homeWork'] as String?,
      createdAt:
          json['createdAt'] != null
              ? DateTime.parse(json['createdAt'] as String)
              : DateTime.now(),
      createdByRole: json['createdByRole'] as String? ?? 'teacher',
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'logId': logId,
      'date': date,
      'day': day,
      'schoolId': schoolId,
      'grade': grade,
      'section': section,
      'period': period,
      'subject': subject,
      'teacherId': teacherId,
      'teacherName': teacherName,
      'isSubstitution': isSubstitution,
      'workDone': workDone,
      'homeWork': homeWork,
      'createdAt': createdAt.toIso8601String(),
      'createdByRole': createdByRole,
    };
  }

  DailyWorkLog copyWith({
    String? logId,
    String? date,
    String? day,
    String? schoolId,
    String? grade,
    String? section,
    int? period,
    String? subject,
    String? teacherId,
    String? teacherName,
    bool? isSubstitution,
    String? workDone,
    String? homeWork,
    DateTime? createdAt,
    String? createdByRole,
  }) {
    return DailyWorkLog(
      logId: logId ?? this.logId,
      date: date ?? this.date,
      day: day ?? this.day,
      schoolId: schoolId ?? this.schoolId,
      grade: grade ?? this.grade,
      section: section ?? this.section,
      period: period ?? this.period,
      subject: subject ?? this.subject,
      teacherId: teacherId ?? this.teacherId,
      teacherName: teacherName ?? this.teacherName,
      isSubstitution: isSubstitution ?? this.isSubstitution,
      workDone: workDone ?? this.workDone,
      homeWork: homeWork ?? this.homeWork,
      createdAt: createdAt ?? this.createdAt,
      createdByRole: createdByRole ?? this.createdByRole,
    );
  }

  /// Check if this log can be edited (same day only)
  bool get canEdit {
    final now = DateTime.now();
    final logDate = DateTime.tryParse(date);
    if (logDate == null) return false;
    return logDate.year == now.year &&
        logDate.month == now.month &&
        logDate.day == now.day;
  }

  /// Get a formatted display date
  String get displayDate {
    final logDate = DateTime.tryParse(date);
    if (logDate == null) return date;
    return '${logDate.day.toString().padLeft(2, '0')} ${_monthName(logDate.month)} ${logDate.year}';
  }

  static String _monthName(int month) {
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    return months[month - 1];
  }
}
