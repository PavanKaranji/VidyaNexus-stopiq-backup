part of 'schoolerp.dart';

class DeleteClassVariablesBuilder {
  String classId;

  final FirebaseDataConnect _dataConnect;
  DeleteClassVariablesBuilder(this._dataConnect, {required  this.classId,});
  Deserializer<DeleteClassData> dataDeserializer = (dynamic json)  => DeleteClassData.fromJson(jsonDecode(json));
  Serializer<DeleteClassVariables> varsSerializer = (DeleteClassVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<DeleteClassData, DeleteClassVariables>> execute() {
    return ref().execute();
  }

  MutationRef<DeleteClassData, DeleteClassVariables> ref() {
    DeleteClassVariables vars= DeleteClassVariables(classId: classId,);
    return _dataConnect.mutation("DeleteClass", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class DeleteClassClassDelete {
  final String id;
  DeleteClassClassDelete.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteClassClassDelete otherTyped = other as DeleteClassClassDelete;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  DeleteClassClassDelete({
    required this.id,
  });
}

@immutable
class DeleteClassData {
  final DeleteClassClassDelete? class_delete;
  DeleteClassData.fromJson(dynamic json):
  
  class_delete = json['class_delete'] == null ? null : DeleteClassClassDelete.fromJson(json['class_delete']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteClassData otherTyped = other as DeleteClassData;
    return class_delete == otherTyped.class_delete;
    
  }
  @override
  int get hashCode => class_delete.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (class_delete != null) {
      json['class_delete'] = class_delete!.toJson();
    }
    return json;
  }

  DeleteClassData({
    this.class_delete,
  });
}

@immutable
class DeleteClassVariables {
  final String classId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  DeleteClassVariables.fromJson(Map<String, dynamic> json):
  
  classId = nativeFromJson<String>(json['classId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteClassVariables otherTyped = other as DeleteClassVariables;
    return classId == otherTyped.classId;
    
  }
  @override
  int get hashCode => classId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['classId'] = nativeToJson<String>(classId);
    return json;
  }

  DeleteClassVariables({
    required this.classId,
  });
}

