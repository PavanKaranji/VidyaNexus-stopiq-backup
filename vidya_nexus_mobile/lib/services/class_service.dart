import 'package:supabase_flutter/supabase_flutter.dart';

import '../models/period.dart';
import '../utils/date_time_utils.dart';

class ClassService {
  final SupabaseClient _client;
  ClassService(this._client);

  Future<List<Period>> getTodayPeriods(String teacherId) async {
    final today = DateTime.now();
    final response = await _client
        .from('timetable_slots')
        .select()
        .eq('day_of_week', today.weekday)
        .eq('teacher', teacherId);
    if (response is List) {
      return response.map((e) => Period.fromMap(e)).toList();
    }
    return [];
  }

  Future<Period?> currentPeriod(String teacherId) async {
    final periods = await getTodayPeriods(teacherId);
    return DateTimeUtils.currentPeriod(periods, DateTime.now());
  }

  Future<Period?> nextPeriod(String teacherId) async {
    final periods = await getTodayPeriods(teacherId);
    return DateTimeUtils.nextPeriod(periods, DateTime.now());
  }
}
