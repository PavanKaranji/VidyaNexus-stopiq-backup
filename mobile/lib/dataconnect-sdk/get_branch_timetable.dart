part of 'schoolerp.dart';

class GetBranchTimetableVariablesBuilder {
  String branchId;

  final FirebaseDataConnect _dataConnect;
  GetBranchTimetableVariablesBuilder(this._dataConnect, {required  this.branchId,});
  Deserializer<GetBranchTimetableData> dataDeserializer = (dynamic json)  => GetBranchTimetableData.fromJson(jsonDecode(json));
  Serializer<GetBranchTimetableVariables> varsSerializer = (GetBranchTimetableVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetBranchTimetableData, GetBranchTimetableVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetBranchTimetableData, GetBranchTimetableVariables> ref() {
    GetBranchTimetableVariables vars= GetBranchTimetableVariables(branchId: branchId,);
    return _dataConnect.query("GetBranchTimetable", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetBranchTimetableTimetable {
  final String id;
  final String classId;
  final int dayOfWeek;
  final int periodNumber;
  final String? classSubjectId;
  final String? subjectId;
  final String subject;
  final String teacherId;
  final String? topic;
  final GetBranchTimetableTimetableSchoolClass schoolClass;
  final GetBranchTimetableTimetableClassSubject? classSubject;
  final GetBranchTimetableTimetableSubjectRef? subjectRef;
  final GetBranchTimetableTimetableTeacher teacher;
  GetBranchTimetableTimetable.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  classId = nativeFromJson<String>(json['classId']),
  dayOfWeek = nativeFromJson<int>(json['dayOfWeek']),
  periodNumber = nativeFromJson<int>(json['periodNumber']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  subjectId = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']),
  subject = nativeFromJson<String>(json['subject']),
  teacherId = nativeFromJson<String>(json['teacherId']),
  topic = json['topic'] == null ? null : nativeFromJson<String>(json['topic']),
  schoolClass = GetBranchTimetableTimetableSchoolClass.fromJson(json['schoolClass']),
  classSubject = json['classSubject'] == null ? null : GetBranchTimetableTimetableClassSubject.fromJson(json['classSubject']),
  subjectRef = json['subjectRef'] == null ? null : GetBranchTimetableTimetableSubjectRef.fromJson(json['subjectRef']),
  teacher = GetBranchTimetableTimetableTeacher.fromJson(json['teacher']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchTimetableTimetable otherTyped = other as GetBranchTimetableTimetable;
    return id == otherTyped.id && 
    classId == otherTyped.classId && 
    dayOfWeek == otherTyped.dayOfWeek && 
    periodNumber == otherTyped.periodNumber && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    subject == otherTyped.subject && 
    teacherId == otherTyped.teacherId && 
    topic == otherTyped.topic && 
    schoolClass == otherTyped.schoolClass && 
    classSubject == otherTyped.classSubject && 
    subjectRef == otherTyped.subjectRef && 
    teacher == otherTyped.teacher;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, classId.hashCode, dayOfWeek.hashCode, periodNumber.hashCode, classSubjectId.hashCode, subjectId.hashCode, subject.hashCode, teacherId.hashCode, topic.hashCode, schoolClass.hashCode, classSubject.hashCode, subjectRef.hashCode, teacher.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['classId'] = nativeToJson<String>(classId);
    json['dayOfWeek'] = nativeToJson<int>(dayOfWeek);
    json['periodNumber'] = nativeToJson<int>(periodNumber);
    if (classSubjectId != null) {
      json['classSubjectId'] = nativeToJson<String?>(classSubjectId);
    }
    if (subjectId != null) {
      json['subjectId'] = nativeToJson<String?>(subjectId);
    }
    json['subject'] = nativeToJson<String>(subject);
    json['teacherId'] = nativeToJson<String>(teacherId);
    if (topic != null) {
      json['topic'] = nativeToJson<String?>(topic);
    }
    json['schoolClass'] = schoolClass.toJson();
    if (classSubject != null) {
      json['classSubject'] = classSubject!.toJson();
    }
    if (subjectRef != null) {
      json['subjectRef'] = subjectRef!.toJson();
    }
    json['teacher'] = teacher.toJson();
    return json;
  }

  GetBranchTimetableTimetable({
    required this.id,
    required this.classId,
    required this.dayOfWeek,
    required this.periodNumber,
    this.classSubjectId,
    this.subjectId,
    required this.subject,
    required this.teacherId,
    this.topic,
    required this.schoolClass,
    this.classSubject,
    this.subjectRef,
    required this.teacher,
  });
}

@immutable
class GetBranchTimetableTimetableSchoolClass {
  final int grade;
  final String section;
  GetBranchTimetableTimetableSchoolClass.fromJson(dynamic json):
  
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

    final GetBranchTimetableTimetableSchoolClass otherTyped = other as GetBranchTimetableTimetableSchoolClass;
    return grade == otherTyped.grade && 
    section == otherTyped.section;
    
  }
  @override
  int get hashCode => Object.hashAll([grade.hashCode, section.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    return json;
  }

  GetBranchTimetableTimetableSchoolClass({
    required this.grade,
    required this.section,
  });
}

@immutable
class GetBranchTimetableTimetableClassSubject {
  final String id;
  final String subjectName;
  final String? teacherId;
  GetBranchTimetableTimetableClassSubject.fromJson(dynamic json):
  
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

    final GetBranchTimetableTimetableClassSubject otherTyped = other as GetBranchTimetableTimetableClassSubject;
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

  GetBranchTimetableTimetableClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetBranchTimetableTimetableSubjectRef {
  final String id;
  final String name;
  GetBranchTimetableTimetableSubjectRef.fromJson(dynamic json):
  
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

    final GetBranchTimetableTimetableSubjectRef otherTyped = other as GetBranchTimetableTimetableSubjectRef;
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

  GetBranchTimetableTimetableSubjectRef({
    required this.id,
    required this.name,
  });
}

@immutable
class GetBranchTimetableTimetableTeacher {
  final String id;
  final String name;
  GetBranchTimetableTimetableTeacher.fromJson(dynamic json):
  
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

    final GetBranchTimetableTimetableTeacher otherTyped = other as GetBranchTimetableTimetableTeacher;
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

  GetBranchTimetableTimetableTeacher({
    required this.id,
    required this.name,
  });
}

@immutable
class GetBranchTimetableData {
  final List<GetBranchTimetableTimetable> timetable;
  GetBranchTimetableData.fromJson(dynamic json):
  
  timetable = (json['timetable'] as List<dynamic>)
        .map((e) => GetBranchTimetableTimetable.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchTimetableData otherTyped = other as GetBranchTimetableData;
    return timetable == otherTyped.timetable;
    
  }
  @override
  int get hashCode => timetable.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['timetable'] = timetable.map((e) => e.toJson()).toList();
    return json;
  }

  GetBranchTimetableData({
    required this.timetable,
  });
}

@immutable
class GetBranchTimetableVariables {
  final String branchId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetBranchTimetableVariables.fromJson(Map<String, dynamic> json):
  
  branchId = nativeFromJson<String>(json['branchId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchTimetableVariables otherTyped = other as GetBranchTimetableVariables;
    return branchId == otherTyped.branchId;
    
  }
  @override
  int get hashCode => branchId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branchId'] = nativeToJson<String>(branchId);
    return json;
  }

  GetBranchTimetableVariables({
    required this.branchId,
  });
}

