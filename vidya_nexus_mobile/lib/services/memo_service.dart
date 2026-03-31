import 'package:supabase_flutter/supabase_flutter.dart';

import '../models/memo.dart';

class MemoService {
  final SupabaseClient _client;
  MemoService(this._client);

  Future<List<Memo>> fetchMemos(String audienceType, String audienceId) async {
    final response = await _client
        .from('memos')
        .select()
        .eq('audience_type', audienceType)
        .eq('audience_id', audienceId);
    if (response is List) {
      return response.map((e) => Memo.fromMap(e)).toList();
    }
    return [];
  }
}
