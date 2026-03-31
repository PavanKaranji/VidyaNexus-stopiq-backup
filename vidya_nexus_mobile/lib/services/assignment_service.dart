import 'package:supabase_flutter/supabase_flutter.dart';

import '../models/assignment.dart';

class AssignmentService {
  final SupabaseClient _client;
  AssignmentService(this._client);

  Future<List<Assignment>> fetchAssignments(
      String audienceType, String audienceId) async {
    final response = await _client
        .from('assignments')
        .select()
        .eq('audience_type', audienceType)
        .eq('audience_id', audienceId);
    if (response is List) {
      return response.map((e) => Assignment.fromMap(e)).toList();
    }
    return [];
  }

  Future<void> createAssignment(Map<String, dynamic> data) async {
    await _client.from('assignments').insert(data);
  }
}
