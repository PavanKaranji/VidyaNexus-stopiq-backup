part of 'schoolerp.dart';

class GetClassExamSchedulesVariablesBuilder {
  String classId;

  final FirebaseDataConnect _dataConnect;
  GetClassExamSchedulesVariablesBuilder(this._dataConnect, {required  this.classId,});
  Deserializer<GetClassExamSchedulesData> dataDeserializer = (dynamic json)  => GetClassExamSchedulesData.fromJson(jsonDecode(json));
  Serializer<GetClassExamSchedulesVariables> varsSerializer = (GetClassExamSchedulesVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetClassExamSchedulesData, GetClassExamSchedulesVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetClassExamSchedulesData, GetClassExamSchedulesVariables> ref() {
    GetClassExamSchedulesVariables vars= GetClassExamSchedulesVariables(classId: classId,);
    return _dataConnect.query("GetClassExamSchedules", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetClassExamSchedulesExamSchedules {
  final String id;
  final String organizationId;
  final String branchId;
  final String academicYearId;
  final String classId;
  final String? classSubjectId;
  final String? subjectId;
  final String subject;
  final String examType;
  final String examLabel;
  final DateTime examDate;
  final String startTime;
  final String endTime;
  final double? maxMarks;
  final String? syllabus;
  final String? instructions;
  final String createdBy;
  final String updatedBy;
  final Timestamp createdAt;
  final Timestamp updatedAt;
  final GetClassExamSchedulesExamSchedulesClassInfo classInfo;
  final GetClassExamSchedulesExamSchedulesClassSubject? classSubject;
  final GetClassExamSchedulesExamSchedulesSubjectRef? subjectRef;
  final GetClassExamSchedulesExamSchedulesCreator creator;
  final GetClassExamSchedulesExamSchedulesUpdater updater;
  GetClassExamSchedulesExamSchedules.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  classId = nativeFromJson<String>(json['classId']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  subjectId = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']),
  subject = nativeFromJson<String>(json['subject']),
  examType = nativeFromJson<String>(json['examType']),
  examLabel = nativeFromJson<String>(json['examLabel']),
  examDate = nativeFromJson<DateTime>(json['examDate']),
  startTime = nativeFromJson<String>(json['startTime']),
  endTime = nativeFromJson<String>(json['endTime']),
  maxMarks = json['maxMarks'] == null ? null : nativeFromJson<double>(json['maxMarks']),
  syllabus = json['syllabus'] == null ? null : nativeFromJson<String>(json['syllabus']),
  instructions = json['instructions'] == null ? null : nativeFromJson<String>(json['instructions']),
  createdBy = nativeFromJson<String>(json['createdBy']),
  updatedBy = nativeFromJson<String>(json['updatedBy']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  updatedAt = Timestamp.fromJson(json['updatedAt']),
  classInfo = GetClassExamSchedulesExamSchedulesClassInfo.fromJson(json['classInfo']),
  classSubject = json['classSubject'] == null ? null : GetClassExamSchedulesExamSchedulesClassSubject.fromJson(json['classSubject']),
  subjectRef = json['subjectRef'] == null ? null : GetClassExamSchedulesExamSchedulesSubjectRef.fromJson(json['subjectRef']),
  creator = GetClassExamSchedulesExamSchedulesCreator.fromJson(json['creator']),
  updater = GetClassExamSchedulesExamSchedulesUpdater.fromJson(json['updater']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassExamSchedulesExamSchedules otherTyped = other as GetClassExamSchedulesExamSchedules;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    academicYearId == otherTyped.academicYearId && 
    classId == otherTyped.classId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    subject == otherTyped.subject && 
    examType == otherTyped.examType && 
    examLabel == otherTyped.examLabel && 
    examDate == otherTyped.examDate && 
    startTime == otherTyped.startTime && 
    endTime == otherTyped.endTime && 
    maxMarks == otherTyped.maxMarks && 
    syllabus == otherTyped.syllabus && 
    instructions == otherTyped.instructions && 
    createdBy == otherTyped.createdBy && 
    updatedBy == otherTyped.updatedBy && 
    createdAt == otherTyped.createdAt && 
    updatedAt == otherTyped.updatedAt && 
    classInfo == otherTyped.classInfo && 
    classSubject == otherTyped.classSubject && 
    subjectRef == otherTyped.subjectRef && 
    creator == otherTyped.creator && 
    updater == otherTyped.updater;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, academicYearId.hashCode, classId.hashCode, classSubjectId.hashCode, subjectId.hashCode, subject.hashCode, examType.hashCode, examLabel.hashCode, examDate.hashCode, startTime.hashCode, endTime.hashCode, maxMarks.hashCode, syllabus.hashCode, instructions.hashCode, createdBy.hashCode, updatedBy.hashCode, createdAt.hashCode, updatedAt.hashCode, classInfo.hashCode, classSubject.hashCode, subjectRef.hashCode, creator.hashCode, updater.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    json['classId'] = nativeToJson<String>(classId);
    if (classSubjectId != null) {
      json['classSubjectId'] = nativeToJson<String?>(classSubjectId);
    }
    if (subjectId != null) {
      json['subjectId'] = nativeToJson<String?>(subjectId);
    }
    json['subject'] = nativeToJson<String>(subject);
    json['examType'] = nativeToJson<String>(examType);
    json['examLabel'] = nativeToJson<String>(examLabel);
    json['examDate'] = nativeToJson<DateTime>(examDate);
    json['startTime'] = nativeToJson<String>(startTime);
    json['endTime'] = nativeToJson<String>(endTime);
    if (maxMarks != null) {
      json['maxMarks'] = nativeToJson<double?>(maxMarks);
    }
    if (syllabus != null) {
      json['syllabus'] = nativeToJson<String?>(syllabus);
    }
    if (instructions != null) {
      json['instructions'] = nativeToJson<String?>(instructions);
    }
    json['createdBy'] = nativeToJson<String>(createdBy);
    json['updatedBy'] = nativeToJson<String>(updatedBy);
    json['createdAt'] = createdAt.toJson();
    json['updatedAt'] = updatedAt.toJson();
    json['classInfo'] = classInfo.toJson();
    if (classSubject != null) {
      json['classSubject'] = classSubject!.toJson();
    }
    if (subjectRef != null) {
      json['subjectRef'] = subjectRef!.toJson();
    }
    json['creator'] = creator.toJson();
    json['updater'] = updater.toJson();
    return json;
  }

  GetClassExamSchedulesExamSchedules({
    required this.id,
    required this.organizationId,
    required this.branchId,
    required this.academicYearId,
    required this.classId,
    this.classSubjectId,
    this.subjectId,
    required this.subject,
    required this.examType,
    required this.examLabel,
    required this.examDate,
    required this.startTime,
    required this.endTime,
    this.maxMarks,
    this.syllabus,
    this.instructions,
    required this.createdBy,
    required this.updatedBy,
    required this.createdAt,
    required this.updatedAt,
    required this.classInfo,
    this.classSubject,
    this.subjectRef,
    required this.creator,
    required this.updater,
  });
}

@immutable
class GetClassExamSchedulesExamSchedulesClassInfo {
  final String id;
  final int grade;
  final String section;
  GetClassExamSchedulesExamSchedulesClassInfo.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassExamSchedulesExamSchedulesClassInfo otherTyped = other as GetClassExamSchedulesExamSchedulesClassInfo;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    return json;
  }

  GetClassExamSchedulesExamSchedulesClassInfo({
    required this.id,
    required this.grade,
    required this.section,
  });
}

@immutable
class GetClassExamSchedulesExamSchedulesClassSubject {
  final String id;
  final String subjectName;
  final String? teacherId;
  GetClassExamSchedulesExamSchedulesClassSubject.fromJson(dynamic json):
  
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

    final GetClassExamSchedulesExamSchedulesClassSubject otherTyped = other as GetClassExamSchedulesExamSchedulesClassSubject;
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

  GetClassExamSchedulesExamSchedulesClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetClassExamSchedulesExamSchedulesSubjectRef {
  final String id;
  final String name;
  GetClassExamSchedulesExamSchedulesSubjectRef.fromJson(dynamic json):
  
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

    final GetClassExamSchedulesExamSchedulesSubjectRef otherTyped = other as GetClassExamSchedulesExamSchedulesSubjectRef;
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

  GetClassExamSchedulesExamSchedulesSubjectRef({
    required this.id,
    required this.name,
  });
}

@immutable
class GetClassExamSchedulesExamSchedulesCreator {
  final String id;
  final String name;
  final String role;
  GetClassExamSchedulesExamSchedulesCreator.fromJson(dynamic json):
  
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

    final GetClassExamSchedulesExamSchedulesCreator otherTyped = other as GetClassExamSchedulesExamSchedulesCreator;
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

  GetClassExamSchedulesExamSchedulesCreator({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetClassExamSchedulesExamSchedulesUpdater {
  final String id;
  final String name;
  final String role;
  GetClassExamSchedulesExamSchedulesUpdater.fromJson(dynamic json):
  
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

    final GetClassExamSchedulesExamSchedulesUpdater otherTyped = other as GetClassExamSchedulesExamSchedulesUpdater;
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

  GetClassExamSchedulesExamSchedulesUpdater({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetClassExamSchedulesData {
  final List<GetClassExamSchedulesExamSchedules> examSchedules;
  GetClassExamSchedulesData.fromJson(dynamic json):
  
  examSchedules = (json['examSchedules'] as List<dynamic>)
        .map((e) => GetClassExamSchedulesExamSchedules.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassExamSchedulesData otherTyped = other as GetClassExamSchedulesData;
    return examSchedules == otherTyped.examSchedules;
    
  }
  @override
  int get hashCode => examSchedules.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['examSchedules'] = examSchedules.map((e) => e.toJson()).toList();
    return json;
  }

  GetClassExamSchedulesData({
    required this.examSchedules,
  });
}

@immutable
class GetClassExamSchedulesVariables {
  final String classId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetClassExamSchedulesVariables.fromJson(Map<String, dynamic> json):
  
  classId = nativeFromJson<String>(json['classId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassExamSchedulesVariables otherTyped = other as GetClassExamSchedulesVariables;
    return classId == otherTyped.classId;
    
  }
  @override
  int get hashCode => classId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['classId'] = nativeToJson<String>(classId);
    return json;
  }

  GetClassExamSchedulesVariables({
    required this.classId,
  });
}

