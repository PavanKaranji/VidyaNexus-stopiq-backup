import 'package:firebase_auth/firebase_auth.dart' as fb;

import '../../core/constants/app_constants.dart';
import '../../dataconnect-sdk/schoolerp.dart';
import 'workspace_cache_service.dart';

class MobileWorkspaceService {
  MobileWorkspaceService._();

  static final MobileWorkspaceService instance = MobileWorkspaceService._();

  final WorkspaceCacheService _cache = WorkspaceCacheService.instance;
  SchoolerpConnector get _connector => SchoolerpConnector.instance;

  String _userScope() => fb.FirebaseAuth.instance.currentUser?.uid ?? 'guest';

  DateTime _dateOnly(DateTime value) =>
      DateTime(value.year, value.month, value.day);

  String _dateKey(DateTime value) => _dateOnly(value).toIso8601String();

  Future<GetTeacherWorkspaceData?> getCachedTeacherWorkspace(
    DateTime date,
  ) async {
    return _cache.read<GetTeacherWorkspaceData>(
      'teacher:${_userScope()}:${_dateKey(date)}',
      GetTeacherWorkspaceData.fromJson,
      maxAge: AppConstants.workspaceCacheTtl,
    );
  }

  Future<GetTeacherWorkspaceData> fetchTeacherWorkspace(DateTime date) async {
    final result =
        await _connector.getTeacherWorkspace(date: _dateOnly(date)).execute();
    await _cache.write(
      'teacher:${_userScope()}:${_dateKey(date)}',
      result.data.toJson(),
    );
    return result.data;
  }

  Future<GetPrincipalSetupData?> getCachedPrincipalSetup({
    required String branchId,
  }) async {
    return _cache.read<GetPrincipalSetupData>(
      'principal-setup:$branchId',
      GetPrincipalSetupData.fromJson,
      maxAge: AppConstants.workspaceCacheTtl,
    );
  }

  Future<GetPrincipalSetupData> fetchPrincipalSetup({
    required String branchId,
  }) async {
    final result =
        await _connector.getPrincipalSetup(branchId: branchId).execute();
    await _cache.write('principal-setup:$branchId', result.data.toJson());
    return result.data;
  }

  Future<GetBranchTimetableData?> getCachedBranchTimetable({
    required String branchId,
  }) async {
    return _cache.read<GetBranchTimetableData>(
      'branch-timetable:$branchId',
      GetBranchTimetableData.fromJson,
      maxAge: AppConstants.workspaceCacheTtl,
    );
  }

  Future<GetBranchTimetableData> fetchBranchTimetable({
    required String branchId,
  }) async {
    final result =
        await _connector.getBranchTimetable(branchId: branchId).execute();
    await _cache.write('branch-timetable:$branchId', result.data.toJson());
    return result.data;
  }

  Future<GetParentWorkspaceData?> getCachedParentWorkspace(
    DateTime date,
  ) async {
    return _cache.read<GetParentWorkspaceData>(
      'parent:${_userScope()}:${_dateKey(date)}',
      GetParentWorkspaceData.fromJson,
      maxAge: AppConstants.workspaceCacheTtl,
    );
  }

  Future<GetParentWorkspaceData> fetchParentWorkspace(DateTime date) async {
    final result =
        await _connector.getParentWorkspace(date: _dateOnly(date)).execute();
    await _cache.write(
      'parent:${_userScope()}:${_dateKey(date)}',
      result.data.toJson(),
    );
    return result.data;
  }

  Future<GetClassDailyFeedData?> getCachedClassDailyFeed({
    required String classId,
    required DateTime date,
  }) async {
    return _cache.read<GetClassDailyFeedData>(
      'class-feed:$classId:${_dateKey(date)}',
      GetClassDailyFeedData.fromJson,
      maxAge: const Duration(hours: 12),
    );
  }

  Future<GetClassDailyFeedData> fetchClassDailyFeed({
    required String classId,
    required DateTime date,
  }) async {
    final result =
        await _connector
            .getClassDailyFeed(
              classId: classId,
              date: _dateOnly(date),
              dayOfWeek: _dateOnly(date).weekday,
            )
            .execute();
    await _cache.write(
      'class-feed:$classId:${_dateKey(date)}',
      result.data.toJson(),
    );
    return result.data;
  }

  Future<GetParentEventsData?> getCachedParentEvents({
    required String branchId,
    required DateTime date,
  }) async {
    return _cache.read<GetParentEventsData>(
      'events:$branchId:${_dateKey(date)}',
      GetParentEventsData.fromJson,
      maxAge: const Duration(hours: 12),
    );
  }

  Future<GetParentEventsData> fetchParentEvents({
    required String branchId,
    required DateTime date,
  }) async {
    final result =
        await _connector
            .getParentEvents(branchId: branchId, date: _dateOnly(date))
            .execute();
    await _cache.write(
      'events:$branchId:${_dateKey(date)}',
      result.data.toJson(),
    );
    return result.data;
  }

  Future<GetBranchHolidaysData?> getCachedBranchHolidays({
    required String branchId,
    required DateTime date,
  }) async {
    return _cache.read<GetBranchHolidaysData>(
      'holidays:$branchId:${_dateKey(date)}',
      GetBranchHolidaysData.fromJson,
      maxAge: const Duration(hours: 12),
    );
  }

  Future<GetBranchHolidaysData> fetchBranchHolidays({
    required String branchId,
    required DateTime date,
  }) async {
    final result =
        await _connector
            .getBranchHolidays(branchId: branchId, date: _dateOnly(date))
            .execute();
    await _cache.write(
      'holidays:$branchId:${_dateKey(date)}',
      result.data.toJson(),
    );
    return result.data;
  }

  Future<GetBranchErpContentData?> getCachedBranchErpContent({
    required String branchId,
  }) async {
    return _cache.read<GetBranchErpContentData>(
      'branch-erp-content:$branchId',
      GetBranchErpContentData.fromJson,
      maxAge: const Duration(hours: 6),
    );
  }

  Future<GetBranchErpContentData> fetchBranchErpContent({
    required String branchId,
  }) async {
    final result =
        await _connector.getBranchErpContent(branchId: branchId).execute();
    await _cache.write('branch-erp-content:$branchId', result.data.toJson());
    return result.data;
  }

  Future<GetLeaveWorkspaceData?> getCachedLeaveWorkspace({
    required String branchId,
  }) async {
    return _cache.read<GetLeaveWorkspaceData>(
      'leave-workspace:$branchId',
      GetLeaveWorkspaceData.fromJson,
      maxAge: const Duration(hours: 2),
    );
  }

  Future<GetLeaveWorkspaceData> fetchLeaveWorkspace({
    required String branchId,
  }) async {
    final result = await _connector.getLeaveWorkspace(branchId: branchId).execute();
    await _cache.write('leave-workspace:$branchId', result.data.toJson());
    return result.data;
  }

  Future<GetClassStudentsData?> getCachedClassStudents({
    required String classId,
  }) async {
    return _cache.read<GetClassStudentsData>(
      'class-students:$classId',
      GetClassStudentsData.fromJson,
      maxAge: const Duration(hours: 6),
    );
  }

  Future<GetClassStudentsData> fetchClassStudents({
    required String classId,
  }) async {
    final result = await _connector.getClassStudents(classId: classId).execute();
    await _cache.write('class-students:$classId', result.data.toJson());
    return result.data;
  }
}
