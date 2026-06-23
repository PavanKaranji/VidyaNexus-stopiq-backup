import '../../models/mobile_workspace_view_models.dart';

enum TimetablePeriodStatus { live, upcoming, completed }

class TimetableModel {
  const TimetableModel({
    required this.days,
    required this.periodsByDay,
    required this.classLabel,
  });

  final List<TimetableDay> days;
  final Map<int, List<TimetablePeriod>> periodsByDay;
  final String classLabel;

  factory TimetableModel.fromParentData({
    required List<ParentTimetableSlot> slots,
    required List<ParentWeeklyTimetableEntry> entries,
    required String classLabel,
  }) {
    const days = <TimetableDay>[
      TimetableDay(dayOfWeek: 1, shortLabel: 'Mon', label: 'Monday'),
      TimetableDay(dayOfWeek: 2, shortLabel: 'Tue', label: 'Tuesday'),
      TimetableDay(dayOfWeek: 3, shortLabel: 'Wed', label: 'Wednesday'),
      TimetableDay(dayOfWeek: 4, shortLabel: 'Thu', label: 'Thursday'),
      TimetableDay(dayOfWeek: 5, shortLabel: 'Fri', label: 'Friday'),
      TimetableDay(dayOfWeek: 6, shortLabel: 'Sat', label: 'Saturday'),
    ];

    final byDay = <int, List<TimetablePeriod>>{};
    for (final day in days) {
      final periods = <TimetablePeriod>[];
      final assignedEntries =
          entries.where((entry) => entry.dayOfWeek == day.dayOfWeek).toList();
      if (assignedEntries.isEmpty) {
        byDay[day.dayOfWeek] = periods;
        continue;
      }
      final assignedPeriodNumbers =
          assignedEntries.map((entry) => entry.periodNumber).toSet();
      int? previousPeriodNumber;
      for (final slot in slots) {
        if (slot.isBreak) {
          final hasClassAfterBreak =
              previousPeriodNumber != null &&
              assignedPeriodNumbers.any(
                (periodNumber) => periodNumber > previousPeriodNumber!,
              );
          if (periods.isNotEmpty && hasClassAfterBreak) {
            periods.add(
              TimetablePeriod(
                dayOfWeek: day.dayOfWeek,
                periodNumber: -periods.length - 1,
                subject: slot.label,
                teacherName: 'Break',
                timeRange: slot.timeRange,
                classInfo: classLabel,
                note: 'Pause before the next period',
                isBreak: true,
              ),
            );
          }
          continue;
        }

        final periodNumber = slot.periodNumber;
        if (periodNumber == null) continue;
        previousPeriodNumber = periodNumber;
        ParentWeeklyTimetableEntry? match;
        for (final entry in entries) {
          if (entry.dayOfWeek == day.dayOfWeek &&
              entry.periodNumber == periodNumber) {
            match = entry;
            break;
          }
        }
        if (match == null) continue;
        periods.add(
          TimetablePeriod(
            dayOfWeek: day.dayOfWeek,
            periodNumber: periodNumber,
            subject: match.subject,
            teacherName: match.teacherName,
            timeRange: slot.timeRange,
            classInfo: 'Class $classLabel',
            note: match.topic,
          ),
        );
      }
      byDay[day.dayOfWeek] = periods;
    }

    return TimetableModel(
      days: days,
      periodsByDay: byDay,
      classLabel: classLabel,
    );
  }

  List<TimetablePeriod> periodsForDay(int dayOfWeek) =>
      periodsByDay[dayOfWeek] ?? const [];
}

class TimetableDay {
  const TimetableDay({
    required this.dayOfWeek,
    required this.shortLabel,
    required this.label,
  });

  final int dayOfWeek;
  final String shortLabel;
  final String label;
}

class TimetablePeriod {
  const TimetablePeriod({
    required this.dayOfWeek,
    required this.periodNumber,
    required this.subject,
    required this.teacherName,
    required this.timeRange,
    required this.classInfo,
    this.note,
    this.roomInfo,
    this.isBreak = false,
    this.isUnassigned = false,
  });

  final int dayOfWeek;
  final int periodNumber;
  final String subject;
  final String teacherName;
  final String timeRange;
  final String classInfo;
  final String? note;
  final String? roomInfo;
  final bool isBreak;
  final bool isUnassigned;

  String get heroTag => '$dayOfWeek-$periodNumber-$subject';

  TimetablePeriodStatus statusAt(DateTime now) {
    if (dayOfWeek != now.weekday) {
      return dayOfWeek < now.weekday
          ? TimetablePeriodStatus.completed
          : TimetablePeriodStatus.upcoming;
    }
    final range = _rangeForDate(now);
    if (range == null) return TimetablePeriodStatus.upcoming;
    if (!now.isBefore(range.start) && now.isBefore(range.end)) {
      return TimetablePeriodStatus.live;
    }
    return now.isBefore(range.start)
        ? TimetablePeriodStatus.upcoming
        : TimetablePeriodStatus.completed;
  }

  ({DateTime start, DateTime end})? _rangeForDate(DateTime date) {
    final parts = timeRange.split('-');
    if (parts.length < 2) return null;
    final start = _parseClock(parts.first.trim(), date);
    final end = _parseClock(parts.last.trim(), date);
    if (start == null || end == null) return null;
    return (start: start, end: end);
  }

  DateTime? _parseClock(String value, DateTime date) {
    final parts = value.split(':');
    if (parts.length < 2) return null;
    final hour = int.tryParse(parts.first.trim());
    final minute = int.tryParse(parts[1].replaceAll(RegExp(r'[^0-9]'), ''));
    if (hour == null || minute == null) return null;
    return DateTime(date.year, date.month, date.day, hour, minute);
  }
}
