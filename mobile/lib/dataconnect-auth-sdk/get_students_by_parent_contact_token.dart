part of 'mobileauth.dart';

class GetStudentsByParentContactTokenVariablesBuilder {
  String token;

  final FirebaseDataConnect _dataConnect;
  GetStudentsByParentContactTokenVariablesBuilder(this._dataConnect, {required  this.token,});
  Deserializer<GetStudentsByParentContactTokenData> dataDeserializer = (dynamic json)  => GetStudentsByParentContactTokenData.fromJson(jsonDecode(json));
  Serializer<GetStudentsByParentContactTokenVariables> varsSerializer = (GetStudentsByParentContactTokenVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetStudentsByParentContactTokenData, GetStudentsByParentContactTokenVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetStudentsByParentContactTokenData, GetStudentsByParentContactTokenVariables> ref() {
    GetStudentsByParentContactTokenVariables vars= GetStudentsByParentContactTokenVariables(token: token,);
    return _dataConnect.query("GetStudentsByParentContactToken", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetStudentsByParentContactTokenStudents {
  final String id;
  final String organizationId;
  final String branchId;
  final String classId;
  final String? parentId;
  final String name;
  final String? parentPhone;
  final String? parentEmail;
  final String? fatherName;
  final String? motherName;
  final String? parentHighestQualification;
  final GetStudentsByParentContactTokenStudentsSchoolClass schoolClass;
  GetStudentsByParentContactTokenStudents.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  classId = nativeFromJson<String>(json['classId']),
  parentId = json['parentId'] == null ? null : nativeFromJson<String>(json['parentId']),
  name = nativeFromJson<String>(json['name']),
  parentPhone = json['parentPhone'] == null ? null : nativeFromJson<String>(json['parentPhone']),
  parentEmail = json['parentEmail'] == null ? null : nativeFromJson<String>(json['parentEmail']),
  fatherName = json['fatherName'] == null ? null : nativeFromJson<String>(json['fatherName']),
  motherName = json['motherName'] == null ? null : nativeFromJson<String>(json['motherName']),
  parentHighestQualification = json['parentHighestQualification'] == null ? null : nativeFromJson<String>(json['parentHighestQualification']),
  schoolClass = GetStudentsByParentContactTokenStudentsSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentsByParentContactTokenStudents otherTyped = other as GetStudentsByParentContactTokenStudents;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    parentId == otherTyped.parentId && 
    name == otherTyped.name && 
    parentPhone == otherTyped.parentPhone && 
    parentEmail == otherTyped.parentEmail && 
    fatherName == otherTyped.fatherName && 
    motherName == otherTyped.motherName && 
    parentHighestQualification == otherTyped.parentHighestQualification && 
    schoolClass == otherTyped.schoolClass;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, classId.hashCode, parentId.hashCode, name.hashCode, parentPhone.hashCode, parentEmail.hashCode, fatherName.hashCode, motherName.hashCode, parentHighestQualification.hashCode, schoolClass.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['classId'] = nativeToJson<String>(classId);
    if (parentId != null) {
      json['parentId'] = nativeToJson<String?>(parentId);
    }
    json['name'] = nativeToJson<String>(name);
    if (parentPhone != null) {
      json['parentPhone'] = nativeToJson<String?>(parentPhone);
    }
    if (parentEmail != null) {
      json['parentEmail'] = nativeToJson<String?>(parentEmail);
    }
    if (fatherName != null) {
      json['fatherName'] = nativeToJson<String?>(fatherName);
    }
    if (motherName != null) {
      json['motherName'] = nativeToJson<String?>(motherName);
    }
    if (parentHighestQualification != null) {
      json['parentHighestQualification'] = nativeToJson<String?>(parentHighestQualification);
    }
    json['schoolClass'] = schoolClass.toJson();
    return json;
  }

  GetStudentsByParentContactTokenStudents({
    required this.id,
    required this.organizationId,
    required this.branchId,
    required this.classId,
    this.parentId,
    required this.name,
    this.parentPhone,
    this.parentEmail,
    this.fatherName,
    this.motherName,
    this.parentHighestQualification,
    required this.schoolClass,
  });
}

@immutable
class GetStudentsByParentContactTokenStudentsSchoolClass {
  final String id;
  final int grade;
  final String section;
  GetStudentsByParentContactTokenStudentsSchoolClass.fromJson(dynamic json):
  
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

    final GetStudentsByParentContactTokenStudentsSchoolClass otherTyped = other as GetStudentsByParentContactTokenStudentsSchoolClass;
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

  GetStudentsByParentContactTokenStudentsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
  });
}

@immutable
class GetStudentsByParentContactTokenData {
  final List<GetStudentsByParentContactTokenStudents> students;
  GetStudentsByParentContactTokenData.fromJson(dynamic json):
  
  students = (json['students'] as List<dynamic>)
        .map((e) => GetStudentsByParentContactTokenStudents.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentsByParentContactTokenData otherTyped = other as GetStudentsByParentContactTokenData;
    return students == otherTyped.students;
    
  }
  @override
  int get hashCode => students.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['students'] = students.map((e) => e.toJson()).toList();
    return json;
  }

  GetStudentsByParentContactTokenData({
    required this.students,
  });
}

@immutable
class GetStudentsByParentContactTokenVariables {
  final String token;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetStudentsByParentContactTokenVariables.fromJson(Map<String, dynamic> json):
  
  token = nativeFromJson<String>(json['token']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentsByParentContactTokenVariables otherTyped = other as GetStudentsByParentContactTokenVariables;
    return token == otherTyped.token;
    
  }
  @override
  int get hashCode => token.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['token'] = nativeToJson<String>(token);
    return json;
  }

  GetStudentsByParentContactTokenVariables({
    required this.token,
  });
}

