part of 'schoolerp.dart';

class GetSyllabusConfigurationVariablesBuilder {
  String branchId;
  String academicYearId;

  final FirebaseDataConnect _dataConnect;
  GetSyllabusConfigurationVariablesBuilder(this._dataConnect, {required  this.branchId,required  this.academicYearId,});
  Deserializer<GetSyllabusConfigurationData> dataDeserializer = (dynamic json)  => GetSyllabusConfigurationData.fromJson(jsonDecode(json));
  Serializer<GetSyllabusConfigurationVariables> varsSerializer = (GetSyllabusConfigurationVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetSyllabusConfigurationData, GetSyllabusConfigurationVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetSyllabusConfigurationData, GetSyllabusConfigurationVariables> ref() {
    GetSyllabusConfigurationVariables vars= GetSyllabusConfigurationVariables(branchId: branchId,academicYearId: academicYearId,);
    return _dataConnect.query("GetSyllabusConfiguration", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetSyllabusConfigurationSyllabusBoards {
  final String id;
  final String name;
  final String? description;
  final bool isActive;
  GetSyllabusConfigurationSyllabusBoards.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  description = json['description'] == null ? null : nativeFromJson<String>(json['description']),
  isActive = nativeFromJson<bool>(json['isActive']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSyllabusConfigurationSyllabusBoards otherTyped = other as GetSyllabusConfigurationSyllabusBoards;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    description == otherTyped.description && 
    isActive == otherTyped.isActive;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, description.hashCode, isActive.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (description != null) {
      json['description'] = nativeToJson<String?>(description);
    }
    json['isActive'] = nativeToJson<bool>(isActive);
    return json;
  }

  GetSyllabusConfigurationSyllabusBoards({
    required this.id,
    required this.name,
    this.description,
    required this.isActive,
  });
}

@immutable
class GetSyllabusConfigurationSchoolSyllabusConfigs {
  final String id;
  final String organizationId;
  final String branchId;
  final String syllabusId;
  final String academicYearId;
  final GetSyllabusConfigurationSchoolSyllabusConfigsSyllabus syllabus;
  GetSyllabusConfigurationSchoolSyllabusConfigs.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  syllabusId = nativeFromJson<String>(json['syllabusId']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  syllabus = GetSyllabusConfigurationSchoolSyllabusConfigsSyllabus.fromJson(json['syllabus']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSyllabusConfigurationSchoolSyllabusConfigs otherTyped = other as GetSyllabusConfigurationSchoolSyllabusConfigs;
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

  GetSyllabusConfigurationSchoolSyllabusConfigs({
    required this.id,
    required this.organizationId,
    required this.branchId,
    required this.syllabusId,
    required this.academicYearId,
    required this.syllabus,
  });
}

@immutable
class GetSyllabusConfigurationSchoolSyllabusConfigsSyllabus {
  final String id;
  final String name;
  final String? description;
  GetSyllabusConfigurationSchoolSyllabusConfigsSyllabus.fromJson(dynamic json):
  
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

    final GetSyllabusConfigurationSchoolSyllabusConfigsSyllabus otherTyped = other as GetSyllabusConfigurationSchoolSyllabusConfigsSyllabus;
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

  GetSyllabusConfigurationSchoolSyllabusConfigsSyllabus({
    required this.id,
    required this.name,
    this.description,
  });
}

@immutable
class GetSyllabusConfigurationClasses {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  final String? classTeacherId;
  final GetSyllabusConfigurationClassesClassTeacher? classTeacher;
  GetSyllabusConfigurationClasses.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  classTeacherId = json['classTeacherId'] == null ? null : nativeFromJson<String>(json['classTeacherId']),
  classTeacher = json['classTeacher'] == null ? null : GetSyllabusConfigurationClassesClassTeacher.fromJson(json['classTeacher']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSyllabusConfigurationClasses otherTyped = other as GetSyllabusConfigurationClasses;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    academicYearId == otherTyped.academicYearId && 
    classTeacherId == otherTyped.classTeacherId && 
    classTeacher == otherTyped.classTeacher;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode, academicYearId.hashCode, classTeacherId.hashCode, classTeacher.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    if (classTeacherId != null) {
      json['classTeacherId'] = nativeToJson<String?>(classTeacherId);
    }
    if (classTeacher != null) {
      json['classTeacher'] = classTeacher!.toJson();
    }
    return json;
  }

  GetSyllabusConfigurationClasses({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
    this.classTeacherId,
    this.classTeacher,
  });
}

@immutable
class GetSyllabusConfigurationClassesClassTeacher {
  final String id;
  final String name;
  final String role;
  GetSyllabusConfigurationClassesClassTeacher.fromJson(dynamic json):
  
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

    final GetSyllabusConfigurationClassesClassTeacher otherTyped = other as GetSyllabusConfigurationClassesClassTeacher;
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

  GetSyllabusConfigurationClassesClassTeacher({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetSyllabusConfigurationClassSubjects {
  final String id;
  final String classId;
  final String subjectName;
  final String? teacherId;
  final bool isActive;
  final GetSyllabusConfigurationClassSubjectsSchoolClass schoolClass;
  final GetSyllabusConfigurationClassSubjectsTeacher? teacher;
  GetSyllabusConfigurationClassSubjects.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  classId = nativeFromJson<String>(json['classId']),
  subjectName = nativeFromJson<String>(json['subjectName']),
  teacherId = json['teacherId'] == null ? null : nativeFromJson<String>(json['teacherId']),
  isActive = nativeFromJson<bool>(json['isActive']),
  schoolClass = GetSyllabusConfigurationClassSubjectsSchoolClass.fromJson(json['schoolClass']),
  teacher = json['teacher'] == null ? null : GetSyllabusConfigurationClassSubjectsTeacher.fromJson(json['teacher']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSyllabusConfigurationClassSubjects otherTyped = other as GetSyllabusConfigurationClassSubjects;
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

  GetSyllabusConfigurationClassSubjects({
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
class GetSyllabusConfigurationClassSubjectsSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetSyllabusConfigurationClassSubjectsSchoolClass.fromJson(dynamic json):
  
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

    final GetSyllabusConfigurationClassSubjectsSchoolClass otherTyped = other as GetSyllabusConfigurationClassSubjectsSchoolClass;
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

  GetSyllabusConfigurationClassSubjectsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetSyllabusConfigurationClassSubjectsTeacher {
  final String id;
  final String name;
  final String role;
  GetSyllabusConfigurationClassSubjectsTeacher.fromJson(dynamic json):
  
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

    final GetSyllabusConfigurationClassSubjectsTeacher otherTyped = other as GetSyllabusConfigurationClassSubjectsTeacher;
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

  GetSyllabusConfigurationClassSubjectsTeacher({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetSyllabusConfigurationTeacherSubjects {
  final String id;
  final String teacherId;
  final String classId;
  final String? classSubjectId;
  final String subjectName;
  final GetSyllabusConfigurationTeacherSubjectsTeacher teacher;
  final GetSyllabusConfigurationTeacherSubjectsClassSubject? classSubject;
  final GetSyllabusConfigurationTeacherSubjectsSchoolClass schoolClass;
  GetSyllabusConfigurationTeacherSubjects.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  teacherId = nativeFromJson<String>(json['teacherId']),
  classId = nativeFromJson<String>(json['classId']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  subjectName = nativeFromJson<String>(json['subjectName']),
  teacher = GetSyllabusConfigurationTeacherSubjectsTeacher.fromJson(json['teacher']),
  classSubject = json['classSubject'] == null ? null : GetSyllabusConfigurationTeacherSubjectsClassSubject.fromJson(json['classSubject']),
  schoolClass = GetSyllabusConfigurationTeacherSubjectsSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSyllabusConfigurationTeacherSubjects otherTyped = other as GetSyllabusConfigurationTeacherSubjects;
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

  GetSyllabusConfigurationTeacherSubjects({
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
class GetSyllabusConfigurationTeacherSubjectsTeacher {
  final String id;
  final String name;
  final String role;
  GetSyllabusConfigurationTeacherSubjectsTeacher.fromJson(dynamic json):
  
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

    final GetSyllabusConfigurationTeacherSubjectsTeacher otherTyped = other as GetSyllabusConfigurationTeacherSubjectsTeacher;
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

  GetSyllabusConfigurationTeacherSubjectsTeacher({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetSyllabusConfigurationTeacherSubjectsClassSubject {
  final String id;
  final String subjectName;
  final String? teacherId;
  GetSyllabusConfigurationTeacherSubjectsClassSubject.fromJson(dynamic json):
  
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

    final GetSyllabusConfigurationTeacherSubjectsClassSubject otherTyped = other as GetSyllabusConfigurationTeacherSubjectsClassSubject;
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

  GetSyllabusConfigurationTeacherSubjectsClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetSyllabusConfigurationTeacherSubjectsSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetSyllabusConfigurationTeacherSubjectsSchoolClass.fromJson(dynamic json):
  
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

    final GetSyllabusConfigurationTeacherSubjectsSchoolClass otherTyped = other as GetSyllabusConfigurationTeacherSubjectsSchoolClass;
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

  GetSyllabusConfigurationTeacherSubjectsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetSyllabusConfigurationData {
  final List<GetSyllabusConfigurationSyllabusBoards> syllabusBoards;
  final List<GetSyllabusConfigurationSchoolSyllabusConfigs> schoolSyllabusConfigs;
  final List<GetSyllabusConfigurationClasses> classes;
  final List<GetSyllabusConfigurationClassSubjects> classSubjects;
  final List<GetSyllabusConfigurationTeacherSubjects> teacherSubjects;
  GetSyllabusConfigurationData.fromJson(dynamic json):
  
  syllabusBoards = (json['syllabusBoards'] as List<dynamic>)
        .map((e) => GetSyllabusConfigurationSyllabusBoards.fromJson(e))
        .toList(),
  schoolSyllabusConfigs = (json['schoolSyllabusConfigs'] as List<dynamic>)
        .map((e) => GetSyllabusConfigurationSchoolSyllabusConfigs.fromJson(e))
        .toList(),
  classes = (json['classes'] as List<dynamic>)
        .map((e) => GetSyllabusConfigurationClasses.fromJson(e))
        .toList(),
  classSubjects = (json['classSubjects'] as List<dynamic>)
        .map((e) => GetSyllabusConfigurationClassSubjects.fromJson(e))
        .toList(),
  teacherSubjects = (json['teacherSubjects'] as List<dynamic>)
        .map((e) => GetSyllabusConfigurationTeacherSubjects.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSyllabusConfigurationData otherTyped = other as GetSyllabusConfigurationData;
    return syllabusBoards == otherTyped.syllabusBoards && 
    schoolSyllabusConfigs == otherTyped.schoolSyllabusConfigs && 
    classes == otherTyped.classes && 
    classSubjects == otherTyped.classSubjects && 
    teacherSubjects == otherTyped.teacherSubjects;
    
  }
  @override
  int get hashCode => Object.hashAll([syllabusBoards.hashCode, schoolSyllabusConfigs.hashCode, classes.hashCode, classSubjects.hashCode, teacherSubjects.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['syllabusBoards'] = syllabusBoards.map((e) => e.toJson()).toList();
    json['schoolSyllabusConfigs'] = schoolSyllabusConfigs.map((e) => e.toJson()).toList();
    json['classes'] = classes.map((e) => e.toJson()).toList();
    json['classSubjects'] = classSubjects.map((e) => e.toJson()).toList();
    json['teacherSubjects'] = teacherSubjects.map((e) => e.toJson()).toList();
    return json;
  }

  GetSyllabusConfigurationData({
    required this.syllabusBoards,
    required this.schoolSyllabusConfigs,
    required this.classes,
    required this.classSubjects,
    required this.teacherSubjects,
  });
}

@immutable
class GetSyllabusConfigurationVariables {
  final String branchId;
  final String academicYearId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetSyllabusConfigurationVariables.fromJson(Map<String, dynamic> json):
  
  branchId = nativeFromJson<String>(json['branchId']),
  academicYearId = nativeFromJson<String>(json['academicYearId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSyllabusConfigurationVariables otherTyped = other as GetSyllabusConfigurationVariables;
    return branchId == otherTyped.branchId && 
    academicYearId == otherTyped.academicYearId;
    
  }
  @override
  int get hashCode => Object.hashAll([branchId.hashCode, academicYearId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branchId'] = nativeToJson<String>(branchId);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    return json;
  }

  GetSyllabusConfigurationVariables({
    required this.branchId,
    required this.academicYearId,
  });
}

