part of 'schoolerp.dart';

class GetLeaveWorkspaceVariablesBuilder {
  String branchId;
  Optional<int> _limit = Optional.optional(nativeFromJson, nativeToJson);
  Optional<int> _offset = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  GetLeaveWorkspaceVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetLeaveWorkspaceVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  GetLeaveWorkspaceVariablesBuilder(this._dataConnect, {required  this.branchId,});
  Deserializer<GetLeaveWorkspaceData> dataDeserializer = (dynamic json)  => GetLeaveWorkspaceData.fromJson(jsonDecode(json));
  Serializer<GetLeaveWorkspaceVariables> varsSerializer = (GetLeaveWorkspaceVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetLeaveWorkspaceData, GetLeaveWorkspaceVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetLeaveWorkspaceData, GetLeaveWorkspaceVariables> ref() {
    GetLeaveWorkspaceVariables vars= GetLeaveWorkspaceVariables(branchId: branchId,limit: _limit,offset: _offset,);
    return _dataConnect.query("GetLeaveWorkspace", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetLeaveWorkspaceCurrentUser {
  final String id;
  final String name;
  final String role;
  final String? branchId;
  GetLeaveWorkspaceCurrentUser.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  role = nativeFromJson<String>(json['role']),
  branchId = json['branchId'] == null ? null : nativeFromJson<String>(json['branchId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetLeaveWorkspaceCurrentUser otherTyped = other as GetLeaveWorkspaceCurrentUser;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    role == otherTyped.role && 
    branchId == otherTyped.branchId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, role.hashCode, branchId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['role'] = nativeToJson<String>(role);
    if (branchId != null) {
      json['branchId'] = nativeToJson<String?>(branchId);
    }
    return json;
  }

  GetLeaveWorkspaceCurrentUser({
    required this.id,
    required this.name,
    required this.role,
    this.branchId,
  });
}

@immutable
class GetLeaveWorkspaceStudents {
  final String id;
  final String name;
  final String classId;
  final GetLeaveWorkspaceStudentsSchoolClass schoolClass;
  GetLeaveWorkspaceStudents.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  classId = nativeFromJson<String>(json['classId']),
  schoolClass = GetLeaveWorkspaceStudentsSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetLeaveWorkspaceStudents otherTyped = other as GetLeaveWorkspaceStudents;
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

  GetLeaveWorkspaceStudents({
    required this.id,
    required this.name,
    required this.classId,
    required this.schoolClass,
  });
}

@immutable
class GetLeaveWorkspaceStudentsSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String? classTeacherId;
  GetLeaveWorkspaceStudentsSchoolClass.fromJson(dynamic json):
  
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

    final GetLeaveWorkspaceStudentsSchoolClass otherTyped = other as GetLeaveWorkspaceStudentsSchoolClass;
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

  GetLeaveWorkspaceStudentsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    this.classTeacherId,
  });
}

@immutable
class GetLeaveWorkspaceClasses {
  final String id;
  final int grade;
  final String section;
  final String? classTeacherId;
  GetLeaveWorkspaceClasses.fromJson(dynamic json):
  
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

    final GetLeaveWorkspaceClasses otherTyped = other as GetLeaveWorkspaceClasses;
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

  GetLeaveWorkspaceClasses({
    required this.id,
    required this.grade,
    required this.section,
    this.classTeacherId,
  });
}

@immutable
class GetLeaveWorkspaceLeaveRequests {
  final String id;
  final String organizationId;
  final String branchId;
  final String? studentId;
  final String? classId;
  final String requesterId;
  final String? approverId;
  final String leaveType;
  final DateTime fromDate;
  final DateTime toDate;
  final String reason;
  final String status;
  final String? approverComment;
  final Timestamp createdAt;
  final GetLeaveWorkspaceLeaveRequestsStudent? student;
  final GetLeaveWorkspaceLeaveRequestsRequester requester;
  final GetLeaveWorkspaceLeaveRequestsApprover? approver;
  GetLeaveWorkspaceLeaveRequests.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  studentId = json['studentId'] == null ? null : nativeFromJson<String>(json['studentId']),
  classId = json['classId'] == null ? null : nativeFromJson<String>(json['classId']),
  requesterId = nativeFromJson<String>(json['requesterId']),
  approverId = json['approverId'] == null ? null : nativeFromJson<String>(json['approverId']),
  leaveType = nativeFromJson<String>(json['leaveType']),
  fromDate = nativeFromJson<DateTime>(json['fromDate']),
  toDate = nativeFromJson<DateTime>(json['toDate']),
  reason = nativeFromJson<String>(json['reason']),
  status = nativeFromJson<String>(json['status']),
  approverComment = json['approverComment'] == null ? null : nativeFromJson<String>(json['approverComment']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  student = json['student'] == null ? null : GetLeaveWorkspaceLeaveRequestsStudent.fromJson(json['student']),
  requester = GetLeaveWorkspaceLeaveRequestsRequester.fromJson(json['requester']),
  approver = json['approver'] == null ? null : GetLeaveWorkspaceLeaveRequestsApprover.fromJson(json['approver']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetLeaveWorkspaceLeaveRequests otherTyped = other as GetLeaveWorkspaceLeaveRequests;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    studentId == otherTyped.studentId && 
    classId == otherTyped.classId && 
    requesterId == otherTyped.requesterId && 
    approverId == otherTyped.approverId && 
    leaveType == otherTyped.leaveType && 
    fromDate == otherTyped.fromDate && 
    toDate == otherTyped.toDate && 
    reason == otherTyped.reason && 
    status == otherTyped.status && 
    approverComment == otherTyped.approverComment && 
    createdAt == otherTyped.createdAt && 
    student == otherTyped.student && 
    requester == otherTyped.requester && 
    approver == otherTyped.approver;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, studentId.hashCode, classId.hashCode, requesterId.hashCode, approverId.hashCode, leaveType.hashCode, fromDate.hashCode, toDate.hashCode, reason.hashCode, status.hashCode, approverComment.hashCode, createdAt.hashCode, student.hashCode, requester.hashCode, approver.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    if (studentId != null) {
      json['studentId'] = nativeToJson<String?>(studentId);
    }
    if (classId != null) {
      json['classId'] = nativeToJson<String?>(classId);
    }
    json['requesterId'] = nativeToJson<String>(requesterId);
    if (approverId != null) {
      json['approverId'] = nativeToJson<String?>(approverId);
    }
    json['leaveType'] = nativeToJson<String>(leaveType);
    json['fromDate'] = nativeToJson<DateTime>(fromDate);
    json['toDate'] = nativeToJson<DateTime>(toDate);
    json['reason'] = nativeToJson<String>(reason);
    json['status'] = nativeToJson<String>(status);
    if (approverComment != null) {
      json['approverComment'] = nativeToJson<String?>(approverComment);
    }
    json['createdAt'] = createdAt.toJson();
    if (student != null) {
      json['student'] = student!.toJson();
    }
    json['requester'] = requester.toJson();
    if (approver != null) {
      json['approver'] = approver!.toJson();
    }
    return json;
  }

  GetLeaveWorkspaceLeaveRequests({
    required this.id,
    required this.organizationId,
    required this.branchId,
    this.studentId,
    this.classId,
    required this.requesterId,
    this.approverId,
    required this.leaveType,
    required this.fromDate,
    required this.toDate,
    required this.reason,
    required this.status,
    this.approverComment,
    required this.createdAt,
    this.student,
    required this.requester,
    this.approver,
  });
}

@immutable
class GetLeaveWorkspaceLeaveRequestsStudent {
  final String id;
  final String name;
  final String? parentId;
  final GetLeaveWorkspaceLeaveRequestsStudentSchoolClass schoolClass;
  final GetLeaveWorkspaceLeaveRequestsStudentParent? parent;
  GetLeaveWorkspaceLeaveRequestsStudent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  parentId = json['parentId'] == null ? null : nativeFromJson<String>(json['parentId']),
  schoolClass = GetLeaveWorkspaceLeaveRequestsStudentSchoolClass.fromJson(json['schoolClass']),
  parent = json['parent'] == null ? null : GetLeaveWorkspaceLeaveRequestsStudentParent.fromJson(json['parent']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetLeaveWorkspaceLeaveRequestsStudent otherTyped = other as GetLeaveWorkspaceLeaveRequestsStudent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    parentId == otherTyped.parentId && 
    schoolClass == otherTyped.schoolClass && 
    parent == otherTyped.parent;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, parentId.hashCode, schoolClass.hashCode, parent.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (parentId != null) {
      json['parentId'] = nativeToJson<String?>(parentId);
    }
    json['schoolClass'] = schoolClass.toJson();
    if (parent != null) {
      json['parent'] = parent!.toJson();
    }
    return json;
  }

  GetLeaveWorkspaceLeaveRequestsStudent({
    required this.id,
    required this.name,
    this.parentId,
    required this.schoolClass,
    this.parent,
  });
}

@immutable
class GetLeaveWorkspaceLeaveRequestsStudentSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String? classTeacherId;
  GetLeaveWorkspaceLeaveRequestsStudentSchoolClass.fromJson(dynamic json):
  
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

    final GetLeaveWorkspaceLeaveRequestsStudentSchoolClass otherTyped = other as GetLeaveWorkspaceLeaveRequestsStudentSchoolClass;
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

  GetLeaveWorkspaceLeaveRequestsStudentSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    this.classTeacherId,
  });
}

@immutable
class GetLeaveWorkspaceLeaveRequestsStudentParent {
  final String id;
  final String name;
  final String? phone;
  final String email;
  GetLeaveWorkspaceLeaveRequestsStudentParent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  phone = json['phone'] == null ? null : nativeFromJson<String>(json['phone']),
  email = nativeFromJson<String>(json['email']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetLeaveWorkspaceLeaveRequestsStudentParent otherTyped = other as GetLeaveWorkspaceLeaveRequestsStudentParent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    phone == otherTyped.phone && 
    email == otherTyped.email;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, phone.hashCode, email.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (phone != null) {
      json['phone'] = nativeToJson<String?>(phone);
    }
    json['email'] = nativeToJson<String>(email);
    return json;
  }

  GetLeaveWorkspaceLeaveRequestsStudentParent({
    required this.id,
    required this.name,
    this.phone,
    required this.email,
  });
}

@immutable
class GetLeaveWorkspaceLeaveRequestsRequester {
  final String id;
  final String name;
  final String role;
  GetLeaveWorkspaceLeaveRequestsRequester.fromJson(dynamic json):
  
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

    final GetLeaveWorkspaceLeaveRequestsRequester otherTyped = other as GetLeaveWorkspaceLeaveRequestsRequester;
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

  GetLeaveWorkspaceLeaveRequestsRequester({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetLeaveWorkspaceLeaveRequestsApprover {
  final String id;
  final String name;
  final String role;
  GetLeaveWorkspaceLeaveRequestsApprover.fromJson(dynamic json):
  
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

    final GetLeaveWorkspaceLeaveRequestsApprover otherTyped = other as GetLeaveWorkspaceLeaveRequestsApprover;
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

  GetLeaveWorkspaceLeaveRequestsApprover({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetLeaveWorkspaceData {
  final List<GetLeaveWorkspaceCurrentUser> currentUser;
  final List<GetLeaveWorkspaceStudents> students;
  final List<GetLeaveWorkspaceClasses> classes;
  final List<GetLeaveWorkspaceLeaveRequests> leaveRequests;
  GetLeaveWorkspaceData.fromJson(dynamic json):
  
  currentUser = (json['currentUser'] as List<dynamic>)
        .map((e) => GetLeaveWorkspaceCurrentUser.fromJson(e))
        .toList(),
  students = (json['students'] as List<dynamic>)
        .map((e) => GetLeaveWorkspaceStudents.fromJson(e))
        .toList(),
  classes = (json['classes'] as List<dynamic>)
        .map((e) => GetLeaveWorkspaceClasses.fromJson(e))
        .toList(),
  leaveRequests = (json['leaveRequests'] as List<dynamic>)
        .map((e) => GetLeaveWorkspaceLeaveRequests.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetLeaveWorkspaceData otherTyped = other as GetLeaveWorkspaceData;
    return currentUser == otherTyped.currentUser && 
    students == otherTyped.students && 
    classes == otherTyped.classes && 
    leaveRequests == otherTyped.leaveRequests;
    
  }
  @override
  int get hashCode => Object.hashAll([currentUser.hashCode, students.hashCode, classes.hashCode, leaveRequests.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['currentUser'] = currentUser.map((e) => e.toJson()).toList();
    json['students'] = students.map((e) => e.toJson()).toList();
    json['classes'] = classes.map((e) => e.toJson()).toList();
    json['leaveRequests'] = leaveRequests.map((e) => e.toJson()).toList();
    return json;
  }

  GetLeaveWorkspaceData({
    required this.currentUser,
    required this.students,
    required this.classes,
    required this.leaveRequests,
  });
}

@immutable
class GetLeaveWorkspaceVariables {
  final String branchId;
  late final Optional<int>limit;
  late final Optional<int>offset;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetLeaveWorkspaceVariables.fromJson(Map<String, dynamic> json):
  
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

    final GetLeaveWorkspaceVariables otherTyped = other as GetLeaveWorkspaceVariables;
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

  GetLeaveWorkspaceVariables({
    required this.branchId,
    required this.limit,
    required this.offset,
  });
}

