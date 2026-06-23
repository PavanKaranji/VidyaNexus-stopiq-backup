import 'package:hive/hive.dart';

class WorkspaceCacheService {
  WorkspaceCacheService._();

  static final WorkspaceCacheService instance = WorkspaceCacheService._();

  static const _boxName = 'workspaceCache';

  Box<dynamic>? _box;

  Future<Box<dynamic>> _openBox() async {
    if (_box?.isOpen ?? false) {
      return _box!;
    }
    _box = await Hive.openBox<dynamic>(_boxName);
    return _box!;
  }

  Future<void> write(String key, Map<String, dynamic> payload) async {
    final box = await _openBox();
    await box.put(key, {
      'cachedAt': DateTime.now().toIso8601String(),
      'payload': payload,
    });
  }

  Future<T?> read<T>(
    String key,
    T Function(Map<String, dynamic> json) fromJson, {
    Duration? maxAge,
  }) async {
    final box = await _openBox();
    final raw = box.get(key);
    if (raw is! Map) {
      return null;
    }

    final wrapper = Map<String, dynamic>.from(raw.cast<dynamic, dynamic>());
    final cachedAtRaw = wrapper['cachedAt'] as String?;
    if (maxAge != null && cachedAtRaw != null) {
      final cachedAt = DateTime.tryParse(cachedAtRaw);
      if (cachedAt != null && DateTime.now().difference(cachedAt) > maxAge) {
        return null;
      }
    }

    final payload = wrapper['payload'];
    if (payload is! Map) {
      return null;
    }

    return fromJson(
      Map<String, dynamic>.from(payload.cast<dynamic, dynamic>()),
    );
  }

  Future<void> delete(String key) async {
    final box = await _openBox();
    await box.delete(key);
  }

  Future<void> clearByPrefix(String prefix) async {
    final box = await _openBox();
    final keys =
        box.keys
            .whereType<String>()
            .where((key) => key.startsWith(prefix))
            .toList(growable: false);
    if (keys.isEmpty) {
      return;
    }
    await box.deleteAll(keys);
  }

  Future<void> clear() async {
    final box = await _openBox();
    await box.clear();
  }
}
