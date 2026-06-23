part of 'schoolerp.dart';

class CreateTeacherSubjectVariablesBuilder {
  String organizationId;
  String branchId;
  String teacherId;
  String classId;
  String classSubjectId;
  String subjectName;

  final FirebaseDataConnect _dataConnect;
  CreateTeacherSubjectVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.teacherId,required  this.classId,required  this.classSubjectId,required  this.subjectName,});
  Deserializer<CreateTeacherSubjectData> dataDeserializer = (dynamic json)  => CreateTeacherSubjectData.fromJson(jsonDecode(json));
  Serializer<CreateTeacherSubjectVariables> varsSerializer = (CreateTeacherSubjectVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateTeacherSubjectData, CreateTeacherSubjectVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateTeacherSubjectData, CreateTeacherSubjectVariables> ref() {
    CreateTeacherSubjectVariables vars= CreateTeacherSubjectVariables(organizationId: organizationId,branchId: branchId,teacherId: teacherId,classId: classId,classSubjectId: classSubjectId,subjectName: subjectName,);
    return _dataConnect.mutation("CreateTeacherSubject", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateTeacherSubjectTeacherSubjectInsert {
  final String id;
  CreateTeacherSubjectTeacherSubjectInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateTeacherSubjectTeacherSubjectInsert otherTyped = other as CreateTeacherSubjectTeacherSubjectInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateTeacherSubjectTeacherSubjectInsert({
    required this.id,
  });
}

@immutable
class CreateTeacherSubjectData {
  final CreateTeacherSubjectTeacherSubjectInsert teacherSubject_insert;
  CreateTeacherSubjectData.fromJson(dynamic json):
  
  teacherSubject_insert = CreateTeacherSubjectTeacherSubjectInsert.fromJson(json['teacherSubject_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateTeacherSubjectData otherTyped = other as CreateTeacherSubjectData;
    return teacherSubject_insert == otherTyped.teacherSubject_insert;
    
  }
  @override
  int get hashCode => teacherSubject_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['teacherSubject_insert'] = teacherSubject_insert.toJson();
    return json;
  }

  CreateTeacherSubjectData({
    required this.teacherSubject_insert,
  });
}

@immutable
class CreateTeacherSubjectVariables {
  final String organizationId;
  final String branchId;
  final String teacherId;
  final String classId;
  final String classSubjectId;
  final String subjectName;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateTeacherSubjectVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  teacherId = nativeFromJson<String>(json['teacherId']),
  classId = nativeFromJson<String>(json['classId']),
  classSubjectId = nativeFromJson<String>(json['classSubjectId']),
  subjectName = nativeFromJson<String>(json['subjectName']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateTeacherSubjectVariables otherTyped = other as CreateTeacherSubjectVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    teacherId == otherTyped.teacherId && 
    classId == otherTyped.classId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectName == otherTyped.subjectName;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, teacherId.hashCode, classId.hashCode, classSubjectId.hashCode, subjectName.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['teacherId'] = nativeToJson<String>(teacherId);
    json['classId'] = nativeToJson<String>(classId);
    json['classSubjectId'] = nativeToJson<String>(classSubjectId);
    json['subjectName'] = nativeToJson<String>(subjectName);
    return json;
  }

  CreateTeacherSubjectVariables({
    required this.organizationId,
    required this.branchId,
    required this.teacherId,
    required this.classId,
    required this.classSubjectId,
    required this.subjectName,
  });
}

