part of 'schoolerp.dart';

class GetBranchExamSchedulesVariablesBuilder {
  String branchId;

  final FirebaseDataConnect _dataConnect;
  GetBranchExamSchedulesVariablesBuilder(this._dataConnect, {required  this.branchId,});
  Deserializer<GetBranchExamSchedulesData> dataDeserializer = (dynamic json)  => GetBranchExamSchedulesData.fromJson(jsonDecode(json));
  Serializer<GetBranchExamSchedulesVariables> varsSerializer = (GetBranchExamSchedulesVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetBranchExamSchedulesData, GetBranchExamSchedulesVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetBranchExamSchedulesData, GetBranchExamSchedulesVariables> ref() {
    GetBranchExamSchedulesVariables vars= GetBranchExamSchedulesVariables(branchId: branchId,);
    return _dataConnect.query("GetBranchExamSchedules", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetBranchExamSchedulesExamSchedules {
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
  final GetBranchExamSchedulesExamSchedulesClassInfo classInfo;
  final GetBranchExamSchedulesExamSchedulesClassSubject? classSubject;
  final GetBranchExamSchedulesExamSchedulesSubjectRef? subjectRef;
  final GetBranchExamSchedulesExamSchedulesCreator creator;
  final GetBranchExamSchedulesExamSchedulesUpdater updater;
  GetBranchExamSchedulesExamSchedules.fromJson(dynamic json):
  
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
  classInfo = GetBranchExamSchedulesExamSchedulesClassInfo.fromJson(json['classInfo']),
  classSubject = json['classSubject'] == null ? null : GetBranchExamSchedulesExamSchedulesClassSubject.fromJson(json['classSubject']),
  subjectRef = json['subjectRef'] == null ? null : GetBranchExamSchedulesExamSchedulesSubjectRef.fromJson(json['subjectRef']),
  creator = GetBranchExamSchedulesExamSchedulesCreator.fromJson(json['creator']),
  updater = GetBranchExamSchedulesExamSchedulesUpdater.fromJson(json['updater']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchExamSchedulesExamSchedules otherTyped = other as GetBranchExamSchedulesExamSchedules;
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

  GetBranchExamSchedulesExamSchedules({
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
class GetBranchExamSchedulesExamSchedulesClassInfo {
  final String id;
  final int grade;
  final String section;
  GetBranchExamSchedulesExamSchedulesClassInfo.fromJson(dynamic json):
  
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

    final GetBranchExamSchedulesExamSchedulesClassInfo otherTyped = other as GetBranchExamSchedulesExamSchedulesClassInfo;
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

  GetBranchExamSchedulesExamSchedulesClassInfo({
    required this.id,
    required this.grade,
    required this.section,
  });
}

@immutable
class GetBranchExamSchedulesExamSchedulesClassSubject {
  final String id;
  final String subjectName;
  final String? teacherId;
  GetBranchExamSchedulesExamSchedulesClassSubject.fromJson(dynamic json):
  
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

    final GetBranchExamSchedulesExamSchedulesClassSubject otherTyped = other as GetBranchExamSchedulesExamSchedulesClassSubject;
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

  GetBranchExamSchedulesExamSchedulesClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetBranchExamSchedulesExamSchedulesSubjectRef {
  final String id;
  final String name;
  GetBranchExamSchedulesExamSchedulesSubjectRef.fromJson(dynamic json):
  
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

    final GetBranchExamSchedulesExamSchedulesSubjectRef otherTyped = other as GetBranchExamSchedulesExamSchedulesSubjectRef;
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

  GetBranchExamSchedulesExamSchedulesSubjectRef({
    required this.id,
    required this.name,
  });
}

@immutable
class GetBranchExamSchedulesExamSchedulesCreator {
  final String id;
  final String name;
  final String role;
  GetBranchExamSchedulesExamSchedulesCreator.fromJson(dynamic json):
  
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

    final GetBranchExamSchedulesExamSchedulesCreator otherTyped = other as GetBranchExamSchedulesExamSchedulesCreator;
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

  GetBranchExamSchedulesExamSchedulesCreator({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetBranchExamSchedulesExamSchedulesUpdater {
  final String id;
  final String name;
  final String role;
  GetBranchExamSchedulesExamSchedulesUpdater.fromJson(dynamic json):
  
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

    final GetBranchExamSchedulesExamSchedulesUpdater otherTyped = other as GetBranchExamSchedulesExamSchedulesUpdater;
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

  GetBranchExamSchedulesExamSchedulesUpdater({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetBranchExamSchedulesData {
  final List<GetBranchExamSchedulesExamSchedules> examSchedules;
  GetBranchExamSchedulesData.fromJson(dynamic json):
  
  examSchedules = (json['examSchedules'] as List<dynamic>)
        .map((e) => GetBranchExamSchedulesExamSchedules.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchExamSchedulesData otherTyped = other as GetBranchExamSchedulesData;
    return examSchedules == otherTyped.examSchedules;
    
  }
  @override
  int get hashCode => examSchedules.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['examSchedules'] = examSchedules.map((e) => e.toJson()).toList();
    return json;
  }

  GetBranchExamSchedulesData({
    required this.examSchedules,
  });
}

@immutable
class GetBranchExamSchedulesVariables {
  final String branchId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetBranchExamSchedulesVariables.fromJson(Map<String, dynamic> json):
  
  branchId = nativeFromJson<String>(json['branchId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchExamSchedulesVariables otherTyped = other as GetBranchExamSchedulesVariables;
    return branchId == otherTyped.branchId;
    
  }
  @override
  int get hashCode => branchId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branchId'] = nativeToJson<String>(branchId);
    return json;
  }

  GetBranchExamSchedulesVariables({
    required this.branchId,
  });
}

