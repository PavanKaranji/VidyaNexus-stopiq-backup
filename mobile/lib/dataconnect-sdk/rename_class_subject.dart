part of 'schoolerp.dart';

class RenameClassSubjectVariablesBuilder {
  String classSubjectId;
  String subjectName;

  final FirebaseDataConnect _dataConnect;
  RenameClassSubjectVariablesBuilder(this._dataConnect, {required  this.classSubjectId,required  this.subjectName,});
  Deserializer<RenameClassSubjectData> dataDeserializer = (dynamic json)  => RenameClassSubjectData.fromJson(jsonDecode(json));
  Serializer<RenameClassSubjectVariables> varsSerializer = (RenameClassSubjectVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<RenameClassSubjectData, RenameClassSubjectVariables>> execute() {
    return ref().execute();
  }

  MutationRef<RenameClassSubjectData, RenameClassSubjectVariables> ref() {
    RenameClassSubjectVariables vars= RenameClassSubjectVariables(classSubjectId: classSubjectId,subjectName: subjectName,);
    return _dataConnect.mutation("RenameClassSubject", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class RenameClassSubjectClassSubjectUpdate {
  final String id;
  RenameClassSubjectClassSubjectUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RenameClassSubjectClassSubjectUpdate otherTyped = other as RenameClassSubjectClassSubjectUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  RenameClassSubjectClassSubjectUpdate({
    required this.id,
  });
}

@immutable
class RenameClassSubjectData {
  final RenameClassSubjectClassSubjectUpdate? classSubject_update;
  RenameClassSubjectData.fromJson(dynamic json):
  
  classSubject_update = json['classSubject_update'] == null ? null : RenameClassSubjectClassSubjectUpdate.fromJson(json['classSubject_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RenameClassSubjectData otherTyped = other as RenameClassSubjectData;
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

  RenameClassSubjectData({
    this.classSubject_update,
  });
}

@immutable
class RenameClassSubjectVariables {
  final String classSubjectId;
  final String subjectName;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  RenameClassSubjectVariables.fromJson(Map<String, dynamic> json):
  
  classSubjectId = nativeFromJson<String>(json['classSubjectId']),
  subjectName = nativeFromJson<String>(json['subjectName']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RenameClassSubjectVariables otherTyped = other as RenameClassSubjectVariables;
    return classSubjectId == otherTyped.classSubjectId && 
    subjectName == otherTyped.subjectName;
    
  }
  @override
  int get hashCode => Object.hashAll([classSubjectId.hashCode, subjectName.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['classSubjectId'] = nativeToJson<String>(classSubjectId);
    json['subjectName'] = nativeToJson<String>(subjectName);
    return json;
  }

  RenameClassSubjectVariables({
    required this.classSubjectId,
    required this.subjectName,
  });
}

