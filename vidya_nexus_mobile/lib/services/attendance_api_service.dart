import '../config/api_config.dart';
import '../models/attendance_record.dart';
import 'api_client.dart';

/// Attendance API Service - Handles attendance data from NestJS backend
class AttendanceApiService {
  final ApiClient _apiClient;

  AttendanceApiService({required ApiClient apiClient}) : _apiClient = apiClient;

  /// Fetch attendance for a class section on a specific date
  Future<List<AttendanceRecord>> fetchAttendance({
    required String academicYearId,
    required String classSectionId,
    required DateTime date,
  }) async {
    final dateString = date.toIso8601String().split('T').first;
    
    final response = await _apiClient.get(
      '${ApiConfig.attendance}/by-date',
      queryParams: {
        'academicYearId': academicYearId,
        'classSectionId': classSectionId,
        'date': dateString,
      },
    );

    if (response is List) {
      return (response as List)
          .map((e) => AttendanceRecord.fromMap({
                'id': e['id'],
                'student_id': e['studentId'],
                'status': (e['status'] as String).toLowerCase(),
                'notes': e['notes'],
              }))
          .toList();
    }
    return [];
  }

  /// Fetch attendance for a specific student
  Future<List<AttendanceRecord>> fetchStudentAttendance({
    required String studentId,
    String? academicYearId,
  }) async {
    final response = await _apiClient.get(
      '${ApiConfig.attendance}/student/$studentId',
      queryParams: academicYearId != null ? {'academicYearId': academicYearId} : null,
    );

    if (response is List) {
      return (response as List)
          .map((e) => AttendanceRecord.fromMap({
                'id': e['id'],
                'student_id': e['studentId'],
                'status': (e['status'] as String).toLowerCase(),
                'date': e['date'],
              }))
          .toList();
    }
    return [];
  }

  /// Mark attendance for a single student
  Future<Map<String, dynamic>> markAttendance({
    required String studentId,
    required String academicYearId,
    required String classSectionId,
    required DateTime date,
    required String status, // 'PRESENT' or 'ABSENT'
    String? notes,
  }) async {
    return await _apiClient.post(
      ApiConfig.attendance,
      body: {
        'studentId': studentId,
        'academicYearId': academicYearId,
        'classSectionId': classSectionId,
        'date': date.toIso8601String().split('T').first,
        'status': status.toUpperCase(),
        if (notes != null) 'notes': notes,
      },
    );
  }

  /// Bulk mark attendance for multiple students
  Future<Map<String, dynamic>> markBulkAttendance({
    required String academicYearId,
    required String classSectionId,
    required DateTime date,
    required List<({String studentId, String status})> records,
  }) async {
    return await _apiClient.post(
      '${ApiConfig.attendance}/bulk',
      body: {
        'academicYearId': academicYearId,
        'classSectionId': classSectionId,
        'date': date.toIso8601String().split('T').first,
        'records': records
            .map((r) => {
                  'studentId': r.studentId,
                  'status': r.status.toUpperCase(),
                })
            .toList(),
      },
    );
  }

  /// Get attendance summary for a student
  Future<Map<String, dynamic>> getAttendanceSummary({
    required String studentId,
    required String academicYearId,
  }) async {
    return await _apiClient.get(
      '${ApiConfig.attendance}/summary/$studentId',
      queryParams: {'academicYearId': academicYearId},
    );
  }
}
