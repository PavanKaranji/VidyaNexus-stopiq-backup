part of 'schoolerp.dart';

class AssignTeacherClassVariablesBuilder {
  String organizationId;
  String branchId;
  String teacherId;
  String classId;

  final FirebaseDataConnect _dataConnect;
  AssignTeacherClassVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.teacherId,required  this.classId,});
  Deserializer<AssignTeacherClassData> dataDeserializer = (dynamic json)  => AssignTeacherClassData.fromJson(jsonDecode(json));
  Serializer<AssignTeacherClassVariables> varsSerializer = (AssignTeacherClassVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<AssignTeacherClassData, AssignTeacherClassVariables>> execute() {
    return ref().execute();
  }

  MutationRef<AssignTeacherClassData, AssignTeacherClassVariables> ref() {
    AssignTeacherClassVariables vars= AssignTeacherClassVariables(organizationId: organizationId,branchId: branchId,teacherId: teacherId,classId: classId,);
    return _dataConnect.mutation("AssignTeacherClass", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class AssignTeacherClassTeacherClassAssignmentInsert {
  final String id;
  AssignTeacherClassTeacherClassAssignmentInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final AssignTeacherClassTeacherClassAssignmentInsert otherTyped = other as AssignTeacherClassTeacherClassAssignmentInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  AssignTeacherClassTeacherClassAssignmentInsert({
    required this.id,
  });
}

@immutable
class AssignTeacherClassData {
  final AssignTeacherClassTeacherClassAssignmentInsert teacherClassAssignment_insert;
  AssignTeacherClassData.fromJson(dynamic json):
  
  teacherClassAssignment_insert = AssignTeacherClassTeacherClassAssignmentInsert.fromJson(json['teacherClassAssignment_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final AssignTeacherClassData otherTyped = other as AssignTeacherClassData;
    return teacherClassAssignment_insert == otherTyped.teacherClassAssignment_insert;
    
  }
  @override
  int get hashCode => teacherClassAssignment_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['teacherClassAssignment_insert'] = teacherClassAssignment_insert.toJson();
    return json;
  }

  AssignTeacherClassData({
    required this.teacherClassAssignment_insert,
  });
}

@immutable
class AssignTeacherClassVariables {
  final String organizationId;
  final String branchId;
  final String teacherId;
  final String classId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  AssignTeacherClassVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  teacherId = nativeFromJson<String>(json['teacherId']),
  classId = nativeFromJson<String>(json['classId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final AssignTeacherClassVariables otherTyped = other as AssignTeacherClassVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    teacherId == otherTyped.teacherId && 
    classId == otherTyped.classId;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, teacherId.hashCode, classId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['teacherId'] = nativeToJson<String>(teacherId);
    json['classId'] = nativeToJson<String>(classId);
    return json;
  }

  AssignTeacherClassVariables({
    required this.organizationId,
    required this.branchId,
    required this.teacherId,
    required this.classId,
  });
}

