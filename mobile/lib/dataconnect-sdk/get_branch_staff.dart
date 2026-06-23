part of 'schoolerp.dart';

class GetBranchStaffVariablesBuilder {
  String branchId;

  final FirebaseDataConnect _dataConnect;
  GetBranchStaffVariablesBuilder(this._dataConnect, {required  this.branchId,});
  Deserializer<GetBranchStaffData> dataDeserializer = (dynamic json)  => GetBranchStaffData.fromJson(jsonDecode(json));
  Serializer<GetBranchStaffVariables> varsSerializer = (GetBranchStaffVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetBranchStaffData, GetBranchStaffVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetBranchStaffData, GetBranchStaffVariables> ref() {
    GetBranchStaffVariables vars= GetBranchStaffVariables(branchId: branchId,);
    return _dataConnect.query("GetBranchStaff", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetBranchStaffUsers {
  final String id;
  final String firebaseUid;
  final String name;
  final String email;
  final String? phone;
  final String role;
  final String? branchId;
  final List<GetBranchStaffUsersTeacherSubjectAssignmentsOnTeacher> teacherSubjectAssignments_on_teacher;
  GetBranchStaffUsers.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  firebaseUid = nativeFromJson<String>(json['firebaseUid']),
  name = nativeFromJson<String>(json['name']),
  email = nativeFromJson<String>(json['email']),
  phone = json['phone'] == null ? null : nativeFromJson<String>(json['phone']),
  role = nativeFromJson<String>(json['role']),
  branchId = json['branchId'] == null ? null : nativeFromJson<String>(json['branchId']),
  teacherSubjectAssignments_on_teacher = (json['teacherSubjectAssignments_on_teacher'] as List<dynamic>)
        .map((e) => GetBranchStaffUsersTeacherSubjectAssignmentsOnTeacher.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchStaffUsers otherTyped = other as GetBranchStaffUsers;
    return id == otherTyped.id && 
    firebaseUid == otherTyped.firebaseUid && 
    name == otherTyped.name && 
    email == otherTyped.email && 
    phone == otherTyped.phone && 
    role == otherTyped.role && 
    branchId == otherTyped.branchId && 
    teacherSubjectAssignments_on_teacher == otherTyped.teacherSubjectAssignments_on_teacher;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, firebaseUid.hashCode, name.hashCode, email.hashCode, phone.hashCode, role.hashCode, branchId.hashCode, teacherSubjectAssignments_on_teacher.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['firebaseUid'] = nativeToJson<String>(firebaseUid);
    json['name'] = nativeToJson<String>(name);
    json['email'] = nativeToJson<String>(email);
    if (phone != null) {
      json['phone'] = nativeToJson<String?>(phone);
    }
    json['role'] = nativeToJson<String>(role);
    if (branchId != null) {
      json['branchId'] = nativeToJson<String?>(branchId);
    }
    json['teacherSubjectAssignments_on_teacher'] = teacherSubjectAssignments_on_teacher.map((e) => e.toJson()).toList();
    return json;
  }

  GetBranchStaffUsers({
    required this.id,
    required this.firebaseUid,
    required this.name,
    required this.email,
    this.phone,
    required this.role,
    this.branchId,
    required this.teacherSubjectAssignments_on_teacher,
  });
}

@immutable
class GetBranchStaffUsersTeacherSubjectAssignmentsOnTeacher {
  final String id;
  final String subjectId;
  final GetBranchStaffUsersTeacherSubjectAssignmentsOnTeacherSubject subject;
  GetBranchStaffUsersTeacherSubjectAssignmentsOnTeacher.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  subjectId = nativeFromJson<String>(json['subjectId']),
  subject = GetBranchStaffUsersTeacherSubjectAssignmentsOnTeacherSubject.fromJson(json['subject']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchStaffUsersTeacherSubjectAssignmentsOnTeacher otherTyped = other as GetBranchStaffUsersTeacherSubjectAssignmentsOnTeacher;
    return id == otherTyped.id && 
    subjectId == otherTyped.subjectId && 
    subject == otherTyped.subject;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, subjectId.hashCode, subject.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['subjectId'] = nativeToJson<String>(subjectId);
    json['subject'] = subject.toJson();
    return json;
  }

  GetBranchStaffUsersTeacherSubjectAssignmentsOnTeacher({
    required this.id,
    required this.subjectId,
    required this.subject,
  });
}

@immutable
class GetBranchStaffUsersTeacherSubjectAssignmentsOnTeacherSubject {
  final String id;
  final String name;
  GetBranchStaffUsersTeacherSubjectAssignmentsOnTeacherSubject.fromJson(dynamic json):
  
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

    final GetBranchStaffUsersTeacherSubjectAssignmentsOnTeacherSubject otherTyped = other as GetBranchStaffUsersTeacherSubjectAssignmentsOnTeacherSubject;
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

  GetBranchStaffUsersTeacherSubjectAssignmentsOnTeacherSubject({
    required this.id,
    required this.name,
  });
}

@immutable
class GetBranchStaffStaff {
  final String id;
  final String userId;
  final String designation;
  final bool isClassTeacher;
  final GetBranchStaffStaffUser user;
  GetBranchStaffStaff.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  userId = nativeFromJson<String>(json['userId']),
  designation = nativeFromJson<String>(json['designation']),
  isClassTeacher = nativeFromJson<bool>(json['isClassTeacher']),
  user = GetBranchStaffStaffUser.fromJson(json['user']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchStaffStaff otherTyped = other as GetBranchStaffStaff;
    return id == otherTyped.id && 
    userId == otherTyped.userId && 
    designation == otherTyped.designation && 
    isClassTeacher == otherTyped.isClassTeacher && 
    user == otherTyped.user;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, userId.hashCode, designation.hashCode, isClassTeacher.hashCode, user.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['userId'] = nativeToJson<String>(userId);
    json['designation'] = nativeToJson<String>(designation);
    json['isClassTeacher'] = nativeToJson<bool>(isClassTeacher);
    json['user'] = user.toJson();
    return json;
  }

  GetBranchStaffStaff({
    required this.id,
    required this.userId,
    required this.designation,
    required this.isClassTeacher,
    required this.user,
  });
}

@immutable
class GetBranchStaffStaffUser {
  final String id;
  final String name;
  final String email;
  final String? phone;
  final String role;
  GetBranchStaffStaffUser.fromJson(dynamic json):
  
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

    final GetBranchStaffStaffUser otherTyped = other as GetBranchStaffStaffUser;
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

  GetBranchStaffStaffUser({
    required this.id,
    required this.name,
    required this.email,
    this.phone,
    required this.role,
  });
}

@immutable
class GetBranchStaffData {
  final List<GetBranchStaffUsers> users;
  final List<GetBranchStaffStaff> staff;
  GetBranchStaffData.fromJson(dynamic json):
  
  users = (json['users'] as List<dynamic>)
        .map((e) => GetBranchStaffUsers.fromJson(e))
        .toList(),
  staff = (json['staff'] as List<dynamic>)
        .map((e) => GetBranchStaffStaff.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchStaffData otherTyped = other as GetBranchStaffData;
    return users == otherTyped.users && 
    staff == otherTyped.staff;
    
  }
  @override
  int get hashCode => Object.hashAll([users.hashCode, staff.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['users'] = users.map((e) => e.toJson()).toList();
    json['staff'] = staff.map((e) => e.toJson()).toList();
    return json;
  }

  GetBranchStaffData({
    required this.users,
    required this.staff,
  });
}

@immutable
class GetBranchStaffVariables {
  final String branchId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetBranchStaffVariables.fromJson(Map<String, dynamic> json):
  
  branchId = nativeFromJson<String>(json['branchId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchStaffVariables otherTyped = other as GetBranchStaffVariables;
    return branchId == otherTyped.branchId;
    
  }
  @override
  int get hashCode => branchId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branchId'] = nativeToJson<String>(branchId);
    return json;
  }

  GetBranchStaffVariables({
    required this.branchId,
  });
}

