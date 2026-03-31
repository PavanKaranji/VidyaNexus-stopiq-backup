import 'dart:async';

import 'package:hive_flutter/hive_flutter.dart';

import '../models/class_board_item.dart';

class ClassBoardService {
  ClassBoardService._();

  static final ClassBoardService instance = ClassBoardService._();

  static const _feedBoxName = 'classBoardFeed';
  static const _ackBoxName = 'classBoardAcks';

  late Box _feedBox;
  late Box _ackBox;

  final StreamController<List<ClassBoardItem>> _controller = StreamController<List<ClassBoardItem>>.broadcast();

  Future<void> initialize() async {
    _feedBox = await Hive.openBox(_feedBoxName);
    _ackBox = await Hive.openBox(_ackBoxName);
    if (_feedBox.isEmpty) {
      await _seedInitial();
    }
    _emit();
  }

  Stream<List<ClassBoardItem>> watchItems() => _controller.stream;

  List<ClassBoardItem> getItems({bool includeExpired = false}) {
    final items = _feedBox.values
        .whereType<Map>()
        .map((value) => ClassBoardItem.fromJson(Map<String, dynamic>.from(value)))
        .toList()
      ..sort((a, b) => b.createdAt.compareTo(a.createdAt));
    if (includeExpired) {
      return items;
    }
    final threshold = DateTime.now().subtract(const Duration(days: 15));
    return items.where((item) => item.createdAt.isAfter(threshold)).toList();
  }

  Future<void> addItem(ClassBoardItem item) async {
    await _feedBox.put(item.id, item.toJson());
    _emit();
  }

  bool isAcknowledged(String parentId, String itemId) {
    return _ackBox.containsKey(_ackKey(parentId, itemId));
  }

  Future<void> toggleAcknowledge(String parentId, String itemId, {required bool acknowledged}) async {
    final key = _ackKey(parentId, itemId);
    if (acknowledged) {
      await _ackBox.put(key, DateTime.now().toIso8601String());
    } else {
      await _ackBox.delete(key);
    }
    _emit();
  }

  String _ackKey(String parentId, String itemId) => '$parentId:$itemId';

  Future<void> _seedInitial() async {
    final now = DateTime.now();
    final items = [
      ClassBoardItem(
        id: 'feed-2001',
        title: 'Art Showcase Prep',
        summary: 'Students worked on watercolor gradients for the annual showcase.',
        content:
            'The class explored blending and shading techniques. Please ensure children bring labeled aprons tomorrow for the varnishing session.',
        createdAt: now.subtract(const Duration(days: 1, hours: 2)),
        date: now.subtract(const Duration(days: 1)),
        tags: const ['Art', 'Grade 5A'],
        audience: 'class:5A',
        createdBy: 'teacher-001',
      ),
      ClassBoardItem(
        id: 'feed-2002',
        title: 'Math Bee Winners',
        summary: 'Congratulations to Vihaan for securing 2nd place!',
        content:
            'The inter-class math bee was a success. Encourage revision with mental math flashcards for upcoming regionals.',
        createdAt: now.subtract(const Duration(days: 3)),
        date: now.subtract(const Duration(days: 3)),
        tags: const ['Achievement', 'Math'],
        audience: 'grade:5',
        createdBy: 'teacher-002',
      ),
      ClassBoardItem(
        id: 'feed-2003',
        title: 'Heritage Walk',
        summary: 'Parents invited for Saturday heritage walk around Golconda Fort.',
        content:
            'Join us for a guided walk at 8am. Wear comfortable shoes and carry water bottles. RSVP via the circular shared in diaries.',
        createdAt: now.subtract(const Duration(days: 5)),
        date: now.add(const Duration(days: 2)),
        tags: const ['Event', 'Community'],
        audience: 'all',
        createdBy: 'principal',
      ),
    ];
    for (final item in items) {
      await _feedBox.put(item.id, item.toJson());
    }
  }

  void _emit() {
    if (_controller.isClosed) return;
    _controller.add(getItems());
  }
}
