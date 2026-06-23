part of 'schoolerp.dart';

class GetPrincipalSetupVariablesBuilder {
  String branchId;
  Optional<int> _limit = Optional.optional(nativeFromJson, nativeToJson);
  Optional<int> _offset = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  GetPrincipalSetupVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetPrincipalSetupVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  GetPrincipalSetupVariablesBuilder(this._dataConnect, {required  this.branchId,});
  Deserializer<GetPrincipalSetupData> dataDeserializer = (dynamic json)  => GetPrincipalSetupData.fromJson(jsonDecode(json));
  Serializer<GetPrincipalSetupVariables> varsSerializer = (GetPrincipalSetupVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetPrincipalSetupData, GetPrincipalSetupVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetPrincipalSetupData, GetPrincipalSetupVariables> ref() {
    GetPrincipalSetupVariables vars= GetPrincipalSetupVariables(branchId: branchId,limit: _limit,offset: _offset,);
    return _dataConnect.query("GetPrincipalSetup", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetPrincipalSetupAcademicYears {
  final String id;
  final String name;
  final DateTime startDate;
  final DateTime endDate;
  final bool isActive;
  final String? attendanceMode;
  GetPrincipalSetupAcademicYears.fromJson(dynamic json):
  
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

    final GetPrincipalSetupAcademicYears otherTyped = other as GetPrincipalSetupAcademicYears;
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

  GetPrincipalSetupAcademicYears({
    required this.id,
    required this.name,
    required this.startDate,
    required this.endDate,
    required this.isActive,
    this.attendanceMode,
  });
}

@immutable
class GetPrincipalSetupClasses {
  final String id;
  final int grade;
  final String section;
  final String? classTeacherId;
  final GetPrincipalSetupClassesClassTeacher? classTeacher;
  final String academicYearId;
  GetPrincipalSetupClasses.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  classTeacherId = json['classTeacherId'] == null ? null : nativeFromJson<String>(json['classTeacherId']),
  classTeacher = json['classTeacher'] == null ? null : GetPrincipalSetupClassesClassTeacher.fromJson(json['classTeacher']),
  academicYearId = nativeFromJson<String>(json['academicYearId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupClasses otherTyped = other as GetPrincipalSetupClasses;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    classTeacherId == otherTyped.classTeacherId && 
    classTeacher == otherTyped.classTeacher && 
    academicYearId == otherTyped.academicYearId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode, classTeacherId.hashCode, classTeacher.hashCode, academicYearId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    if (classTeacherId != null) {
      json['classTeacherId'] = nativeToJson<String?>(classTeacherId);
    }
    if (classTeacher != null) {
      json['classTeacher'] = classTeacher!.toJson();
    }
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    return json;
  }

  GetPrincipalSetupClasses({
    required this.id,
    required this.grade,
    required this.section,
    this.classTeacherId,
    this.classTeacher,
    required this.academicYearId,
  });
}

@immutable
class GetPrincipalSetupClassesClassTeacher {
  final String id;
  final String name;
  GetPrincipalSetupClassesClassTeacher.fromJson(dynamic json):
  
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

    final GetPrincipalSetupClassesClassTeacher otherTyped = other as GetPrincipalSetupClassesClassTeacher;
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

  GetPrincipalSetupClassesClassTeacher({
    required this.id,
    required this.name,
  });
}

@immutable
class GetPrincipalSetupSubjects {
  final String id;
  final String name;
  final String organizationId;
  final String branchId;
  final bool isActive;
  GetPrincipalSetupSubjects.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  isActive = nativeFromJson<bool>(json['isActive']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupSubjects otherTyped = other as GetPrincipalSetupSubjects;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    isActive == otherTyped.isActive;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, organizationId.hashCode, branchId.hashCode, isActive.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['isActive'] = nativeToJson<bool>(isActive);
    return json;
  }

  GetPrincipalSetupSubjects({
    required this.id,
    required this.name,
    required this.organizationId,
    required this.branchId,
    required this.isActive,
  });
}

@immutable
class GetPrincipalSetupSchoolSyllabusConfigs {
  final String id;
  final String organizationId;
  final String branchId;
  final String syllabusId;
  final String academicYearId;
  final GetPrincipalSetupSchoolSyllabusConfigsSyllabus syllabus;
  GetPrincipalSetupSchoolSyllabusConfigs.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  syllabusId = nativeFromJson<String>(json['syllabusId']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  syllabus = GetPrincipalSetupSchoolSyllabusConfigsSyllabus.fromJson(json['syllabus']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupSchoolSyllabusConfigs otherTyped = other as GetPrincipalSetupSchoolSyllabusConfigs;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    syllabusId == otherTyped.syllabusId && 
    academicYearId == otherTyped.academicYearId && 
    syllabus == otherTyped.syllabus;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, syllabusId.hashCode, academicYearId.hashCode, syllabus.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['syllabusId'] = nativeToJson<String>(syllabusId);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    json['syllabus'] = syllabus.toJson();
    return json;
  }

  GetPrincipalSetupSchoolSyllabusConfigs({
    required this.id,
    required this.organizationId,
    required this.branchId,
    required this.syllabusId,
    required this.academicYearId,
    required this.syllabus,
  });
}

@immutable
class GetPrincipalSetupSchoolSyllabusConfigsSyllabus {
  final String id;
  final String name;
  final String? description;
  GetPrincipalSetupSchoolSyllabusConfigsSyllabus.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  description = json['description'] == null ? null : nativeFromJson<String>(json['description']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupSchoolSyllabusConfigsSyllabus otherTyped = other as GetPrincipalSetupSchoolSyllabusConfigsSyllabus;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    description == otherTyped.description;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, description.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (description != null) {
      json['description'] = nativeToJson<String?>(description);
    }
    return json;
  }

  GetPrincipalSetupSchoolSyllabusConfigsSyllabus({
    required this.id,
    required this.name,
    this.description,
  });
}

@immutable
class GetPrincipalSetupClassSubjects {
  final String id;
  final String classId;
  final String subjectName;
  final String? teacherId;
  final bool isActive;
  final GetPrincipalSetupClassSubjectsSchoolClass schoolClass;
  final GetPrincipalSetupClassSubjectsTeacher? teacher;
  GetPrincipalSetupClassSubjects.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  classId = nativeFromJson<String>(json['classId']),
  subjectName = nativeFromJson<String>(json['subjectName']),
  teacherId = json['teacherId'] == null ? null : nativeFromJson<String>(json['teacherId']),
  isActive = nativeFromJson<bool>(json['isActive']),
  schoolClass = GetPrincipalSetupClassSubjectsSchoolClass.fromJson(json['schoolClass']),
  teacher = json['teacher'] == null ? null : GetPrincipalSetupClassSubjectsTeacher.fromJson(json['teacher']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupClassSubjects otherTyped = other as GetPrincipalSetupClassSubjects;
    return id == otherTyped.id && 
    classId == otherTyped.classId && 
    subjectName == otherTyped.subjectName && 
    teacherId == otherTyped.teacherId && 
    isActive == otherTyped.isActive && 
    schoolClass == otherTyped.schoolClass && 
    teacher == otherTyped.teacher;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, classId.hashCode, subjectName.hashCode, teacherId.hashCode, isActive.hashCode, schoolClass.hashCode, teacher.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['classId'] = nativeToJson<String>(classId);
    json['subjectName'] = nativeToJson<String>(subjectName);
    if (teacherId != null) {
      json['teacherId'] = nativeToJson<String?>(teacherId);
    }
    json['isActive'] = nativeToJson<bool>(isActive);
    json['schoolClass'] = schoolClass.toJson();
    if (teacher != null) {
      json['teacher'] = teacher!.toJson();
    }
    return json;
  }

  GetPrincipalSetupClassSubjects({
    required this.id,
    required this.classId,
    required this.subjectName,
    this.teacherId,
    required this.isActive,
    required this.schoolClass,
    this.teacher,
  });
}

@immutable
class GetPrincipalSetupClassSubjectsSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetPrincipalSetupClassSubjectsSchoolClass.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  academicYearId = nativeFromJson<String>(json['academicYearId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupClassSubjectsSchoolClass otherTyped = other as GetPrincipalSetupClassSubjectsSchoolClass;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    academicYearId == otherTyped.academicYearId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode, academicYearId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    return json;
  }

  GetPrincipalSetupClassSubjectsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetPrincipalSetupClassSubjectsTeacher {
  final String id;
  final String name;
  final String role;
  GetPrincipalSetupClassSubjectsTeacher.fromJson(dynamic json):
  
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

    final GetPrincipalSetupClassSubjectsTeacher otherTyped = other as GetPrincipalSetupClassSubjectsTeacher;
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

  GetPrincipalSetupClassSubjectsTeacher({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetPrincipalSetupTeacherSubjectAssignments {
  final String id;
  final String teacherId;
  final String subjectId;
  final GetPrincipalSetupTeacherSubjectAssignmentsTeacher teacher;
  final GetPrincipalSetupTeacherSubjectAssignmentsSubject subject;
  GetPrincipalSetupTeacherSubjectAssignments.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  teacherId = nativeFromJson<String>(json['teacherId']),
  subjectId = nativeFromJson<String>(json['subjectId']),
  teacher = GetPrincipalSetupTeacherSubjectAssignmentsTeacher.fromJson(json['teacher']),
  subject = GetPrincipalSetupTeacherSubjectAssignmentsSubject.fromJson(json['subject']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupTeacherSubjectAssignments otherTyped = other as GetPrincipalSetupTeacherSubjectAssignments;
    return id == otherTyped.id && 
    teacherId == otherTyped.teacherId && 
    subjectId == otherTyped.subjectId && 
    teacher == otherTyped.teacher && 
    subject == otherTyped.subject;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, teacherId.hashCode, subjectId.hashCode, teacher.hashCode, subject.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['teacherId'] = nativeToJson<String>(teacherId);
    json['subjectId'] = nativeToJson<String>(subjectId);
    json['teacher'] = teacher.toJson();
    json['subject'] = subject.toJson();
    return json;
  }

  GetPrincipalSetupTeacherSubjectAssignments({
    required this.id,
    required this.teacherId,
    required this.subjectId,
    required this.teacher,
    required this.subject,
  });
}

@immutable
class GetPrincipalSetupTeacherSubjectAssignmentsTeacher {
  final String id;
  final String name;
  final String role;
  GetPrincipalSetupTeacherSubjectAssignmentsTeacher.fromJson(dynamic json):
  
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

    final GetPrincipalSetupTeacherSubjectAssignmentsTeacher otherTyped = other as GetPrincipalSetupTeacherSubjectAssignmentsTeacher;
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

  GetPrincipalSetupTeacherSubjectAssignmentsTeacher({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetPrincipalSetupTeacherSubjectAssignmentsSubject {
  final String id;
  final String name;
  GetPrincipalSetupTeacherSubjectAssignmentsSubject.fromJson(dynamic json):
  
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

    final GetPrincipalSetupTeacherSubjectAssignmentsSubject otherTyped = other as GetPrincipalSetupTeacherSubjectAssignmentsSubject;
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

  GetPrincipalSetupTeacherSubjectAssignmentsSubject({
    required this.id,
    required this.name,
  });
}

@immutable
class GetPrincipalSetupTeacherClassAssignments {
  final String id;
  final String teacherId;
  final String classId;
  final GetPrincipalSetupTeacherClassAssignmentsTeacher teacher;
  final GetPrincipalSetupTeacherClassAssignmentsSchoolClass schoolClass;
  GetPrincipalSetupTeacherClassAssignments.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  teacherId = nativeFromJson<String>(json['teacherId']),
  classId = nativeFromJson<String>(json['classId']),
  teacher = GetPrincipalSetupTeacherClassAssignmentsTeacher.fromJson(json['teacher']),
  schoolClass = GetPrincipalSetupTeacherClassAssignmentsSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupTeacherClassAssignments otherTyped = other as GetPrincipalSetupTeacherClassAssignments;
    return id == otherTyped.id && 
    teacherId == otherTyped.teacherId && 
    classId == otherTyped.classId && 
    teacher == otherTyped.teacher && 
    schoolClass == otherTyped.schoolClass;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, teacherId.hashCode, classId.hashCode, teacher.hashCode, schoolClass.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['teacherId'] = nativeToJson<String>(teacherId);
    json['classId'] = nativeToJson<String>(classId);
    json['teacher'] = teacher.toJson();
    json['schoolClass'] = schoolClass.toJson();
    return json;
  }

  GetPrincipalSetupTeacherClassAssignments({
    required this.id,
    required this.teacherId,
    required this.classId,
    required this.teacher,
    required this.schoolClass,
  });
}

@immutable
class GetPrincipalSetupTeacherClassAssignmentsTeacher {
  final String id;
  final String name;
  final String role;
  GetPrincipalSetupTeacherClassAssignmentsTeacher.fromJson(dynamic json):
  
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

    final GetPrincipalSetupTeacherClassAssignmentsTeacher otherTyped = other as GetPrincipalSetupTeacherClassAssignmentsTeacher;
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

  GetPrincipalSetupTeacherClassAssignmentsTeacher({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetPrincipalSetupTeacherClassAssignmentsSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetPrincipalSetupTeacherClassAssignmentsSchoolClass.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  academicYearId = nativeFromJson<String>(json['academicYearId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupTeacherClassAssignmentsSchoolClass otherTyped = other as GetPrincipalSetupTeacherClassAssignmentsSchoolClass;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    academicYearId == otherTyped.academicYearId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode, academicYearId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    return json;
  }

  GetPrincipalSetupTeacherClassAssignmentsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetPrincipalSetupTeacherSubjects {
  final String id;
  final String teacherId;
  final String classId;
  final String? classSubjectId;
  final String subjectName;
  final GetPrincipalSetupTeacherSubjectsTeacher teacher;
  final GetPrincipalSetupTeacherSubjectsClassSubject? classSubject;
  final GetPrincipalSetupTeacherSubjectsSchoolClass schoolClass;
  GetPrincipalSetupTeacherSubjects.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  teacherId = nativeFromJson<String>(json['teacherId']),
  classId = nativeFromJson<String>(json['classId']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  subjectName = nativeFromJson<String>(json['subjectName']),
  teacher = GetPrincipalSetupTeacherSubjectsTeacher.fromJson(json['teacher']),
  classSubject = json['classSubject'] == null ? null : GetPrincipalSetupTeacherSubjectsClassSubject.fromJson(json['classSubject']),
  schoolClass = GetPrincipalSetupTeacherSubjectsSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupTeacherSubjects otherTyped = other as GetPrincipalSetupTeacherSubjects;
    return id == otherTyped.id && 
    teacherId == otherTyped.teacherId && 
    classId == otherTyped.classId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectName == otherTyped.subjectName && 
    teacher == otherTyped.teacher && 
    classSubject == otherTyped.classSubject && 
    schoolClass == otherTyped.schoolClass;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, teacherId.hashCode, classId.hashCode, classSubjectId.hashCode, subjectName.hashCode, teacher.hashCode, classSubject.hashCode, schoolClass.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['teacherId'] = nativeToJson<String>(teacherId);
    json['classId'] = nativeToJson<String>(classId);
    if (classSubjectId != null) {
      json['classSubjectId'] = nativeToJson<String?>(classSubjectId);
    }
    json['subjectName'] = nativeToJson<String>(subjectName);
    json['teacher'] = teacher.toJson();
    if (classSubject != null) {
      json['classSubject'] = classSubject!.toJson();
    }
    json['schoolClass'] = schoolClass.toJson();
    return json;
  }

  GetPrincipalSetupTeacherSubjects({
    required this.id,
    required this.teacherId,
    required this.classId,
    this.classSubjectId,
    required this.subjectName,
    required this.teacher,
    this.classSubject,
    required this.schoolClass,
  });
}

@immutable
class GetPrincipalSetupTeacherSubjectsTeacher {
  final String id;
  final String name;
  final String role;
  GetPrincipalSetupTeacherSubjectsTeacher.fromJson(dynamic json):
  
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

    final GetPrincipalSetupTeacherSubjectsTeacher otherTyped = other as GetPrincipalSetupTeacherSubjectsTeacher;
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

  GetPrincipalSetupTeacherSubjectsTeacher({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetPrincipalSetupTeacherSubjectsClassSubject {
  final String id;
  final String subjectName;
  final String? teacherId;
  GetPrincipalSetupTeacherSubjectsClassSubject.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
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

    final GetPrincipalSetupTeacherSubjectsClassSubject otherTyped = other as GetPrincipalSetupTeacherSubjectsClassSubject;
    return id == otherTyped.id && 
    subjectName == otherTyped.subjectName && 
    teacherId == otherTyped.teacherId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, subjectName.hashCode, teacherId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['subjectName'] = nativeToJson<String>(subjectName);
    if (teacherId != null) {
      json['teacherId'] = nativeToJson<String?>(teacherId);
    }
    return json;
  }

  GetPrincipalSetupTeacherSubjectsClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetPrincipalSetupTeacherSubjectsSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetPrincipalSetupTeacherSubjectsSchoolClass.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  academicYearId = nativeFromJson<String>(json['academicYearId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupTeacherSubjectsSchoolClass otherTyped = other as GetPrincipalSetupTeacherSubjectsSchoolClass;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    academicYearId == otherTyped.academicYearId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode, academicYearId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    return json;
  }

  GetPrincipalSetupTeacherSubjectsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetPrincipalSetupLanguageOptions {
  final String id;
  final String organizationId;
  final String branchId;
  final String name;
  final String? code;
  final int displayOrder;
  final bool isActive;
  final Timestamp createdAt;
  GetPrincipalSetupLanguageOptions.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  name = nativeFromJson<String>(json['name']),
  code = json['code'] == null ? null : nativeFromJson<String>(json['code']),
  displayOrder = nativeFromJson<int>(json['displayOrder']),
  isActive = nativeFromJson<bool>(json['isActive']),
  createdAt = Timestamp.fromJson(json['createdAt']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupLanguageOptions otherTyped = other as GetPrincipalSetupLanguageOptions;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    name == otherTyped.name && 
    code == otherTyped.code && 
    displayOrder == otherTyped.displayOrder && 
    isActive == otherTyped.isActive && 
    createdAt == otherTyped.createdAt;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, name.hashCode, code.hashCode, displayOrder.hashCode, isActive.hashCode, createdAt.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['name'] = nativeToJson<String>(name);
    if (code != null) {
      json['code'] = nativeToJson<String?>(code);
    }
    json['displayOrder'] = nativeToJson<int>(displayOrder);
    json['isActive'] = nativeToJson<bool>(isActive);
    json['createdAt'] = createdAt.toJson();
    return json;
  }

  GetPrincipalSetupLanguageOptions({
    required this.id,
    required this.organizationId,
    required this.branchId,
    required this.name,
    this.code,
    required this.displayOrder,
    required this.isActive,
    required this.createdAt,
  });
}

@immutable
class GetPrincipalSetupGradeLanguageRules {
  final String id;
  final String organizationId;
  final String branchId;
  final int grade;
  final bool studentChoiceEnabled;
  final bool firstLanguageRequired;
  final bool secondLanguageRequired;
  final bool thirdLanguageEnabled;
  final bool thirdLanguageRequired;
  final Timestamp createdAt;
  final Timestamp updatedAt;
  GetPrincipalSetupGradeLanguageRules.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  grade = nativeFromJson<int>(json['grade']),
  studentChoiceEnabled = nativeFromJson<bool>(json['studentChoiceEnabled']),
  firstLanguageRequired = nativeFromJson<bool>(json['firstLanguageRequired']),
  secondLanguageRequired = nativeFromJson<bool>(json['secondLanguageRequired']),
  thirdLanguageEnabled = nativeFromJson<bool>(json['thirdLanguageEnabled']),
  thirdLanguageRequired = nativeFromJson<bool>(json['thirdLanguageRequired']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  updatedAt = Timestamp.fromJson(json['updatedAt']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupGradeLanguageRules otherTyped = other as GetPrincipalSetupGradeLanguageRules;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    grade == otherTyped.grade && 
    studentChoiceEnabled == otherTyped.studentChoiceEnabled && 
    firstLanguageRequired == otherTyped.firstLanguageRequired && 
    secondLanguageRequired == otherTyped.secondLanguageRequired && 
    thirdLanguageEnabled == otherTyped.thirdLanguageEnabled && 
    thirdLanguageRequired == otherTyped.thirdLanguageRequired && 
    createdAt == otherTyped.createdAt && 
    updatedAt == otherTyped.updatedAt;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, grade.hashCode, studentChoiceEnabled.hashCode, firstLanguageRequired.hashCode, secondLanguageRequired.hashCode, thirdLanguageEnabled.hashCode, thirdLanguageRequired.hashCode, createdAt.hashCode, updatedAt.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['grade'] = nativeToJson<int>(grade);
    json['studentChoiceEnabled'] = nativeToJson<bool>(studentChoiceEnabled);
    json['firstLanguageRequired'] = nativeToJson<bool>(firstLanguageRequired);
    json['secondLanguageRequired'] = nativeToJson<bool>(secondLanguageRequired);
    json['thirdLanguageEnabled'] = nativeToJson<bool>(thirdLanguageEnabled);
    json['thirdLanguageRequired'] = nativeToJson<bool>(thirdLanguageRequired);
    json['createdAt'] = createdAt.toJson();
    json['updatedAt'] = updatedAt.toJson();
    return json;
  }

  GetPrincipalSetupGradeLanguageRules({
    required this.id,
    required this.organizationId,
    required this.branchId,
    required this.grade,
    required this.studentChoiceEnabled,
    required this.firstLanguageRequired,
    required this.secondLanguageRequired,
    required this.thirdLanguageEnabled,
    required this.thirdLanguageRequired,
    required this.createdAt,
    required this.updatedAt,
  });
}

@immutable
class GetPrincipalSetupGradeLanguageRuleOptions {
  final String id;
  final String gradeLanguageRuleId;
  final String languageOptionId;
  final String languageSlot;
  final bool isDefault;
  final GetPrincipalSetupGradeLanguageRuleOptionsGradeLanguageRule gradeLanguageRule;
  final GetPrincipalSetupGradeLanguageRuleOptionsLanguageOption languageOption;
  GetPrincipalSetupGradeLanguageRuleOptions.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  gradeLanguageRuleId = nativeFromJson<String>(json['gradeLanguageRuleId']),
  languageOptionId = nativeFromJson<String>(json['languageOptionId']),
  languageSlot = nativeFromJson<String>(json['languageSlot']),
  isDefault = nativeFromJson<bool>(json['isDefault']),
  gradeLanguageRule = GetPrincipalSetupGradeLanguageRuleOptionsGradeLanguageRule.fromJson(json['gradeLanguageRule']),
  languageOption = GetPrincipalSetupGradeLanguageRuleOptionsLanguageOption.fromJson(json['languageOption']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupGradeLanguageRuleOptions otherTyped = other as GetPrincipalSetupGradeLanguageRuleOptions;
    return id == otherTyped.id && 
    gradeLanguageRuleId == otherTyped.gradeLanguageRuleId && 
    languageOptionId == otherTyped.languageOptionId && 
    languageSlot == otherTyped.languageSlot && 
    isDefault == otherTyped.isDefault && 
    gradeLanguageRule == otherTyped.gradeLanguageRule && 
    languageOption == otherTyped.languageOption;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, gradeLanguageRuleId.hashCode, languageOptionId.hashCode, languageSlot.hashCode, isDefault.hashCode, gradeLanguageRule.hashCode, languageOption.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['gradeLanguageRuleId'] = nativeToJson<String>(gradeLanguageRuleId);
    json['languageOptionId'] = nativeToJson<String>(languageOptionId);
    json['languageSlot'] = nativeToJson<String>(languageSlot);
    json['isDefault'] = nativeToJson<bool>(isDefault);
    json['gradeLanguageRule'] = gradeLanguageRule.toJson();
    json['languageOption'] = languageOption.toJson();
    return json;
  }

  GetPrincipalSetupGradeLanguageRuleOptions({
    required this.id,
    required this.gradeLanguageRuleId,
    required this.languageOptionId,
    required this.languageSlot,
    required this.isDefault,
    required this.gradeLanguageRule,
    required this.languageOption,
  });
}

@immutable
class GetPrincipalSetupGradeLanguageRuleOptionsGradeLanguageRule {
  final String id;
  final int grade;
  GetPrincipalSetupGradeLanguageRuleOptionsGradeLanguageRule.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupGradeLanguageRuleOptionsGradeLanguageRule otherTyped = other as GetPrincipalSetupGradeLanguageRuleOptionsGradeLanguageRule;
    return id == otherTyped.id && 
    grade == otherTyped.grade;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    return json;
  }

  GetPrincipalSetupGradeLanguageRuleOptionsGradeLanguageRule({
    required this.id,
    required this.grade,
  });
}

@immutable
class GetPrincipalSetupGradeLanguageRuleOptionsLanguageOption {
  final String id;
  final String name;
  final String? code;
  GetPrincipalSetupGradeLanguageRuleOptionsLanguageOption.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  code = json['code'] == null ? null : nativeFromJson<String>(json['code']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupGradeLanguageRuleOptionsLanguageOption otherTyped = other as GetPrincipalSetupGradeLanguageRuleOptionsLanguageOption;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    code == otherTyped.code;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, code.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (code != null) {
      json['code'] = nativeToJson<String?>(code);
    }
    return json;
  }

  GetPrincipalSetupGradeLanguageRuleOptionsLanguageOption({
    required this.id,
    required this.name,
    this.code,
  });
}

@immutable
class GetPrincipalSetupStudentLanguageSelections {
  final String id;
  final String studentId;
  final String languageOptionId;
  final String? classSubjectId;
  final String languageSlot;
  final GetPrincipalSetupStudentLanguageSelectionsStudent student;
  final GetPrincipalSetupStudentLanguageSelectionsLanguageOption languageOption;
  final GetPrincipalSetupStudentLanguageSelectionsClassSubject? classSubject;
  GetPrincipalSetupStudentLanguageSelections.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  languageOptionId = nativeFromJson<String>(json['languageOptionId']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  languageSlot = nativeFromJson<String>(json['languageSlot']),
  student = GetPrincipalSetupStudentLanguageSelectionsStudent.fromJson(json['student']),
  languageOption = GetPrincipalSetupStudentLanguageSelectionsLanguageOption.fromJson(json['languageOption']),
  classSubject = json['classSubject'] == null ? null : GetPrincipalSetupStudentLanguageSelectionsClassSubject.fromJson(json['classSubject']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupStudentLanguageSelections otherTyped = other as GetPrincipalSetupStudentLanguageSelections;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    languageOptionId == otherTyped.languageOptionId && 
    classSubjectId == otherTyped.classSubjectId && 
    languageSlot == otherTyped.languageSlot && 
    student == otherTyped.student && 
    languageOption == otherTyped.languageOption && 
    classSubject == otherTyped.classSubject;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, languageOptionId.hashCode, classSubjectId.hashCode, languageSlot.hashCode, student.hashCode, languageOption.hashCode, classSubject.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['studentId'] = nativeToJson<String>(studentId);
    json['languageOptionId'] = nativeToJson<String>(languageOptionId);
    if (classSubjectId != null) {
      json['classSubjectId'] = nativeToJson<String?>(classSubjectId);
    }
    json['languageSlot'] = nativeToJson<String>(languageSlot);
    json['student'] = student.toJson();
    json['languageOption'] = languageOption.toJson();
    if (classSubject != null) {
      json['classSubject'] = classSubject!.toJson();
    }
    return json;
  }

  GetPrincipalSetupStudentLanguageSelections({
    required this.id,
    required this.studentId,
    required this.languageOptionId,
    this.classSubjectId,
    required this.languageSlot,
    required this.student,
    required this.languageOption,
    this.classSubject,
  });
}

@immutable
class GetPrincipalSetupStudentLanguageSelectionsStudent {
  final String id;
  final String name;
  final String classId;
  final GetPrincipalSetupStudentLanguageSelectionsStudentSchoolClass schoolClass;
  GetPrincipalSetupStudentLanguageSelectionsStudent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  classId = nativeFromJson<String>(json['classId']),
  schoolClass = GetPrincipalSetupStudentLanguageSelectionsStudentSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupStudentLanguageSelectionsStudent otherTyped = other as GetPrincipalSetupStudentLanguageSelectionsStudent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    classId == otherTyped.classId && 
    schoolClass == otherTyped.schoolClass;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, classId.hashCode, schoolClass.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['classId'] = nativeToJson<String>(classId);
    json['schoolClass'] = schoolClass.toJson();
    return json;
  }

  GetPrincipalSetupStudentLanguageSelectionsStudent({
    required this.id,
    required this.name,
    required this.classId,
    required this.schoolClass,
  });
}

@immutable
class GetPrincipalSetupStudentLanguageSelectionsStudentSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetPrincipalSetupStudentLanguageSelectionsStudentSchoolClass.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  academicYearId = nativeFromJson<String>(json['academicYearId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupStudentLanguageSelectionsStudentSchoolClass otherTyped = other as GetPrincipalSetupStudentLanguageSelectionsStudentSchoolClass;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    academicYearId == otherTyped.academicYearId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode, academicYearId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    return json;
  }

  GetPrincipalSetupStudentLanguageSelectionsStudentSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetPrincipalSetupStudentLanguageSelectionsLanguageOption {
  final String id;
  final String name;
  final String? code;
  GetPrincipalSetupStudentLanguageSelectionsLanguageOption.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  code = json['code'] == null ? null : nativeFromJson<String>(json['code']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupStudentLanguageSelectionsLanguageOption otherTyped = other as GetPrincipalSetupStudentLanguageSelectionsLanguageOption;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    code == otherTyped.code;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, code.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (code != null) {
      json['code'] = nativeToJson<String?>(code);
    }
    return json;
  }

  GetPrincipalSetupStudentLanguageSelectionsLanguageOption({
    required this.id,
    required this.name,
    this.code,
  });
}

@immutable
class GetPrincipalSetupStudentLanguageSelectionsClassSubject {
  final String id;
  final String subjectName;
  final String? teacherId;
  GetPrincipalSetupStudentLanguageSelectionsClassSubject.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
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

    final GetPrincipalSetupStudentLanguageSelectionsClassSubject otherTyped = other as GetPrincipalSetupStudentLanguageSelectionsClassSubject;
    return id == otherTyped.id && 
    subjectName == otherTyped.subjectName && 
    teacherId == otherTyped.teacherId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, subjectName.hashCode, teacherId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['subjectName'] = nativeToJson<String>(subjectName);
    if (teacherId != null) {
      json['teacherId'] = nativeToJson<String?>(teacherId);
    }
    return json;
  }

  GetPrincipalSetupStudentLanguageSelectionsClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetPrincipalSetupFeeConfigs {
  final String id;
  final String name;
  final double amount;
  final String frequency;
  final bool isActive;
  GetPrincipalSetupFeeConfigs.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  amount = nativeFromJson<double>(json['amount']),
  frequency = nativeFromJson<String>(json['frequency']),
  isActive = nativeFromJson<bool>(json['isActive']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupFeeConfigs otherTyped = other as GetPrincipalSetupFeeConfigs;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    amount == otherTyped.amount && 
    frequency == otherTyped.frequency && 
    isActive == otherTyped.isActive;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, amount.hashCode, frequency.hashCode, isActive.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['amount'] = nativeToJson<double>(amount);
    json['frequency'] = nativeToJson<String>(frequency);
    json['isActive'] = nativeToJson<bool>(isActive);
    return json;
  }

  GetPrincipalSetupFeeConfigs({
    required this.id,
    required this.name,
    required this.amount,
    required this.frequency,
    required this.isActive,
  });
}

@immutable
class GetPrincipalSetupFeeStructures {
  final String id;
  final String name;
  final String? academicYearId;
  final bool isActive;
  GetPrincipalSetupFeeStructures.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  academicYearId = json['academicYearId'] == null ? null : nativeFromJson<String>(json['academicYearId']),
  isActive = nativeFromJson<bool>(json['isActive']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupFeeStructures otherTyped = other as GetPrincipalSetupFeeStructures;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    academicYearId == otherTyped.academicYearId && 
    isActive == otherTyped.isActive;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, academicYearId.hashCode, isActive.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (academicYearId != null) {
      json['academicYearId'] = nativeToJson<String?>(academicYearId);
    }
    json['isActive'] = nativeToJson<bool>(isActive);
    return json;
  }

  GetPrincipalSetupFeeStructures({
    required this.id,
    required this.name,
    this.academicYearId,
    required this.isActive,
  });
}

@immutable
class GetPrincipalSetupBranchFeeSettings {
  final String id;
  final String organizationId;
  final String branchId;
  final bool reminderOnlyMode;
  final bool closeRequiresPaid;
  final Timestamp createdAt;
  final Timestamp updatedAt;
  GetPrincipalSetupBranchFeeSettings.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  reminderOnlyMode = nativeFromJson<bool>(json['reminderOnlyMode']),
  closeRequiresPaid = nativeFromJson<bool>(json['closeRequiresPaid']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  updatedAt = Timestamp.fromJson(json['updatedAt']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupBranchFeeSettings otherTyped = other as GetPrincipalSetupBranchFeeSettings;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    reminderOnlyMode == otherTyped.reminderOnlyMode && 
    closeRequiresPaid == otherTyped.closeRequiresPaid && 
    createdAt == otherTyped.createdAt && 
    updatedAt == otherTyped.updatedAt;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, reminderOnlyMode.hashCode, closeRequiresPaid.hashCode, createdAt.hashCode, updatedAt.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['reminderOnlyMode'] = nativeToJson<bool>(reminderOnlyMode);
    json['closeRequiresPaid'] = nativeToJson<bool>(closeRequiresPaid);
    json['createdAt'] = createdAt.toJson();
    json['updatedAt'] = updatedAt.toJson();
    return json;
  }

  GetPrincipalSetupBranchFeeSettings({
    required this.id,
    required this.organizationId,
    required this.branchId,
    required this.reminderOnlyMode,
    required this.closeRequiresPaid,
    required this.createdAt,
    required this.updatedAt,
  });
}

@immutable
class GetPrincipalSetupHolidays {
  final String id;
  final String title;
  final DateTime date;
  final String? description;
  GetPrincipalSetupHolidays.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  title = nativeFromJson<String>(json['title']),
  date = nativeFromJson<DateTime>(json['date']),
  description = json['description'] == null ? null : nativeFromJson<String>(json['description']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupHolidays otherTyped = other as GetPrincipalSetupHolidays;
    return id == otherTyped.id && 
    title == otherTyped.title && 
    date == otherTyped.date && 
    description == otherTyped.description;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, title.hashCode, date.hashCode, description.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['title'] = nativeToJson<String>(title);
    json['date'] = nativeToJson<DateTime>(date);
    if (description != null) {
      json['description'] = nativeToJson<String?>(description);
    }
    return json;
  }

  GetPrincipalSetupHolidays({
    required this.id,
    required this.title,
    required this.date,
    this.description,
  });
}

@immutable
class GetPrincipalSetupEvents {
  final String id;
  final String title;
  final String? description;
  final DateTime eventDate;
  GetPrincipalSetupEvents.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  title = nativeFromJson<String>(json['title']),
  description = json['description'] == null ? null : nativeFromJson<String>(json['description']),
  eventDate = nativeFromJson<DateTime>(json['eventDate']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupEvents otherTyped = other as GetPrincipalSetupEvents;
    return id == otherTyped.id && 
    title == otherTyped.title && 
    description == otherTyped.description && 
    eventDate == otherTyped.eventDate;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, title.hashCode, description.hashCode, eventDate.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['title'] = nativeToJson<String>(title);
    if (description != null) {
      json['description'] = nativeToJson<String?>(description);
    }
    json['eventDate'] = nativeToJson<DateTime>(eventDate);
    return json;
  }

  GetPrincipalSetupEvents({
    required this.id,
    required this.title,
    this.description,
    required this.eventDate,
  });
}

@immutable
class GetPrincipalSetupData {
  final List<GetPrincipalSetupAcademicYears> academicYears;
  final List<GetPrincipalSetupClasses> classes;
  final List<GetPrincipalSetupSubjects> subjects;
  final List<GetPrincipalSetupSchoolSyllabusConfigs> schoolSyllabusConfigs;
  final List<GetPrincipalSetupClassSubjects> classSubjects;
  final List<GetPrincipalSetupTeacherSubjectAssignments> teacherSubjectAssignments;
  final List<GetPrincipalSetupTeacherClassAssignments> teacherClassAssignments;
  final List<GetPrincipalSetupTeacherSubjects> teacherSubjects;
  final List<GetPrincipalSetupLanguageOptions> languageOptions;
  final List<GetPrincipalSetupGradeLanguageRules> gradeLanguageRules;
  final List<GetPrincipalSetupGradeLanguageRuleOptions> gradeLanguageRuleOptions;
  final List<GetPrincipalSetupStudentLanguageSelections> studentLanguageSelections;
  final List<GetPrincipalSetupFeeConfigs> feeConfigs;
  final List<GetPrincipalSetupFeeStructures> feeStructures;
  final List<GetPrincipalSetupBranchFeeSettings> branchFeeSettings;
  final List<GetPrincipalSetupHolidays> holidays;
  final List<GetPrincipalSetupEvents> events;
  GetPrincipalSetupData.fromJson(dynamic json):
  
  academicYears = (json['academicYears'] as List<dynamic>)
        .map((e) => GetPrincipalSetupAcademicYears.fromJson(e))
        .toList(),
  classes = (json['classes'] as List<dynamic>)
        .map((e) => GetPrincipalSetupClasses.fromJson(e))
        .toList(),
  subjects = (json['subjects'] as List<dynamic>)
        .map((e) => GetPrincipalSetupSubjects.fromJson(e))
        .toList(),
  schoolSyllabusConfigs = (json['schoolSyllabusConfigs'] as List<dynamic>)
        .map((e) => GetPrincipalSetupSchoolSyllabusConfigs.fromJson(e))
        .toList(),
  classSubjects = (json['classSubjects'] as List<dynamic>)
        .map((e) => GetPrincipalSetupClassSubjects.fromJson(e))
        .toList(),
  teacherSubjectAssignments = (json['teacherSubjectAssignments'] as List<dynamic>)
        .map((e) => GetPrincipalSetupTeacherSubjectAssignments.fromJson(e))
        .toList(),
  teacherClassAssignments = (json['teacherClassAssignments'] as List<dynamic>)
        .map((e) => GetPrincipalSetupTeacherClassAssignments.fromJson(e))
        .toList(),
  teacherSubjects = (json['teacherSubjects'] as List<dynamic>)
        .map((e) => GetPrincipalSetupTeacherSubjects.fromJson(e))
        .toList(),
  languageOptions = (json['languageOptions'] as List<dynamic>)
        .map((e) => GetPrincipalSetupLanguageOptions.fromJson(e))
        .toList(),
  gradeLanguageRules = (json['gradeLanguageRules'] as List<dynamic>)
        .map((e) => GetPrincipalSetupGradeLanguageRules.fromJson(e))
        .toList(),
  gradeLanguageRuleOptions = (json['gradeLanguageRuleOptions'] as List<dynamic>)
        .map((e) => GetPrincipalSetupGradeLanguageRuleOptions.fromJson(e))
        .toList(),
  studentLanguageSelections = (json['studentLanguageSelections'] as List<dynamic>)
        .map((e) => GetPrincipalSetupStudentLanguageSelections.fromJson(e))
        .toList(),
  feeConfigs = (json['feeConfigs'] as List<dynamic>)
        .map((e) => GetPrincipalSetupFeeConfigs.fromJson(e))
        .toList(),
  feeStructures = (json['feeStructures'] as List<dynamic>)
        .map((e) => GetPrincipalSetupFeeStructures.fromJson(e))
        .toList(),
  branchFeeSettings = (json['branchFeeSettings'] as List<dynamic>)
        .map((e) => GetPrincipalSetupBranchFeeSettings.fromJson(e))
        .toList(),
  holidays = (json['holidays'] as List<dynamic>)
        .map((e) => GetPrincipalSetupHolidays.fromJson(e))
        .toList(),
  events = (json['events'] as List<dynamic>)
        .map((e) => GetPrincipalSetupEvents.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupData otherTyped = other as GetPrincipalSetupData;
    return academicYears == otherTyped.academicYears && 
    classes == otherTyped.classes && 
    subjects == otherTyped.subjects && 
    schoolSyllabusConfigs == otherTyped.schoolSyllabusConfigs && 
    classSubjects == otherTyped.classSubjects && 
    teacherSubjectAssignments == otherTyped.teacherSubjectAssignments && 
    teacherClassAssignments == otherTyped.teacherClassAssignments && 
    teacherSubjects == otherTyped.teacherSubjects && 
    languageOptions == otherTyped.languageOptions && 
    gradeLanguageRules == otherTyped.gradeLanguageRules && 
    gradeLanguageRuleOptions == otherTyped.gradeLanguageRuleOptions && 
    studentLanguageSelections == otherTyped.studentLanguageSelections && 
    feeConfigs == otherTyped.feeConfigs && 
    feeStructures == otherTyped.feeStructures && 
    branchFeeSettings == otherTyped.branchFeeSettings && 
    holidays == otherTyped.holidays && 
    events == otherTyped.events;
    
  }
  @override
  int get hashCode => Object.hashAll([academicYears.hashCode, classes.hashCode, subjects.hashCode, schoolSyllabusConfigs.hashCode, classSubjects.hashCode, teacherSubjectAssignments.hashCode, teacherClassAssignments.hashCode, teacherSubjects.hashCode, languageOptions.hashCode, gradeLanguageRules.hashCode, gradeLanguageRuleOptions.hashCode, studentLanguageSelections.hashCode, feeConfigs.hashCode, feeStructures.hashCode, branchFeeSettings.hashCode, holidays.hashCode, events.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['academicYears'] = academicYears.map((e) => e.toJson()).toList();
    json['classes'] = classes.map((e) => e.toJson()).toList();
    json['subjects'] = subjects.map((e) => e.toJson()).toList();
    json['schoolSyllabusConfigs'] = schoolSyllabusConfigs.map((e) => e.toJson()).toList();
    json['classSubjects'] = classSubjects.map((e) => e.toJson()).toList();
    json['teacherSubjectAssignments'] = teacherSubjectAssignments.map((e) => e.toJson()).toList();
    json['teacherClassAssignments'] = teacherClassAssignments.map((e) => e.toJson()).toList();
    json['teacherSubjects'] = teacherSubjects.map((e) => e.toJson()).toList();
    json['languageOptions'] = languageOptions.map((e) => e.toJson()).toList();
    json['gradeLanguageRules'] = gradeLanguageRules.map((e) => e.toJson()).toList();
    json['gradeLanguageRuleOptions'] = gradeLanguageRuleOptions.map((e) => e.toJson()).toList();
    json['studentLanguageSelections'] = studentLanguageSelections.map((e) => e.toJson()).toList();
    json['feeConfigs'] = feeConfigs.map((e) => e.toJson()).toList();
    json['feeStructures'] = feeStructures.map((e) => e.toJson()).toList();
    json['branchFeeSettings'] = branchFeeSettings.map((e) => e.toJson()).toList();
    json['holidays'] = holidays.map((e) => e.toJson()).toList();
    json['events'] = events.map((e) => e.toJson()).toList();
    return json;
  }

  GetPrincipalSetupData({
    required this.academicYears,
    required this.classes,
    required this.subjects,
    required this.schoolSyllabusConfigs,
    required this.classSubjects,
    required this.teacherSubjectAssignments,
    required this.teacherClassAssignments,
    required this.teacherSubjects,
    required this.languageOptions,
    required this.gradeLanguageRules,
    required this.gradeLanguageRuleOptions,
    required this.studentLanguageSelections,
    required this.feeConfigs,
    required this.feeStructures,
    required this.branchFeeSettings,
    required this.holidays,
    required this.events,
  });
}

@immutable
class GetPrincipalSetupVariables {
  final String branchId;
  late final Optional<int>limit;
  late final Optional<int>offset;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetPrincipalSetupVariables.fromJson(Map<String, dynamic> json):
  
  branchId = nativeFromJson<String>(json['branchId']) {
  
  
  
    limit = Optional.optional(nativeFromJson, nativeToJson);
    limit.value = json['limit'] == null ? null : nativeFromJson<int>(json['limit']);
  
  
    offset = Optional.optional(nativeFromJson, nativeToJson);
    offset.value = json['offset'] == null ? null : nativeFromJson<int>(json['offset']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPrincipalSetupVariables otherTyped = other as GetPrincipalSetupVariables;
    return branchId == otherTyped.branchId && 
    limit == otherTyped.limit && 
    offset == otherTyped.offset;
    
  }
  @override
  int get hashCode => Object.hashAll([branchId.hashCode, limit.hashCode, offset.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branchId'] = nativeToJson<String>(branchId);
    if(limit.state == OptionalState.set) {
      json['limit'] = limit.toJson();
    }
    if(offset.state == OptionalState.set) {
      json['offset'] = offset.toJson();
    }
    return json;
  }

  GetPrincipalSetupVariables({
    required this.branchId,
    required this.limit,
    required this.offset,
  });
}

