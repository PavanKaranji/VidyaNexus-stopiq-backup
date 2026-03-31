import 'package:supabase_flutter/supabase_flutter.dart';

import '../models/mark.dart';

class MarksService {
  final SupabaseClient _client;
  MarksService(this._client);

  Future<void> submitMarks(String classId, String subjectId, String event,
      List<Mark> marks) async {
    final rows = marks
        .map((m) => {
              'class_id': classId,
              'subject_id': subjectId,
              'event': event,
              'student_id': m.studentId,
              'score': m.score,
            })
        .toList();
    await _client.from('marks').upsert(rows);
  }
}
