import 'dart:async';
import 'dart:convert';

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
import '../services/firebase_service/storage_service.dart';
import '../services/school_calendar_service.dart';
import 'auth_controller.dart';

class NoticeAudienceClassOption {
  const NoticeAudienceClassOption({
    required this.classId,
    required this.classLabel,
    required this.grade,
    required this.section,
  });

  final String classId;
  final String classLabel;
  final int grade;
  final String section;
}

class TeacherWorkspaceController extends ChangeNotifier {
  TeacherWorkspaceController({
    required this.authController,
    MobileWorkspaceService? workspaceService,
    DataConnectService? dataConnectService,
    StorageService? storageService,
    FCMService? fcmService,
    PushDispatchService? pushDispatchService,
    PeriodScheduleService? periodScheduleService,
    SchoolCalendarService? schoolCalendarService,
  }) : _workspaceService = workspaceService ?? MobileWorkspaceService.instance,
       _dataConnectService = dataConnectService ?? DataConnectService.instance,
       _storageService = storageService ?? StorageService.instance,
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
  final StorageService _storageService;
  final FCMService _fcmService;
  final PushDispatchService _pushDispatchService;
  final PeriodScheduleService _periodScheduleService;
  final SchoolCalendarService _schoolCalendarService;

  GetTeacherWorkspaceData? _workspace;
  GetPrincipalSetupData? _principalSetup;
  GetLeaveWorkspaceData? _leaveWorkspace;
  GetBranchTimetableData? _branchTimetable;
  List<SchoolCalendarEntryView> _schoolCalendarEntries = const [];
  List<BirthdayAgendaItem> _birthdayAgenda = const [];
  List<GetClassExamSchedulesExamSchedules> _selectedExamSchedules = const [];
  GetClassDailyFeedData? _selectedClassFeed;
  DateTime _selectedDate = _dateOnly(DateTime.now());
  String? _selectedClassId;
  String? _errorMessage;
  bool _isLoading = true;
  bool _isBusy = false;
  bool _isClassFeedLoading = false;
  String _attendanceMode = 'per_day';
  Timer? _refreshTimer;
  StreamSubscription<RemoteMessage>? _messageSubscription;
  StreamSubscription<void>? _mutationSubscription;

  DateTime get selectedDate => _selectedDate;
  String? get selectedClassId => _selectedClassId;
  String? get errorMessage => _errorMessage;
  bool get isLoading => _isLoading;
  bool get isBusy => _isBusy;
  bool get isClassFeedLoading => _isClassFeedLoading;
  bool get hasData => _workspace != null;
  bool get hasSelectedClassFeed => _selectedClassFeed != null;
  GetTeacherWorkspaceData? get workspace => _workspace;
  GetLeaveWorkspaceData? get leaveWorkspace => _leaveWorkspace;
  GetClassDailyFeedData? get selectedClassFeed => _selectedClassFeed;
  List<GetClassExamSchedulesExamSchedules> get selectedExamSchedules =>
      _selectedExamSchedules;

  static const String _timetableConfigMarker = '__VN_TIMETABLE_CONFIG__';
  List<SchoolCalendarEntryView> get schoolCalendarEntries =>
      _schoolCalendarEntries;
  List<BirthdayAgendaItem> get todayBirthdayStudents =>
      _birthdayAgenda.where((item) => item.daysUntil == 0).toList();
  List<BirthdayAgendaItem> get upcomingBirthdayStudents =>
      _birthdayAgenda.where((item) => item.daysUntil > 0).toList();
  String get attendanceMode => _attendanceMode;
  bool get isPerPeriodMode => _attendanceMode == 'per_period';
  String get attendanceModeLabel => isPerPeriodMode ? 'Per Period' : 'Per Day';
  DateTime get today => _dateOnly(DateTime.now());
  bool get isSelectedDateToday => _isSameDate(_selectedDate, today);
  bool get isSelectedDateFuture => _selectedDate.isAfter(today);
  bool get canMarkDailyAttendance => _canMarkDailyAttendance();
  bool get canReviewSelectedClassWindow => _canReviewSelectedClassWindow();
  int get selectedClassWindowMissingCount =>
      selectedClassSchedule
          .where((entry) => classWindowForPeriod(entry.periodNumber) == null)
          .length;
  bool get canPublishSelectedClassWindow =>
      canReviewSelectedClassWindow &&
      selectedClassSchedule.isNotEmpty &&
      selectedClassWindowMissingCount == 0;

  bool canReviewClassWindowForClass(String classId) {
    if (isPrincipal) {
      return true;
    }
    return _isClassTeacherForClass(classId);
  }

  List<GetClassDailyFeedStudents> get selectedStudents =>
      _selectedClassFeed?.students ?? const [];

  List<GetClassDailyFeedStudentLanguageSelections>
  get selectedStudentLanguageSelections =>
      _selectedClassFeed?.studentLanguageSelections ?? const [];

  List<GetClassDailyFeedAssignments> get selectedAssignments {
    final items = List<GetClassDailyFeedAssignments>.from(
      _selectedClassFeed?.assignments ?? const [],
    );
    items.sort((a, b) {
      final left = a.dueDate ?? DateTime.fromMillisecondsSinceEpoch(0);
      final right = b.dueDate ?? DateTime.fromMillisecondsSinceEpoch(0);
      return right.compareTo(left);
    });
    return items;
  }

  List<GetClassDailyFeedAssignments> get selectedReferenceMaterials =>
      selectedAssignments.where((item) => item.dueDate == null).toList();

  List<GetClassDailyFeedAssignments> get selectedHomework =>
      selectedAssignments.where((item) => item.dueDate != null).toList();

  List<GetClassDailyFeedClassWindowEntries> get selectedClassWindowEntries {
    final items = List<GetClassDailyFeedClassWindowEntries>.from(
      _selectedClassFeed?.classWindowEntries ?? const [],
    );
    items.sort((a, b) => a.periodNumber.compareTo(b.periodNumber));
    return items;
  }

  String get selectedClassWindowLabel {
    final classInfo = selectedClass;
    if (classInfo != null) {
      return '${classInfo.grade}-${classInfo.section.toUpperCase()}';
    }
    for (final option in availableClassOptions) {
      if (option.classId == _selectedClassId) {
        return option.classLabel;
      }
    }
    return 'Class window';
  }

  List<GetClassDailyFeedClassSubjects> get selectedClassSubjects =>
      _selectedClassFeed?.classSubjects ?? const [];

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

  List<ParentTimetableSlot> get selectedClassTimetableSlots {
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

  List<ParentWeeklyTimetableEntry> get selectedClassWeeklyTimetableEntries {
    final classId = _selectedClassId;
    final json = _branchTimetable?.toJson();
    final entries = json?['timetable'];
    if (classId == null || entries is! List) {
      return const [];
    }

    return entries
        .whereType<Map<String, dynamic>>()
        .where(
          (entry) =>
              entry['classId'] == classId &&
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

  List<AttendanceClassOption> get attendanceClassOptions {
    final options = <String, AttendanceClassOption>{};
    if (isPrincipal) {
      final activeAcademicYearId = _activeAcademicYearId;
      final principalClasses =
          _principalSetup?.classes ?? <GetPrincipalSetupClasses>[];
      for (final schoolClass in principalClasses) {
        if (activeAcademicYearId != null &&
            schoolClass.academicYearId != activeAcademicYearId) {
          continue;
        }
        options[schoolClass.id] = AttendanceClassOption(
          classId: schoolClass.id,
          classLabel:
              '${schoolClass.grade}-${schoolClass.section.toUpperCase()}',
          classTeacherId: schoolClass.classTeacherId,
          academicYearId: schoolClass.academicYearId,
        );
      }
    } else {
      for (final entry in attendanceScheduleEntries) {
        options.putIfAbsent(
          entry.classId,
          () => AttendanceClassOption(
            classId: entry.classId,
            classLabel: entry.classLabel,
          ),
        );
      }
    }

    final sorted = options.values.toList();
    sorted.sort((a, b) => a.classLabel.compareTo(b.classLabel));
    return sorted;
  }

  List<AttendanceClassOption> get availableClassOptions {
    final options = <String, AttendanceClassOption>{};
    for (final entry in scheduleEntries) {
      options[entry.classId] = AttendanceClassOption(
        classId: entry.classId,
        classLabel: entry.classLabel,
      );
    }

    final teacherClasses =
        _workspace?.classes ?? <GetTeacherWorkspaceClasses>[];
    for (final schoolClass in teacherClasses) {
      options[schoolClass.id] = AttendanceClassOption(
        classId: schoolClass.id,
        classLabel: '${schoolClass.grade}-${schoolClass.section.toUpperCase()}',
      );
    }

    if (isPrincipal) {
      final activeAcademicYearId = _activeAcademicYearId;
      final principalClasses =
          _principalSetup?.classes ?? <GetPrincipalSetupClasses>[];
      for (final schoolClass in principalClasses) {
        if (activeAcademicYearId != null &&
            schoolClass.academicYearId != activeAcademicYearId) {
          continue;
        }
        options[schoolClass.id] = AttendanceClassOption(
          classId: schoolClass.id,
          classLabel:
              '${schoolClass.grade}-${schoolClass.section.toUpperCase()}',
          classTeacherId: schoolClass.classTeacherId,
          academicYearId: schoolClass.academicYearId,
        );
      }
    }

    final sorted = options.values.toList();
    sorted.sort((a, b) => a.classLabel.compareTo(b.classLabel));
    return sorted;
  }

  List<AttendanceClassOption> get academicClassOptions {
    final options = <String, AttendanceClassOption>{};

    if (isPrincipal) {
      final activeAcademicYearId = _activeAcademicYearId;
      final principalClasses =
          _principalSetup?.classes ?? <GetPrincipalSetupClasses>[];
      for (final schoolClass in principalClasses) {
        if (activeAcademicYearId != null &&
            schoolClass.academicYearId != activeAcademicYearId) {
          continue;
        }
        options[schoolClass.id] = AttendanceClassOption(
          classId: schoolClass.id,
          classLabel:
              '${schoolClass.grade}-${schoolClass.section.toUpperCase()}',
          classTeacherId: schoolClass.classTeacherId,
          academicYearId: schoolClass.academicYearId,
        );
      }
    } else {
      final teacherSubjects =
          _workspace?.teacherSubjects ?? <GetTeacherWorkspaceTeacherSubjects>[];
      for (final subject in teacherSubjects) {
        options[subject.classId] = AttendanceClassOption(
          classId: subject.classId,
          classLabel:
              '${subject.schoolClass.grade}-${subject.schoolClass.section.toUpperCase()}',
        );
      }

      final teacherClasses =
          _workspace?.classes ?? <GetTeacherWorkspaceClasses>[];
      for (final schoolClass in teacherClasses) {
        options[schoolClass.id] = AttendanceClassOption(
          classId: schoolClass.id,
          classLabel:
              '${schoolClass.grade}-${schoolClass.section.toUpperCase()}',
        );
      }
    }

    final sorted = options.values.toList();
    sorted.sort((a, b) => a.classLabel.compareTo(b.classLabel));
    return sorted;
  }

  List<NoticeAudienceClassOption> get noticeAudienceClasses {
    final activeAcademicYearId = _activeAcademicYearId;
    final currentUserId = authController.currentUser?.id;
    final classes = <NoticeAudienceClassOption>[];

    for (final schoolClass
        in _principalSetup?.classes ?? const <GetPrincipalSetupClasses>[]) {
      if (activeAcademicYearId != null &&
          schoolClass.academicYearId != activeAcademicYearId) {
        continue;
      }
      if (!isPrincipal && schoolClass.classTeacherId != currentUserId) {
        continue;
      }
      classes.add(
        NoticeAudienceClassOption(
          classId: schoolClass.id,
          classLabel:
              '${schoolClass.grade}-${schoolClass.section.toUpperCase()}',
          grade: schoolClass.grade,
          section: schoolClass.section.toUpperCase(),
        ),
      );
    }

    classes.sort((left, right) {
      final gradeOrder = left.grade.compareTo(right.grade);
      if (gradeOrder != 0) {
        return gradeOrder;
      }
      return left.section.compareTo(right.section);
    });
    return classes;
  }

  bool get canOpenDashboardNotices =>
      isPrincipal || noticeAudienceClasses.isNotEmpty;

  List<GetLeaveWorkspaceLeaveRequests> get visibleLeaveRequests {
    final currentUserId = authController.currentUser?.id;
    final items =
        (_leaveWorkspace?.leaveRequests ??
                const <GetLeaveWorkspaceLeaveRequests>[])
            .where((request) => request.leaveType == 'student')
            .where((request) {
              if (isPrincipal) {
                return true;
              }
              return request.student?.schoolClass.classTeacherId ==
                  currentUserId;
            })
            .toList();
    items.sort(
      (left, right) =>
          right.createdAt.toDateTime().compareTo(left.createdAt.toDateTime()),
    );
    return items;
  }

  List<NoticeAudienceClassOption> get leaveClassOptions {
    final byId = <String, NoticeAudienceClassOption>{};
    for (final request in visibleLeaveRequests) {
      final schoolClass = request.student?.schoolClass;
      if (schoolClass == null) {
        continue;
      }
      byId[schoolClass.id] = NoticeAudienceClassOption(
        classId: schoolClass.id,
        classLabel: '${schoolClass.grade}-${schoolClass.section.toUpperCase()}',
        grade: schoolClass.grade,
        section: schoolClass.section.toUpperCase(),
      );
    }
    final items = byId.values.toList();
    items.sort((left, right) {
      final gradeOrder = left.grade.compareTo(right.grade);
      if (gradeOrder != 0) {
        return gradeOrder;
      }
      return left.section.compareTo(right.section);
    });
    return items;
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

  Future<void> initialize() async {
    await _hydrateFromCache();
    await refresh();
    _refreshTimer = Timer.periodic(
      const Duration(minutes: 2),
      (_) => _runBackgroundSync(
        () => refresh(background: true),
        context: 'Teacher workspace auto refresh',
      ),
    );
    _messageSubscription = _fcmService.messages.listen((_) {
      _runBackgroundSync(
        () => refresh(background: true),
        context: 'Teacher workspace push refresh',
      );
    });
    _mutationSubscription = _dataConnectService.mutationEvents.listen((_) {
      _runBackgroundSync(
        () => refresh(background: true),
        context: 'Teacher workspace mutation refresh',
      );
    });
  }

  @override
  void dispose() {
    _refreshTimer?.cancel();
    _messageSubscription?.cancel();
    _mutationSubscription?.cancel();
    super.dispose();
  }

  Future<void> setSelectedDate(DateTime value) async {
    final normalized = _dateOnly(value);
    _selectedDate = normalized.isAfter(today) ? today : normalized;
    notifyListeners();
    await refresh();
  }

  Future<void> selectClass(String classId) async {
    if (_selectedClassId == classId && _selectedClassFeed != null) return;
    _selectedClassId = classId;
    _selectedClassFeed = null;
    _errorMessage = null;
    notifyListeners();
    await _loadClassFeed(classId, background: false);
  }

  Future<void> loadCalendarWindow({
    required DateTime startDate,
    required DateTime endDate,
  }) async {
    final branchId =
        _workspace?.users.isNotEmpty == true
            ? _workspace!.users.first.branchId
            : authController.currentUser?.branchId;
    if (branchId == null) {
      if (_schoolCalendarEntries.isEmpty) {
        _schoolCalendarEntries = const [];
      }
      notifyListeners();
      return;
    }

    final entries = await _schoolCalendarService.fetchTeacherCalendar(
      branchId: branchId,
      startDate: _dateOnly(startDate),
      endDate: _dateOnly(endDate),
      allowedClassIds: _calendarClassIds(),
    );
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
      final freshWorkspace = await _workspaceService.fetchTeacherWorkspace(
        _selectedDate,
      );
      _workspace = freshWorkspace;
      final branchId =
          freshWorkspace.users.isNotEmpty
              ? freshWorkspace.users.first.branchId
              : authController.currentUser?.branchId;
      if (branchId != null) {
        final principalSetupFuture = _workspaceService.fetchPrincipalSetup(
          branchId: branchId,
        );
        final leaveWorkspaceFuture = _workspaceService.fetchLeaveWorkspace(
          branchId: branchId,
        );
        final branchTimetableFuture = _fetchBranchTimetableSafely(branchId);
        _principalSetup = await principalSetupFuture;
        _leaveWorkspace = await leaveWorkspaceFuture;
        _branchTimetable = await branchTimetableFuture;
      } else {
        _principalSetup = null;
        _leaveWorkspace = null;
        _branchTimetable = null;
      }
      _parseAttendanceMode();
      _selectedClassId = _pickDefaultClassId(fallback: _selectedClassId);
      if (_selectedClassId != null) {
        _runBackgroundSync(
          () => _loadClassFeed(_selectedClassId!, background: true),
          context: 'Teacher class feed refresh',
        );
      } else {
        _selectedClassFeed = null;
      }
      if (branchId != null) {
        _runBackgroundSync(
          () => _loadCalendarAndBirthdays(branchId: branchId),
          context: 'Teacher calendar refresh',
        );
      } else {
        _schoolCalendarEntries = const [];
        _birthdayAgenda = const [];
      }
      _errorMessage = null;
    } catch (error) {
      _errorMessage = _friendlySyncMessage(error);
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<GetBranchTimetableData?> _fetchBranchTimetableSafely(
    String branchId,
  ) async {
    try {
      return await _workspaceService.fetchBranchTimetable(branchId: branchId);
    } catch (error) {
      debugPrint('Branch timetable fallback: $error');
      final friendly = _friendlySyncMessage(error);
      if (friendly.isNotEmpty && _branchTimetable == null) {
        _errorMessage = friendly;
      }
      return await _workspaceService.getCachedBranchTimetable(
            branchId: branchId,
          ) ??
          _branchTimetable;
    }
  }

  void _runBackgroundSync(
    Future<void> Function() task, {
    required String context,
  }) {
    unawaited(
      task().catchError((Object error, StackTrace stackTrace) {
        debugPrint('$context failed: $error');
        final friendly = _friendlySyncMessage(error);
        if (friendly.isNotEmpty) {
          _errorMessage = friendly;
          notifyListeners();
        }
      }),
    );
  }

  String _friendlySyncMessage(Object error) {
    final raw = error.toString().replaceFirst('Exception: ', '');
    if (raw.contains('Failed host lookup') ||
        raw.contains('SocketException') ||
        raw.contains('UNAVAILABLE')) {
      return 'No internet connection. Reconnect and pull to refresh.';
    }
    if (raw.contains('Connection is being forcefully terminated') ||
        raw.contains('HTTP/2 error')) {
      return 'Connection interrupted. Pull to refresh.';
    }
    return raw;
  }

  List<TeachingScheduleEntry> get scheduleEntries {
    final workspace = _workspace;
    if (workspace == null) {
      return const [];
    }

    final now = DateTime.now();
    final isToday = _isSameDate(now, _selectedDate);
    final directEntries =
        workspace.timetable
            .where(
              (entry) =>
                  entry.dayOfWeek == _selectedDate.weekday &&
                  entry.subject != _timetableConfigMarker &&
                  entry.periodNumber > 0,
            )
            .toList()
          ..sort((a, b) => a.periodNumber.compareTo(b.periodNumber));

    final byKey = <String, TeachingScheduleEntry>{};

    void addEntry(TeachingScheduleEntry entry) {
      byKey.putIfAbsent(_scheduleEntryKey(entry), () => entry);
    }

    for (final entry in directEntries) {
      addEntry(_teacherTimetableEntry(entry, now: now, isToday: isToday));
    }

    final classTeacherClassIds =
        workspace.classes.map((schoolClass) => schoolClass.id).toSet();
    final branchEntries =
        (_branchTimetable?.timetable ?? const <GetBranchTimetableTimetable>[])
            .where((entry) => entry.dayOfWeek == _selectedDate.weekday)
            .where(
              (entry) =>
                  entry.subject != _timetableConfigMarker &&
                  entry.periodNumber > 0,
            )
            .toList()
          ..sort((a, b) {
            final periodOrder = a.periodNumber.compareTo(b.periodNumber);
            if (periodOrder != 0) return periodOrder;
            return _classLabelFor(
              grade: a.schoolClass.grade,
              section: a.schoolClass.section,
            ).compareTo(
              _classLabelFor(
                grade: b.schoolClass.grade,
                section: b.schoolClass.section,
              ),
            );
          });

    for (final entry in branchEntries) {
      final canSeeClass =
          isPrincipal || classTeacherClassIds.contains(entry.classId);
      if (!canSeeClass) {
        continue;
      }
      addEntry(_branchTimetableEntry(entry, now: now, isToday: isToday));
    }

    final schedule = byKey.values.toList()..sort(_compareScheduleEntries);

    if (schedule.isNotEmpty) {
      return schedule;
    }

    return _selectedClassFeedScheduleEntries(now: now, isToday: isToday);
  }

  TeachingScheduleEntry _teacherTimetableEntry(
    GetTeacherWorkspaceTimetable entry, {
    required DateTime now,
    required bool isToday,
  }) {
    final slot = _slotForClassPeriod(
      classId: entry.classId,
      grade: entry.schoolClass.grade,
      periodNumber: entry.periodNumber,
    );
    return TeachingScheduleEntry(
      classId: entry.classId,
      classLabel: _classLabelFor(
        grade: entry.schoolClass.grade,
        section: entry.schoolClass.section,
      ),
      periodNumber: entry.periodNumber,
      subject: entry.subject,
      topic: entry.topic,
      classSubjectId: entry.classSubjectId,
      subjectId: entry.subjectId,
      startsAt: slot.startsAt(_selectedDate),
      endsAt: slot.endsAt(_selectedDate),
      phase: _phaseForSlot(slot: slot, now: now, isToday: isToday),
      hasClassWindowEntry:
          _classWindowFor(entry.classId, entry.periodNumber) != null,
      canEditClassWindow: true,
    );
  }

  TeachingScheduleEntry _branchTimetableEntry(
    GetBranchTimetableTimetable entry, {
    required DateTime now,
    required bool isToday,
  }) {
    final slot = _slotForClassPeriod(
      classId: entry.classId,
      grade: entry.schoolClass.grade,
      periodNumber: entry.periodNumber,
    );
    return TeachingScheduleEntry(
      classId: entry.classId,
      classLabel: _classLabelFor(
        grade: entry.schoolClass.grade,
        section: entry.schoolClass.section,
      ),
      periodNumber: entry.periodNumber,
      subject: entry.subject,
      topic: entry.topic,
      classSubjectId: entry.classSubjectId,
      subjectId: entry.subjectId,
      startsAt: slot.startsAt(_selectedDate),
      endsAt: slot.endsAt(_selectedDate),
      phase: _phaseForSlot(slot: slot, now: now, isToday: isToday),
      hasClassWindowEntry:
          _classWindowFor(entry.classId, entry.periodNumber) != null,
      canEditClassWindow: true,
    );
  }

  String _scheduleEntryKey(TeachingScheduleEntry entry) =>
      '${entry.classId}|${entry.periodNumber}';

  List<TeachingScheduleEntry> get attendanceScheduleEntries => scheduleEntries;

  List<TeachingScheduleEntry> get dashboardScheduleEntries =>
      isPrincipal ? scheduleEntries : teacherAssignedScheduleEntries;

  List<TeachingScheduleEntry> get teacherAssignedScheduleEntries {
    final workspace = _workspace;
    if (workspace == null) {
      return const [];
    }

    final now = DateTime.now();
    final isToday = _isSameDate(now, _selectedDate);
    final byKey = <String, TeachingScheduleEntry>{};

    void addEntry(TeachingScheduleEntry entry) {
      byKey.putIfAbsent(_scheduleEntryKey(entry), () => entry);
    }

    final directEntries =
        workspace.timetable
            .where(
              (entry) =>
                  entry.dayOfWeek == _selectedDate.weekday &&
                  entry.subject != _timetableConfigMarker &&
                  entry.periodNumber > 0,
            )
            .toList()
          ..sort((a, b) => a.periodNumber.compareTo(b.periodNumber));

    for (final entry in directEntries) {
      addEntry(_teacherTimetableEntry(entry, now: now, isToday: isToday));
    }

    final teacherId = authController.currentUser?.id;
    if (teacherId != null) {
      final branchTeacherEntries =
          (_branchTimetable?.timetable ?? const <GetBranchTimetableTimetable>[])
              .where(
                (entry) =>
                    entry.teacherId == teacherId &&
                    entry.dayOfWeek == _selectedDate.weekday &&
                    entry.subject != _timetableConfigMarker &&
                    entry.periodNumber > 0,
              )
              .toList()
            ..sort(
              (left, right) => left.periodNumber.compareTo(right.periodNumber),
            );

      for (final entry in branchTeacherEntries) {
        addEntry(_branchTimetableEntry(entry, now: now, isToday: isToday));
      }
    }

    return byKey.values.toList()..sort(_compareScheduleEntries);
  }

  List<TeachingScheduleEntry> get selectedClassSchedule {
    final classId = _selectedClassId;
    if (classId == null) return const [];

    if (_canReviewSelectedClassWindow()) {
      final feedEntries =
          (_selectedClassFeed?.timetable ?? <GetClassDailyFeedTimetable>[])
              .where(
                (entry) =>
                    entry.classId == classId &&
                    entry.subject != _timetableConfigMarker &&
                    entry.periodNumber > 0,
              )
              .toList()
            ..sort((a, b) => a.periodNumber.compareTo(b.periodNumber));
      if (feedEntries.isNotEmpty) {
        final now = DateTime.now();
        final isToday = _isSameDate(now, _selectedDate);
        final byPeriod = <int, TeachingScheduleEntry>{};
        for (final entry in feedEntries) {
          final slot = _slotForClassPeriod(
            classId: entry.classId,
            grade: entry.schoolClass.grade,
            periodNumber: entry.periodNumber,
          );
          byPeriod.putIfAbsent(
            entry.periodNumber,
            () => TeachingScheduleEntry(
              classId: entry.classId,
              classLabel: _classLabelFor(
                grade: entry.schoolClass.grade,
                section: entry.schoolClass.section,
              ),
              periodNumber: entry.periodNumber,
              subject: entry.subject,
              topic: entry.topic,
              classSubjectId: entry.classSubjectId,
              subjectId: entry.subjectId,
              startsAt: slot.startsAt(_selectedDate),
              endsAt: slot.endsAt(_selectedDate),
              phase: _phaseForSlot(slot: slot, now: now, isToday: isToday),
              hasClassWindowEntry:
                  classWindowForPeriod(entry.periodNumber) != null,
              canEditClassWindow: isSelectedDateToday,
            ),
          );
        }
        return byPeriod.values.toList()..sort(_compareScheduleEntries);
      }

      final branchEntries = _branchScheduleForClass(classId);
      if (branchEntries.isNotEmpty) {
        return branchEntries;
      }
    }

    return scheduleEntries.where((item) => item.classId == classId).toList()
      ..sort(_compareScheduleEntries);
  }

  List<TeachingScheduleEntry> get selectedAttendanceSchedule =>
      _selectedAttendanceSchedule();

  List<TeachingScheduleEntry> _selectedAttendanceSchedule() {
    final classId = _selectedClassId;
    if (classId == null) {
      return const [];
    }
    final entries =
        attendanceScheduleEntries
            .where((item) => item.classId == classId)
            .toList();
    if (entries.isNotEmpty) {
      return entries;
    }
    return selectedClassSchedule;
  }

  List<TeachingScheduleEntry> _selectedClassFeedScheduleEntries({
    required DateTime now,
    required bool isToday,
  }) {
    final classId = _selectedClassId;
    if (classId == null || !canReviewClassWindowForClass(classId)) {
      return const [];
    }
    final feedEntries =
        (_selectedClassFeed?.timetable ?? <GetClassDailyFeedTimetable>[])
            .where(
              (entry) =>
                  entry.classId == classId &&
                  entry.subject != _timetableConfigMarker &&
                  entry.periodNumber > 0,
            )
            .toList()
          ..sort((a, b) => a.periodNumber.compareTo(b.periodNumber));
    final byPeriod = <int, TeachingScheduleEntry>{};
    for (final entry in feedEntries) {
      final slot = _slotForClassPeriod(
        classId: entry.classId,
        grade: entry.schoolClass.grade,
        periodNumber: entry.periodNumber,
      );
      byPeriod.putIfAbsent(
        entry.periodNumber,
        () => TeachingScheduleEntry(
          classId: entry.classId,
          classLabel: _classLabelFor(
            grade: entry.schoolClass.grade,
            section: entry.schoolClass.section,
          ),
          periodNumber: entry.periodNumber,
          subject: entry.subject,
          topic: entry.topic,
          classSubjectId: entry.classSubjectId,
          subjectId: entry.subjectId,
          startsAt: slot.startsAt(_selectedDate),
          endsAt: slot.endsAt(_selectedDate),
          phase: _phaseForSlot(slot: slot, now: now, isToday: isToday),
          hasClassWindowEntry: classWindowForPeriod(entry.periodNumber) != null,
          canEditClassWindow: isSelectedDateToday,
        ),
      );
    }
    return byPeriod.values.toList()..sort(_compareScheduleEntries);
  }

  List<TeachingScheduleEntry> _branchScheduleForClass(String classId) {
    final now = DateTime.now();
    final isToday = _isSameDate(now, _selectedDate);
    final entries =
        (_branchTimetable?.timetable ?? const <GetBranchTimetableTimetable>[])
            .where(
              (entry) =>
                  entry.classId == classId &&
                  entry.dayOfWeek == _selectedDate.weekday &&
                  entry.subject != _timetableConfigMarker &&
                  entry.periodNumber > 0,
            )
            .toList()
          ..sort(
            (left, right) => left.periodNumber.compareTo(right.periodNumber),
          );

    final byPeriod = <int, TeachingScheduleEntry>{};
    for (final entry in entries) {
      byPeriod.putIfAbsent(
        entry.periodNumber,
        () => _branchTimetableEntry(entry, now: now, isToday: isToday),
      );
    }
    return byPeriod.values.toList()..sort(_compareScheduleEntries);
  }

  bool get isPrincipal =>
      authController.currentUser?.role == UserRole.principal;

  GetClassDailyFeedClasses? get selectedClass {
    final classes = _selectedClassFeed?.classes;
    if (classes == null || classes.isEmpty) {
      return null;
    }
    return classes.first;
  }

  List<GetClassDailyFeedClassSubjects> get editableSubjects {
    if (isPrincipal) {
      return selectedClassSubjects;
    }
    final teacherId = authController.currentUser?.id;
    final assignedClassSubjectIds =
        (_workspace?.teacherSubjects ??
                const <GetTeacherWorkspaceTeacherSubjects>[])
            .where(
              (subject) =>
                  subject.teacherId == teacherId &&
                  subject.classId == _selectedClassId &&
                  (subject.classSubjectId ?? '').isNotEmpty,
            )
            .map((subject) => subject.classSubjectId!)
            .toSet();
    return selectedClassSubjects
        .where(
          (subject) =>
              subject.teacherId == teacherId ||
              assignedClassSubjectIds.contains(subject.id),
        )
        .toList();
  }

  bool canManageSubject(String classSubjectId) {
    if (isPrincipal) {
      return true;
    }
    if (selectedClassSubjects.any(
      (subject) =>
          subject.id == classSubjectId &&
          subject.teacherId == authController.currentUser?.id,
    )) {
      return true;
    }
    return (_workspace?.teacherSubjects ?? const []).any(
      (subject) =>
          subject.classId == _selectedClassId &&
          subject.classSubjectId == classSubjectId,
    );
  }

  Future<void> saveClassWindowEntry({
    required TeachingScheduleEntry entry,
    required String taughtText,
    required String activityText,
    String? existingEntryId,
  }) async {
    if (!isSelectedDateToday) {
      throw Exception('Past logs are view-only. Switch back to today to edit.');
    }
    if (!_canEditClassWindowFor(entry)) {
      throw Exception(
        'Only the subject teacher, class teacher, or principal can update this class window.',
      );
    }

    final description = _composeClassWindowDescription(
      taughtText: taughtText,
      activityText: activityText,
    );
    await _runBusy(() async {
      if (existingEntryId == null) {
        await _dataConnectService.createClassWindowEntry(
          classId: entry.classId,
          date: _dateText(_selectedDate),
          periodNumber: entry.periodNumber,
          subject: entry.subject,
          description: description,
          classSubjectId: entry.classSubjectId,
          subjectId: entry.subjectId,
        );
        await _notifyParentsForStudents(
          students: studentsForClassSubject(entry.classSubjectId),
          title: 'Class Window Updated',
          message:
              '${entry.subject} update for ${entry.classLabel} period ${entry.periodNumber} is available.',
          type: 'class_window',
          classId: entry.classId,
          clickAction: 'class_window',
          metadata: jsonEncode({
            'date': _dateText(_selectedDate),
            'periodNumber': entry.periodNumber,
            'subject': entry.subject,
          }),
        );
      } else {
        await _dataConnectService.updateClassWindowEntry(
          classWindowEntryId: existingEntryId,
          classId: entry.classId,
          date: _dateText(_selectedDate),
          periodNumber: entry.periodNumber,
          subject: entry.subject,
          description: description,
          classSubjectId: entry.classSubjectId,
          subjectId: entry.subjectId,
        );
      }
      await _loadClassFeed(entry.classId, background: true);
    });
  }

  Future<void> publishClassWindowEntry({
    required TeachingScheduleEntry entry,
  }) async {
    if (!_canReviewSelectedClassWindow()) {
      throw Exception(
        'Only the class teacher or principal can publish to parents.',
      );
    }
    final existing = classWindowForPeriod(entry.periodNumber);
    if (existing == null) {
      throw Exception('Log class work before publishing it to parents.');
    }

    await _runBusy(() async {
      await _loadClassFeed(entry.classId, background: true);
    });
  }

  Future<void> publishSelectedClassWindowSummary() async {
    final classInfo = selectedClass;
    final classId = _selectedClassId;
    if (!_canReviewSelectedClassWindow()) {
      throw Exception('Only the class teacher or principal can publish.');
    }
    if (classInfo == null || classId == null) {
      throw Exception('Select a class first.');
    }
    if (selectedClassSchedule.isEmpty) {
      throw Exception('No class periods available.');
    }
    final missingCount = selectedClassWindowMissingCount;
    if (missingCount > 0) {
      throw Exception('Log all periods before publishing.');
    }

    await _runBusy(() async {
      await _loadClassFeed(classId, background: true);
    });
  }

  Future<void> submitAttendance(
    List<Map<String, dynamic>> attendanceRecords,
  ) async {
    final classId = _selectedClassId;
    if (classId == null) {
      throw Exception('Select a class before saving attendance.');
    }
    if (!_canMarkDailyAttendance()) {
      throw Exception(
        'Per-day attendance can only be marked by the class teacher or principal.',
      );
    }

    await _runBusy(() async {
      final newlyAbsentStudentIds = <String>{};
      final operations = <Future<void>>[];
      for (final record in attendanceRecords) {
        final id = record['id'] as String?;
        final studentId = record['studentId'] as String;
        final status = record['status'] as String;
        final previousStatus =
            (record['previousStatus'] as String?)?.toLowerCase();
        if (status.toLowerCase() == 'absent' && previousStatus != 'absent') {
          newlyAbsentStudentIds.add(studentId);
        }

        if (id != null) {
          operations.add(_dataConnectService.updateAttendance(id, status));
        } else {
          operations.add(
            _recordOrUpdateDailyAttendance(
              studentId: studentId,
              classId: classId,
              status: status,
            ),
          );
        }
      }
      await Future.wait(operations);
      _runBackgroundSync(
        () => _notifyParentsForAbsences(newlyAbsentStudentIds),
        context: 'Attendance absence notifications',
      );
    });
  }

  Future<void> _recordOrUpdateDailyAttendance({
    required String studentId,
    required String classId,
    required String status,
  }) async {
    final date = _dateText(_selectedDate);
    try {
      await _dataConnectService.recordAttendance(
        studentId,
        classId,
        date,
        status,
      );
    } catch (error) {
      if (!_isDuplicateAttendanceError(error)) {
        rethrow;
      }
      final existingRows = await _dataConnectService.getClassAttendance(
        classId,
        date,
      );
      final existingId = _findAttendanceId(existingRows, studentId);
      if (existingId == null) {
        rethrow;
      }
      await _dataConnectService.updateAttendance(existingId, status);
    }
  }

  bool _isDuplicateAttendanceError(Object error) {
    final message = error.toString().toLowerCase();
    return message.contains('duplicate') ||
        message.contains('unique') ||
        message.contains('already exists');
  }

  String? _findAttendanceId(List<Map<String, dynamic>> rows, String studentId) {
    for (final row in rows) {
      if (row['studentId'] == studentId) {
        return row['id'] as String?;
      }
    }
    return null;
  }

  Future<void> _notifyParentsForAbsences(Set<String> studentIds) async {
    if (studentIds.isEmpty) {
      return;
    }
    final studentsById = {
      for (final student in selectedStudents) student.id: student,
    };
    for (final studentId in studentIds) {
      final student = studentsById[studentId];
      final parentId = student?.parentId;
      if (student == null || parentId == null || parentId.trim().isEmpty) {
        continue;
      }
      final classLabel =
          selectedClass == null
              ? 'class'
              : '${selectedClass!.grade}-${selectedClass!.section.toUpperCase()}';
      final title = 'Attendance Alert';
      final message =
          '${student.name} was marked absent on ${_shortDate(_selectedDate)}. Please acknowledge and share the reason.';
      final metadata = jsonEncode({
        'studentId': student.id,
        'studentName': student.name,
        'classId': _selectedClassId,
        'classLabel': classLabel,
        'date': _dateText(_selectedDate),
        'requiresAcknowledgement': true,
      });
      try {
        await _dataConnectService.createNotification(
          userId: parentId,
          title: title,
          message: message,
          type: 'attendance_absent',
          classId: _selectedClassId,
          studentId: student.id,
          clickAction: 'attendance',
          metadata: metadata,
        );
      } catch (error) {
        debugPrint('Absence notification row create skipped: $error');
      }
      unawaited(
        _dispatchPushToUsers(
          userIds: [parentId],
          title: title,
          message: message,
          type: 'attendance_absent',
          classId: _selectedClassId,
          studentId: student.id,
          clickAction: 'attendance',
          metadata: metadata,
        ),
      );
    }
  }

  Future<void> submitPeriodAttendance({
    required int periodNumber,
    required List<Map<String, dynamic>> attendanceRecords,
  }) async {
    final classId = _selectedClassId;
    if (classId == null) {
      throw Exception('Select a class before saving attendance.');
    }
    if (!isPrincipal &&
        !selectedAttendanceSchedule.any(
          (entry) => entry.periodNumber == periodNumber,
        )) {
      throw Exception(
        'Per-period attendance can only be marked for periods assigned to you.',
      );
    }

    await _runBusy(() async {
      final operations = <Future<void>>[];
      for (final record in attendanceRecords) {
        final id = record['id'] as String?;
        final studentId = record['studentId'] as String;
        final status = record['status'] as String;

        if (id != null) {
          operations.add(
            _dataConnectService.updatePeriodAttendance(
              id: id,
              status: status,
              teacherId: authController.currentUser?.id,
            ),
          );
        } else {
          operations.add(
            _dataConnectService.recordPeriodAttendance(
              studentId: studentId,
              classId: classId,
              date: _dateText(_selectedDate),
              periodNumber: periodNumber,
              status: status,
              teacherId: authController.currentUser?.id,
            ),
          );
        }
      }
      await Future.wait(operations);
    });
  }

  Future<void> publishLearningResource({
    required TeachingScheduleEntry entry,
    required String title,
    required String description,
    DateTime? dueDate,
    bool pickAttachment = false,
  }) async {
    if (!canManageClass(entry.classId)) {
      throw Exception(
        'You can only upload work for your allocated class and subject.',
      );
    }

    await _runBusy(() async {
      String? fileUrl;
      if (pickAttachment) {
        final profile = authController.currentUser;
        final selectedClass = this.selectedClass;
        if (profile?.organizationId == null ||
            profile?.branchId == null ||
            selectedClass == null) {
          throw Exception('Could not resolve the branch storage path.');
        }
        final uploaded = await _storageService.pickAndUploadClassMaterial(
          organizationId: profile!.organizationId!,
          branchId: profile.branchId!,
          classId: entry.classId,
          uploaderId: profile.id,
          category: dueDate == null ? 'reference-materials' : 'assignments',
        );
        fileUrl = uploaded?.downloadUrl;
      }

      await _dataConnectService.createAssignment(
        classId: entry.classId,
        title: title.trim(),
        description: description.trim().isEmpty ? null : description.trim(),
        fileUrl: fileUrl,
        dueDate: dueDate == null ? null : _dateText(dueDate),
        classSubjectId: entry.classSubjectId,
        subjectId: entry.subjectId,
      );
      await _notifyParentsForStudents(
        students: selectedStudents,
        title:
            dueDate == null
                ? 'Reference Material Uploaded'
                : 'New Assignment Uploaded',
        message:
            dueDate == null
                ? '$title is now available for ${entry.classLabel}.'
                : '$title is due on ${_shortDate(dueDate)} for ${entry.classLabel}.',
        type: dueDate == null ? 'reference_material' : 'assignment',
        classId: entry.classId,
      );
      await _loadClassFeed(entry.classId, background: true);
    });
  }

  Future<void> submitMarks({
    required String classSubjectId,
    required String subjectName,
    required String examType,
    required Map<String, double> marksByStudentId,
  }) async {
    if (!canManageSubject(classSubjectId)) {
      throw Exception(
        'You can only enter marks for your assigned subject and class.',
      );
    }

    final classInfo = selectedClass;
    if (classInfo == null) {
      throw Exception('Select a class before entering marks.');
    }

    final maxMarks = maxMarksForExam(examType, classInfo.grade);
    final eligibleStudents = studentsForClassSubject(classSubjectId);
    final studentsById = {
      for (final student in eligibleStudents) student.id: student,
    };
    for (final studentId in marksByStudentId.keys) {
      if (!studentsById.containsKey(studentId)) {
        throw Exception(
          'This language subject can only be graded for students who selected it.',
        );
      }
    }
    for (final entry in marksByStudentId.entries) {
      if (entry.value < 0 || entry.value > maxMarks) {
        throw Exception(
          'Marks for ${studentsById[entry.key]?.name ?? 'student'} must stay between 0 and $maxMarks.',
        );
      }
    }

    await _runBusy(() async {
      for (final entry in marksByStudentId.entries) {
        final existingMark = _existingMarkFor(
          studentId: entry.key,
          classSubjectId: classSubjectId,
          subjectName: subjectName,
          examType: examType,
        );
        if (existingMark == null) {
          await _dataConnectService.enterMark(
            classId: classInfo.id,
            studentId: entry.key,
            subject: subjectName,
            examType: examType,
            marks: entry.value,
            maxMarks: maxMarks,
            classSubjectId: classSubjectId,
          );
        } else {
          await _dataConnectService.updateMark(
            markId: existingMark.id,
            subject: subjectName,
            examType: examType,
            marks: entry.value,
            maxMarks: maxMarks,
            classSubjectId: classSubjectId,
          );
        }
        final student = studentsById[entry.key];
        final parentId = student?.parentId;
        if (parentId == null || existingMark != null) continue;
        final notificationMessage =
            '${student?.name ?? 'Student'} received ${entry.value.toStringAsFixed(1)} in ${_examLabel(examType)} for $subjectName.';
        await _notifyParentsForStudents(
          students: [student!],
          title: 'Marks Updated',
          message: notificationMessage,
          type: 'marks',
          classId: classInfo.id,
          studentId: student.id,
          clickAction: 'scorecard',
          metadata: jsonEncode({
            'examType': examType,
            'subject': subjectName,
            'marks': entry.value,
            'studentId': student.id,
          }),
        );
      }

      await refresh(background: true);
    });
  }

  Future<void> saveExamSchedule({
    String? examScheduleId,
    String? classSubjectId,
    String? subjectId,
    required String subject,
    required String examType,
    required String examLabel,
    required DateTime examDate,
    required String startTime,
    required String endTime,
    double? maxMarks,
    String? syllabus,
    String? instructions,
  }) async {
    final classInfo = selectedClass;
    if (classInfo == null) {
      throw Exception('Select a class before scheduling exams.');
    }
    if (!_canReviewSelectedClassWindow()) {
      throw Exception(
        'Only principal or the class teacher can schedule exams.',
      );
    }
    if (subject.trim().isEmpty || examLabel.trim().isEmpty) {
      throw Exception('Subject and exam label are mandatory.');
    }
    if (startTime.compareTo(endTime) >= 0) {
      throw Exception('End time must be after start time.');
    }
    await _runBusy(() async {
      if (examScheduleId == null) {
        await _dataConnectService.createExamSchedule(
          academicYearId: classInfo.academicYearId,
          classId: classInfo.id,
          classSubjectId: classSubjectId,
          subjectId: subjectId,
          subject: subject.trim(),
          examType: examType,
          examLabel: examLabel.trim(),
          examDate: _dateOnly(examDate),
          startTime: startTime,
          endTime: endTime,
          maxMarks: maxMarks,
          syllabus: syllabus?.trim().isEmpty == true ? null : syllabus?.trim(),
          instructions:
              instructions?.trim().isEmpty == true
                  ? null
                  : instructions?.trim(),
        );
      } else {
        await _dataConnectService.updateExamSchedule(
          examScheduleId: examScheduleId,
          classSubjectId: classSubjectId,
          subjectId: subjectId,
          subject: subject.trim(),
          examType: examType,
          examLabel: examLabel.trim(),
          examDate: _dateOnly(examDate),
          startTime: startTime,
          endTime: endTime,
          maxMarks: maxMarks,
          syllabus: syllabus?.trim().isEmpty == true ? null : syllabus?.trim(),
          instructions:
              instructions?.trim().isEmpty == true
                  ? null
                  : instructions?.trim(),
        );
      }
      _selectedExamSchedules = await _dataConnectService.getClassExamSchedules(
        classId: classInfo.id,
      );
    });
  }

  Future<void> publishAudienceNotice({
    required String kind,
    required String title,
    required String message,
    required List<String> classIds,
    String? externalUrl,
  }) async {
    final trimmedTitle = title.trim();
    final trimmedMessage = message.trim();
    final normalizedKind = kind.trim().toLowerCase();
    final selectedClassIds = classIds.toSet().toList();

    if (trimmedTitle.isEmpty || trimmedMessage.isEmpty) {
      throw Exception('Add both a title and a message.');
    }
    if (selectedClassIds.isEmpty) {
      throw Exception('Choose at least one target class.');
    }
    if (normalizedKind == 'school_feed') {
      final feedUrl = externalUrl?.trim() ?? '';
      if (feedUrl.isEmpty) {
        throw Exception('Add the social post URL for school feed updates.');
      }
      final parsedUrl = Uri.tryParse(feedUrl);
      if (parsedUrl == null ||
          !(parsedUrl.isScheme('http') || parsedUrl.isScheme('https'))) {
        throw Exception('Enter a valid social media URL.');
      }
    }

    await _runBusy(() async {
      for (final classId in selectedClassIds) {
        final classFeed =
            classId == _selectedClassId && _selectedClassFeed != null
                ? _selectedClassFeed!
                : await _workspaceService.fetchClassDailyFeed(
                  classId: classId,
                  date: today,
                );
        final classInfo =
            classFeed.classes.isNotEmpty ? classFeed.classes.first : null;
        final classLabel =
            classInfo == null
                ? _classLabelForId(classId)
                : '${classInfo.grade}-${classInfo.section.toUpperCase()}';
        final audienceKeyedParents = <String, String>{};
        for (final student in classFeed.students) {
          final parentId = student.parentId;
          if ((parentId ?? '').isEmpty) {
            continue;
          }
          audienceKeyedParents['$parentId|$classId'] = parentId!;
        }
        if (audienceKeyedParents.isEmpty) {
          continue;
        }

        final feedUrl = externalUrl?.trim();
        final notificationType =
            normalizedKind == 'activity'
                ? 'activity'
                : normalizedKind == 'school_feed'
                ? 'school_feed'
                : 'memo';
        final notificationMessage = _composeAudienceNoticeMessage(
          classLabel: classLabel,
          message: trimmedMessage,
          externalUrl: normalizedKind == 'school_feed' ? feedUrl : null,
        );
        final metadata = jsonEncode({
          'kind': notificationType,
          'classId': classId,
          'classLabel': classLabel,
          'date': _dateText(today),
          if ((feedUrl ?? '').isNotEmpty) 'url': feedUrl,
        });

        for (final parentId in audienceKeyedParents.values) {
          await _dataConnectService.createNotification(
            userId: parentId,
            title: trimmedTitle,
            message: notificationMessage,
            type: notificationType,
            classId: classId,
            clickAction: normalizedKind == 'school_feed' ? feedUrl : null,
            metadata: metadata,
          );
        }

        unawaited(
          _dispatchPushToUsers(
            userIds: audienceKeyedParents.values.toSet().toList(),
            title: trimmedTitle,
            message: notificationMessage,
            type: notificationType,
            classId: classId,
            clickAction: normalizedKind == 'school_feed' ? feedUrl : null,
            metadata: metadata,
          ),
        );
      }

      await refresh(background: true);
    });
  }

  bool canManageClass(String classId) {
    if (isPrincipal) {
      return true;
    }
    return academicClassOptions.any((entry) => entry.classId == classId);
  }

  Future<void> _loadCalendarAndBirthdays({required String branchId}) async {
    final classIds = _calendarClassIds();
    final calendarEntries = await _schoolCalendarService
        .fetchTeacherCalendar(
          branchId: branchId,
          startDate: DateTime(_selectedDate.year, 1, 1),
          endDate: _calendarEndDate(_selectedDate),
          allowedClassIds: classIds,
        )
        .catchError((_) => const <SchoolCalendarEntryView>[]);
    _setCalendarEntries(calendarEntries);

    if (classIds.isEmpty) {
      _birthdayAgenda = const [];
      notifyListeners();
      return;
    }

    final classOptions = {
      for (final option in availableClassOptions)
        option.classId: option.classLabel,
    };
    final studentResponses = await Future.wait(
      classIds.map(
        (classId) => _workspaceService.fetchClassStudents(classId: classId),
      ),
    );
    final today = _dateOnly(_selectedDate);
    final birthdays = <BirthdayAgendaItem>[];

    for (var index = 0; index < classIds.length; index++) {
      final classId = classIds.elementAt(index);
      final classLabel = classOptions[classId] ?? _classLabelForId(classId);
      final students = studentResponses[index].students;
      for (final student in students) {
        final dob = student.dob;
        if (dob == null) {
          continue;
        }
        final birthdayDate = _nextBirthdayDate(dob, today);
        final daysUntil = birthdayDate.difference(today).inDays;
        if (daysUntil < 0 || daysUntil > 2) {
          continue;
        }
        birthdays.add(
          BirthdayAgendaItem(
            studentId: student.id,
            studentName: student.name,
            classId: classId,
            classLabel: classLabel,
            birthdayDate: birthdayDate,
            daysUntil: daysUntil,
          ),
        );
      }
    }

    birthdays.sort((left, right) {
      final dayOrder = left.daysUntil.compareTo(right.daysUntil);
      if (dayOrder != 0) {
        return dayOrder;
      }
      final classOrder = left.classLabel.compareTo(right.classLabel);
      if (classOrder != 0) {
        return classOrder;
      }
      return left.studentName.compareTo(right.studentName);
    });
    _birthdayAgenda = birthdays;
    notifyListeners();
  }

  void _setCalendarEntries(List<SchoolCalendarEntryView> entries) {
    if (entries.isNotEmpty || _schoolCalendarEntries.isEmpty) {
      _schoolCalendarEntries = entries;
    }
  }

  Set<String> _calendarClassIds() {
    if (isPrincipal) {
      return {
        for (final schoolClass
            in _principalSetup?.classes ?? const <GetPrincipalSetupClasses>[])
          schoolClass.id,
      };
    }
    return {for (final option in availableClassOptions) option.classId};
  }

  DateTime _nextBirthdayDate(DateTime dob, DateTime today) {
    var candidate = DateTime(today.year, dob.month, dob.day);
    if (candidate.isBefore(today)) {
      candidate = DateTime(today.year + 1, dob.month, dob.day);
    }
    return candidate;
  }

  static DateTime _calendarEndDate(DateTime anchor) {
    final monthEnd = DateTime(anchor.year, anchor.month + 1, 0);
    final nextWeek = _dateOnly(anchor).add(const Duration(days: 7));
    return monthEnd.isAfter(nextWeek) ? monthEnd : nextWeek;
  }

  double maxMarksForExam(String examType, int grade) {
    switch (examType) {
      case 'UNIT_TEST':
        return 10;
      case 'TEST':
        return 25;
      case 'MID_TERM':
        return 50;
      case 'FINAL':
        return grade >= 9 ? 100 : 50;
      default:
        return 100;
    }
  }

  GetClassDailyFeedClassWindowEntries? classWindowForPeriod(int periodNumber) {
    for (final entry in selectedClassWindowEntries) {
      if (entry.periodNumber == periodNumber) {
        return entry;
      }
    }
    return null;
  }

  String subjectNameForClassSubject(String classSubjectId) {
    for (final subject in selectedClassSubjects) {
      if (subject.id == classSubjectId) {
        return subject.subjectName.trim();
      }
    }
    return '';
  }

  Set<String> _languageStudentIdsForClassSubject(
    String classSubjectId,
    String subjectName,
  ) {
    final directSelections =
        selectedStudentLanguageSelections
            .where((selection) => selection.classSubjectId == classSubjectId)
            .map((selection) => selection.studentId)
            .toSet();
    if (directSelections.isNotEmpty) {
      return directSelections;
    }
    if (subjectName.isEmpty) {
      return const <String>{};
    }

    return selectedStudentLanguageSelections
        .where(
          (selection) =>
              _normalizeSubjectName(selection.classSubject?.subjectName) ==
                  subjectName ||
              _normalizeSubjectName(selection.languageOption.name) ==
                  subjectName,
        )
        .map((selection) => selection.studentId)
        .toSet();
  }

  Set<String> _allLanguageClassSubjectIds() {
    final ids = <String>{};
    final subjects = selectedClassSubjects;

    for (final selection in selectedStudentLanguageSelections) {
      final directId = selection.classSubjectId;
      if ((directId ?? '').isNotEmpty) {
        ids.add(directId!);
        continue;
      }

      final normalizedSelectionName = _normalizeSubjectName(
        selection.classSubject?.subjectName ?? selection.languageOption.name,
      );
      for (final subject in subjects) {
        if (_normalizeSubjectName(subject.subjectName) ==
            normalizedSelectionName) {
          ids.add(subject.id);
        }
      }
    }

    return ids;
  }

  List<GetClassDailyFeedStudents> studentsForClassSubject(
    String? classSubjectId,
  ) {
    if (classSubjectId == null) {
      return selectedStudents;
    }

    final subjectName = _normalizeSubjectName(
      subjectNameForClassSubject(classSubjectId),
    );
    final languageStudentIds = _languageStudentIdsForClassSubject(
      classSubjectId,
      subjectName,
    );
    final isLanguageSubject =
        _allLanguageClassSubjectIds().contains(classSubjectId) ||
        languageStudentIds.isNotEmpty;

    return selectedStudents.where((student) {
      if (isLanguageSubject) {
        return languageStudentIds.contains(student.id);
      }
      return true;
    }).toList();
  }

  dynamic _existingMarkFor({
    required String studentId,
    required String classSubjectId,
    required String subjectName,
    required String examType,
  }) {
    return null;
  }

  Future<void> _hydrateFromCache() async {
    final cachedWorkspace = await _workspaceService.getCachedTeacherWorkspace(
      _selectedDate,
    );
    if (cachedWorkspace == null) {
      return;
    }
    _workspace = cachedWorkspace;
    final branchId =
        cachedWorkspace.users.isNotEmpty
            ? cachedWorkspace.users.first.branchId
            : authController.currentUser?.branchId;
    if (branchId != null) {
      _principalSetup = await _workspaceService.getCachedPrincipalSetup(
        branchId: branchId,
      );
      _leaveWorkspace = await _workspaceService.getCachedLeaveWorkspace(
        branchId: branchId,
      );
      _branchTimetable = await _workspaceService.getCachedBranchTimetable(
        branchId: branchId,
      );
    }
    _parseAttendanceMode();
    _selectedClassId = _pickDefaultClassId(fallback: _selectedClassId);
    if (_selectedClassId != null) {
      _selectedClassFeed = await _workspaceService.getCachedClassDailyFeed(
        classId: _selectedClassId!,
        date: _selectedDate,
      );
    }
    _schoolCalendarEntries = const [];
    _birthdayAgenda = const [];
    notifyListeners();
  }

  Future<void> _loadClassFeed(
    String classId, {
    required bool background,
  }) async {
    final currentFeedClassId =
        (_selectedClassFeed?.classes ?? const <GetClassDailyFeedClasses>[])
                .isNotEmpty
            ? _selectedClassFeed!.classes.first.id
            : null;
    if (currentFeedClassId != null && currentFeedClassId != classId) {
      _selectedClassFeed = null;
    }
    if (!background) {
      _isLoading = _selectedClassFeed == null;
    }
    _isClassFeedLoading = true;
    notifyListeners();

    try {
      final cached = await _workspaceService.getCachedClassDailyFeed(
        classId: classId,
        date: _selectedDate,
      );
      if (cached != null && _selectedClassFeed == null) {
        _selectedClassFeed = cached;
        notifyListeners();
      }

      final fresh = await _workspaceService.fetchClassDailyFeed(
        classId: classId,
        date: _selectedDate,
      );
      _selectedClassFeed = fresh;
      _selectedExamSchedules = await _dataConnectService.getClassExamSchedules(
        classId: classId,
      );
      notifyListeners();
    } catch (error) {
      _errorMessage = _friendlySyncMessage(error);
      if (_selectedClassId == classId && _selectedClassFeed == null) {
        _selectedClassFeed = null;
      }
      debugPrint('Class feed load failed: $error');
    } finally {
      _isClassFeedLoading = false;
      if (!background) {
        _isLoading = false;
      }
      notifyListeners();
    }
  }

  String? _pickDefaultClassId({String? fallback}) {
    final availableClassIds =
        availableClassOptions.map((option) => option.classId).toSet();
    if (fallback != null && availableClassIds.contains(fallback)) {
      return fallback;
    }
    for (final entry in attendanceScheduleEntries) {
      if (entry.phase == SchedulePhase.current) {
        return entry.classId;
      }
    }
    if (attendanceClassOptions.isNotEmpty) {
      return attendanceClassOptions.first.classId;
    }
    return null;
  }

  GetTeacherWorkspaceClassWindowEntries? _classWindowFor(
    String classId,
    int periodNumber,
  ) {
    final entries = _workspace?.classWindowEntries ?? const [];
    for (final entry in entries) {
      if (entry.classId == classId && entry.periodNumber == periodNumber) {
        return entry;
      }
    }
    return null;
  }

  void _parseAttendanceMode() {
    final academicYears =
        _principalSetup?.academicYears ?? <GetPrincipalSetupAcademicYears>[];
    for (final year in academicYears) {
      if (year.isActive &&
          (year.attendanceMode == 'per_day' ||
              year.attendanceMode == 'per_period')) {
        _attendanceMode = year.attendanceMode!;
        return;
      }
    }
    _attendanceMode = 'per_day';
  }

  String? get _activeAcademicYearId {
    final academicYears =
        _principalSetup?.academicYears ?? <GetPrincipalSetupAcademicYears>[];
    for (final year in academicYears) {
      if (year.isActive) {
        return year.id;
      }
    }
    return null;
  }

  bool _canMarkDailyAttendance() {
    if (isPrincipal) {
      return true;
    }
    final classId = _selectedClassId;
    return classId != null && _isClassTeacherForClass(classId);
  }

  bool _canReviewSelectedClassWindow() {
    if (isPrincipal) {
      return true;
    }
    final classId = _selectedClassId;
    return classId != null && _isClassTeacherForClass(classId);
  }

  bool _isClassTeacherForClass(String classId) {
    final currentUserId = authController.currentUser?.id;
    if (currentUserId == null) return false;
    final selected = selectedClass;
    if (selected?.id == classId && selected?.classTeacherId == currentUserId) {
      return true;
    }
    return (_workspace?.classes ?? const <GetTeacherWorkspaceClasses>[]).any(
      (schoolClass) => schoolClass.id == classId,
    );
  }

  SchedulePhase _phaseForSlot({
    required dynamic slot,
    required DateTime now,
    required bool isToday,
  }) {
    return isToday
        ? slot.contains(now)
            ? SchedulePhase.current
            : slot.isUpcoming(now)
            ? SchedulePhase.upcoming
            : SchedulePhase.completed
        : _selectedDate.isAfter(_dateOnly(now))
        ? SchedulePhase.upcoming
        : SchedulePhase.completed;
  }

  bool _canEditClassWindowFor(TeachingScheduleEntry entry) {
    if (!isSelectedDateToday) {
      return false;
    }
    if (isPrincipal) {
      return true;
    }
    final currentUserId = authController.currentUser?.id;
    if (currentUserId == null) {
      return false;
    }
    return _isClassTeacherForClass(entry.classId) ||
        scheduleEntries.any(
          (item) =>
              item.classId == entry.classId &&
              item.periodNumber == entry.periodNumber &&
              item.canEditClassWindow &&
              (entry.classSubjectId == null ||
                  item.classSubjectId == null ||
                  item.classSubjectId == entry.classSubjectId),
        );
  }

  String _composeClassWindowDescription({
    required String taughtText,
    required String activityText,
  }) {
    final taught = taughtText.trim();
    final activity = activityText.trim();
    if (taught.isEmpty && activity.isEmpty) {
      throw Exception('Add what was taught or the activity completed.');
    }
    if (taught.isNotEmpty && activity.isNotEmpty) {
      return 'Taught: $taught\nActivity: $activity';
    }
    if (taught.isNotEmpty) {
      return 'Taught: $taught';
    }
    return 'Activity: $activity';
  }

  String _normalizeSubjectName(String? value) =>
      (value ?? '').trim().toLowerCase();

  String _classLabelForId(String classId) {
    for (final schoolClass in noticeAudienceClasses) {
      if (schoolClass.classId == classId) {
        return schoolClass.classLabel;
      }
    }
    for (final schoolClass
        in _principalSetup?.classes ?? const <GetPrincipalSetupClasses>[]) {
      if (schoolClass.id == classId) {
        return '${schoolClass.grade}-${schoolClass.section.toUpperCase()}';
      }
    }
    return 'Selected class';
  }

  String _composeAudienceNoticeMessage({
    required String classLabel,
    required String message,
    String? externalUrl,
  }) {
    final buffer = StringBuffer();
    if (classLabel.trim().isNotEmpty) {
      buffer.write('$classLabel • ');
    }
    buffer.write(message.trim());
    if ((externalUrl ?? '').trim().isNotEmpty) {
      buffer.write('\nOpen: ${externalUrl!.trim()}');
    }
    return buffer.toString();
  }

  Future<void> _notifyParentsForStudents({
    required List<GetClassDailyFeedStudents> students,
    required String title,
    required String message,
    required String type,
    required String classId,
    String? studentId,
    String clickAction = 'class_materials',
    String? metadata,
  }) async {
    final parentIds =
        students.map((student) => student.parentId).whereType<String>().toSet();
    if (parentIds.isEmpty) {
      return;
    }
    for (final parentId in parentIds) {
      try {
        await _dataConnectService.createNotification(
          userId: parentId,
          title: title,
          message: message,
          type: type,
          classId: classId,
          studentId: studentId,
          clickAction: clickAction,
          metadata: metadata,
        );
      } catch (error) {
        debugPrint('Notification row create skipped: $error');
      }
    }
    unawaited(
      _dispatchPushToUsers(
        userIds: parentIds.toList(),
        title: title,
        message: message,
        type: type,
        classId: classId,
        clickAction: clickAction,
        metadata: metadata,
      ),
    );
  }

  bool canApproveLeaveRequest(GetLeaveWorkspaceLeaveRequests request) {
    if (request.status.toLowerCase() != 'pending') {
      return false;
    }
    if (isPrincipal) {
      return true;
    }
    return request.student?.schoolClass.classTeacherId ==
        authController.currentUser?.id;
  }

  Future<void> approveLeaveRequest(
    GetLeaveWorkspaceLeaveRequests request, {
    String? comment,
  }) async {
    await _handleLeaveDecision(request, status: 'approved', comment: comment);
  }

  Future<void> rejectLeaveRequest(
    GetLeaveWorkspaceLeaveRequests request, {
    required String reason,
  }) async {
    final cleanReason = reason.trim();
    if (cleanReason.isEmpty) {
      throw Exception('Reject reason is required.');
    }
    await _handleLeaveDecision(
      request,
      status: 'rejected',
      comment: cleanReason,
    );
  }

  Future<void> _handleLeaveDecision(
    GetLeaveWorkspaceLeaveRequests request, {
    required String status,
    String? comment,
  }) async {
    final approverId = authController.currentUser?.id;
    if (approverId == null || !canApproveLeaveRequest(request)) {
      throw Exception('You do not have access to update this leave request.');
    }
    if (status == 'rejected' && (comment ?? '').trim().isEmpty) {
      throw Exception('Reject reason is required.');
    }

    await _runBusy(() async {
      await _dataConnectService.updateLeaveRequestStatus(
        leaveRequestId: request.id,
        status: status,
        approverId: approverId,
        approverComment:
            (comment ?? '').trim().isEmpty ? null : comment!.trim(),
      );

      if (status == 'approved' &&
          request.studentId != null &&
          request.classId != null) {
        for (final day in _dateRange(request.fromDate, request.toDate)) {
          await _markApprovedLeaveAttendance(
            studentId: request.studentId!,
            classId: request.classId!,
            date: day,
          );
        }
      }

      final parentId = request.student?.parent?.id.trim();
      if ((parentId ?? '').isNotEmpty) {
        final title =
            status == 'approved' ? 'Leave approved' : 'Leave rejected';
        final message =
            '${request.student?.name ?? 'Student'} leave request from '
            '${_dateText(request.fromDate)} to ${_dateText(request.toDate)} was $status.';
        final metadata = jsonEncode({
          'leaveRequestId': request.id,
          'status': status,
          'approverComment': (comment ?? '').trim(),
          'studentId': request.studentId,
          'classId': request.classId,
        });
        await _dataConnectService.createNotification(
          userId: parentId!,
          title: title,
          message: message,
          type: 'leave',
          classId: request.classId,
          studentId: request.studentId,
          clickAction: 'leave',
          metadata: metadata,
        );
        await _dispatchPushToUsers(
          userIds: [parentId],
          title: title,
          message: message,
          type: 'leave',
          classId: request.classId,
          studentId: request.studentId,
          clickAction: 'leave',
          metadata: metadata,
        );
      }

      await refresh(background: true);
    });
  }

  Future<void> _markApprovedLeaveAttendance({
    required String studentId,
    required String classId,
    required DateTime date,
  }) async {
    final dateText = _dateText(date);
    try {
      await _dataConnectService.recordLeaveAttendance(
        studentId: studentId,
        classId: classId,
        date: dateText,
      );
    } catch (error) {
      if (!_isDuplicateAttendanceError(error)) {
        rethrow;
      }
      final existingRows = await _dataConnectService.getClassAttendance(
        classId,
        dateText,
      );
      final existingId = _findAttendanceId(existingRows, studentId);
      if (existingId == null) {
        rethrow;
      }
      await _dataConnectService.updateLeaveAttendance(attendanceId: existingId);
    }
  }

  List<DateTime> _dateRange(DateTime start, DateTime end) {
    final dates = <DateTime>[];
    var current = _dateOnly(start);
    final last = _dateOnly(end);
    while (!current.isAfter(last)) {
      dates.add(current);
      current = current.add(const Duration(days: 1));
    }
    return dates;
  }

  Future<void> _dispatchPushToUsers({
    required List<String> userIds,
    required String title,
    required String message,
    required String type,
    String? classId,
    String? studentId,
    String? clickAction,
    String? metadata,
  }) async {
    try {
      await _pushDispatchService.dispatchNotificationPush(
        userIds: userIds,
        title: title,
        message: message,
        type: type,
        classId: classId,
        studentId: studentId,
        clickAction: clickAction,
        metadata: metadata,
      );
    } catch (error) {
      debugPrint('Push dispatch skipped: $error');
    }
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

  bool _isSameDate(DateTime left, DateTime right) =>
      left.year == right.year &&
      left.month == right.month &&
      left.day == right.day;

  String _dateText(DateTime value) =>
      _dateOnly(value).toIso8601String().split('T').first;

  int _compareScheduleEntries(
    TeachingScheduleEntry left,
    TeachingScheduleEntry right,
  ) {
    final startOrder = left.startsAt.compareTo(right.startsAt);
    if (startOrder != 0) return startOrder;
    final periodOrder = left.periodNumber.compareTo(right.periodNumber);
    if (periodOrder != 0) return periodOrder;
    return left.classLabel.compareTo(right.classLabel);
  }

  String _classLabelFor({required int grade, required String section}) =>
      '$grade-${section.toUpperCase()}';

  PeriodSlotWindow _slotForClassPeriod({
    required String classId,
    required int grade,
    required int periodNumber,
  }) {
    final config = _timetableStructureForClass(classId: classId, grade: grade);
    final periodSlots = _periodSlotsFromConfig(config);
    for (final slot in periodSlots) {
      if (slot['periodNumber'] != periodNumber) continue;
      final parsed = _periodSlotWindowFromConfig(slot);
      if (parsed != null) return parsed;
    }
    return _periodScheduleService.forPeriod(periodNumber);
  }

  PeriodSlotWindow? _periodSlotWindowFromConfig(Map<String, dynamic> slot) {
    final periodNumber = slot['periodNumber'] as int? ?? 0;
    final start = _parseClockMinutes(slot['startTime'] as String?);
    final end = _parseClockMinutes(slot['endTime'] as String?);
    if (periodNumber <= 0 || start == null || end == null) return null;
    return PeriodSlotWindow(
      periodNumber: periodNumber,
      label: slot['label'] as String? ?? 'Period $periodNumber',
      startHour: start ~/ 60,
      startMinute: start % 60,
      endHour: end ~/ 60,
      endMinute: end % 60,
    );
  }

  int? _parseClockMinutes(String? value) {
    final normalized = (value ?? '').trim().toLowerCase();
    final isPm = normalized.contains('pm');
    final isAm = normalized.contains('am');
    final parts = normalized.split(':');
    if (parts.length < 2) return null;
    var hour = int.tryParse(parts[0].replaceAll(RegExp(r'[^0-9]'), ''));
    final minute = int.tryParse(parts[1].replaceAll(RegExp(r'[^0-9]'), ''));
    if (hour == null || minute == null) return null;
    if (isPm && hour < 12) {
      hour += 12;
    } else if (isAm && hour == 12) {
      hour = 0;
    }
    if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
    return (hour * 60) + minute;
  }

  Map<String, dynamic>? _timetableStructureForClass({
    required String classId,
    required int grade,
  }) {
    final json = _branchTimetable?.toJson();
    final entries = json?['timetable'];
    if (entries is! List) return null;

    String? academicYearId;
    for (final schoolClass
        in _principalSetup?.classes ?? const <GetPrincipalSetupClasses>[]) {
      if (schoolClass.id == classId) {
        academicYearId = schoolClass.academicYearId;
        break;
      }
    }
    academicYearId ??=
        selectedClass?.id == classId ? selectedClass?.academicYearId : null;

    for (final rawEntry in entries) {
      if (rawEntry is! Map<String, dynamic>) continue;
      if (rawEntry['subject'] != _timetableConfigMarker) continue;
      final topic = rawEntry['topic'];
      if (topic is! String || topic.isEmpty) continue;
      try {
        final parsed = jsonDecode(topic);
        if (parsed is! Map<String, dynamic>) continue;
        final configGrade = parsed['grade'];
        final configYear = parsed['academicYearId'];
        final yearMatches =
            academicYearId == null || configYear == academicYearId;
        final gradeMatches = configGrade == null || configGrade == grade;
        if (yearMatches && gradeMatches) return parsed;
      } catch (_) {
        continue;
      }
    }
    return null;
  }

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

  String _shortDate(DateTime value) {
    final month = value.month.toString().padLeft(2, '0');
    final day = value.day.toString().padLeft(2, '0');
    return '$day/$month/${value.year}';
  }

  String _examLabel(String examType) {
    switch (examType) {
      case 'UNIT_TEST':
        return 'Unit Test';
      case 'MID_TERM':
        return 'Mid Term';
      default:
        return examType
            .split('_')
            .map((part) => '${part[0]}${part.substring(1).toLowerCase()}')
            .join(' ');
    }
  }
}
