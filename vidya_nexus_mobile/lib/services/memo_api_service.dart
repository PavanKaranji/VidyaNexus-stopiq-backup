import '../config/api_config.dart';
import 'api_client.dart';

/// Memo API Service - Handles memos and notices from NestJS backend  
class MemoApiService {
  final ApiClient _apiClient;

  MemoApiService({required ApiClient apiClient}) : _apiClient = apiClient;

  /// Fetch all memos for the current user
  Future<List<Map<String, dynamic>>> fetchMemos() async {
    final response = await _apiClient.get(ApiConfig.memos);

    if (response is List) {
      return (response as List).cast<Map<String, dynamic>>();
    }
    return [];
  }

  /// Fetch a single memo by ID
  Future<Map<String, dynamic>> fetchMemo(String memoId) async {
    return await _apiClient.get('${ApiConfig.memos}/$memoId');
  }

  /// Acknowledge a memo
  Future<Map<String, dynamic>> acknowledgeMemo(String memoId) async {
    return await _apiClient.post('${ApiConfig.memos}/$memoId/acknowledge');
  }

  /// Get acknowledgement status for a memo
  Future<Map<String, dynamic>> getAcknowledgementStatus(String memoId) async {
    return await _apiClient.get('${ApiConfig.memos}/$memoId/acknowledgements');
  }

  /// Create a new memo (for admins/teachers)
  Future<Map<String, dynamic>> createMemo({
    required String title,
    required String content,
    required List<String> recipientIds,
    String priority = 'NORMAL', // 'LOW', 'NORMAL', 'HIGH', 'URGENT'
  }) async {
    return await _apiClient.post(
      ApiConfig.memos,
      body: {
        'title': title,
        'content': content,
        'recipientIds': recipientIds,
        'priority': priority.toUpperCase(),
      },
    );
  }

  /// Delete a memo
  Future<Map<String, dynamic>> deleteMemo(String memoId) async {
    return await _apiClient.delete('${ApiConfig.memos}/$memoId');
  }
}
