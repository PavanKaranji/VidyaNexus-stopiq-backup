import 'dataconnect_service/mobile_workspace_service.dart';

class SchoolCalendarEntryView {
  const SchoolCalendarEntryView({
    required this.id,
    required this.title,
    required this.date,
    required this.type,
    required this.scopeLabel,
    this.description,
    this.classId,
  });

  final String id;
  final String title;
  final DateTime date;
  final String type;
  final String scopeLabel;
  final String? description;
  final String? classId;
}

class SchoolCalendarService {
  SchoolCalendarService._();

  static final SchoolCalendarService instance = SchoolCalendarService._();

  Future<List<SchoolCalendarEntryView>> fetchParentCalendar({
    required String branchId,
    required DateTime startDate,
    required DateTime endDate,
    required String childClassId,
  }) async {
    final normalizedEnd = _dateOnly(endDate);
    final entries = await Future.wait<List<SchoolCalendarEntryView>>([
      _eventEntries(
        branchId: branchId,
        startDate: startDate,
        endDate: normalizedEnd,
      ),
      _holidayEntries(
        branchId: branchId,
        startDate: startDate,
        endDate: normalizedEnd,
      ),
      _activityEntries(
        branchId: branchId,
        endDate: normalizedEnd,
        isAllowedClass: (classId) => classId == null || classId == childClassId,
      ),
    ]).then((groups) => groups.expand((group) => group).toList());
    entries.sort((a, b) => a.date.compareTo(b.date));
    return entries;
  }

  Future<List<SchoolCalendarEntryView>> fetchTeacherCalendar({
    required String branchId,
    required DateTime startDate,
    required DateTime endDate,
    required Set<String> allowedClassIds,
  }) async {
    final normalizedEnd = _dateOnly(endDate);
    final entries = await Future.wait<List<SchoolCalendarEntryView>>([
      _eventEntries(
        branchId: branchId,
        startDate: startDate,
        endDate: normalizedEnd,
      ),
      _holidayEntries(
        branchId: branchId,
        startDate: startDate,
        endDate: normalizedEnd,
      ),
      _activityEntries(
        branchId: branchId,
        endDate: normalizedEnd,
        isAllowedClass:
            (classId) => classId == null || allowedClassIds.contains(classId),
      ),
    ]).then((groups) => groups.expand((group) => group).toList());
    entries.sort((a, b) => a.date.compareTo(b.date));
    return entries;
  }

  Future<List<SchoolCalendarEntryView>> _eventEntries({
    required String branchId,
    required DateTime startDate,
    required DateTime endDate,
  }) async {
    try {
      final events = await MobileWorkspaceService.instance.fetchParentEvents(
        branchId: branchId,
        date: startDate,
      );
      return events.events
          .where((event) => !_dateOnly(event.eventDate).isAfter(endDate))
          .map(
            (event) => SchoolCalendarEntryView(
              id: event.id,
              title: event.title,
              date: event.eventDate,
              type: 'event',
              scopeLabel: 'All School',
              description: event.description,
            ),
          )
          .toList();
    } catch (_) {
      return const [];
    }
  }

  Future<List<SchoolCalendarEntryView>> _holidayEntries({
    required String branchId,
    required DateTime startDate,
    required DateTime endDate,
  }) async {
    try {
      final holidays = await MobileWorkspaceService.instance
          .fetchBranchHolidays(branchId: branchId, date: startDate);
      return holidays.holidays
          .where((holiday) => !_dateOnly(holiday.date).isAfter(endDate))
          .map(
            (holiday) => SchoolCalendarEntryView(
              id: holiday.id,
              title: holiday.title,
              date: holiday.date,
              type: 'holiday',
              scopeLabel: 'All School',
              description: holiday.description,
            ),
          )
          .toList();
    } catch (_) {
      return const [];
    }
  }

  Future<List<SchoolCalendarEntryView>> _activityEntries({
    required String branchId,
    required DateTime endDate,
    required bool Function(String? classId) isAllowedClass,
  }) async {
    try {
      final erpContent = await MobileWorkspaceService.instance
          .fetchBranchErpContent(branchId: branchId);
      return erpContent.activities
          .where((activity) {
            final date =
                activity.activityDate ?? activity.createdAt.toDateTime();
            return !_dateOnly(date).isAfter(endDate);
          })
          .where((activity) => isAllowedClass(activity.classId))
          .map((activity) {
            final date =
                activity.activityDate ?? activity.createdAt.toDateTime();
            return SchoolCalendarEntryView(
              id: activity.id,
              title: activity.title,
              date: date,
              type: 'activity',
              scopeLabel:
                  activity.schoolClass == null
                      ? 'All School'
                      : 'Class ${activity.schoolClass!.grade}-${activity.schoolClass!.section.toUpperCase()}',
              description: activity.message,
              classId: activity.classId,
            );
          })
          .toList();
    } catch (_) {
      return const [];
    }
  }

  DateTime _dateOnly(DateTime value) =>
      DateTime(value.year, value.month, value.day);
}
