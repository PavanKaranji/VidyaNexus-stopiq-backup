import 'package:supabase_flutter/supabase_flutter.dart';

import '../models/attendance_record.dart';

class AttendanceService {
  final SupabaseClient _client;

  AttendanceService(this._client);

  Future<List<AttendanceRecord>> fetchAttendance(
      String classId, int periodId, DateTime date) async {
    final response = await _client
        .from('attendance')
        .select()
        .eq('class_id', classId)
        .eq('period_id', periodId)
        .eq('date', date.toIso8601String().split('T').first);

    if (response is List) {
      return response.map((e) => AttendanceRecord.fromMap(e)).toList();
    }
    return [];
  }

  Future<void> saveAttendance(String classId, int periodId, DateTime date,
      List<AttendanceRecord> records) async {
    final rows = records
        .map((e) => {
              'class_id': classId,
              'period_id': periodId,
              'date': date.toIso8601String().split('T').first,
              'student_id': e.studentId,
              'status': e.status,
            })
        .toList();
    await _client.from('attendance').upsert(rows);
  }
}
