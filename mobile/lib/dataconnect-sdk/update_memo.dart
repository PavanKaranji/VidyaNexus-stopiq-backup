part of 'schoolerp.dart';

class UpdateMemoVariablesBuilder {
  String memoId;
  Optional<String> _classId = Optional.optional(nativeFromJson, nativeToJson);
  String title;
  String message;

  final FirebaseDataConnect _dataConnect;  UpdateMemoVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }

  UpdateMemoVariablesBuilder(this._dataConnect, {required  this.memoId,required  this.title,required  this.message,});
  Deserializer<UpdateMemoData> dataDeserializer = (dynamic json)  => UpdateMemoData.fromJson(jsonDecode(json));
  Serializer<UpdateMemoVariables> varsSerializer = (UpdateMemoVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateMemoData, UpdateMemoVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateMemoData, UpdateMemoVariables> ref() {
    UpdateMemoVariables vars= UpdateMemoVariables(memoId: memoId,classId: _classId,title: title,message: message,);
    return _dataConnect.mutation("UpdateMemo", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateMemoMemoUpdate {
  final String id;
  UpdateMemoMemoUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateMemoMemoUpdate otherTyped = other as UpdateMemoMemoUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateMemoMemoUpdate({
    required this.id,
  });
}

@immutable
class UpdateMemoData {
  final UpdateMemoMemoUpdate? memo_update;
  UpdateMemoData.fromJson(dynamic json):
  
  memo_update = json['memo_update'] == null ? null : UpdateMemoMemoUpdate.fromJson(json['memo_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateMemoData otherTyped = other as UpdateMemoData;
    return memo_update == otherTyped.memo_update;
    
  }
  @override
  int get hashCode => memo_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (memo_update != null) {
      json['memo_update'] = memo_update!.toJson();
    }
    return json;
  }

  UpdateMemoData({
    this.memo_update,
  });
}

@immutable
class UpdateMemoVariables {
  final String memoId;
  late final Optional<String>classId;
  final String title;
  final String message;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateMemoVariables.fromJson(Map<String, dynamic> json):
  
  memoId = nativeFromJson<String>(json['memoId']),
  title = nativeFromJson<String>(json['title']),
  message = nativeFromJson<String>(json['message']) {
  
  
  
    classId = Optional.optional(nativeFromJson, nativeToJson);
    classId.value = json['classId'] == null ? null : nativeFromJson<String>(json['classId']);
  
  
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateMemoVariables otherTyped = other as UpdateMemoVariables;
    return memoId == otherTyped.memoId && 
    classId == otherTyped.classId && 
    title == otherTyped.title && 
    message == otherTyped.message;
    
  }
  @override
  int get hashCode => Object.hashAll([memoId.hashCode, classId.hashCode, title.hashCode, message.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['memoId'] = nativeToJson<String>(memoId);
    if(classId.state == OptionalState.set) {
      json['classId'] = classId.toJson();
    }
    json['title'] = nativeToJson<String>(title);
    json['message'] = nativeToJson<String>(message);
    return json;
  }

  UpdateMemoVariables({
    required this.memoId,
    required this.classId,
    required this.title,
    required this.message,
  });
}

