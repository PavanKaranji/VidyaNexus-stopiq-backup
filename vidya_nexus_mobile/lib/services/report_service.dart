import 'dart:async';

import 'package:hive_flutter/hive_flutter.dart';

import '../models/report.dart';

class ReportService {
  ReportService._();

  static final ReportService instance = ReportService._();

  static const _reportsBoxName = 'reportsCache';
  static const _readBoxName = 'reportReads';
  static const _pendingBoxName = 'pendingReports';

  late Box _reportsBox;
  late Box _readBox;
  late Box _pendingBox;

  final StreamController<List<Report>> _controller = StreamController<List<Report>>.broadcast();

  Future<void> initialize() async {
    _reportsBox = await Hive.openBox(_reportsBoxName);
    _readBox = await Hive.openBox(_readBoxName);
    _pendingBox = await Hive.openBox(_pendingBoxName);
    if (_reportsBox.isEmpty) {
      await _seedInitialReports();
    }
    _emit();
  }

  Stream<List<Report>> watchReports() => _controller.stream;

  List<Report> getAllReports() {
    return _reportsBox.values
        .whereType<Map>()
        .map((value) => Report.fromJson(Map<String, dynamic>.from(value)))
        .toList()
      ..sort((a, b) => b.createdAt.compareTo(a.createdAt));
  }

  Future<List<Report>> reportsForParent(String parentId, List<String> studentIds) async {
    final now = DateTime.now();
    final all = getAllReports();
    return all
        .where((report) => studentIds.contains(report.studentId))
        .where((report) => !report.isExpired && report.expiresAt.isAfter(now))
        .toList();
  }

  bool isReportRead(String parentId, String reportId) {
    return _readBox.containsKey(_readKey(parentId, reportId));
  }

  Future<void> markAsRead(String parentId, String reportId) async {
    await _readBox.put(_readKey(parentId, reportId), DateTime.now().toIso8601String());
    _emit();
  }

  Future<void> submitReport(Report report, {bool queueOffline = true}) async {
    await _reportsBox.put(report.id, report.toJson());
    if (queueOffline) {
      await _pendingBox.put(report.id, report.toJson());
    }
    _emit();
  }

  Future<void> clearPending(String reportId) async {
    await _pendingBox.delete(reportId);
  }

  Map<String, Map<String, dynamic>> pendingReports() {
    return _pendingBox.toMap().map((key, value) => MapEntry(key.toString(), Map<String, dynamic>.from(value as Map)));
  }

  String _readKey(String parentId, String reportId) => '$parentId:$reportId';

  Future<void> _seedInitialReports() async {
    final now = DateTime.now();
    final sample = [
      Report(
        id: 'rpt-1001',
        studentId: 'student-001',
        teacherId: 'teacher-001',
        classId: '5A',
        type: 'appreciation',
        title: 'Team Spirit in Science Lab',
        message: 'Vihaan collaborated wonderfully with peers during the solar system project.',
        createdAt: now.subtract(const Duration(hours: 10)),
        expiresAt: now.add(const Duration(days: 2)),
      ),
      Report(
        id: 'rpt-1002',
        studentId: 'student-002',
        teacherId: 'teacher-001',
        classId: '5A',
        type: 'complaint',
        title: 'Classroom Disruption',
        message: 'A reminder for Aanya to bring art supplies on time. She was disruptive searching mid-class.',
        createdAt: now.subtract(const Duration(hours: 30)),
        expiresAt: now.add(const Duration(days: 1)),
      ),
    ];
    for (final report in sample) {
      await _reportsBox.put(report.id, report.toJson());
    }
  }

  void _emit() {
    if (_controller.isClosed) return;
    _controller.add(getAllReports());
  }
}
