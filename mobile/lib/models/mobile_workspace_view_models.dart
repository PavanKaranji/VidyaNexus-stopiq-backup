enum SchedulePhase { current, upcoming, completed }

class AttendanceClassOption {
  const AttendanceClassOption({
    required this.classId,
    required this.classLabel,
    this.classTeacherId,
    this.academicYearId,
  });

  final String classId;
  final String classLabel;
  final String? classTeacherId;
  final String? academicYearId;
}

class TeachingScheduleEntry {
  const TeachingScheduleEntry({
    required this.classId,
    required this.classLabel,
    required this.periodNumber,
    required this.subject,
    required this.startsAt,
    required this.endsAt,
    required this.phase,
    this.topic,
    this.classSubjectId,
    this.subjectId,
    this.hasClassWindowEntry = false,
    this.canEditClassWindow = false,
  });

  final String classId;
  final String classLabel;
  final int periodNumber;
  final String subject;
  final String? topic;
  final String? classSubjectId;
  final String? subjectId;
  final DateTime startsAt;
  final DateTime endsAt;
  final SchedulePhase phase;
  final bool hasClassWindowEntry;
  final bool canEditClassWindow;
}

class ParentUrgentItem {
  const ParentUrgentItem({
    required this.title,
    required this.subtitle,
    required this.kind,
  });

  final String title;
  final String subtitle;
  final String kind;
}

class CalendarAgendaItem {
  const CalendarAgendaItem({
    required this.id,
    required this.title,
    required this.date,
    required this.kind,
    this.scopeLabel,
    this.description,
  });

  final String id;
  final String title;
  final DateTime date;
  final String kind;
  final String? scopeLabel;
  final String? description;
}

class BirthdayAgendaItem {
  const BirthdayAgendaItem({
    required this.studentId,
    required this.studentName,
    required this.classId,
    required this.classLabel,
    required this.birthdayDate,
    required this.daysUntil,
  });

  final String studentId;
  final String studentName;
  final String classId;
  final String classLabel;
  final DateTime birthdayDate;
  final int daysUntil;

  bool get isToday => daysUntil == 0;
}

class ParentTimetableSlot {
  const ParentTimetableSlot({
    required this.key,
    required this.label,
    required this.timeRange,
    required this.isBreak,
    this.periodNumber,
  });

  final String key;
  final String label;
  final String timeRange;
  final bool isBreak;
  final int? periodNumber;
}

class ParentWeeklyTimetableEntry {
  const ParentWeeklyTimetableEntry({
    required this.dayOfWeek,
    required this.periodNumber,
    required this.subject,
    required this.teacherName,
    this.topic,
  });

  final int dayOfWeek;
  final int periodNumber;
  final String subject;
  final String teacherName;
  final String? topic;
}
