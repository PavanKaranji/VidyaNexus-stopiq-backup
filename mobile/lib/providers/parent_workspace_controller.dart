import 'dart:async';
import 'dart:convert';

import 'package:firebase_data_connect/firebase_data_connect.dart'
    show Timestamp;
import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:flutter/foundation.dart';

import '../dataconnect-sdk/schoolerp.dart';
import '../models/mobile_workspace_view_models.dart';
import '../models/user_role.dart';
import '../services/dataconnect_service/dataconnect_service.dart';
import '../services/notification_service/fcm_service.dart';
import '../services/dataconnect_service/mobile_workspace_service.dart';
import '../services/dataconnect_service/period_schedule_service.dart';
import '../services/notification_service/push_dispatch_service.dart';
import '../services/school_calendar_service.dart';
import 'auth_controller.dart';

class ParentWorkspaceController extends ChangeNotifier {
  ParentWorkspaceController({
    required this.authController,
    MobileWorkspaceService? workspaceService,
    DataConnectService? dataConnectService,
    FCMService? fcmService,
    PushDispatchService? pushDispatchService,
    PeriodScheduleService? periodScheduleService,
    SchoolCalendarService? schoolCalendarService,
  }) : _workspaceService = workspaceService ?? MobileWorkspaceService.instance,
       _dataConnectService = dataConnectService ?? DataConnectService.instance,
       _fcmService = fcmService ?? FCMService.instance,
       _pushDispatchService =
           pushDispatchService ?? PushDispatchService.instance,
       _periodScheduleService =
           periodScheduleService ?? PeriodScheduleService.instance,
       _schoolCalendarService =
           schoolCalendarService ?? SchoolCalendarService.instance;

  final AuthController authController;
  final MobileWorkspaceService _workspaceService;
  final DataConnectService _dataConnectService;
  final FCMService _fcmService;
  final PushDispatchService _pushDispatchService;
  final PeriodScheduleService _periodScheduleService;
  final SchoolCalendarService _schoolCalendarService;

  GetParentWorkspaceData? _workspace;
  GetClassDailyFeedData? _classFeed;
  GetBranchTimetableData? _branchTimetable;
  GetParentEventsData? _events;
  GetBranchHolidaysData? _holidays;
  List<GetClassExamSchedulesExamSchedules> _selectedExamSchedules = const [];
  List<SchoolCalendarEntryView> _schoolCalendarEntries = const [];
  DateTime _selectedDate = _dateOnly(DateTime.now());
  String? _selectedChildId;
  String? _errorMessage;
  bool _isLoading = true;
  bool _isBusy = false;
  List<Map<String, dynamic>> _academicFeeEntries = [];
  Timer? _refreshTimer;
  StreamSubscription<RemoteMessage>? _messageSubscription;
  StreamSubscription<void>? _mutationSubscription;

  DateTime get selectedDate => _selectedDate;
  DateTime get today => _dateOnly(DateTime.now());
  bool get isSelectedDateToday => _isSameDate(_selectedDate, today);
  String? get selectedChildId => _selectedChildId;
  String? get errorMessage => _errorMessage;
  bool get isLoading => _isLoading;
  bool get isBusy => _isBusy;
  bool get hasData => _workspace != null;
  bool get hasDailyContext => _classFeed != null || _branchTimetable != null;
  GetParentWorkspaceData? get workspace => _workspace;
  GetClassDailyFeedData? get classFeed => _classFeed;
  List<GetClassExamSchedulesExamSchedules> get selectedExamSchedules =>
      _selectedExamSchedules;
  List<SchoolCalendarEntryView> get schoolCalendarEntries =>
      _schoolCalendarEntries;
  String? get selectedBranchId => selectedChild?.schoolClass.branchId;

  static const String _timetableConfigMarker = '__VN_TIMETABLE_CONFIG__';

  List<GetParentWorkspaceStudents> get children =>
      _workspace?.students ?? const [];

  GetParentWorkspaceStudents? get selectedChild {
    final selectedId = _selectedChildId;
    if (selectedId == null) {
      return children.isEmpty ? null : children.first;
    }
    for (final child in children) {
      if (child.id == selectedId) {
        return child;
      }
    }
    return children.isEmpty ? null : children.first;
  }

  GetClassDailyFeedClasses? get selectedClass {
    final classes = _classFeed?.classes;
    if (classes == null || classes.isEmpty) {
      return null;
    }
    return classes.first;
  }

  List<GetParentWorkspaceAttendance> get selectedAttendance {
    final child = selectedChild;
    if (child == null) return const [];
    return (_workspace?.attendance ?? const [])
        .where((record) => record.studentId == child.id)
        .toList()
      ..sort((a, b) => b.date.compareTo(a.date));
  }

  List<GetParentWorkspaceLeaveRequests> get selectedLeaveRequests {
    final child = selectedChild;
    if (child == null) return const [];
    return (_workspace?.leaveRequests ?? const [])
        .where((request) => request.studentId == child.id)
        .toList()
      ..sort((a, b) => _compareTimestamps(b.createdAt, a.createdAt));
  }

  List<GetParentWorkspaceLeaveRequests> get selectedSubmittedLeaveRequests =>
      selectedLeaveRequests
          .where((request) => request.leaveType == 'student')
          .toList();

  GetParentWorkspaceLeaveRequests? absenceAcknowledgementFor({
    required String studentId,
    required String classId,
    required DateTime date,
  }) {
    final targetDate = _dateOnly(date);
    for (final request in selectedLeaveRequests) {
      if (request.studentId != studentId ||
          request.classId != classId ||
          request.leaveType != 'absence_ack') {
        continue;
      }
      if (!_isSameDate(request.fromDate, targetDate) ||
          !_isSameDate(request.toDate, targetDate)) {
        continue;
      }
      return request;
    }
    return null;
  }

  List<GetParentWorkspaceMarks> get selectedMarks {
    final child = selectedChild;
    if (child == null) return const [];
    return (_workspace?.marks ?? const [])
        .where((mark) => mark.studentId == child.id)
        .where(_isSelectedChildSubject)
        .toList()
      ..sort((a, b) {
        final subjectOrder = a.subject.compareTo(b.subject);
        if (subjectOrder != 0) return subjectOrder;
        return a.examType.compareTo(b.examType);
      });
  }

  List<GetParentWorkspaceStudentLanguageSelections>
  get selectedLanguageSelections {
    final child = selectedChild;
    if (child == null) return const [];
    final items =
        (_workspace?.studentLanguageSelections ?? const [])
            .where((selection) => selection.studentId == child.id)
            .toList();
    const slotOrder = {'first': 0, 'second': 1, 'third': 2};
    items.sort(
      (a, b) => (slotOrder[a.languageSlot.toLowerCase()] ?? 99).compareTo(
        slotOrder[b.languageSlot.toLowerCase()] ?? 99,
      ),
    );
    return items;
  }

  List<GetParentWorkspaceNotifications> get selectedNotifications {
    final child = selectedChild;
    if (child == null) return const [];
    return (_workspace?.notifications ?? const [])
        .where(
          (notification) =>
              notification.studentId == null ||
              notification.studentId == child.id ||
              notification.classId == child.classId,
        )
        .toList()
      ..sort((a, b) => _compareTimestamps(b.createdAt, a.createdAt));
  }

  int get unreadNotificationCount =>
      selectedNotifications
          .where((notification) => !notification.isRead)
          .length;

  List<GetParentWorkspaceFeeReminders> get selectedFeeReminders {
    final child = selectedChild;
    if (child == null) return const [];
    return (_workspace?.feeReminders ?? const [])
        .where((reminder) => reminder.studentId == child.id)
        .toList()
      ..sort((a, b) => _compareTimestamps(b.sentAt, a.sentAt));
  }

  List<GetParentWorkspaceStudentFeeAssignments> get selectedFeeAssignments {
    final child = selectedChild;
    if (child == null) return const [];
    return (_workspace?.studentFeeAssignments ?? const [])
        .where((assignment) => assignment.studentId == child.id)
        .toList()
      ..sort((a, b) => b.assignedDate.compareTo(a.assignedDate));
  }

  List<GetParentWorkspaceFeePayments> get selectedFeePayments {
    final child = selectedChild;
    if (child == null) return const [];
    return (_workspace?.feePayments ?? const [])
        .where((payment) => payment.studentId == child.id)
        .toList()
      ..sort((a, b) => b.paymentDate.compareTo(a.paymentDate));
  }

  List<GetParentWorkspaceFeeReceipts> get selectedFeeReceipts {
    final child = selectedChild;
    if (child == null) return const [];
    return (_workspace?.feeReceipts ?? const [])
        .where((receipt) => receipt.studentId == child.id)
        .toList()
      ..sort((a, b) => _compareTimestamps(b.issuedAt, a.issuedAt));
  }

  List<GetParentWorkspaceNonAcademicFeeAssignments>
  get selectedNonAcademicFeeAssignments {
    final child = selectedChild;
    if (child == null) return const [];
    return (_workspace?.nonAcademicFeeAssignments ?? const [])
        .where((assignment) => assignment.studentId == child.id)
        .toList()
      ..sort(
        (a, b) => b.nonAcademicFeeItem.dueDate.compareTo(
          a.nonAcademicFeeItem.dueDate,
        ),
      );
  }

  List<GetParentWorkspaceNonAcademicFeeAssignments>
  get activeNonAcademicFeeAssignments =>
      selectedNonAcademicFeeAssignments
          .where((assignment) => assignment.status.toLowerCase() != 'closed')
          .toList();

  /// Academic fee entries for the selected child (pending + paid only).
  List<Map<String, dynamic>> get activeAcademicFees {
    final child = selectedChild;
    if (child == null) return const [];
    final items =
        _academicFeeEntries
            .where(
              (entry) =>
                  entry['studentId'] == child.id &&
                  (entry['status'] == 'pending' ||
                      entry['status'] == 'partially_paid' ||
                      entry['status'] == 'paid'),
            )
            .toList();
    items.sort((left, right) {
      final leftStatus = (left['status'] as String? ?? 'pending').toLowerCase();
      final rightStatus =
          (right['status'] as String? ?? 'pending').toLowerCase();
      final statusRank = {'pending': 0, 'partially_paid': 1, 'paid': 2};
      final leftRank = statusRank[leftStatus] ?? 9;
      final rightRank = statusRank[rightStatus] ?? 9;
      if (leftRank != rightRank) {
        return leftRank.compareTo(rightRank);
      }

      final leftDue = DateTime.tryParse(left['dueDate'] as String? ?? '');
      final rightDue = DateTime.tryParse(right['dueDate'] as String? ?? '');
      if (leftDue == null && rightDue == null) return 0;
      if (leftDue == null) return 1;
      if (rightDue == null) return -1;
      return leftDue.compareTo(rightDue);
    });
    return items;
  }

  bool _isAcademicFeeOverdue(Map<String, dynamic> entry) {
    if (entry['status'] != 'pending') return false;
    final dueDate = entry['dueDate'];
    if (dueDate is! String) return false;
    final due = DateTime.tryParse(dueDate);
    if (due == null) return false;
    return _dateOnly(due).isBefore(_dateOnly(DateTime.now()));
  }

  List<GetClassDailyFeedAssignments> get classAssignments {
    final items = List<GetClassDailyFeedAssignments>.from(
      _classFeed?.assignments ?? const [],
    );
    items.sort((a, b) {
      final left = a.dueDate ?? DateTime.fromMillisecondsSinceEpoch(0);
      final right = b.dueDate ?? DateTime.fromMillisecondsSinceEpoch(0);
      return right.compareTo(left);
    });
    return items;
  }

  List<GetClassDailyFeedAssignments> get homeworkDueToday =>
      classAssignments
          .where(
            (item) =>
                item.dueDate != null &&
                _isSameDate(item.dueDate!, _selectedDate),
          )
          .toList();

  List<GetClassDailyFeedAssignments> get referenceMaterials =>
      classAssignments.where((item) => item.dueDate == null).toList();

  List<GetClassDailyFeedClassWindowEntries> get todayClassActivities {
    final items = List<GetClassDailyFeedClassWindowEntries>.from(
      _classFeed?.classWindowEntries ?? const [],
    );
    final filtered = items.where(_matchesSelectedChildSubject).toList();
    filtered.sort((a, b) => a.periodNumber.compareTo(b.periodNumber));
    return filtered;
  }

  String get selectedChildClassLabel {
    final child = selectedChild;
    if (child == null) {
      return 'Class window';
    }
    return '${child.schoolClass.grade}-${child.schoolClass.section.toUpperCase()}';
  }

  Map<String, dynamic>? get _selectedTimetableStructure {
    final academicYearId = selectedClass?.academicYearId;
    final json = _branchTimetable?.toJson();
    final entries = json?['timetable'];
    if (academicYearId == null || entries is! List) {
      return null;
    }

    for (final rawEntry in entries) {
      if (rawEntry is! Map<String, dynamic>) continue;
      if (rawEntry['subject'] != _timetableConfigMarker) continue;
      final topic = rawEntry['topic'];
      if (topic is! String || topic.isEmpty) continue;
      try {
        final parsed = jsonDecode(topic);
        if (parsed is Map<String, dynamic> &&
            parsed['academicYearId'] == academicYearId) {
          return parsed;
        }
      } catch (_) {
        continue;
      }
    }
    return null;
  }

  List<ParentTimetableSlot> get weeklyTimetableSlots {
    final config = _selectedTimetableStructure;
    final periodSlots = _periodSlotsFromConfig(config);
    final shortBreak = _breakConfigFromMap(
      (config?['shortBreak'] as Map<String, dynamic>?),
      fallbackLabel: 'Short Break',
      fallbackAfterPeriod: 2,
      fallbackStart: '09:50',
      fallbackEnd: '10:10',
    );
    final lunchBreak = _breakConfigFromMap(
      (config?['lunchBreak'] as Map<String, dynamic>?),
      fallbackLabel: 'Lunch Break',
      fallbackAfterPeriod: 4,
      fallbackStart: '11:30',
      fallbackEnd: '12:10',
    );

    final slots = <ParentTimetableSlot>[];
    for (final period in periodSlots) {
      slots.add(
        ParentTimetableSlot(
          key: 'period-${period['periodNumber']}',
          label: period['label'] as String,
          timeRange: '${period['startTime']} - ${period['endTime']}',
          isBreak: false,
          periodNumber: period['periodNumber'] as int,
        ),
      );
      if (shortBreak['enabled'] == true &&
          shortBreak['afterPeriodNumber'] == period['periodNumber']) {
        slots.add(
          ParentTimetableSlot(
            key: 'break-short',
            label: shortBreak['label'] as String,
            timeRange: '${shortBreak['startTime']} - ${shortBreak['endTime']}',
            isBreak: true,
          ),
        );
      }
      if (lunchBreak['enabled'] == true &&
          lunchBreak['afterPeriodNumber'] == period['periodNumber']) {
        slots.add(
          ParentTimetableSlot(
            key: 'break-lunch',
            label: lunchBreak['label'] as String,
            timeRange: '${lunchBreak['startTime']} - ${lunchBreak['endTime']}',
            isBreak: true,
          ),
        );
      }
    }
    return slots;
  }

  List<ParentWeeklyTimetableEntry> get weeklyTimetableEntries {
    final child = selectedChild;
    final json = _branchTimetable?.toJson();
    final entries = json?['timetable'];
    if (child == null || entries is! List) {
      return const [];
    }

    return entries
        .whereType<Map<String, dynamic>>()
        .where(
          (entry) =>
              entry['classId'] == child.classId &&
              entry['subject'] != _timetableConfigMarker &&
              (entry['dayOfWeek'] as int? ?? 0) > 0,
        )
        .map(
          (entry) => ParentWeeklyTimetableEntry(
            dayOfWeek: entry['dayOfWeek'] as int? ?? 0,
            periodNumber: entry['periodNumber'] as int? ?? 0,
            subject: (entry['subject'] as String?) ?? 'Subject',
            teacherName:
                ((entry['teacher'] as Map<String, dynamic>?)?['name']
                    as String?) ??
                'Teacher',
            topic: entry['topic'] as String?,
          ),
        )
        .toList()
      ..sort((left, right) {
        final dayOrder = left.dayOfWeek.compareTo(right.dayOfWeek);
        if (dayOrder != 0) return dayOrder;
        return left.periodNumber.compareTo(right.periodNumber);
      });
  }

  List<TeachingScheduleEntry> get morningClasses {
    final now = DateTime.now();
    final isToday = _isSameDate(now, _selectedDate);
    final slotsByPeriod = <int, ParentTimetableSlot>{
      for (final slot in weeklyTimetableSlots)
        if (!slot.isBreak && slot.periodNumber != null)
          slot.periodNumber!: slot,
    };
    final items =
        weeklyTimetableEntries
            .where((entry) => entry.dayOfWeek == _selectedDate.weekday)
            .toList()
          ..sort((a, b) => a.periodNumber.compareTo(b.periodNumber));

    return items
        .map((entry) {
          final slot = slotsByPeriod[entry.periodNumber];
          final range = _dateRangeFromSlot(slot);
          final startsAt =
              range?.start ??
              _periodScheduleService
                  .forPeriod(entry.periodNumber)
                  .startsAt(_selectedDate);
          final endsAt =
              range?.end ??
              _periodScheduleService
                  .forPeriod(entry.periodNumber)
                  .endsAt(_selectedDate);
          final phase =
              isToday
                  ? (!now.isBefore(startsAt) && now.isBefore(endsAt))
                      ? SchedulePhase.current
                      : now.isBefore(startsAt)
                      ? SchedulePhase.upcoming
                      : SchedulePhase.completed
                  : _selectedDate.isAfter(_dateOnly(now))
                  ? SchedulePhase.upcoming
                  : SchedulePhase.completed;
          return TeachingScheduleEntry(
            classId: selectedChild?.classId ?? '',
            classLabel: selectedChildClassLabel,
            periodNumber: entry.periodNumber,
            subject: entry.subject,
            topic: entry.topic,
            startsAt: startsAt,
            endsAt: endsAt,
            phase: phase,
            hasClassWindowEntry: todayClassActivities.any(
              (activity) => activity.periodNumber == entry.periodNumber,
            ),
          );
        })
        .where((entry) {
          return _matchesSelectedChildSubject(entry);
        })
        .toList();
  }

  double get attendancePercentage {
    final attendance = selectedAttendance;
    if (attendance.isEmpty) return 0;
    final presentCount =
        attendance
            .where((entry) => entry.status.toLowerCase() == 'present')
            .length;
    return (presentCount / attendance.length) * 100;
  }

  List<ParentUrgentItem> get urgentItems {
    final items = <ParentUrgentItem>[];
    for (final assignment in homeworkDueToday) {
      items.add(
        ParentUrgentItem(
          title: 'Assignment due today',
          subtitle: assignment.title,
          kind: 'assignment',
        ),
      );
    }

    for (final fee in activeNonAcademicFeeAssignments.take(1)) {
      final dueDate = fee.nonAcademicFeeItem.dueDate;
      final daysUntilDue = _dateOnly(dueDate).difference(_selectedDate).inDays;
      final title =
          fee.status.toLowerCase() == 'paid'
              ? 'Fee marked paid'
              : daysUntilDue < 0
              ? 'Fee overdue'
              : daysUntilDue == 0
              ? 'Fee due today'
              : daysUntilDue == 1
              ? 'Fee due tomorrow'
              : 'Fee reminder';
      items.add(
        ParentUrgentItem(
          title: title,
          subtitle:
              '${fee.nonAcademicFeeItem.title} · ${fee.status.toUpperCase()}',
          kind: 'fee',
        ),
      );
    }

    // Academic fee entries that are overdue
    for (final entry in activeAcademicFees
        .where(_isAcademicFeeOverdue)
        .take(2)) {
      items.add(
        ParentUrgentItem(
          title: 'Academic fee overdue',
          subtitle:
              '${entry['name']} · ₹${(entry['amount'] as num?)?.toStringAsFixed(0) ?? '0'}',
          kind: 'fee',
        ),
      );
    }

    for (final reminder in selectedFeeReminders.take(1)) {
      items.add(
        ParentUrgentItem(
          title: 'Fee reminder',
          subtitle: reminder.message,
          kind: 'fee',
        ),
      );
    }

    for (final notification in selectedNotifications.where(
      (item) => !item.isRead,
    )) {
      if (notification.type == 'class_window' ||
          notification.type == 'memo' ||
          notification.type == 'announcement') {
        items.add(
          ParentUrgentItem(
            title: notification.title,
            subtitle: notification.message,
            kind: notification.type,
          ),
        );
      }
      if (items.length >= 3) {
        break;
      }
    }

    return items;
  }

  CalendarAgendaItem? get birthdayAgendaItem {
    final child = selectedChild;
    final dob = child?.dob;
    if (child == null || dob == null) {
      return null;
    }
    final today = _dateOnly(_selectedDate);
    final nextBirthday = DateTime(today.year, dob.month, dob.day);
    final effectiveBirthday =
        nextBirthday.isBefore(today)
            ? DateTime(today.year + 1, dob.month, dob.day)
            : nextBirthday;
    final difference = effectiveBirthday.difference(today).inDays;
    if (difference > 2) {
      return null;
    }
    final kind = difference == 0 ? 'birthday_today' : 'birthday_upcoming';
    return CalendarAgendaItem(
      id: 'birthday-${child.id}-${effectiveBirthday.toIso8601String()}',
      title:
          difference == 0
              ? '${child.name} has a birthday today'
              : '${child.name} turns older in $difference day${difference == 1 ? '' : 's'}',
      description: 'Celebrate with the class and keep the school informed.',
      date: effectiveBirthday,
      kind: kind,
      scopeLabel: child.schoolClass.section.toUpperCase(),
    );
  }

  List<SchoolCalendarEntryView> calendarEntriesForDate(DateTime date) {
    final normalized = _dateOnly(date);
    return _schoolCalendarEntries
        .where((entry) => _isSameDate(entry.date, normalized))
        .toList()
      ..sort((a, b) => a.title.compareTo(b.title));
  }

  List<SchoolCalendarEntryView> get upcomingCalendarEntries {
    final start = _dateOnly(_selectedDate);
    final end = start.add(const Duration(days: 7));
    return _schoolCalendarEntries
        .where(
          (entry) => !entry.date.isBefore(start) && !entry.date.isAfter(end),
        )
        .toList()
      ..sort((a, b) => a.date.compareTo(b.date));
  }

  List<CalendarAgendaItem> get upcomingAgenda {
    final items = <CalendarAgendaItem>[];

    if (birthdayAgendaItem case final birthday?) {
      items.add(birthday);
    }

    if (_schoolCalendarEntries.isNotEmpty) {
      for (final entry in upcomingCalendarEntries) {
        items.add(
          CalendarAgendaItem(
            id: entry.id,
            title: entry.title,
            description: entry.description,
            date: entry.date,
            kind: entry.type,
            scopeLabel: entry.scopeLabel,
          ),
        );
      }
    } else {
      final start = _dateOnly(_selectedDate);
      final end = start.add(const Duration(days: 7));
      for (final event in _events?.events ?? const []) {
        if (!event.eventDate.isBefore(start) && event.eventDate.isBefore(end)) {
          items.add(
            CalendarAgendaItem(
              id: event.id,
              title: event.title,
              description: event.description,
              date: event.eventDate,
              kind: 'event',
              scopeLabel: 'All School',
            ),
          );
        }
      }

      for (final holiday in _holidays?.holidays ?? const []) {
        if (!holiday.date.isBefore(start) && holiday.date.isBefore(end)) {
          items.add(
            CalendarAgendaItem(
              id: holiday.id,
              title: holiday.title,
              description: holiday.description,
              date: holiday.date,
              kind: 'holiday',
              scopeLabel: 'All School',
            ),
          );
        }
      }
    }

    items.sort((a, b) => a.date.compareTo(b.date));
    return items;
  }

  Set<String> get _allLanguageClassSubjectIds {
    final feed = _classFeed;
    if (feed == null) return const <String>{};

    final ids = <String>{};
    for (final selection in feed.studentLanguageSelections) {
      final directId = selection.classSubjectId;
      if ((directId ?? '').isNotEmpty) {
        ids.add(directId!);
        continue;
      }

      final normalizedSelectionName = _normalizeSubjectName(
        selection.classSubject?.subjectName ?? selection.languageOption.name,
      );
      for (final subject in feed.classSubjects) {
        if (_normalizeSubjectName(subject.subjectName) ==
            normalizedSelectionName) {
          ids.add(subject.id);
        }
      }
    }
    return ids;
  }

  Set<String> get _selectedChildLanguageSubjectIds {
    final child = selectedChild;
    final feed = _classFeed;
    if (child == null || feed == null) return const <String>{};

    final ids = <String>{};
    for (final selection in feed.studentLanguageSelections) {
      if (selection.studentId != child.id) continue;

      final directId = selection.classSubjectId;
      if ((directId ?? '').isNotEmpty) {
        ids.add(directId!);
        continue;
      }

      final normalizedSelectionName = _normalizeSubjectName(
        selection.classSubject?.subjectName ?? selection.languageOption.name,
      );
      for (final subject in feed.classSubjects) {
        if (_normalizeSubjectName(subject.subjectName) ==
            normalizedSelectionName) {
          ids.add(subject.id);
        }
      }
    }
    return ids;
  }

  bool get _selectedChildUsesCustomSubjects =>
      _selectedChildLanguageSubjectIds.isNotEmpty;

  Set<String> get _selectedChildSubjectIds {
    final feed = _classFeed;
    if (feed == null) return const <String>{};
    if (!_selectedChildUsesCustomSubjects) {
      return feed.classSubjects.map((subject) => subject.id).toSet();
    }

    final selectedLanguageIds = _selectedChildLanguageSubjectIds;
    final regularSubjectIds =
        feed.classSubjects
            .where(
              (subject) => !_allLanguageClassSubjectIds.contains(subject.id),
            )
            .map((subject) => subject.id)
            .toSet();

    return {...regularSubjectIds, ...selectedLanguageIds};
  }

  Set<String> get _selectedChildSubjectNames {
    final subjectIds = _selectedChildSubjectIds;
    final feed = _classFeed;
    if (subjectIds.isEmpty || feed == null) {
      return const <String>{};
    }
    return feed.classSubjects
        .where((subject) => subjectIds.contains(subject.id))
        .map((subject) => _normalizeSubjectName(subject.subjectName))
        .toSet();
  }

  bool _matchesSelectedChildSubject(dynamic item) {
    if (!_selectedChildUsesCustomSubjects) {
      return true;
    }
    final subjectIds = _selectedChildSubjectIds;
    final classSubjectId = item.classSubjectId as String?;
    if (classSubjectId != null && subjectIds.contains(classSubjectId)) {
      return true;
    }
    final subjectNames = _selectedChildSubjectNames;
    final subjectName = _normalizeSubjectName(item.subject as String?);
    return subjectName.isNotEmpty && subjectNames.contains(subjectName);
  }

  bool _isSelectedChildSubject(GetParentWorkspaceMarks mark) {
    if (!_selectedChildUsesCustomSubjects) {
      return true;
    }
    final subjectIds = _selectedChildSubjectIds;
    if (mark.classSubjectId != null &&
        subjectIds.contains(mark.classSubjectId!)) {
      return true;
    }
    return _selectedChildSubjectNames.contains(
      _normalizeSubjectName(mark.subject),
    );
  }

  Future<void> initialize() async {
    await _hydrateFromCache();
    await refresh();
    _refreshTimer = Timer.periodic(
      const Duration(minutes: 2),
      (_) => unawaited(refresh(background: true)),
    );
    _messageSubscription = _fcmService.messages.listen((_) {
      unawaited(refresh(background: true));
    });
    _mutationSubscription = _dataConnectService.mutationEvents.listen((_) {
      unawaited(refresh(background: true));
    });
  }

  @override
  void dispose() {
    _refreshTimer?.cancel();
    _messageSubscription?.cancel();
    _mutationSubscription?.cancel();
    super.dispose();
  }

  Future<void> selectChild(String childId) async {
    if (_selectedChildId == childId) return;
    _selectedChildId = childId;
    _classFeed = null;
    _branchTimetable = null;
    _events = null;
    _holidays = null;
    _schoolCalendarEntries = const [];
    _errorMessage = null;
    _isLoading = true;
    notifyListeners();
    await refresh();
  }

  Future<void> setSelectedDate(DateTime value) async {
    final normalized = _dateOnly(value);
    final safeDate = normalized.isAfter(today) ? today : normalized;
    if (_isSameDate(safeDate, _selectedDate)) {
      return;
    }
    _selectedDate = safeDate;
    notifyListeners();
    await refresh();
  }

  Future<void> loadCalendarWindow({
    required DateTime startDate,
    required DateTime endDate,
  }) async {
    final child = selectedChild;
    if (child == null) {
      if (_schoolCalendarEntries.isEmpty) {
        _schoolCalendarEntries = const [];
      }
      notifyListeners();
      return;
    }

    final entries = await _schoolCalendarService
        .fetchParentCalendar(
          branchId: child.schoolClass.branchId,
          startDate: _dateOnly(startDate),
          endDate: _dateOnly(endDate),
          childClassId: child.classId,
        )
        .catchError((error) {
          debugPrint('Parent calendar window fallback: $error');
          return const <SchoolCalendarEntryView>[];
        });
    _setCalendarEntries(entries);
    notifyListeners();
  }

  Future<void> refresh({bool background = false}) async {
    if (!background) {
      _isLoading = true;
      _errorMessage = null;
      notifyListeners();
    }

    try {
      _workspace = await _workspaceService.fetchParentWorkspace(_selectedDate);
      _parseAcademicFeeEntries();
      _selectedChildId ??= children.isNotEmpty ? children.first.id : null;
      await _loadDailyContext(background: true);
      _errorMessage = null;
    } catch (error) {
      _errorMessage = error.toString().replaceFirst('Exception: ', '');
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<void> markNotificationRead(String notificationId) async {
    await _runBusy(() async {
      await _dataConnectService.markNotificationRead(notificationId);
      await refresh(background: true);
    });
  }

  Future<void> acknowledgeAttendanceAbsence({
    required String studentId,
    required String classId,
    required DateTime date,
    required String reason,
  }) async {
    final cleanReason = reason.trim();
    if (cleanReason.isEmpty) {
      throw Exception('Enter the absence reason before acknowledging.');
    }
    if (cleanReason.length < 3) {
      throw Exception('Enter a valid absence reason.');
    }
    final profile = authController.currentUser;
    final organizationId = profile?.organizationId;
    final branchId = profile?.branchId ?? selectedChild?.schoolClass.branchId;
    final requesterId = profile?.id;
    if (organizationId == null || branchId == null || requesterId == null) {
      throw Exception('Could not resolve parent profile for acknowledgement.');
    }
    if (absenceAcknowledgementFor(
          studentId: studentId,
          classId: classId,
          date: date,
        ) !=
        null) {
      return;
    }
    await _runBusy(() async {
      await _dataConnectService.createLeaveRequest(
        organizationId: organizationId,
        branchId: branchId,
        studentId: studentId,
        classId: classId,
        requesterId: requesterId,
        leaveType: 'absence_ack',
        fromDate: _dateText(date),
        toDate: _dateText(date),
        reason: cleanReason,
      );
      await refresh(background: true);
    });
  }

  Future<void> submitLeaveRequest({
    required String studentId,
    required DateTime fromDate,
    required DateTime toDate,
    required String reason,
  }) async {
    final cleanReason = reason.trim();
    if (cleanReason.isEmpty) {
      throw Exception('Enter a leave reason before submitting.');
    }
    if (cleanReason.length < 3) {
      throw Exception('Enter a valid leave reason.');
    }

    final profile = authController.currentUser;
    if (profile == null || profile.role != UserRole.parent) {
      throw Exception('Only parents can apply leave.');
    }
    final organizationId = profile.organizationId;
    if ((organizationId ?? '').isEmpty) {
      throw Exception(
        'Could not resolve organization for this parent account.',
      );
    }

    GetParentWorkspaceStudents? child;
    for (final item in children) {
      if (item.id == studentId) {
        child = item;
        break;
      }
    }
    if (child == null) {
      throw Exception('Select a valid child before applying leave.');
    }
    final selectedChild = child;

    final start = _dateOnly(fromDate);
    final end = _dateOnly(toDate);
    if (end.isBefore(start)) {
      throw Exception('Leave end date cannot be before start date.');
    }

    final hasOverlap = (_workspace?.leaveRequests ?? const [])
        .where((request) => request.studentId == selectedChild.id)
        .where((request) => request.leaveType == 'student')
        .where(
          (request) =>
              request.status == 'pending' || request.status == 'approved',
        )
        .any(
          (request) =>
              !start.isAfter(_dateOnly(request.toDate)) &&
              !end.isBefore(_dateOnly(request.fromDate)),
        );
    if (hasOverlap) {
      throw Exception(
        'This child already has a pending or approved leave request in the selected date range.',
      );
    }

    await _runBusy(() async {
      await _dataConnectService.createLeaveRequest(
        organizationId: organizationId!,
        branchId: selectedChild.schoolClass.branchId,
        studentId: selectedChild.id,
        classId: selectedChild.classId,
        requesterId: profile.id,
        leaveType: 'student',
        fromDate: _dateText(start),
        toDate: _dateText(end),
        reason: cleanReason,
      );

      final leaveWorkspace = await _workspaceService.fetchLeaveWorkspace(
        branchId: selectedChild.schoolClass.branchId,
      );
      GetLeaveWorkspaceClasses? classInfo;
      for (final item in leaveWorkspace.classes) {
        if (item.id == selectedChild.classId) {
          classInfo = item;
          break;
        }
      }
      final classTeacherId = classInfo?.classTeacherId?.trim();
      if ((classTeacherId ?? '').isNotEmpty) {
        final title = 'Leave request applied';
        final message =
            '${selectedChild.name} requested leave from ${_dateText(start)} to ${_dateText(end)}.';
        final metadata = jsonEncode({
          'studentId': selectedChild.id,
          'studentName': selectedChild.name,
          'classId': selectedChild.classId,
          'fromDate': _dateText(start),
          'toDate': _dateText(end),
          'reason': cleanReason,
        });
        await _dataConnectService.createNotification(
          userId: classTeacherId!,
          title: title,
          message: message,
          type: 'leave',
          classId: selectedChild.classId,
          studentId: selectedChild.id,
          clickAction: 'leave',
          metadata: metadata,
        );
        try {
          await _pushDispatchService.dispatchNotificationPush(
            userIds: [classTeacherId],
            title: title,
            message: message,
            type: 'leave',
            classId: selectedChild.classId,
            studentId: selectedChild.id,
            clickAction: 'leave',
            metadata: metadata,
          );
        } catch (error) {
          debugPrint('Leave apply push skipped: $error');
        }
      }

      await refresh(background: true);
    });
  }

  Future<void> _hydrateFromCache() async {
    final cached = await _workspaceService.getCachedParentWorkspace(
      _selectedDate,
    );
    if (cached == null) {
      return;
    }
    _workspace = cached;
    _selectedChildId ??= children.isNotEmpty ? children.first.id : null;
    await _loadDailyContextFromCache();
    notifyListeners();
  }

  Future<void> _loadDailyContext({required bool background}) async {
    final child = selectedChild;
    if (child == null) {
      _classFeed = null;
      _branchTimetable = null;
      _events = null;
      _holidays = null;
      _selectedExamSchedules = const [];
      _schoolCalendarEntries = const [];
      notifyListeners();
      return;
    }

    if (!background && _classFeed == null) {
      _isLoading = true;
      notifyListeners();
    }

    final feedFuture = _workspaceService.fetchClassDailyFeed(
      classId: child.classId,
      date: _selectedDate,
    );
    final branchTimetableFuture = _workspaceService.fetchBranchTimetable(
      branchId: child.schoolClass.branchId,
    );
    final eventsFuture = _workspaceService.fetchParentEvents(
      branchId: child.schoolClass.branchId,
      date: _selectedDate,
    );
    final holidaysFuture = _workspaceService.fetchBranchHolidays(
      branchId: child.schoolClass.branchId,
      date: _selectedDate,
    );
    final examScheduleFuture = _dataConnectService.getClassExamSchedules(
      classId: child.classId,
    );
    _classFeed = await feedFuture;
    _branchTimetable = await branchTimetableFuture;
    _events = await eventsFuture;
    _holidays = await holidaysFuture;
    _selectedExamSchedules = await examScheduleFuture;
    notifyListeners();
    unawaited(_loadSchoolCalendarForChild(child));
  }

  Future<void> _loadSchoolCalendarForChild(
    GetParentWorkspaceStudents child,
  ) async {
    final schoolCalendarEntries = await _schoolCalendarService
        .fetchParentCalendar(
          branchId: child.schoolClass.branchId,
          startDate: DateTime(_selectedDate.year, 1, 1),
          endDate: _calendarEndDate(_selectedDate),
          childClassId: child.classId,
        )
        .catchError((error) {
          debugPrint('Parent school calendar fallback: $error');
          return const <SchoolCalendarEntryView>[];
        });
    if (child.id != selectedChild?.id) {
      return;
    }
    _setCalendarEntries(schoolCalendarEntries);
    notifyListeners();
  }

  void _setCalendarEntries(List<SchoolCalendarEntryView> entries) {
    _schoolCalendarEntries = entries;
  }

  Future<void> _loadDailyContextFromCache() async {
    final child = selectedChild;
    if (child == null) {
      return;
    }
    _classFeed = await _workspaceService.getCachedClassDailyFeed(
      classId: child.classId,
      date: _selectedDate,
    );
    _branchTimetable = await _workspaceService.getCachedBranchTimetable(
      branchId: child.schoolClass.branchId,
    );
    _events = await _workspaceService.getCachedParentEvents(
      branchId: child.schoolClass.branchId,
      date: _selectedDate,
    );
    _holidays = await _workspaceService.getCachedBranchHolidays(
      branchId: child.schoolClass.branchId,
      date: _selectedDate,
    );
    _schoolCalendarEntries = const [];
  }

  Future<void> _runBusy(Future<void> Function() action) async {
    _isBusy = true;
    _errorMessage = null;
    notifyListeners();
    try {
      await action();
    } catch (error) {
      _errorMessage = error.toString().replaceFirst('Exception: ', '');
      rethrow;
    } finally {
      _isBusy = false;
      notifyListeners();
    }
  }

  static DateTime _dateOnly(DateTime value) =>
      DateTime(value.year, value.month, value.day);

  static DateTime _calendarEndDate(DateTime anchor) {
    final monthEnd = DateTime(anchor.year, anchor.month + 1, 0);
    final nextWeek = _dateOnly(anchor).add(const Duration(days: 7));
    return monthEnd.isAfter(nextWeek) ? monthEnd : nextWeek;
  }

  static String _dateText(DateTime value) =>
      _dateOnly(value).toIso8601String().split('T').first;

  static int _compareTimestamps(Timestamp left, Timestamp right) =>
      left.toDateTime().compareTo(right.toDateTime());

  String _normalizeSubjectName(String? value) =>
      (value ?? '').trim().toLowerCase();

  bool _isSameDate(DateTime left, DateTime right) =>
      left.year == right.year &&
      left.month == right.month &&
      left.day == right.day;

  List<Map<String, dynamic>> _periodSlotsFromConfig(
    Map<String, dynamic>? config,
  ) {
    final rawSlots = config?['periodSlots'];
    if (rawSlots is List) {
      final slots =
          rawSlots
              .whereType<Map<String, dynamic>>()
              .map(
                (slot) => {
                  'periodNumber': slot['periodNumber'] as int? ?? 0,
                  'label': (slot['label'] as String?) ?? 'Period',
                  'startTime': (slot['startTime'] as String?) ?? '',
                  'endTime': (slot['endTime'] as String?) ?? '',
                },
              )
              .where((slot) => (slot['periodNumber'] as int) > 0)
              .toList()
            ..sort(
              (left, right) => (left['periodNumber'] as int).compareTo(
                right['periodNumber'] as int,
              ),
            );
      if (slots.isNotEmpty) {
        return slots;
      }
    }

    return const [
      {
        'periodNumber': 1,
        'label': '1st',
        'startTime': '08:30',
        'endTime': '09:10',
      },
      {
        'periodNumber': 2,
        'label': '2nd',
        'startTime': '09:10',
        'endTime': '09:50',
      },
      {
        'periodNumber': 3,
        'label': '3rd',
        'startTime': '10:10',
        'endTime': '10:50',
      },
      {
        'periodNumber': 4,
        'label': '4th',
        'startTime': '10:50',
        'endTime': '11:30',
      },
      {
        'periodNumber': 5,
        'label': '5th',
        'startTime': '12:10',
        'endTime': '12:50',
      },
      {
        'periodNumber': 6,
        'label': '6th',
        'startTime': '12:50',
        'endTime': '13:30',
      },
    ];
  }

  Map<String, dynamic> _breakConfigFromMap(
    Map<String, dynamic>? value, {
    required String fallbackLabel,
    required int fallbackAfterPeriod,
    required String fallbackStart,
    required String fallbackEnd,
  }) {
    return {
      'enabled': value?['enabled'] as bool? ?? true,
      'label': (value?['label'] as String?) ?? fallbackLabel,
      'afterPeriodNumber':
          value?['afterPeriodNumber'] as int? ?? fallbackAfterPeriod,
      'startTime': (value?['startTime'] as String?) ?? fallbackStart,
      'endTime': (value?['endTime'] as String?) ?? fallbackEnd,
    };
  }

  ({DateTime start, DateTime end})? _dateRangeFromSlot(
    ParentTimetableSlot? slot,
  ) {
    if (slot == null) return null;
    final parts = slot.timeRange.split('-');
    if (parts.length < 2) return null;
    final start = _clockOnSelectedDate(parts.first.trim());
    final end = _clockOnSelectedDate(parts.last.trim());
    if (start == null || end == null) return null;
    return (start: start, end: end);
  }

  DateTime? _clockOnSelectedDate(String value) {
    final parts = value.split(':');
    if (parts.length < 2) return null;
    final hour = int.tryParse(parts.first.trim());
    final minute = int.tryParse(parts[1].replaceAll(RegExp(r'[^0-9]'), ''));
    if (hour == null || minute == null) return null;
    return DateTime(
      _selectedDate.year,
      _selectedDate.month,
      _selectedDate.day,
      hour,
      minute,
    );
  }

  void _parseAcademicFeeEntries() {
    try {
      final json = _workspace?.toJson();
      final entries = json?['academicFeeEntries'];
      if (entries is List) {
        _academicFeeEntries = entries.cast<Map<String, dynamic>>();
      } else {
        _academicFeeEntries = [];
      }
    } catch (_) {
      _academicFeeEntries = [];
    }
  }
}
