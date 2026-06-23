part of 'schoolerp.dart';

class RemoveClassSubjectVariablesBuilder {
  String classSubjectId;

  final FirebaseDataConnect _dataConnect;
  RemoveClassSubjectVariablesBuilder(this._dataConnect, {required  this.classSubjectId,});
  Deserializer<RemoveClassSubjectData> dataDeserializer = (dynamic json)  => RemoveClassSubjectData.fromJson(jsonDecode(json));
  Serializer<RemoveClassSubjectVariables> varsSerializer = (RemoveClassSubjectVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<RemoveClassSubjectData, RemoveClassSubjectVariables>> execute() {
    return ref().execute();
  }

  MutationRef<RemoveClassSubjectData, RemoveClassSubjectVariables> ref() {
    RemoveClassSubjectVariables vars= RemoveClassSubjectVariables(classSubjectId: classSubjectId,);
    return _dataConnect.mutation("RemoveClassSubject", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class RemoveClassSubjectClassSubjectUpdate {
  final String id;
  RemoveClassSubjectClassSubjectUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RemoveClassSubjectClassSubjectUpdate otherTyped = other as RemoveClassSubjectClassSubjectUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  RemoveClassSubjectClassSubjectUpdate({
    required this.id,
  });
}

@immutable
class RemoveClassSubjectData {
  final RemoveClassSubjectClassSubjectUpdate? classSubject_update;
  RemoveClassSubjectData.fromJson(dynamic json):
  
  classSubject_update = json['classSubject_update'] == null ? null : RemoveClassSubjectClassSubjectUpdate.fromJson(json['classSubject_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RemoveClassSubjectData otherTyped = other as RemoveClassSubjectData;
    return classSubject_update == otherTyped.classSubject_update;
    
  }
  @override
  int get hashCode => classSubject_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (classSubject_update != null) {
      json['classSubject_update'] = classSubject_update!.toJson();
    }
    return json;
  }

  RemoveClassSubjectData({
    this.classSubject_update,
  });
}

@immutable
class RemoveClassSubjectVariables {
  final String classSubjectId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  RemoveClassSubjectVariables.fromJson(Map<String, dynamic> json):
  
  classSubjectId = nativeFromJson<String>(json['classSubjectId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RemoveClassSubjectVariables otherTyped = other as RemoveClassSubjectVariables;
    return classSubjectId == otherTyped.classSubjectId;
    
  }
  @override
  int get hashCode => classSubjectId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['classSubjectId'] = nativeToJson<String>(classSubjectId);
    return json;
  }

  RemoveClassSubjectVariables({
    required this.classSubjectId,
  });
}

