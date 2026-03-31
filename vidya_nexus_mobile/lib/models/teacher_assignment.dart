/// Model representing a teacher's assignment to specific classes, subjects, and periods.
/// Used to validate which periods a teacher can log work for.
class TeacherAssignment {
  const TeacherAssignment({
    required this.teacherId,
    required this.grade,
    required this.section,
    required this.subject,
    required this.periods,
  });

  final String teacherId;
  final String grade; // e.g., 'I', 'II', 'III'
  final String section; // e.g., 'A', 'B', 'C'
  final String subject;
  final List<int> periods; // e.g., [1, 3, 5]

  factory TeacherAssignment.fromJson(Map<String, dynamic> json) {
    return TeacherAssignment(
      teacherId: json['teacherId'] as String? ?? '',
      grade: json['grade'] as String? ?? '',
      section: json['section'] as String? ?? '',
      subject: json['subject'] as String? ?? '',
      periods: (json['periods'] as List<dynamic>?)
              ?.map((e) => e as int)
              .toList() ??
          [],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'teacherId': teacherId,
      'grade': grade,
      'section': section,
      'subject': subject,
      'periods': periods,
    };
  }

  TeacherAssignment copyWith({
    String? teacherId,
    String? grade,
    String? section,
    String? subject,
    List<int>? periods,
  }) {
    return TeacherAssignment(
      teacherId: teacherId ?? this.teacherId,
      grade: grade ?? this.grade,
      section: section ?? this.section,
      subject: subject ?? this.subject,
      periods: periods ?? this.periods,
    );
  }

  /// Check if teacher is assigned to a specific period
  bool isAssignedToPeriod(int period) => periods.contains(period);

  /// Get a unique key for this assignment
  String get assignmentKey => '${grade}_${section}_$subject';
}
