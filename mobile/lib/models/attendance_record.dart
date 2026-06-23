class AttendanceRecord {
  final String studentId;
  final String status; // P,A,L etc

  AttendanceRecord({required this.studentId, required this.status});

  factory AttendanceRecord.fromMap(Map<String, dynamic> map) {
    return AttendanceRecord(
      studentId: map['student_id'].toString(),
      status: map['status'] ?? '',
    );
  }
}
