part of 'schoolerp.dart';

class AssignTeacherSubjectVariablesBuilder {
  String organizationId;
  String branchId;
  String teacherId;
  String subjectId;

  final FirebaseDataConnect _dataConnect;
  AssignTeacherSubjectVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.teacherId,required  this.subjectId,});
  Deserializer<AssignTeacherSubjectData> dataDeserializer = (dynamic json)  => AssignTeacherSubjectData.fromJson(jsonDecode(json));
  Serializer<AssignTeacherSubjectVariables> varsSerializer = (AssignTeacherSubjectVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<AssignTeacherSubjectData, AssignTeacherSubjectVariables>> execute() {
    return ref().execute();
  }

  MutationRef<AssignTeacherSubjectData, AssignTeacherSubjectVariables> ref() {
    AssignTeacherSubjectVariables vars= AssignTeacherSubjectVariables(organizationId: organizationId,branchId: branchId,teacherId: teacherId,subjectId: subjectId,);
    return _dataConnect.mutation("AssignTeacherSubject", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class AssignTeacherSubjectTeacherSubjectAssignmentInsert {
  final String id;
  AssignTeacherSubjectTeacherSubjectAssignmentInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final AssignTeacherSubjectTeacherSubjectAssignmentInsert otherTyped = other as AssignTeacherSubjectTeacherSubjectAssignmentInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  AssignTeacherSubjectTeacherSubjectAssignmentInsert({
    required this.id,
  });
}

@immutable
class AssignTeacherSubjectData {
  final AssignTeacherSubjectTeacherSubjectAssignmentInsert teacherSubjectAssignment_insert;
  AssignTeacherSubjectData.fromJson(dynamic json):
  
  teacherSubjectAssignment_insert = AssignTeacherSubjectTeacherSubjectAssignmentInsert.fromJson(json['teacherSubjectAssignment_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final AssignTeacherSubjectData otherTyped = other as AssignTeacherSubjectData;
    return teacherSubjectAssignment_insert == otherTyped.teacherSubjectAssignment_insert;
    
  }
  @override
  int get hashCode => teacherSubjectAssignment_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['teacherSubjectAssignment_insert'] = teacherSubjectAssignment_insert.toJson();
    return json;
  }

  AssignTeacherSubjectData({
    required this.teacherSubjectAssignment_insert,
  });
}

@immutable
class AssignTeacherSubjectVariables {
  final String organizationId;
  final String branchId;
  final String teacherId;
  final String subjectId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  AssignTeacherSubjectVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  teacherId = nativeFromJson<String>(json['teacherId']),
  subjectId = nativeFromJson<String>(json['subjectId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final AssignTeacherSubjectVariables otherTyped = other as AssignTeacherSubjectVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    teacherId == otherTyped.teacherId && 
    subjectId == otherTyped.subjectId;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, teacherId.hashCode, subjectId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['teacherId'] = nativeToJson<String>(teacherId);
    json['subjectId'] = nativeToJson<String>(subjectId);
    return json;
  }

  AssignTeacherSubjectVariables({
    required this.organizationId,
    required this.branchId,
    required this.teacherId,
    required this.subjectId,
  });
}

