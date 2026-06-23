import 'dataconnect_service/mobile_workspace_service.dart';

class StudentSubjectClassSubject {
  const StudentSubjectClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });

  final String id;
  final String subjectName;
  final String? teacherId;

  factory StudentSubjectClassSubject.fromJson(Map<String, dynamic> json) {
    return StudentSubjectClassSubject(
      id: json['id'] as String? ?? '',
      subjectName: json['subjectName'] as String? ?? '',
      teacherId: json['teacherId'] as String?,
    );
  }
}

class StudentSubjectStudent {
  const StudentSubjectStudent({
    required this.id,
    required this.name,
    required this.usesCustomSubjects,
    required this.configuredClassSubjectIds,
    required this.effectiveClassSubjectIds,
    this.parentId,
    this.admissionNumber,
  });

  final String id;
  final String name;
  final String? parentId;
  final String? admissionNumber;
  final bool usesCustomSubjects;
  final List<String> configuredClassSubjectIds;
  final List<String> effectiveClassSubjectIds;

  factory StudentSubjectStudent.fromJson(Map<String, dynamic> json) {
    List<String> readIds(String key) {
      final values = json[key] as List<dynamic>? ?? const [];
      return values.whereType<String>().toList();
    }

    return StudentSubjectStudent(
      id: json['id'] as String? ?? '',
      name: json['name'] as String? ?? '',
      parentId: json['parentId'] as String?,
      admissionNumber: json['admissionNumber'] as String?,
      usesCustomSubjects: json['usesCustomSubjects'] as bool? ?? false,
      configuredClassSubjectIds: readIds('configuredClassSubjectIds'),
      effectiveClassSubjectIds: readIds('effectiveClassSubjectIds'),
    );
  }
}

class StudentSubjectConfiguration {
  const StudentSubjectConfiguration({
    required this.classId,
    required this.classLabel,
    required this.classSubjects,
    required this.students,
    required this.hasAnyCustomSelections,
    this.academicYearId,
  });

  final String classId;
  final String classLabel;
  final String? academicYearId;
  final List<StudentSubjectClassSubject> classSubjects;
  final List<StudentSubjectStudent> students;
  final bool hasAnyCustomSelections;

  factory StudentSubjectConfiguration.fromJson(Map<String, dynamic> json) {
    final rawClassSubjects =
        (json['classSubjects'] as List<dynamic>? ?? const [])
            .whereType<Map>()
            .map(
              (item) => StudentSubjectClassSubject.fromJson(
                Map<String, dynamic>.from(item.cast<String, dynamic>()),
              ),
            )
            .toList();
    final rawStudents =
        (json['students'] as List<dynamic>? ?? const [])
            .whereType<Map>()
            .map(
              (item) => StudentSubjectStudent.fromJson(
                Map<String, dynamic>.from(item.cast<String, dynamic>()),
              ),
            )
            .toList();

    return StudentSubjectConfiguration(
      classId: json['classId'] as String? ?? '',
      classLabel: json['classLabel'] as String? ?? '',
      academicYearId: json['academicYearId'] as String?,
      classSubjects: rawClassSubjects,
      students: rawStudents,
      hasAnyCustomSelections: json['hasAnyCustomSelections'] as bool? ?? false,
    );
  }
}

class ParentStudentSubjectView {
  const ParentStudentSubjectView({
    required this.classId,
    required this.classLabel,
    required this.classSubjects,
    required this.student,
  });

  final String classId;
  final String classLabel;
  final List<StudentSubjectClassSubject> classSubjects;
  final StudentSubjectStudent? student;

  factory ParentStudentSubjectView.fromJson(Map<String, dynamic> json) {
    final rawClassSubjects =
        (json['classSubjects'] as List<dynamic>? ?? const [])
            .whereType<Map>()
            .map(
              (item) => StudentSubjectClassSubject.fromJson(
                Map<String, dynamic>.from(item.cast<String, dynamic>()),
              ),
            )
            .toList();
    final rawStudent = json['student'];

    return ParentStudentSubjectView(
      classId: json['classId'] as String? ?? '',
      classLabel: json['classLabel'] as String? ?? '',
      classSubjects: rawClassSubjects,
      student:
          rawStudent is Map
              ? StudentSubjectStudent.fromJson(
                Map<String, dynamic>.from(rawStudent.cast<String, dynamic>()),
              )
              : null,
    );
  }
}

class StudentSubjectService {
  StudentSubjectService._();

  static final StudentSubjectService instance = StudentSubjectService._();

  Future<StudentSubjectConfiguration> fetchClassConfiguration({
    required String classId,
  }) async {
    final feed = await MobileWorkspaceService.instance.fetchClassDailyFeed(
      classId: classId,
      date: DateTime.now(),
    );
    final schoolClass = feed.classes.isNotEmpty ? feed.classes.first : null;
    final classSubjects =
        feed.classSubjects
            .map(
              (subject) => StudentSubjectClassSubject(
                id: subject.id,
                subjectName: subject.subjectName,
                teacherId: subject.teacherId,
              ),
            )
            .toList();
    final classSubjectIds = classSubjects.map((subject) => subject.id).toSet();
    final languageClassSubjectIds =
        feed.studentLanguageSelections
            .map((selection) => selection.classSubjectId)
            .whereType<String>()
            .where((id) => id.isNotEmpty)
            .toSet();
    final commonClassSubjectIds =
        classSubjectIds.difference(languageClassSubjectIds).toList();

    final students =
        feed.students.map((student) {
          final configuredClassSubjectIds =
              feed.studentLanguageSelections
                  .where((selection) => selection.studentId == student.id)
                  .map((selection) => selection.classSubjectId)
                  .whereType<String>()
                  .where((id) => id.isNotEmpty)
                  .toSet()
                  .toList();
          final effectiveClassSubjectIds =
              <String>{
                ...commonClassSubjectIds,
                if (configuredClassSubjectIds.isEmpty)
                  ...languageClassSubjectIds
                else
                  ...configuredClassSubjectIds,
              }.toList();
          return StudentSubjectStudent(
            id: student.id,
            name: student.name,
            parentId: student.parentId,
            admissionNumber: student.admissionNumber,
            usesCustomSubjects: configuredClassSubjectIds.isNotEmpty,
            configuredClassSubjectIds: configuredClassSubjectIds,
            effectiveClassSubjectIds: effectiveClassSubjectIds,
          );
        }).toList();

    return StudentSubjectConfiguration(
      classId: classId,
      classLabel:
          schoolClass == null
              ? 'Class'
              : '${schoolClass.grade}-${schoolClass.section.toUpperCase()}',
      academicYearId: schoolClass?.academicYearId,
      classSubjects: classSubjects,
      students: students,
      hasAnyCustomSelections: students.any(
        (student) => student.usesCustomSubjects,
      ),
    );
  }

  Future<ParentStudentSubjectView> fetchParentView({
    required String classId,
    required String studentId,
  }) async {
    final configuration = await fetchClassConfiguration(classId: classId);
    final student =
        configuration.students
            .where((item) => item.id == studentId)
            .firstOrNull;
    return ParentStudentSubjectView(
      classId: configuration.classId,
      classLabel: configuration.classLabel,
      classSubjects: configuration.classSubjects,
      student: student,
    );
  }
}

extension _FirstOrNull<T> on Iterable<T> {
  T? get firstOrNull => isEmpty ? null : first;
}
