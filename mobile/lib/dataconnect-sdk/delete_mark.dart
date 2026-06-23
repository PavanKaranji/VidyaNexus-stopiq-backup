part of 'schoolerp.dart';

class DeleteMarkVariablesBuilder {
  String markId;

  final FirebaseDataConnect _dataConnect;
  DeleteMarkVariablesBuilder(this._dataConnect, {required  this.markId,});
  Deserializer<DeleteMarkData> dataDeserializer = (dynamic json)  => DeleteMarkData.fromJson(jsonDecode(json));
  Serializer<DeleteMarkVariables> varsSerializer = (DeleteMarkVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<DeleteMarkData, DeleteMarkVariables>> execute() {
    return ref().execute();
  }

  MutationRef<DeleteMarkData, DeleteMarkVariables> ref() {
    DeleteMarkVariables vars= DeleteMarkVariables(markId: markId,);
    return _dataConnect.mutation("DeleteMark", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class DeleteMarkMarkDelete {
  final String id;
  DeleteMarkMarkDelete.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteMarkMarkDelete otherTyped = other as DeleteMarkMarkDelete;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  DeleteMarkMarkDelete({
    required this.id,
  });
}

@immutable
class DeleteMarkData {
  final DeleteMarkMarkDelete? mark_delete;
  DeleteMarkData.fromJson(dynamic json):
  
  mark_delete = json['mark_delete'] == null ? null : DeleteMarkMarkDelete.fromJson(json['mark_delete']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteMarkData otherTyped = other as DeleteMarkData;
    return mark_delete == otherTyped.mark_delete;
    
  }
  @override
  int get hashCode => mark_delete.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (mark_delete != null) {
      json['mark_delete'] = mark_delete!.toJson();
    }
    return json;
  }

  DeleteMarkData({
    this.mark_delete,
  });
}

@immutable
class DeleteMarkVariables {
  final String markId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  DeleteMarkVariables.fromJson(Map<String, dynamic> json):
  
  markId = nativeFromJson<String>(json['markId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteMarkVariables otherTyped = other as DeleteMarkVariables;
    return markId == otherTyped.markId;
    
  }
  @override
  int get hashCode => markId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['markId'] = nativeToJson<String>(markId);
    return json;
  }

  DeleteMarkVariables({
    required this.markId,
  });
}

