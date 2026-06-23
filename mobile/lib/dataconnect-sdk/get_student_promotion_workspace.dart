part of 'schoolerp.dart';

class GetStudentPromotionWorkspaceVariablesBuilder {
  String branchId;
  String sourceAcademicYearId;
  Optional<int> _limit = Optional.optional(nativeFromJson, nativeToJson);
  Optional<int> _offset = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  GetStudentPromotionWorkspaceVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetStudentPromotionWorkspaceVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  GetStudentPromotionWorkspaceVariablesBuilder(this._dataConnect, {required  this.branchId,required  this.sourceAcademicYearId,});
  Deserializer<GetStudentPromotionWorkspaceData> dataDeserializer = (dynamic json)  => GetStudentPromotionWorkspaceData.fromJson(jsonDecode(json));
  Serializer<GetStudentPromotionWorkspaceVariables> varsSerializer = (GetStudentPromotionWorkspaceVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetStudentPromotionWorkspaceData, GetStudentPromotionWorkspaceVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetStudentPromotionWorkspaceData, GetStudentPromotionWorkspaceVariables> ref() {
    GetStudentPromotionWorkspaceVariables vars= GetStudentPromotionWorkspaceVariables(branchId: branchId,sourceAcademicYearId: sourceAcademicYearId,limit: _limit,offset: _offset,);
    return _dataConnect.query("GetStudentPromotionWorkspace", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetStudentPromotionWorkspaceAcademicYears {
  final String id;
  final String name;
  final DateTime startDate;
  final DateTime endDate;
  final bool isActive;
  GetStudentPromotionWorkspaceAcademicYears.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  startDate = nativeFromJson<DateTime>(json['startDate']),
  endDate = nativeFromJson<DateTime>(json['endDate']),
  isActive = nativeFromJson<bool>(json['isActive']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentPromotionWorkspaceAcademicYears otherTyped = other as GetStudentPromotionWorkspaceAcademicYears;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    startDate == otherTyped.startDate && 
    endDate == otherTyped.endDate && 
    isActive == otherTyped.isActive;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, startDate.hashCode, endDate.hashCode, isActive.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['startDate'] = nativeToJson<DateTime>(startDate);
    json['endDate'] = nativeToJson<DateTime>(endDate);
    json['isActive'] = nativeToJson<bool>(isActive);
    return json;
  }

  GetStudentPromotionWorkspaceAcademicYears({
    required this.id,
    required this.name,
    required this.startDate,
    required this.endDate,
    required this.isActive,
  });
}

@immutable
class GetStudentPromotionWorkspaceClasses {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  final String? classTeacherId;
  final GetStudentPromotionWorkspaceClassesClassTeacher? classTeacher;
  GetStudentPromotionWorkspaceClasses.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  classTeacherId = json['classTeacherId'] == null ? null : nativeFromJson<String>(json['classTeacherId']),
  classTeacher = json['classTeacher'] == null ? null : GetStudentPromotionWorkspaceClassesClassTeacher.fromJson(json['classTeacher']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentPromotionWorkspaceClasses otherTyped = other as GetStudentPromotionWorkspaceClasses;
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

  GetStudentPromotionWorkspaceClasses({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
    this.classTeacherId,
    this.classTeacher,
  });
}

@immutable
class GetStudentPromotionWorkspaceClassesClassTeacher {
  final String id;
  final String name;
  GetStudentPromotionWorkspaceClassesClassTeacher.fromJson(dynamic json):
  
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

    final GetStudentPromotionWorkspaceClassesClassTeacher otherTyped = other as GetStudentPromotionWorkspaceClassesClassTeacher;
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

  GetStudentPromotionWorkspaceClassesClassTeacher({
    required this.id,
    required this.name,
  });
}

@immutable
class GetStudentPromotionWorkspaceStudents {
  final String id;
  final String name;
  final DateTime? dob;
  final String status;
  final String classId;
  final String? parentId;
  final GetStudentPromotionWorkspaceStudentsSchoolClass schoolClass;
  final GetStudentPromotionWorkspaceStudentsParent? parent;
  GetStudentPromotionWorkspaceStudents.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  dob = json['dob'] == null ? null : nativeFromJson<DateTime>(json['dob']),
  status = nativeFromJson<String>(json['status']),
  classId = nativeFromJson<String>(json['classId']),
  parentId = json['parentId'] == null ? null : nativeFromJson<String>(json['parentId']),
  schoolClass = GetStudentPromotionWorkspaceStudentsSchoolClass.fromJson(json['schoolClass']),
  parent = json['parent'] == null ? null : GetStudentPromotionWorkspaceStudentsParent.fromJson(json['parent']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentPromotionWorkspaceStudents otherTyped = other as GetStudentPromotionWorkspaceStudents;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    dob == otherTyped.dob && 
    status == otherTyped.status && 
    classId == otherTyped.classId && 
    parentId == otherTyped.parentId && 
    schoolClass == otherTyped.schoolClass && 
    parent == otherTyped.parent;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, dob.hashCode, status.hashCode, classId.hashCode, parentId.hashCode, schoolClass.hashCode, parent.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (dob != null) {
      json['dob'] = nativeToJson<DateTime?>(dob);
    }
    json['status'] = nativeToJson<String>(status);
    json['classId'] = nativeToJson<String>(classId);
    if (parentId != null) {
      json['parentId'] = nativeToJson<String?>(parentId);
    }
    json['schoolClass'] = schoolClass.toJson();
    if (parent != null) {
      json['parent'] = parent!.toJson();
    }
    return json;
  }

  GetStudentPromotionWorkspaceStudents({
    required this.id,
    required this.name,
    this.dob,
    required this.status,
    required this.classId,
    this.parentId,
    required this.schoolClass,
    this.parent,
  });
}

@immutable
class GetStudentPromotionWorkspaceStudentsSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetStudentPromotionWorkspaceStudentsSchoolClass.fromJson(dynamic json):
  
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

    final GetStudentPromotionWorkspaceStudentsSchoolClass otherTyped = other as GetStudentPromotionWorkspaceStudentsSchoolClass;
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

  GetStudentPromotionWorkspaceStudentsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetStudentPromotionWorkspaceStudentsParent {
  final String id;
  final String name;
  final String email;
  final String? phone;
  final String role;
  GetStudentPromotionWorkspaceStudentsParent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  email = nativeFromJson<String>(json['email']),
  phone = json['phone'] == null ? null : nativeFromJson<String>(json['phone']),
  role = nativeFromJson<String>(json['role']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentPromotionWorkspaceStudentsParent otherTyped = other as GetStudentPromotionWorkspaceStudentsParent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    email == otherTyped.email && 
    phone == otherTyped.phone && 
    role == otherTyped.role;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, email.hashCode, phone.hashCode, role.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['email'] = nativeToJson<String>(email);
    if (phone != null) {
      json['phone'] = nativeToJson<String?>(phone);
    }
    json['role'] = nativeToJson<String>(role);
    return json;
  }

  GetStudentPromotionWorkspaceStudentsParent({
    required this.id,
    required this.name,
    required this.email,
    this.phone,
    required this.role,
  });
}

@immutable
class GetStudentPromotionWorkspaceStudentAcademicRecords {
  final String id;
  final String studentId;
  final String academicYearId;
  final String? fromClassId;
  final String? classId;
  final String action;
  final String status;
  final DateTime actionDate;
  final String? notes;
  final GetStudentPromotionWorkspaceStudentAcademicRecordsStudent student;
  final GetStudentPromotionWorkspaceStudentAcademicRecordsAcademicYear academicYear;
  final GetStudentPromotionWorkspaceStudentAcademicRecordsSchoolClass? schoolClass;
  final GetStudentPromotionWorkspaceStudentAcademicRecordsPreviousClass? previousClass;
  final GetStudentPromotionWorkspaceStudentAcademicRecordsCreator creator;
  GetStudentPromotionWorkspaceStudentAcademicRecords.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  fromClassId = json['fromClassId'] == null ? null : nativeFromJson<String>(json['fromClassId']),
  classId = json['classId'] == null ? null : nativeFromJson<String>(json['classId']),
  action = nativeFromJson<String>(json['action']),
  status = nativeFromJson<String>(json['status']),
  actionDate = nativeFromJson<DateTime>(json['actionDate']),
  notes = json['notes'] == null ? null : nativeFromJson<String>(json['notes']),
  student = GetStudentPromotionWorkspaceStudentAcademicRecordsStudent.fromJson(json['student']),
  academicYear = GetStudentPromotionWorkspaceStudentAcademicRecordsAcademicYear.fromJson(json['academicYear']),
  schoolClass = json['schoolClass'] == null ? null : GetStudentPromotionWorkspaceStudentAcademicRecordsSchoolClass.fromJson(json['schoolClass']),
  previousClass = json['previousClass'] == null ? null : GetStudentPromotionWorkspaceStudentAcademicRecordsPreviousClass.fromJson(json['previousClass']),
  creator = GetStudentPromotionWorkspaceStudentAcademicRecordsCreator.fromJson(json['creator']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentPromotionWorkspaceStudentAcademicRecords otherTyped = other as GetStudentPromotionWorkspaceStudentAcademicRecords;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    academicYearId == otherTyped.academicYearId && 
    fromClassId == otherTyped.fromClassId && 
    classId == otherTyped.classId && 
    action == otherTyped.action && 
    status == otherTyped.status && 
    actionDate == otherTyped.actionDate && 
    notes == otherTyped.notes && 
    student == otherTyped.student && 
    academicYear == otherTyped.academicYear && 
    schoolClass == otherTyped.schoolClass && 
    previousClass == otherTyped.previousClass && 
    creator == otherTyped.creator;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, academicYearId.hashCode, fromClassId.hashCode, classId.hashCode, action.hashCode, status.hashCode, actionDate.hashCode, notes.hashCode, student.hashCode, academicYear.hashCode, schoolClass.hashCode, previousClass.hashCode, creator.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['studentId'] = nativeToJson<String>(studentId);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    if (fromClassId != null) {
      json['fromClassId'] = nativeToJson<String?>(fromClassId);
    }
    if (classId != null) {
      json['classId'] = nativeToJson<String?>(classId);
    }
    json['action'] = nativeToJson<String>(action);
    json['status'] = nativeToJson<String>(status);
    json['actionDate'] = nativeToJson<DateTime>(actionDate);
    if (notes != null) {
      json['notes'] = nativeToJson<String?>(notes);
    }
    json['student'] = student.toJson();
    json['academicYear'] = academicYear.toJson();
    if (schoolClass != null) {
      json['schoolClass'] = schoolClass!.toJson();
    }
    if (previousClass != null) {
      json['previousClass'] = previousClass!.toJson();
    }
    json['creator'] = creator.toJson();
    return json;
  }

  GetStudentPromotionWorkspaceStudentAcademicRecords({
    required this.id,
    required this.studentId,
    required this.academicYearId,
    this.fromClassId,
    this.classId,
    required this.action,
    required this.status,
    required this.actionDate,
    this.notes,
    required this.student,
    required this.academicYear,
    this.schoolClass,
    this.previousClass,
    required this.creator,
  });
}

@immutable
class GetStudentPromotionWorkspaceStudentAcademicRecordsStudent {
  final String id;
  final String name;
  GetStudentPromotionWorkspaceStudentAcademicRecordsStudent.fromJson(dynamic json):
  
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

    final GetStudentPromotionWorkspaceStudentAcademicRecordsStudent otherTyped = other as GetStudentPromotionWorkspaceStudentAcademicRecordsStudent;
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

  GetStudentPromotionWorkspaceStudentAcademicRecordsStudent({
    required this.id,
    required this.name,
  });
}

@immutable
class GetStudentPromotionWorkspaceStudentAcademicRecordsAcademicYear {
  final String id;
  final String name;
  GetStudentPromotionWorkspaceStudentAcademicRecordsAcademicYear.fromJson(dynamic json):
  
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

    final GetStudentPromotionWorkspaceStudentAcademicRecordsAcademicYear otherTyped = other as GetStudentPromotionWorkspaceStudentAcademicRecordsAcademicYear;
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

  GetStudentPromotionWorkspaceStudentAcademicRecordsAcademicYear({
    required this.id,
    required this.name,
  });
}

@immutable
class GetStudentPromotionWorkspaceStudentAcademicRecordsSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetStudentPromotionWorkspaceStudentAcademicRecordsSchoolClass.fromJson(dynamic json):
  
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

    final GetStudentPromotionWorkspaceStudentAcademicRecordsSchoolClass otherTyped = other as GetStudentPromotionWorkspaceStudentAcademicRecordsSchoolClass;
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

  GetStudentPromotionWorkspaceStudentAcademicRecordsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetStudentPromotionWorkspaceStudentAcademicRecordsPreviousClass {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetStudentPromotionWorkspaceStudentAcademicRecordsPreviousClass.fromJson(dynamic json):
  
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

    final GetStudentPromotionWorkspaceStudentAcademicRecordsPreviousClass otherTyped = other as GetStudentPromotionWorkspaceStudentAcademicRecordsPreviousClass;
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

  GetStudentPromotionWorkspaceStudentAcademicRecordsPreviousClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetStudentPromotionWorkspaceStudentAcademicRecordsCreator {
  final String id;
  final String name;
  GetStudentPromotionWorkspaceStudentAcademicRecordsCreator.fromJson(dynamic json):
  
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

    final GetStudentPromotionWorkspaceStudentAcademicRecordsCreator otherTyped = other as GetStudentPromotionWorkspaceStudentAcademicRecordsCreator;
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

  GetStudentPromotionWorkspaceStudentAcademicRecordsCreator({
    required this.id,
    required this.name,
  });
}

@immutable
class GetStudentPromotionWorkspaceData {
  final List<GetStudentPromotionWorkspaceAcademicYears> academicYears;
  final List<GetStudentPromotionWorkspaceClasses> classes;
  final List<GetStudentPromotionWorkspaceStudents> students;
  final List<GetStudentPromotionWorkspaceStudentAcademicRecords> studentAcademicRecords;
  GetStudentPromotionWorkspaceData.fromJson(dynamic json):
  
  academicYears = (json['academicYears'] as List<dynamic>)
        .map((e) => GetStudentPromotionWorkspaceAcademicYears.fromJson(e))
        .toList(),
  classes = (json['classes'] as List<dynamic>)
        .map((e) => GetStudentPromotionWorkspaceClasses.fromJson(e))
        .toList(),
  students = (json['students'] as List<dynamic>)
        .map((e) => GetStudentPromotionWorkspaceStudents.fromJson(e))
        .toList(),
  studentAcademicRecords = (json['studentAcademicRecords'] as List<dynamic>)
        .map((e) => GetStudentPromotionWorkspaceStudentAcademicRecords.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentPromotionWorkspaceData otherTyped = other as GetStudentPromotionWorkspaceData;
    return academicYears == otherTyped.academicYears && 
    classes == otherTyped.classes && 
    students == otherTyped.students && 
    studentAcademicRecords == otherTyped.studentAcademicRecords;
    
  }
  @override
  int get hashCode => Object.hashAll([academicYears.hashCode, classes.hashCode, students.hashCode, studentAcademicRecords.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['academicYears'] = academicYears.map((e) => e.toJson()).toList();
    json['classes'] = classes.map((e) => e.toJson()).toList();
    json['students'] = students.map((e) => e.toJson()).toList();
    json['studentAcademicRecords'] = studentAcademicRecords.map((e) => e.toJson()).toList();
    return json;
  }

  GetStudentPromotionWorkspaceData({
    required this.academicYears,
    required this.classes,
    required this.students,
    required this.studentAcademicRecords,
  });
}

@immutable
class GetStudentPromotionWorkspaceVariables {
  final String branchId;
  final String sourceAcademicYearId;
  late final Optional<int>limit;
  late final Optional<int>offset;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetStudentPromotionWorkspaceVariables.fromJson(Map<String, dynamic> json):
  
  branchId = nativeFromJson<String>(json['branchId']),
  sourceAcademicYearId = nativeFromJson<String>(json['sourceAcademicYearId']) {
  
  
  
  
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

    final GetStudentPromotionWorkspaceVariables otherTyped = other as GetStudentPromotionWorkspaceVariables;
    return branchId == otherTyped.branchId && 
    sourceAcademicYearId == otherTyped.sourceAcademicYearId && 
    limit == otherTyped.limit && 
    offset == otherTyped.offset;
    
  }
  @override
  int get hashCode => Object.hashAll([branchId.hashCode, sourceAcademicYearId.hashCode, limit.hashCode, offset.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branchId'] = nativeToJson<String>(branchId);
    json['sourceAcademicYearId'] = nativeToJson<String>(sourceAcademicYearId);
    if(limit.state == OptionalState.set) {
      json['limit'] = limit.toJson();
    }
    if(offset.state == OptionalState.set) {
      json['offset'] = offset.toJson();
    }
    return json;
  }

  GetStudentPromotionWorkspaceVariables({
    required this.branchId,
    required this.sourceAcademicYearId,
    required this.limit,
    required this.offset,
  });
}

