import 'package:supabase_flutter/supabase_flutter.dart';

import '../models/student.dart';

class StudentService {
  final SupabaseClient _client;
  StudentService(this._client);

  Future<List<Student>> fetchStudents(String grade, String section) async {
    final response = await _client
        .from('student_enrollments')
        .select('students(id,name), classes(grade,section)')
        .eq('classes.grade', grade)
        .eq('classes.section', section);
    if (response is List) {
      return response
          .map((e) => Student.fromMap({
                'id': e['students']['id'],
                'name': e['students']['name'],
                'grade': e['classes']['grade'],
                'section': e['classes']['section'],
              }))
          .toList();
    }
    return [];
  }
}
