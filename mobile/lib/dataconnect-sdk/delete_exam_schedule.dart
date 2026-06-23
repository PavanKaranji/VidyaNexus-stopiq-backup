part of 'schoolerp.dart';

class DeleteExamScheduleVariablesBuilder {
  String examScheduleId;

  final FirebaseDataConnect _dataConnect;
  DeleteExamScheduleVariablesBuilder(this._dataConnect, {required  this.examScheduleId,});
  Deserializer<DeleteExamScheduleData> dataDeserializer = (dynamic json)  => DeleteExamScheduleData.fromJson(jsonDecode(json));
  Serializer<DeleteExamScheduleVariables> varsSerializer = (DeleteExamScheduleVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<DeleteExamScheduleData, DeleteExamScheduleVariables>> execute() {
    return ref().execute();
  }

  MutationRef<DeleteExamScheduleData, DeleteExamScheduleVariables> ref() {
    DeleteExamScheduleVariables vars= DeleteExamScheduleVariables(examScheduleId: examScheduleId,);
    return _dataConnect.mutation("DeleteExamSchedule", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class DeleteExamScheduleExamScheduleDelete {
  final String id;
  DeleteExamScheduleExamScheduleDelete.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteExamScheduleExamScheduleDelete otherTyped = other as DeleteExamScheduleExamScheduleDelete;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  DeleteExamScheduleExamScheduleDelete({
    required this.id,
  });
}

@immutable
class DeleteExamScheduleData {
  final DeleteExamScheduleExamScheduleDelete? examSchedule_delete;
  DeleteExamScheduleData.fromJson(dynamic json):
  
  examSchedule_delete = json['examSchedule_delete'] == null ? null : DeleteExamScheduleExamScheduleDelete.fromJson(json['examSchedule_delete']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteExamScheduleData otherTyped = other as DeleteExamScheduleData;
    return examSchedule_delete == otherTyped.examSchedule_delete;
    
  }
  @override
  int get hashCode => examSchedule_delete.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (examSchedule_delete != null) {
      json['examSchedule_delete'] = examSchedule_delete!.toJson();
    }
    return json;
  }

  DeleteExamScheduleData({
    this.examSchedule_delete,
  });
}

@immutable
class DeleteExamScheduleVariables {
  final String examScheduleId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  DeleteExamScheduleVariables.fromJson(Map<String, dynamic> json):
  
  examScheduleId = nativeFromJson<String>(json['examScheduleId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteExamScheduleVariables otherTyped = other as DeleteExamScheduleVariables;
    return examScheduleId == otherTyped.examScheduleId;
    
  }
  @override
  int get hashCode => examScheduleId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['examScheduleId'] = nativeToJson<String>(examScheduleId);
    return json;
  }

  DeleteExamScheduleVariables({
    required this.examScheduleId,
  });
}

