part of 'schoolerp.dart';

class GetTeacherWorkspaceVariablesBuilder {
  DateTime date;
  Optional<int> _limit = Optional.optional(nativeFromJson, nativeToJson);
  Optional<int> _offset = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  GetTeacherWorkspaceVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetTeacherWorkspaceVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  GetTeacherWorkspaceVariablesBuilder(this._dataConnect, {required  this.date,});
  Deserializer<GetTeacherWorkspaceData> dataDeserializer = (dynamic json)  => GetTeacherWorkspaceData.fromJson(jsonDecode(json));
  Serializer<GetTeacherWorkspaceVariables> varsSerializer = (GetTeacherWorkspaceVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetTeacherWorkspaceData, GetTeacherWorkspaceVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetTeacherWorkspaceData, GetTeacherWorkspaceVariables> ref() {
    GetTeacherWorkspaceVariables vars= GetTeacherWorkspaceVariables(date: date,limit: _limit,offset: _offset,);
    return _dataConnect.query("GetTeacherWorkspace", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetTeacherWorkspaceUsers {
  final String id;
  final String name;
  final String role;
  final String? phone;
  final String? branchId;
  GetTeacherWorkspaceUsers.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  role = nativeFromJson<String>(json['role']),
  phone = json['phone'] == null ? null : nativeFromJson<String>(json['phone']),
  branchId = json['branchId'] == null ? null : nativeFromJson<String>(json['branchId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetTeacherWorkspaceUsers otherTyped = other as GetTeacherWorkspaceUsers;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    role == otherTyped.role && 
    phone == otherTyped.phone && 
    branchId == otherTyped.branchId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, role.hashCode, phone.hashCode, branchId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['role'] = nativeToJson<String>(role);
    if (phone != null) {
      json['phone'] = nativeToJson<String?>(phone);
    }
    if (branchId != null) {
      json['branchId'] = nativeToJson<String?>(branchId);
    }
    return json;
  }

  GetTeacherWorkspaceUsers({
    required this.id,
    required this.name,
    required this.role,
    this.phone,
    this.branchId,
  });
}

@immutable
class GetTeacherWorkspaceClasses {
  final String id;
  final int grade;
  final String section;
  GetTeacherWorkspaceClasses.fromJson(dynamic json):
  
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

    final GetTeacherWorkspaceClasses otherTyped = other as GetTeacherWorkspaceClasses;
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

  GetTeacherWorkspaceClasses({
    required this.id,
    required this.grade,
    required this.section,
  });
}

@immutable
class GetTeacherWorkspaceTimetable {
  final String id;
  final String classId;
  final int dayOfWeek;
  final int periodNumber;
  final String? classSubjectId;
  final String? subjectId;
  final String subject;
  final String? topic;
  final GetTeacherWorkspaceTimetableClassSubject? classSubject;
  final GetTeacherWorkspaceTimetableSubjectRef? subjectRef;
  final GetTeacherWorkspaceTimetableSchoolClass schoolClass;
  GetTeacherWorkspaceTimetable.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  classId = nativeFromJson<String>(json['classId']),
  dayOfWeek = nativeFromJson<int>(json['dayOfWeek']),
  periodNumber = nativeFromJson<int>(json['periodNumber']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  subjectId = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']),
  subject = nativeFromJson<String>(json['subject']),
  topic = json['topic'] == null ? null : nativeFromJson<String>(json['topic']),
  classSubject = json['classSubject'] == null ? null : GetTeacherWorkspaceTimetableClassSubject.fromJson(json['classSubject']),
  subjectRef = json['subjectRef'] == null ? null : GetTeacherWorkspaceTimetableSubjectRef.fromJson(json['subjectRef']),
  schoolClass = GetTeacherWorkspaceTimetableSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetTeacherWorkspaceTimetable otherTyped = other as GetTeacherWorkspaceTimetable;
    return id == otherTyped.id && 
    classId == otherTyped.classId && 
    dayOfWeek == otherTyped.dayOfWeek && 
    periodNumber == otherTyped.periodNumber && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    subject == otherTyped.subject && 
    topic == otherTyped.topic && 
    classSubject == otherTyped.classSubject && 
    subjectRef == otherTyped.subjectRef && 
    schoolClass == otherTyped.schoolClass;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, classId.hashCode, dayOfWeek.hashCode, periodNumber.hashCode, classSubjectId.hashCode, subjectId.hashCode, subject.hashCode, topic.hashCode, classSubject.hashCode, subjectRef.hashCode, schoolClass.hashCode]);
  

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
    if (topic != null) {
      json['topic'] = nativeToJson<String?>(topic);
    }
    if (classSubject != null) {
      json['classSubject'] = classSubject!.toJson();
    }
    if (subjectRef != null) {
      json['subjectRef'] = subjectRef!.toJson();
    }
    json['schoolClass'] = schoolClass.toJson();
    return json;
  }

  GetTeacherWorkspaceTimetable({
    required this.id,
    required this.classId,
    required this.dayOfWeek,
    required this.periodNumber,
    this.classSubjectId,
    this.subjectId,
    required this.subject,
    this.topic,
    this.classSubject,
    this.subjectRef,
    required this.schoolClass,
  });
}

@immutable
class GetTeacherWorkspaceTimetableClassSubject {
  final String id;
  final String subjectName;
  final String? teacherId;
  GetTeacherWorkspaceTimetableClassSubject.fromJson(dynamic json):
  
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

    final GetTeacherWorkspaceTimetableClassSubject otherTyped = other as GetTeacherWorkspaceTimetableClassSubject;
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

  GetTeacherWorkspaceTimetableClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetTeacherWorkspaceTimetableSubjectRef {
  final String id;
  final String name;
  GetTeacherWorkspaceTimetableSubjectRef.fromJson(dynamic json):
  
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

    final GetTeacherWorkspaceTimetableSubjectRef otherTyped = other as GetTeacherWorkspaceTimetableSubjectRef;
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

  GetTeacherWorkspaceTimetableSubjectRef({
    required this.id,
    required this.name,
  });
}

@immutable
class GetTeacherWorkspaceTimetableSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String? classTeacherId;
  GetTeacherWorkspaceTimetableSchoolClass.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  classTeacherId = json['classTeacherId'] == null ? null : nativeFromJson<String>(json['classTeacherId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetTeacherWorkspaceTimetableSchoolClass otherTyped = other as GetTeacherWorkspaceTimetableSchoolClass;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    classTeacherId == otherTyped.classTeacherId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode, classTeacherId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    if (classTeacherId != null) {
      json['classTeacherId'] = nativeToJson<String?>(classTeacherId);
    }
    return json;
  }

  GetTeacherWorkspaceTimetableSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    this.classTeacherId,
  });
}

@immutable
class GetTeacherWorkspaceTeacherSubjects {
  final String id;
  final String teacherId;
  final String classId;
  final String? classSubjectId;
  final String subjectName;
  final GetTeacherWorkspaceTeacherSubjectsSchoolClass schoolClass;
  final GetTeacherWorkspaceTeacherSubjectsClassSubject? classSubject;
  GetTeacherWorkspaceTeacherSubjects.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  teacherId = nativeFromJson<String>(json['teacherId']),
  classId = nativeFromJson<String>(json['classId']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  subjectName = nativeFromJson<String>(json['subjectName']),
  schoolClass = GetTeacherWorkspaceTeacherSubjectsSchoolClass.fromJson(json['schoolClass']),
  classSubject = json['classSubject'] == null ? null : GetTeacherWorkspaceTeacherSubjectsClassSubject.fromJson(json['classSubject']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetTeacherWorkspaceTeacherSubjects otherTyped = other as GetTeacherWorkspaceTeacherSubjects;
    return id == otherTyped.id && 
    teacherId == otherTyped.teacherId && 
    classId == otherTyped.classId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectName == otherTyped.subjectName && 
    schoolClass == otherTyped.schoolClass && 
    classSubject == otherTyped.classSubject;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, teacherId.hashCode, classId.hashCode, classSubjectId.hashCode, subjectName.hashCode, schoolClass.hashCode, classSubject.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['teacherId'] = nativeToJson<String>(teacherId);
    json['classId'] = nativeToJson<String>(classId);
    if (classSubjectId != null) {
      json['classSubjectId'] = nativeToJson<String?>(classSubjectId);
    }
    json['subjectName'] = nativeToJson<String>(subjectName);
    json['schoolClass'] = schoolClass.toJson();
    if (classSubject != null) {
      json['classSubject'] = classSubject!.toJson();
    }
    return json;
  }

  GetTeacherWorkspaceTeacherSubjects({
    required this.id,
    required this.teacherId,
    required this.classId,
    this.classSubjectId,
    required this.subjectName,
    required this.schoolClass,
    this.classSubject,
  });
}

@immutable
class GetTeacherWorkspaceTeacherSubjectsSchoolClass {
  final String id;
  final int grade;
  final String section;
  GetTeacherWorkspaceTeacherSubjectsSchoolClass.fromJson(dynamic json):
  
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

    final GetTeacherWorkspaceTeacherSubjectsSchoolClass otherTyped = other as GetTeacherWorkspaceTeacherSubjectsSchoolClass;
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

  GetTeacherWorkspaceTeacherSubjectsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
  });
}

@immutable
class GetTeacherWorkspaceTeacherSubjectsClassSubject {
  final String id;
  final String subjectName;
  final String? teacherId;
  GetTeacherWorkspaceTeacherSubjectsClassSubject.fromJson(dynamic json):
  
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

    final GetTeacherWorkspaceTeacherSubjectsClassSubject otherTyped = other as GetTeacherWorkspaceTeacherSubjectsClassSubject;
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

  GetTeacherWorkspaceTeacherSubjectsClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetTeacherWorkspaceAssignments {
  final String id;
  final String classId;
  final String? classSubjectId;
  final String? subjectId;
  final String title;
  final String? description;
  final String? fileUrl;
  final DateTime? dueDate;
  GetTeacherWorkspaceAssignments.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  classId = nativeFromJson<String>(json['classId']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  subjectId = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']),
  title = nativeFromJson<String>(json['title']),
  description = json['description'] == null ? null : nativeFromJson<String>(json['description']),
  fileUrl = json['fileUrl'] == null ? null : nativeFromJson<String>(json['fileUrl']),
  dueDate = json['dueDate'] == null ? null : nativeFromJson<DateTime>(json['dueDate']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetTeacherWorkspaceAssignments otherTyped = other as GetTeacherWorkspaceAssignments;
    return id == otherTyped.id && 
    classId == otherTyped.classId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    title == otherTyped.title && 
    description == otherTyped.description && 
    fileUrl == otherTyped.fileUrl && 
    dueDate == otherTyped.dueDate;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, classId.hashCode, classSubjectId.hashCode, subjectId.hashCode, title.hashCode, description.hashCode, fileUrl.hashCode, dueDate.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['classId'] = nativeToJson<String>(classId);
    if (classSubjectId != null) {
      json['classSubjectId'] = nativeToJson<String?>(classSubjectId);
    }
    if (subjectId != null) {
      json['subjectId'] = nativeToJson<String?>(subjectId);
    }
    json['title'] = nativeToJson<String>(title);
    if (description != null) {
      json['description'] = nativeToJson<String?>(description);
    }
    if (fileUrl != null) {
      json['fileUrl'] = nativeToJson<String?>(fileUrl);
    }
    if (dueDate != null) {
      json['dueDate'] = nativeToJson<DateTime?>(dueDate);
    }
    return json;
  }

  GetTeacherWorkspaceAssignments({
    required this.id,
    required this.classId,
    this.classSubjectId,
    this.subjectId,
    required this.title,
    this.description,
    this.fileUrl,
    this.dueDate,
  });
}

@immutable
class GetTeacherWorkspaceClassWindowEntries {
  final String id;
  final String classId;
  final DateTime date;
  final int periodNumber;
  final String? classSubjectId;
  final String? subjectId;
  final String subject;
  final GetTeacherWorkspaceClassWindowEntriesClassSubject? classSubject;
  final String description;
  GetTeacherWorkspaceClassWindowEntries.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  classId = nativeFromJson<String>(json['classId']),
  date = nativeFromJson<DateTime>(json['date']),
  periodNumber = nativeFromJson<int>(json['periodNumber']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  subjectId = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']),
  subject = nativeFromJson<String>(json['subject']),
  classSubject = json['classSubject'] == null ? null : GetTeacherWorkspaceClassWindowEntriesClassSubject.fromJson(json['classSubject']),
  description = nativeFromJson<String>(json['description']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetTeacherWorkspaceClassWindowEntries otherTyped = other as GetTeacherWorkspaceClassWindowEntries;
    return id == otherTyped.id && 
    classId == otherTyped.classId && 
    date == otherTyped.date && 
    periodNumber == otherTyped.periodNumber && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    subject == otherTyped.subject && 
    classSubject == otherTyped.classSubject && 
    description == otherTyped.description;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, classId.hashCode, date.hashCode, periodNumber.hashCode, classSubjectId.hashCode, subjectId.hashCode, subject.hashCode, classSubject.hashCode, description.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['classId'] = nativeToJson<String>(classId);
    json['date'] = nativeToJson<DateTime>(date);
    json['periodNumber'] = nativeToJson<int>(periodNumber);
    if (classSubjectId != null) {
      json['classSubjectId'] = nativeToJson<String?>(classSubjectId);
    }
    if (subjectId != null) {
      json['subjectId'] = nativeToJson<String?>(subjectId);
    }
    json['subject'] = nativeToJson<String>(subject);
    if (classSubject != null) {
      json['classSubject'] = classSubject!.toJson();
    }
    json['description'] = nativeToJson<String>(description);
    return json;
  }

  GetTeacherWorkspaceClassWindowEntries({
    required this.id,
    required this.classId,
    required this.date,
    required this.periodNumber,
    this.classSubjectId,
    this.subjectId,
    required this.subject,
    this.classSubject,
    required this.description,
  });
}

@immutable
class GetTeacherWorkspaceClassWindowEntriesClassSubject {
  final String id;
  final String subjectName;
  GetTeacherWorkspaceClassWindowEntriesClassSubject.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  subjectName = nativeFromJson<String>(json['subjectName']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetTeacherWorkspaceClassWindowEntriesClassSubject otherTyped = other as GetTeacherWorkspaceClassWindowEntriesClassSubject;
    return id == otherTyped.id && 
    subjectName == otherTyped.subjectName;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, subjectName.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['subjectName'] = nativeToJson<String>(subjectName);
    return json;
  }

  GetTeacherWorkspaceClassWindowEntriesClassSubject({
    required this.id,
    required this.subjectName,
  });
}

@immutable
class GetTeacherWorkspaceData {
  final List<GetTeacherWorkspaceUsers> users;
  final List<GetTeacherWorkspaceClasses> classes;
  final List<GetTeacherWorkspaceTimetable> timetable;
  final List<GetTeacherWorkspaceTeacherSubjects> teacherSubjects;
  final List<GetTeacherWorkspaceAssignments> assignments;
  final List<GetTeacherWorkspaceClassWindowEntries> classWindowEntries;
  GetTeacherWorkspaceData.fromJson(dynamic json):
  
  users = (json['users'] as List<dynamic>)
        .map((e) => GetTeacherWorkspaceUsers.fromJson(e))
        .toList(),
  classes = (json['classes'] as List<dynamic>)
        .map((e) => GetTeacherWorkspaceClasses.fromJson(e))
        .toList(),
  timetable = (json['timetable'] as List<dynamic>)
        .map((e) => GetTeacherWorkspaceTimetable.fromJson(e))
        .toList(),
  teacherSubjects = (json['teacherSubjects'] as List<dynamic>)
        .map((e) => GetTeacherWorkspaceTeacherSubjects.fromJson(e))
        .toList(),
  assignments = (json['assignments'] as List<dynamic>)
        .map((e) => GetTeacherWorkspaceAssignments.fromJson(e))
        .toList(),
  classWindowEntries = (json['classWindowEntries'] as List<dynamic>)
        .map((e) => GetTeacherWorkspaceClassWindowEntries.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetTeacherWorkspaceData otherTyped = other as GetTeacherWorkspaceData;
    return users == otherTyped.users && 
    classes == otherTyped.classes && 
    timetable == otherTyped.timetable && 
    teacherSubjects == otherTyped.teacherSubjects && 
    assignments == otherTyped.assignments && 
    classWindowEntries == otherTyped.classWindowEntries;
    
  }
  @override
  int get hashCode => Object.hashAll([users.hashCode, classes.hashCode, timetable.hashCode, teacherSubjects.hashCode, assignments.hashCode, classWindowEntries.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['users'] = users.map((e) => e.toJson()).toList();
    json['classes'] = classes.map((e) => e.toJson()).toList();
    json['timetable'] = timetable.map((e) => e.toJson()).toList();
    json['teacherSubjects'] = teacherSubjects.map((e) => e.toJson()).toList();
    json['assignments'] = assignments.map((e) => e.toJson()).toList();
    json['classWindowEntries'] = classWindowEntries.map((e) => e.toJson()).toList();
    return json;
  }

  GetTeacherWorkspaceData({
    required this.users,
    required this.classes,
    required this.timetable,
    required this.teacherSubjects,
    required this.assignments,
    required this.classWindowEntries,
  });
}

@immutable
class GetTeacherWorkspaceVariables {
  final DateTime date;
  late final Optional<int>limit;
  late final Optional<int>offset;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetTeacherWorkspaceVariables.fromJson(Map<String, dynamic> json):
  
  date = nativeFromJson<DateTime>(json['date']) {
  
  
  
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

    final GetTeacherWorkspaceVariables otherTyped = other as GetTeacherWorkspaceVariables;
    return date == otherTyped.date && 
    limit == otherTyped.limit && 
    offset == otherTyped.offset;
    
  }
  @override
  int get hashCode => Object.hashAll([date.hashCode, limit.hashCode, offset.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['date'] = nativeToJson<DateTime>(date);
    if(limit.state == OptionalState.set) {
      json['limit'] = limit.toJson();
    }
    if(offset.state == OptionalState.set) {
      json['offset'] = offset.toJson();
    }
    return json;
  }

  GetTeacherWorkspaceVariables({
    required this.date,
    required this.limit,
    required this.offset,
  });
}

