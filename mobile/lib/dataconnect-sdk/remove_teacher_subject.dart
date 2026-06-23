part of 'schoolerp.dart';

class RemoveTeacherSubjectVariablesBuilder {
  String id;

  final FirebaseDataConnect _dataConnect;
  RemoveTeacherSubjectVariablesBuilder(this._dataConnect, {required  this.id,});
  Deserializer<RemoveTeacherSubjectData> dataDeserializer = (dynamic json)  => RemoveTeacherSubjectData.fromJson(jsonDecode(json));
  Serializer<RemoveTeacherSubjectVariables> varsSerializer = (RemoveTeacherSubjectVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<RemoveTeacherSubjectData, RemoveTeacherSubjectVariables>> execute() {
    return ref().execute();
  }

  MutationRef<RemoveTeacherSubjectData, RemoveTeacherSubjectVariables> ref() {
    RemoveTeacherSubjectVariables vars= RemoveTeacherSubjectVariables(id: id,);
    return _dataConnect.mutation("RemoveTeacherSubject", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class RemoveTeacherSubjectTeacherSubjectAssignmentDelete {
  final String id;
  RemoveTeacherSubjectTeacherSubjectAssignmentDelete.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RemoveTeacherSubjectTeacherSubjectAssignmentDelete otherTyped = other as RemoveTeacherSubjectTeacherSubjectAssignmentDelete;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  RemoveTeacherSubjectTeacherSubjectAssignmentDelete({
    required this.id,
  });
}

@immutable
class RemoveTeacherSubjectData {
  final RemoveTeacherSubjectTeacherSubjectAssignmentDelete? teacherSubjectAssignment_delete;
  RemoveTeacherSubjectData.fromJson(dynamic json):
  
  teacherSubjectAssignment_delete = json['teacherSubjectAssignment_delete'] == null ? null : RemoveTeacherSubjectTeacherSubjectAssignmentDelete.fromJson(json['teacherSubjectAssignment_delete']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RemoveTeacherSubjectData otherTyped = other as RemoveTeacherSubjectData;
    return teacherSubjectAssignment_delete == otherTyped.teacherSubjectAssignment_delete;
    
  }
  @override
  int get hashCode => teacherSubjectAssignment_delete.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (teacherSubjectAssignment_delete != null) {
      json['teacherSubjectAssignment_delete'] = teacherSubjectAssignment_delete!.toJson();
    }
    return json;
  }

  RemoveTeacherSubjectData({
    this.teacherSubjectAssignment_delete,
  });
}

@immutable
class RemoveTeacherSubjectVariables {
  final String id;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  RemoveTeacherSubjectVariables.fromJson(Map<String, dynamic> json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RemoveTeacherSubjectVariables otherTyped = other as RemoveTeacherSubjectVariables;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  RemoveTeacherSubjectVariables({
    required this.id,
  });
}

