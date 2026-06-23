import 'package:cloud_functions/cloud_functions.dart';
import 'package:flutter/foundation.dart';

class PushDispatchService {
  PushDispatchService._();

  static final PushDispatchService instance = PushDispatchService._();
  final FirebaseFunctions _functions = FirebaseFunctions.instanceFor(
    region: 'us-east4',
  );

  Future<void> dispatchNotificationPush({
    required List<String> userIds,
    required String title,
    required String message,
    required String type,
    String? classId,
    String? studentId,
    String? clickAction,
    String? metadata,
  }) async {
    final dedupedUserIds =
        {
          for (final userId in userIds)
            if (userId.trim().isNotEmpty) userId.trim(),
        }.toList();
    if (dedupedUserIds.isEmpty) {
      return;
    }

    try {
      await _functions.httpsCallable('dispatchNotificationPush').call({
        'userIds': dedupedUserIds,
        'title': title,
        'message': message,
        'type': type,
        'classId': classId,
        'studentId': studentId,
        'clickAction': clickAction,
        'metadata': metadata,
      });
    } on FirebaseFunctionsException catch (error) {
      if (kDebugMode) {
        debugPrint(
          'Push dispatch failed (${error.code}): '
          '${error.message ?? error.toString()}',
        );
      }
      rethrow;
    } catch (error) {
      if (kDebugMode) {
        debugPrint('Push dispatch failed: $error');
      }
      rethrow;
    }
  }
}
