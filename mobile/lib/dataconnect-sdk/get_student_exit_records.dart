part of 'schoolerp.dart';

class GetStudentExitRecordsVariablesBuilder {
  String branchId;
  String academicYearId;
  String status;
  Optional<int> _limit = Optional.optional(nativeFromJson, nativeToJson);
  Optional<int> _offset = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  GetStudentExitRecordsVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetStudentExitRecordsVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  GetStudentExitRecordsVariablesBuilder(this._dataConnect, {required  this.branchId,required  this.academicYearId,required  this.status,});
  Deserializer<GetStudentExitRecordsData> dataDeserializer = (dynamic json)  => GetStudentExitRecordsData.fromJson(jsonDecode(json));
  Serializer<GetStudentExitRecordsVariables> varsSerializer = (GetStudentExitRecordsVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetStudentExitRecordsData, GetStudentExitRecordsVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetStudentExitRecordsData, GetStudentExitRecordsVariables> ref() {
    GetStudentExitRecordsVariables vars= GetStudentExitRecordsVariables(branchId: branchId,academicYearId: academicYearId,status: status,limit: _limit,offset: _offset,);
    return _dataConnect.query("GetStudentExitRecords", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetStudentExitRecordsStudentAcademicRecords {
  final String id;
  final String studentId;
  final String academicYearId;
  final String? fromClassId;
  final String? classId;
  final String action;
  final String status;
  final DateTime actionDate;
  final String? notes;
  final GetStudentExitRecordsStudentAcademicRecordsStudent student;
  final GetStudentExitRecordsStudentAcademicRecordsAcademicYear academicYear;
  final GetStudentExitRecordsStudentAcademicRecordsSchoolClass? schoolClass;
  final GetStudentExitRecordsStudentAcademicRecordsPreviousClass? previousClass;
  final GetStudentExitRecordsStudentAcademicRecordsCreator creator;
  GetStudentExitRecordsStudentAcademicRecords.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  fromClassId = json['fromClassId'] == null ? null : nativeFromJson<String>(json['fromClassId']),
  classId = json['classId'] == null ? null : nativeFromJson<String>(json['classId']),
  action = nativeFromJson<String>(json['action']),
  status = nativeFromJson<String>(json['status']),
  actionDate = nativeFromJson<DateTime>(json['actionDate']),
  notes = json['notes'] == null ? null : nativeFromJson<String>(json['notes']),
  student = GetStudentExitRecordsStudentAcademicRecordsStudent.fromJson(json['student']),
  academicYear = GetStudentExitRecordsStudentAcademicRecordsAcademicYear.fromJson(json['academicYear']),
  schoolClass = json['schoolClass'] == null ? null : GetStudentExitRecordsStudentAcademicRecordsSchoolClass.fromJson(json['schoolClass']),
  previousClass = json['previousClass'] == null ? null : GetStudentExitRecordsStudentAcademicRecordsPreviousClass.fromJson(json['previousClass']),
  creator = GetStudentExitRecordsStudentAcademicRecordsCreator.fromJson(json['creator']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentExitRecordsStudentAcademicRecords otherTyped = other as GetStudentExitRecordsStudentAcademicRecords;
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

  GetStudentExitRecordsStudentAcademicRecords({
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
class GetStudentExitRecordsStudentAcademicRecordsStudent {
  final String id;
  final String name;
  final DateTime? dob;
  final String status;
  final DateTime? exitDate;
  final String? exitReason;
  final GetStudentExitRecordsStudentAcademicRecordsStudentParent? parent;
  GetStudentExitRecordsStudentAcademicRecordsStudent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  dob = json['dob'] == null ? null : nativeFromJson<DateTime>(json['dob']),
  status = nativeFromJson<String>(json['status']),
  exitDate = json['exitDate'] == null ? null : nativeFromJson<DateTime>(json['exitDate']),
  exitReason = json['exitReason'] == null ? null : nativeFromJson<String>(json['exitReason']),
  parent = json['parent'] == null ? null : GetStudentExitRecordsStudentAcademicRecordsStudentParent.fromJson(json['parent']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentExitRecordsStudentAcademicRecordsStudent otherTyped = other as GetStudentExitRecordsStudentAcademicRecordsStudent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    dob == otherTyped.dob && 
    status == otherTyped.status && 
    exitDate == otherTyped.exitDate && 
    exitReason == otherTyped.exitReason && 
    parent == otherTyped.parent;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, dob.hashCode, status.hashCode, exitDate.hashCode, exitReason.hashCode, parent.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (dob != null) {
      json['dob'] = nativeToJson<DateTime?>(dob);
    }
    json['status'] = nativeToJson<String>(status);
    if (exitDate != null) {
      json['exitDate'] = nativeToJson<DateTime?>(exitDate);
    }
    if (exitReason != null) {
      json['exitReason'] = nativeToJson<String?>(exitReason);
    }
    if (parent != null) {
      json['parent'] = parent!.toJson();
    }
    return json;
  }

  GetStudentExitRecordsStudentAcademicRecordsStudent({
    required this.id,
    required this.name,
    this.dob,
    required this.status,
    this.exitDate,
    this.exitReason,
    this.parent,
  });
}

@immutable
class GetStudentExitRecordsStudentAcademicRecordsStudentParent {
  final String id;
  final String name;
  final String email;
  final String? phone;
  GetStudentExitRecordsStudentAcademicRecordsStudentParent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  email = nativeFromJson<String>(json['email']),
  phone = json['phone'] == null ? null : nativeFromJson<String>(json['phone']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentExitRecordsStudentAcademicRecordsStudentParent otherTyped = other as GetStudentExitRecordsStudentAcademicRecordsStudentParent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    email == otherTyped.email && 
    phone == otherTyped.phone;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, email.hashCode, phone.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['email'] = nativeToJson<String>(email);
    if (phone != null) {
      json['phone'] = nativeToJson<String?>(phone);
    }
    return json;
  }

  GetStudentExitRecordsStudentAcademicRecordsStudentParent({
    required this.id,
    required this.name,
    required this.email,
    this.phone,
  });
}

@immutable
class GetStudentExitRecordsStudentAcademicRecordsAcademicYear {
  final String id;
  final String name;
  GetStudentExitRecordsStudentAcademicRecordsAcademicYear.fromJson(dynamic json):
  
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

    final GetStudentExitRecordsStudentAcademicRecordsAcademicYear otherTyped = other as GetStudentExitRecordsStudentAcademicRecordsAcademicYear;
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

  GetStudentExitRecordsStudentAcademicRecordsAcademicYear({
    required this.id,
    required this.name,
  });
}

@immutable
class GetStudentExitRecordsStudentAcademicRecordsSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetStudentExitRecordsStudentAcademicRecordsSchoolClass.fromJson(dynamic json):
  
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

    final GetStudentExitRecordsStudentAcademicRecordsSchoolClass otherTyped = other as GetStudentExitRecordsStudentAcademicRecordsSchoolClass;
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

  GetStudentExitRecordsStudentAcademicRecordsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetStudentExitRecordsStudentAcademicRecordsPreviousClass {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetStudentExitRecordsStudentAcademicRecordsPreviousClass.fromJson(dynamic json):
  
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

    final GetStudentExitRecordsStudentAcademicRecordsPreviousClass otherTyped = other as GetStudentExitRecordsStudentAcademicRecordsPreviousClass;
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

  GetStudentExitRecordsStudentAcademicRecordsPreviousClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetStudentExitRecordsStudentAcademicRecordsCreator {
  final String id;
  final String name;
  GetStudentExitRecordsStudentAcademicRecordsCreator.fromJson(dynamic json):
  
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

    final GetStudentExitRecordsStudentAcademicRecordsCreator otherTyped = other as GetStudentExitRecordsStudentAcademicRecordsCreator;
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

  GetStudentExitRecordsStudentAcademicRecordsCreator({
    required this.id,
    required this.name,
  });
}

@immutable
class GetStudentExitRecordsData {
  final List<GetStudentExitRecordsStudentAcademicRecords> studentAcademicRecords;
  GetStudentExitRecordsData.fromJson(dynamic json):
  
  studentAcademicRecords = (json['studentAcademicRecords'] as List<dynamic>)
        .map((e) => GetStudentExitRecordsStudentAcademicRecords.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentExitRecordsData otherTyped = other as GetStudentExitRecordsData;
    return studentAcademicRecords == otherTyped.studentAcademicRecords;
    
  }
  @override
  int get hashCode => studentAcademicRecords.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['studentAcademicRecords'] = studentAcademicRecords.map((e) => e.toJson()).toList();
    return json;
  }

  GetStudentExitRecordsData({
    required this.studentAcademicRecords,
  });
}

@immutable
class GetStudentExitRecordsVariables {
  final String branchId;
  final String academicYearId;
  final String status;
  late final Optional<int>limit;
  late final Optional<int>offset;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetStudentExitRecordsVariables.fromJson(Map<String, dynamic> json):
  
  branchId = nativeFromJson<String>(json['branchId']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  status = nativeFromJson<String>(json['status']) {
  
  
  
  
  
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

    final GetStudentExitRecordsVariables otherTyped = other as GetStudentExitRecordsVariables;
    return branchId == otherTyped.branchId && 
    academicYearId == otherTyped.academicYearId && 
    status == otherTyped.status && 
    limit == otherTyped.limit && 
    offset == otherTyped.offset;
    
  }
  @override
  int get hashCode => Object.hashAll([branchId.hashCode, academicYearId.hashCode, status.hashCode, limit.hashCode, offset.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branchId'] = nativeToJson<String>(branchId);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    json['status'] = nativeToJson<String>(status);
    if(limit.state == OptionalState.set) {
      json['limit'] = limit.toJson();
    }
    if(offset.state == OptionalState.set) {
      json['offset'] = offset.toJson();
    }
    return json;
  }

  GetStudentExitRecordsVariables({
    required this.branchId,
    required this.academicYearId,
    required this.status,
    required this.limit,
    required this.offset,
  });
}

