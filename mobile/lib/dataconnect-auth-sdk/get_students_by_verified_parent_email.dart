part of 'mobileauth.dart';

class GetStudentsByVerifiedParentEmailVariablesBuilder {
  
  final FirebaseDataConnect _dataConnect;
  GetStudentsByVerifiedParentEmailVariablesBuilder(this._dataConnect, );
  Deserializer<GetStudentsByVerifiedParentEmailData> dataDeserializer = (dynamic json)  => GetStudentsByVerifiedParentEmailData.fromJson(jsonDecode(json));
  
  Future<QueryResult<GetStudentsByVerifiedParentEmailData, void>> execute() {
    return ref().execute();
  }

  QueryRef<GetStudentsByVerifiedParentEmailData, void> ref() {
    
    return _dataConnect.query("GetStudentsByVerifiedParentEmail", dataDeserializer, emptySerializer, null);
  }
}

@immutable
class GetStudentsByVerifiedParentEmailStudents {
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
  final GetStudentsByVerifiedParentEmailStudentsSchoolClass schoolClass;
  GetStudentsByVerifiedParentEmailStudents.fromJson(dynamic json):
  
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
  schoolClass = GetStudentsByVerifiedParentEmailStudentsSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentsByVerifiedParentEmailStudents otherTyped = other as GetStudentsByVerifiedParentEmailStudents;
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
    schoolClass == otherTyped.schoolClass;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, classId.hashCode, parentId.hashCode, name.hashCode, parentPhone.hashCode, parentEmail.hashCode, fatherName.hashCode, motherName.hashCode, schoolClass.hashCode]);
  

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
    json['schoolClass'] = schoolClass.toJson();
    return json;
  }

  GetStudentsByVerifiedParentEmailStudents({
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
    required this.schoolClass,
  });
}

@immutable
class GetStudentsByVerifiedParentEmailStudentsSchoolClass {
  final String id;
  final int grade;
  final String section;
  GetStudentsByVerifiedParentEmailStudentsSchoolClass.fromJson(dynamic json):
  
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

    final GetStudentsByVerifiedParentEmailStudentsSchoolClass otherTyped = other as GetStudentsByVerifiedParentEmailStudentsSchoolClass;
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

  GetStudentsByVerifiedParentEmailStudentsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
  });
}

@immutable
class GetStudentsByVerifiedParentEmailData {
  final List<GetStudentsByVerifiedParentEmailStudents> students;
  GetStudentsByVerifiedParentEmailData.fromJson(dynamic json):
  
  students = (json['students'] as List<dynamic>)
        .map((e) => GetStudentsByVerifiedParentEmailStudents.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentsByVerifiedParentEmailData otherTyped = other as GetStudentsByVerifiedParentEmailData;
    return students == otherTyped.students;
    
  }
  @override
  int get hashCode => students.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['students'] = students.map((e) => e.toJson()).toList();
    return json;
  }

  GetStudentsByVerifiedParentEmailData({
    required this.students,
  });
}

