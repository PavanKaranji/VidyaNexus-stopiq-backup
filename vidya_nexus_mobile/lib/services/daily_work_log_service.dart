import 'dart:async';

import '../models/daily_work_log.dart';
import '../models/teacher_assignment.dart';

/// Service for managing daily work log operations.
/// Implements a local/mock service pattern that can be swapped for Firestore.
class DailyWorkLogService {
  DailyWorkLogService._();
  static final DailyWorkLogService instance = DailyWorkLogService._();

  final List<DailyWorkLog> _logs = [];
  final List<TeacherAssignment> _assignments = [];
  final StreamController<List<DailyWorkLog>> _logsController =
      StreamController<List<DailyWorkLog>>.broadcast();

  /// Initialize with sample data
  void initialize() {
    if (_assignments.isEmpty) {
      _initializeSampleAssignments();
    }
    if (_logs.isEmpty) {
      _initializeSampleLogs();
    }
  }

  void _initializeSampleAssignments() {
    _assignments.addAll([
      const TeacherAssignment(
        teacherId: 'teacher-001',
        grade: '5',
        section: 'A',
        subject: 'Mathematics',
        periods: [1, 4],
      ),
      const TeacherAssignment(
        teacherId: 'teacher-001',
        grade: '5',
        section: 'A',
        subject: 'Science',
        periods: [2, 5],
      ),
      const TeacherAssignment(
        teacherId: 'teacher-001',
        grade: '5',
        section: 'B',
        subject: 'Mathematics',
        periods: [3, 6],
      ),
      const TeacherAssignment(
        teacherId: 'teacher-002',
        grade: '5',
        section: 'A',
        subject: 'English',
        periods: [3, 7],
      ),
      const TeacherAssignment(
        teacherId: 'teacher-002',
        grade: '5',
        section: 'A',
        subject: 'History',
        periods: [6, 8],
      ),
    ]);
  }

  void _initializeSampleLogs() {
    final today = DateTime.now();
    final todayStr = '${today.year}-${today.month.toString().padLeft(2, '0')}-${today.day.toString().padLeft(2, '0')}';
    final dayName = _getDayName(today.weekday);
    
    _logs.addAll([
      DailyWorkLog(
        logId: 'log-001',
        date: todayStr,
        day: dayName,
        schoolId: 'school_001',
        grade: '5',
        section: 'A',
        period: 1,
        subject: 'Mathematics',
        teacherId: 'teacher-001',
        teacherName: 'Pavan Sharma',
        workDone: 'Covered chapter on fractions and decimals. Practice problems on page 45-48.',
        homeWork: 'Complete exercises 5.1 to 5.5 from textbook',
        createdAt: today,
      ),
      DailyWorkLog(
        logId: 'log-002',
        date: todayStr,
        day: dayName,
        schoolId: 'school_001',
        grade: '5',
        section: 'A',
        period: 2,
        subject: 'Science',
        teacherId: 'teacher-001',
        teacherName: 'Pavan Sharma',
        workDone: 'Explained photosynthesis process with diagrams. Lab experiment demonstration.',
        homeWork: 'Draw and label plant cell diagram',
        createdAt: today,
      ),
      DailyWorkLog(
        logId: 'log-003',
        date: todayStr,
        day: dayName,
        schoolId: 'school_001',
        grade: '5',
        section: 'A',
        period: 3,
        subject: 'English',
        teacherId: 'teacher-002',
        teacherName: 'Ms. Rekha',
        isSubstitution: true,
        workDone: 'Reading comprehension passage and vocabulary building.',
        homeWork: 'Write 5 sentences using new vocabulary words',
        createdAt: today,
      ),
    ]);
    _logsController.add(_logs);
  }

  String _getDayName(int weekday) {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    return days[weekday - 1];
  }

  /// Watch all logs (stream)
  Stream<List<DailyWorkLog>> watchLogs() => _logsController.stream;

  /// Get logs for a specific date with optional filters
  List<DailyWorkLog> getLogsForDate(
    String date, {
    String? grade,
    String? section,
    String? teacherId,
    String? subject,
  }) {
    return _logs.where((log) {
      if (log.date != date) return false;
      if (grade != null && log.grade != grade) return false;
      if (section != null && log.section != section) return false;
      if (teacherId != null && log.teacherId != teacherId) return false;
      if (subject != null && log.subject != subject) return false;
      return true;
    }).toList()
      ..sort((a, b) => a.period.compareTo(b.period));
  }

  /// Get logs for a class on a specific date (for parents)
  List<DailyWorkLog> getLogsForClass(String date, String grade, String section) {
    return getLogsForDate(date, grade: grade, section: section);
  }

  /// Get teacher assignments
  List<TeacherAssignment> getTeacherAssignments(String teacherId) {
    return _assignments.where((a) => a.teacherId == teacherId).toList();
  }

  /// Get all unique grades/sections for filtering
  List<String> getAvailableGrades() {
    return _logs.map((l) => l.grade).toSet().toList()..sort();
  }

  List<String> getAvailableSections() {
    return _logs.map((l) => l.section).toSet().toList()..sort();
  }

  List<String> getAvailableSubjects() {
    return _logs.map((l) => l.subject).toSet().toList()..sort();
  }

  /// Create a new log entry
  Future<DailyWorkLog> createLog(DailyWorkLog log) async {
    final newLog = log.copyWith(
      logId: 'log-${DateTime.now().millisecondsSinceEpoch}',
      createdAt: DateTime.now(),
    );
    _logs.add(newLog);
    _logsController.add(_logs);
    return newLog;
  }

  /// Update an existing log (same day only)
  Future<DailyWorkLog?> updateLog(String logId, {
    String? workDone,
    String? homeWork,
    bool? isSubstitution,
  }) async {
    final index = _logs.indexWhere((l) => l.logId == logId);
    if (index == -1) return null;
    
    final existingLog = _logs[index];
    if (!existingLog.canEdit) {
      throw Exception('Log can only be edited on the same day');
    }
    
    final updatedLog = existingLog.copyWith(
      workDone: workDone ?? existingLog.workDone,
      homeWork: homeWork ?? existingLog.homeWork,
      isSubstitution: isSubstitution ?? existingLog.isSubstitution,
    );
    
    _logs[index] = updatedLog;
    _logsController.add(_logs);
    return updatedLog;
  }

  /// Delete a log entry (admin only)
  Future<bool> deleteLog(String logId) async {
    final removed = _logs.removeWhere((l) => l.logId == logId);
    _logsController.add(_logs);
    return removed > 0;
  }

  /// Check if teacher can log for a specific period
  bool canTeacherLogPeriod(String teacherId, String grade, String section, int period) {
    final assignments = getTeacherAssignments(teacherId);
    return assignments.any((a) =>
        a.grade == grade &&
        a.section == section &&
        a.isAssignedToPeriod(period));
  }

  /// Get subject for a teacher's period
  String? getSubjectForPeriod(String teacherId, String grade, String section, int period) {
    final assignments = getTeacherAssignments(teacherId);
    final assignment = assignments.firstWhere(
      (a) => a.grade == grade && a.section == section && a.isAssignedToPeriod(period),
      orElse: () => const TeacherAssignment(
        teacherId: '',
        grade: '',
        section: '',
        subject: '',
        periods: [],
      ),
    );
    return assignment.subject.isEmpty ? null : assignment.subject;
  }

  void dispose() {
    _logsController.close();
  }
}

extension on List {
  int removeWhere(bool Function(dynamic) test) {
    int count = 0;
    for (int i = length - 1; i >= 0; i--) {
      if (test(this[i])) {
        removeAt(i);
        count++;
      }
    }
    return count;
  }
}
