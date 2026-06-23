part of 'mobileauth.dart';

class GetStudentsByVerifiedParentPhoneVariablesBuilder {
  
  final FirebaseDataConnect _dataConnect;
  GetStudentsByVerifiedParentPhoneVariablesBuilder(this._dataConnect, );
  Deserializer<GetStudentsByVerifiedParentPhoneData> dataDeserializer = (dynamic json)  => GetStudentsByVerifiedParentPhoneData.fromJson(jsonDecode(json));
  
  Future<QueryResult<GetStudentsByVerifiedParentPhoneData, void>> execute() {
    return ref().execute();
  }

  QueryRef<GetStudentsByVerifiedParentPhoneData, void> ref() {
    
    return _dataConnect.query("GetStudentsByVerifiedParentPhone", dataDeserializer, emptySerializer, null);
  }
}

@immutable
class GetStudentsByVerifiedParentPhoneStudents {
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
  final GetStudentsByVerifiedParentPhoneStudentsSchoolClass schoolClass;
  GetStudentsByVerifiedParentPhoneStudents.fromJson(dynamic json):
  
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
  schoolClass = GetStudentsByVerifiedParentPhoneStudentsSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentsByVerifiedParentPhoneStudents otherTyped = other as GetStudentsByVerifiedParentPhoneStudents;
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

  GetStudentsByVerifiedParentPhoneStudents({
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
class GetStudentsByVerifiedParentPhoneStudentsSchoolClass {
  final String id;
  final int grade;
  final String section;
  GetStudentsByVerifiedParentPhoneStudentsSchoolClass.fromJson(dynamic json):
  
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

    final GetStudentsByVerifiedParentPhoneStudentsSchoolClass otherTyped = other as GetStudentsByVerifiedParentPhoneStudentsSchoolClass;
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

  GetStudentsByVerifiedParentPhoneStudentsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
  });
}

@immutable
class GetStudentsByVerifiedParentPhoneData {
  final List<GetStudentsByVerifiedParentPhoneStudents> students;
  GetStudentsByVerifiedParentPhoneData.fromJson(dynamic json):
  
  students = (json['students'] as List<dynamic>)
        .map((e) => GetStudentsByVerifiedParentPhoneStudents.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetStudentsByVerifiedParentPhoneData otherTyped = other as GetStudentsByVerifiedParentPhoneData;
    return students == otherTyped.students;
    
  }
  @override
  int get hashCode => students.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['students'] = students.map((e) => e.toJson()).toList();
    return json;
  }

  GetStudentsByVerifiedParentPhoneData({
    required this.students,
  });
}

