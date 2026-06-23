part of 'schoolerp.dart';

class DeleteActivityVariablesBuilder {
  String activityId;

  final FirebaseDataConnect _dataConnect;
  DeleteActivityVariablesBuilder(this._dataConnect, {required  this.activityId,});
  Deserializer<DeleteActivityData> dataDeserializer = (dynamic json)  => DeleteActivityData.fromJson(jsonDecode(json));
  Serializer<DeleteActivityVariables> varsSerializer = (DeleteActivityVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<DeleteActivityData, DeleteActivityVariables>> execute() {
    return ref().execute();
  }

  MutationRef<DeleteActivityData, DeleteActivityVariables> ref() {
    DeleteActivityVariables vars= DeleteActivityVariables(activityId: activityId,);
    return _dataConnect.mutation("DeleteActivity", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class DeleteActivityActivityDelete {
  final String id;
  DeleteActivityActivityDelete.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteActivityActivityDelete otherTyped = other as DeleteActivityActivityDelete;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  DeleteActivityActivityDelete({
    required this.id,
  });
}

@immutable
class DeleteActivityData {
  final DeleteActivityActivityDelete? activity_delete;
  DeleteActivityData.fromJson(dynamic json):
  
  activity_delete = json['activity_delete'] == null ? null : DeleteActivityActivityDelete.fromJson(json['activity_delete']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteActivityData otherTyped = other as DeleteActivityData;
    return activity_delete == otherTyped.activity_delete;
    
  }
  @override
  int get hashCode => activity_delete.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (activity_delete != null) {
      json['activity_delete'] = activity_delete!.toJson();
    }
    return json;
  }

  DeleteActivityData({
    this.activity_delete,
  });
}

@immutable
class DeleteActivityVariables {
  final String activityId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  DeleteActivityVariables.fromJson(Map<String, dynamic> json):
  
  activityId = nativeFromJson<String>(json['activityId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteActivityVariables otherTyped = other as DeleteActivityVariables;
    return activityId == otherTyped.activityId;
    
  }
  @override
  int get hashCode => activityId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['activityId'] = nativeToJson<String>(activityId);
    return json;
  }

  DeleteActivityVariables({
    required this.activityId,
  });
}

