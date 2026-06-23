part of 'schoolerp.dart';

class GetSchoolSetupProgressVariablesBuilder {
  String branchId;

  final FirebaseDataConnect _dataConnect;
  GetSchoolSetupProgressVariablesBuilder(this._dataConnect, {required  this.branchId,});
  Deserializer<GetSchoolSetupProgressData> dataDeserializer = (dynamic json)  => GetSchoolSetupProgressData.fromJson(jsonDecode(json));
  Serializer<GetSchoolSetupProgressVariables> varsSerializer = (GetSchoolSetupProgressVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetSchoolSetupProgressData, GetSchoolSetupProgressVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetSchoolSetupProgressData, GetSchoolSetupProgressVariables> ref() {
    GetSchoolSetupProgressVariables vars= GetSchoolSetupProgressVariables(branchId: branchId,);
    return _dataConnect.query("GetSchoolSetupProgress", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetSchoolSetupProgressAcademicYears {
  final String id;
  final String name;
  final DateTime startDate;
  final DateTime endDate;
  final bool isActive;
  final String? attendanceMode;
  GetSchoolSetupProgressAcademicYears.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  startDate = nativeFromJson<DateTime>(json['startDate']),
  endDate = nativeFromJson<DateTime>(json['endDate']),
  isActive = nativeFromJson<bool>(json['isActive']),
  attendanceMode = json['attendanceMode'] == null ? null : nativeFromJson<String>(json['attendanceMode']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSchoolSetupProgressAcademicYears otherTyped = other as GetSchoolSetupProgressAcademicYears;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    startDate == otherTyped.startDate && 
    endDate == otherTyped.endDate && 
    isActive == otherTyped.isActive && 
    attendanceMode == otherTyped.attendanceMode;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, startDate.hashCode, endDate.hashCode, isActive.hashCode, attendanceMode.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['startDate'] = nativeToJson<DateTime>(startDate);
    json['endDate'] = nativeToJson<DateTime>(endDate);
    json['isActive'] = nativeToJson<bool>(isActive);
    if (attendanceMode != null) {
      json['attendanceMode'] = nativeToJson<String?>(attendanceMode);
    }
    return json;
  }

  GetSchoolSetupProgressAcademicYears({
    required this.id,
    required this.name,
    required this.startDate,
    required this.endDate,
    required this.isActive,
    this.attendanceMode,
  });
}

@immutable
class GetSchoolSetupProgressClasses {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  final String? classTeacherId;
  GetSchoolSetupProgressClasses.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  classTeacherId = json['classTeacherId'] == null ? null : nativeFromJson<String>(json['classTeacherId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSchoolSetupProgressClasses otherTyped = other as GetSchoolSetupProgressClasses;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    academicYearId == otherTyped.academicYearId && 
    classTeacherId == otherTyped.classTeacherId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode, academicYearId.hashCode, classTeacherId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    if (classTeacherId != null) {
      json['classTeacherId'] = nativeToJson<String?>(classTeacherId);
    }
    return json;
  }

  GetSchoolSetupProgressClasses({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
    this.classTeacherId,
  });
}

@immutable
class GetSchoolSetupProgressSubjects {
  final String id;
  final String name;
  GetSchoolSetupProgressSubjects.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSchoolSetupProgressSubjects otherTyped = other as GetSchoolSetupProgressSubjects;
    return id == otherTyped.id && 
    name == otherTyped.name;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    return json;
  }

  GetSchoolSetupProgressSubjects({
    required this.id,
    required this.name,
  });
}

@immutable
class GetSchoolSetupProgressSchoolSyllabusConfigs {
  final String id;
  final String academicYearId;
  final String syllabusId;
  final GetSchoolSetupProgressSchoolSyllabusConfigsSyllabus syllabus;
  GetSchoolSetupProgressSchoolSyllabusConfigs.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  syllabusId = nativeFromJson<String>(json['syllabusId']),
  syllabus = GetSchoolSetupProgressSchoolSyllabusConfigsSyllabus.fromJson(json['syllabus']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSchoolSetupProgressSchoolSyllabusConfigs otherTyped = other as GetSchoolSetupProgressSchoolSyllabusConfigs;
    return id == otherTyped.id && 
    academicYearId == otherTyped.academicYearId && 
    syllabusId == otherTyped.syllabusId && 
    syllabus == otherTyped.syllabus;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, academicYearId.hashCode, syllabusId.hashCode, syllabus.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    json['syllabusId'] = nativeToJson<String>(syllabusId);
    json['syllabus'] = syllabus.toJson();
    return json;
  }

  GetSchoolSetupProgressSchoolSyllabusConfigs({
    required this.id,
    required this.academicYearId,
    required this.syllabusId,
    required this.syllabus,
  });
}

@immutable
class GetSchoolSetupProgressSchoolSyllabusConfigsSyllabus {
  final String id;
  final String name;
  GetSchoolSetupProgressSchoolSyllabusConfigsSyllabus.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSchoolSetupProgressSchoolSyllabusConfigsSyllabus otherTyped = other as GetSchoolSetupProgressSchoolSyllabusConfigsSyllabus;
    return id == otherTyped.id && 
    name == otherTyped.name;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    return json;
  }

  GetSchoolSetupProgressSchoolSyllabusConfigsSyllabus({
    required this.id,
    required this.name,
  });
}

@immutable
class GetSchoolSetupProgressClassSubjects {
  final String id;
  final String classId;
  final String subjectName;
  final String? teacherId;
  GetSchoolSetupProgressClassSubjects.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  classId = nativeFromJson<String>(json['classId']),
  subjectName = nativeFromJson<String>(json['subjectName']),
  teacherId = json['teacherId'] == null ? null : nativeFromJson<String>(json['teacherId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSchoolSetupProgressClassSubjects otherTyped = other as GetSchoolSetupProgressClassSubjects;
    return id == otherTyped.id && 
    classId == otherTyped.classId && 
    subjectName == otherTyped.subjectName && 
    teacherId == otherTyped.teacherId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, classId.hashCode, subjectName.hashCode, teacherId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['classId'] = nativeToJson<String>(classId);
    json['subjectName'] = nativeToJson<String>(subjectName);
    if (teacherId != null) {
      json['teacherId'] = nativeToJson<String?>(teacherId);
    }
    return json;
  }

  GetSchoolSetupProgressClassSubjects({
    required this.id,
    required this.classId,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetSchoolSetupProgressUsers {
  final String id;
  final String name;
  final String role;
  GetSchoolSetupProgressUsers.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  role = nativeFromJson<String>(json['role']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSchoolSetupProgressUsers otherTyped = other as GetSchoolSetupProgressUsers;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    role == otherTyped.role;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, role.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['role'] = nativeToJson<String>(role);
    return json;
  }

  GetSchoolSetupProgressUsers({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetSchoolSetupProgressTeacherSubjectAssignments {
  final String id;
  final String teacherId;
  final String subjectId;
  GetSchoolSetupProgressTeacherSubjectAssignments.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  teacherId = nativeFromJson<String>(json['teacherId']),
  subjectId = nativeFromJson<String>(json['subjectId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSchoolSetupProgressTeacherSubjectAssignments otherTyped = other as GetSchoolSetupProgressTeacherSubjectAssignments;
    return id == otherTyped.id && 
    teacherId == otherTyped.teacherId && 
    subjectId == otherTyped.subjectId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, teacherId.hashCode, subjectId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['teacherId'] = nativeToJson<String>(teacherId);
    json['subjectId'] = nativeToJson<String>(subjectId);
    return json;
  }

  GetSchoolSetupProgressTeacherSubjectAssignments({
    required this.id,
    required this.teacherId,
    required this.subjectId,
  });
}

@immutable
class GetSchoolSetupProgressTeacherClassAssignments {
  final String id;
  final String teacherId;
  final String classId;
  GetSchoolSetupProgressTeacherClassAssignments.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  teacherId = nativeFromJson<String>(json['teacherId']),
  classId = nativeFromJson<String>(json['classId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSchoolSetupProgressTeacherClassAssignments otherTyped = other as GetSchoolSetupProgressTeacherClassAssignments;
    return id == otherTyped.id && 
    teacherId == otherTyped.teacherId && 
    classId == otherTyped.classId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, teacherId.hashCode, classId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['teacherId'] = nativeToJson<String>(teacherId);
    json['classId'] = nativeToJson<String>(classId);
    return json;
  }

  GetSchoolSetupProgressTeacherClassAssignments({
    required this.id,
    required this.teacherId,
    required this.classId,
  });
}

@immutable
class GetSchoolSetupProgressTeacherSubjects {
  final String id;
  final String teacherId;
  final String classId;
  final String? classSubjectId;
  final String subjectName;
  GetSchoolSetupProgressTeacherSubjects.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  teacherId = nativeFromJson<String>(json['teacherId']),
  classId = nativeFromJson<String>(json['classId']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  subjectName = nativeFromJson<String>(json['subjectName']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSchoolSetupProgressTeacherSubjects otherTyped = other as GetSchoolSetupProgressTeacherSubjects;
    return id == otherTyped.id && 
    teacherId == otherTyped.teacherId && 
    classId == otherTyped.classId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectName == otherTyped.subjectName;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, teacherId.hashCode, classId.hashCode, classSubjectId.hashCode, subjectName.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['teacherId'] = nativeToJson<String>(teacherId);
    json['classId'] = nativeToJson<String>(classId);
    if (classSubjectId != null) {
      json['classSubjectId'] = nativeToJson<String?>(classSubjectId);
    }
    json['subjectName'] = nativeToJson<String>(subjectName);
    return json;
  }

  GetSchoolSetupProgressTeacherSubjects({
    required this.id,
    required this.teacherId,
    required this.classId,
    this.classSubjectId,
    required this.subjectName,
  });
}

@immutable
class GetSchoolSetupProgressStudents {
  final String id;
  GetSchoolSetupProgressStudents.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSchoolSetupProgressStudents otherTyped = other as GetSchoolSetupProgressStudents;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  GetSchoolSetupProgressStudents({
    required this.id,
  });
}

@immutable
class GetSchoolSetupProgressFeeConfigs {
  final String id;
  GetSchoolSetupProgressFeeConfigs.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSchoolSetupProgressFeeConfigs otherTyped = other as GetSchoolSetupProgressFeeConfigs;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  GetSchoolSetupProgressFeeConfigs({
    required this.id,
  });
}

@immutable
class GetSchoolSetupProgressTimetable {
  final String id;
  GetSchoolSetupProgressTimetable.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSchoolSetupProgressTimetable otherTyped = other as GetSchoolSetupProgressTimetable;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  GetSchoolSetupProgressTimetable({
    required this.id,
  });
}

@immutable
class GetSchoolSetupProgressHolidays {
  final String id;
  GetSchoolSetupProgressHolidays.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSchoolSetupProgressHolidays otherTyped = other as GetSchoolSetupProgressHolidays;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  GetSchoolSetupProgressHolidays({
    required this.id,
  });
}

@immutable
class GetSchoolSetupProgressData {
  final List<GetSchoolSetupProgressAcademicYears> academicYears;
  final List<GetSchoolSetupProgressClasses> classes;
  final List<GetSchoolSetupProgressSubjects> subjects;
  final List<GetSchoolSetupProgressSchoolSyllabusConfigs> schoolSyllabusConfigs;
  final List<GetSchoolSetupProgressClassSubjects> classSubjects;
  final List<GetSchoolSetupProgressUsers> users;
  final List<GetSchoolSetupProgressTeacherSubjectAssignments> teacherSubjectAssignments;
  final List<GetSchoolSetupProgressTeacherClassAssignments> teacherClassAssignments;
  final List<GetSchoolSetupProgressTeacherSubjects> teacherSubjects;
  final List<GetSchoolSetupProgressStudents> students;
  final List<GetSchoolSetupProgressFeeConfigs> feeConfigs;
  final List<GetSchoolSetupProgressTimetable> timetable;
  final List<GetSchoolSetupProgressHolidays> holidays;
  GetSchoolSetupProgressData.fromJson(dynamic json):
  
  academicYears = (json['academicYears'] as List<dynamic>)
        .map((e) => GetSchoolSetupProgressAcademicYears.fromJson(e))
        .toList(),
  classes = (json['classes'] as List<dynamic>)
        .map((e) => GetSchoolSetupProgressClasses.fromJson(e))
        .toList(),
  subjects = (json['subjects'] as List<dynamic>)
        .map((e) => GetSchoolSetupProgressSubjects.fromJson(e))
        .toList(),
  schoolSyllabusConfigs = (json['schoolSyllabusConfigs'] as List<dynamic>)
        .map((e) => GetSchoolSetupProgressSchoolSyllabusConfigs.fromJson(e))
        .toList(),
  classSubjects = (json['classSubjects'] as List<dynamic>)
        .map((e) => GetSchoolSetupProgressClassSubjects.fromJson(e))
        .toList(),
  users = (json['users'] as List<dynamic>)
        .map((e) => GetSchoolSetupProgressUsers.fromJson(e))
        .toList(),
  teacherSubjectAssignments = (json['teacherSubjectAssignments'] as List<dynamic>)
        .map((e) => GetSchoolSetupProgressTeacherSubjectAssignments.fromJson(e))
        .toList(),
  teacherClassAssignments = (json['teacherClassAssignments'] as List<dynamic>)
        .map((e) => GetSchoolSetupProgressTeacherClassAssignments.fromJson(e))
        .toList(),
  teacherSubjects = (json['teacherSubjects'] as List<dynamic>)
        .map((e) => GetSchoolSetupProgressTeacherSubjects.fromJson(e))
        .toList(),
  students = (json['students'] as List<dynamic>)
        .map((e) => GetSchoolSetupProgressStudents.fromJson(e))
        .toList(),
  feeConfigs = (json['feeConfigs'] as List<dynamic>)
        .map((e) => GetSchoolSetupProgressFeeConfigs.fromJson(e))
        .toList(),
  timetable = (json['timetable'] as List<dynamic>)
        .map((e) => GetSchoolSetupProgressTimetable.fromJson(e))
        .toList(),
  holidays = (json['holidays'] as List<dynamic>)
        .map((e) => GetSchoolSetupProgressHolidays.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSchoolSetupProgressData otherTyped = other as GetSchoolSetupProgressData;
    return academicYears == otherTyped.academicYears && 
    classes == otherTyped.classes && 
    subjects == otherTyped.subjects && 
    schoolSyllabusConfigs == otherTyped.schoolSyllabusConfigs && 
    classSubjects == otherTyped.classSubjects && 
    users == otherTyped.users && 
    teacherSubjectAssignments == otherTyped.teacherSubjectAssignments && 
    teacherClassAssignments == otherTyped.teacherClassAssignments && 
    teacherSubjects == otherTyped.teacherSubjects && 
    students == otherTyped.students && 
    feeConfigs == otherTyped.feeConfigs && 
    timetable == otherTyped.timetable && 
    holidays == otherTyped.holidays;
    
  }
  @override
  int get hashCode => Object.hashAll([academicYears.hashCode, classes.hashCode, subjects.hashCode, schoolSyllabusConfigs.hashCode, classSubjects.hashCode, users.hashCode, teacherSubjectAssignments.hashCode, teacherClassAssignments.hashCode, teacherSubjects.hashCode, students.hashCode, feeConfigs.hashCode, timetable.hashCode, holidays.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['academicYears'] = academicYears.map((e) => e.toJson()).toList();
    json['classes'] = classes.map((e) => e.toJson()).toList();
    json['subjects'] = subjects.map((e) => e.toJson()).toList();
    json['schoolSyllabusConfigs'] = schoolSyllabusConfigs.map((e) => e.toJson()).toList();
    json['classSubjects'] = classSubjects.map((e) => e.toJson()).toList();
    json['users'] = users.map((e) => e.toJson()).toList();
    json['teacherSubjectAssignments'] = teacherSubjectAssignments.map((e) => e.toJson()).toList();
    json['teacherClassAssignments'] = teacherClassAssignments.map((e) => e.toJson()).toList();
    json['teacherSubjects'] = teacherSubjects.map((e) => e.toJson()).toList();
    json['students'] = students.map((e) => e.toJson()).toList();
    json['feeConfigs'] = feeConfigs.map((e) => e.toJson()).toList();
    json['timetable'] = timetable.map((e) => e.toJson()).toList();
    json['holidays'] = holidays.map((e) => e.toJson()).toList();
    return json;
  }

  GetSchoolSetupProgressData({
    required this.academicYears,
    required this.classes,
    required this.subjects,
    required this.schoolSyllabusConfigs,
    required this.classSubjects,
    required this.users,
    required this.teacherSubjectAssignments,
    required this.teacherClassAssignments,
    required this.teacherSubjects,
    required this.students,
    required this.feeConfigs,
    required this.timetable,
    required this.holidays,
  });
}

@immutable
class GetSchoolSetupProgressVariables {
  final String branchId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetSchoolSetupProgressVariables.fromJson(Map<String, dynamic> json):
  
  branchId = nativeFromJson<String>(json['branchId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSchoolSetupProgressVariables otherTyped = other as GetSchoolSetupProgressVariables;
    return branchId == otherTyped.branchId;
    
  }
  @override
  int get hashCode => branchId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branchId'] = nativeToJson<String>(branchId);
    return json;
  }

  GetSchoolSetupProgressVariables({
    required this.branchId,
  });
}

