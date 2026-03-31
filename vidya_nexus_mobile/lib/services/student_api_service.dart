import '../config/api_config.dart';
import '../models/student.dart';
import 'api_client.dart';

/// Student API Service - Handles student data from NestJS backend
class StudentApiService {
  final ApiClient _apiClient;

  StudentApiService({required ApiClient apiClient}) : _apiClient = apiClient;

  /// Fetch all students for an academic year, optionally filtered by class section
  Future<List<Student>> fetchStudents({
    required String academicYearId,
    String? classSectionId,
  }) async {
    final queryParams = <String, String>{
      'academicYearId': academicYearId,
      if (classSectionId != null) 'classSectionId': classSectionId,
    };

    final response = await _apiClient.get(
      ApiConfig.students,
      queryParams: queryParams,
    );

    if (response is List) {
      return (response as List)
          .map((e) => Student.fromMap({
                'id': e['id'],
                'name': e['fullName'],
                'grade': e['enrollment']?['classSection']?['grade']?['label'] ?? '',
                'section': e['enrollment']?['classSection']?['section'] ?? '',
              }))
          .toList();
    }
    return [];
  }

  /// Fetch a single student by ID
  Future<Map<String, dynamic>> fetchStudent(String studentId) async {
    final response = await _apiClient.get('${ApiConfig.students}/$studentId');
    return response;
  }

  /// Enroll a student in a class
  Future<Map<String, dynamic>> enrollStudent({
    required String studentId,
    required String academicYearId,
    required String classSectionId,
    String? rollNumber,
  }) async {
    return await _apiClient.post(
      '${ApiConfig.students}/enroll',
      body: {
        'studentId': studentId,
        'academicYearId': academicYearId,
        'classSectionId': classSectionId,
        if (rollNumber != null) 'rollNumber': rollNumber,
      },
    );
  }

  /// Create a new student
  Future<Map<String, dynamic>> createStudent({
    required String admissionNo,
    required String fullName,
    String? dateOfBirth,
    String? gender,
    String? bloodGroup,
    String? address,
  }) async {
    return await _apiClient.post(
      ApiConfig.students,
      body: {
        'admissionNo': admissionNo,
        'fullName': fullName,
        if (dateOfBirth != null) 'dateOfBirth': dateOfBirth,
        if (gender != null) 'gender': gender,
        if (bloodGroup != null) 'bloodGroup': bloodGroup,
        if (address != null) 'address': address,
      },
    );
  }
}
