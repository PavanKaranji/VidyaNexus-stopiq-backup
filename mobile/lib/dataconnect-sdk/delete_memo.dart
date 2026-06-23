part of 'schoolerp.dart';

class DeleteMemoVariablesBuilder {
  String memoId;

  final FirebaseDataConnect _dataConnect;
  DeleteMemoVariablesBuilder(this._dataConnect, {required  this.memoId,});
  Deserializer<DeleteMemoData> dataDeserializer = (dynamic json)  => DeleteMemoData.fromJson(jsonDecode(json));
  Serializer<DeleteMemoVariables> varsSerializer = (DeleteMemoVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<DeleteMemoData, DeleteMemoVariables>> execute() {
    return ref().execute();
  }

  MutationRef<DeleteMemoData, DeleteMemoVariables> ref() {
    DeleteMemoVariables vars= DeleteMemoVariables(memoId: memoId,);
    return _dataConnect.mutation("DeleteMemo", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class DeleteMemoMemoDelete {
  final String id;
  DeleteMemoMemoDelete.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteMemoMemoDelete otherTyped = other as DeleteMemoMemoDelete;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  DeleteMemoMemoDelete({
    required this.id,
  });
}

@immutable
class DeleteMemoData {
  final DeleteMemoMemoDelete? memo_delete;
  DeleteMemoData.fromJson(dynamic json):
  
  memo_delete = json['memo_delete'] == null ? null : DeleteMemoMemoDelete.fromJson(json['memo_delete']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteMemoData otherTyped = other as DeleteMemoData;
    return memo_delete == otherTyped.memo_delete;
    
  }
  @override
  int get hashCode => memo_delete.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (memo_delete != null) {
      json['memo_delete'] = memo_delete!.toJson();
    }
    return json;
  }

  DeleteMemoData({
    this.memo_delete,
  });
}

@immutable
class DeleteMemoVariables {
  final String memoId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  DeleteMemoVariables.fromJson(Map<String, dynamic> json):
  
  memoId = nativeFromJson<String>(json['memoId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteMemoVariables otherTyped = other as DeleteMemoVariables;
    return memoId == otherTyped.memoId;
    
  }
  @override
  int get hashCode => memoId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['memoId'] = nativeToJson<String>(memoId);
    return json;
  }

  DeleteMemoVariables({
    required this.memoId,
  });
}

