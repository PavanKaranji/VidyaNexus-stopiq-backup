part of 'schoolerp.dart';

class UpdateClassSubjectStateVariablesBuilder {
  String classSubjectId;
  String subjectName;
  Optional<String> _teacherId = Optional.optional(nativeFromJson, nativeToJson);
  bool isActive;

  final FirebaseDataConnect _dataConnect;  UpdateClassSubjectStateVariablesBuilder teacherId(String? t) {
   _teacherId.value = t;
   return this;
  }

  UpdateClassSubjectStateVariablesBuilder(this._dataConnect, {required  this.classSubjectId,required  this.subjectName,required  this.isActive,});
  Deserializer<UpdateClassSubjectStateData> dataDeserializer = (dynamic json)  => UpdateClassSubjectStateData.fromJson(jsonDecode(json));
  Serializer<UpdateClassSubjectStateVariables> varsSerializer = (UpdateClassSubjectStateVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateClassSubjectStateData, UpdateClassSubjectStateVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateClassSubjectStateData, UpdateClassSubjectStateVariables> ref() {
    UpdateClassSubjectStateVariables vars= UpdateClassSubjectStateVariables(classSubjectId: classSubjectId,subjectName: subjectName,teacherId: _teacherId,isActive: isActive,);
    return _dataConnect.mutation("UpdateClassSubjectState", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateClassSubjectStateClassSubjectUpdate {
  final String id;
  UpdateClassSubjectStateClassSubjectUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateClassSubjectStateClassSubjectUpdate otherTyped = other as UpdateClassSubjectStateClassSubjectUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateClassSubjectStateClassSubjectUpdate({
    required this.id,
  });
}

@immutable
class UpdateClassSubjectStateData {
  final UpdateClassSubjectStateClassSubjectUpdate? classSubject_update;
  UpdateClassSubjectStateData.fromJson(dynamic json):
  
  classSubject_update = json['classSubject_update'] == null ? null : UpdateClassSubjectStateClassSubjectUpdate.fromJson(json['classSubject_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateClassSubjectStateData otherTyped = other as UpdateClassSubjectStateData;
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

  UpdateClassSubjectStateData({
    this.classSubject_update,
  });
}

@immutable
class UpdateClassSubjectStateVariables {
  final String classSubjectId;
  final String subjectName;
  late final Optional<String>teacherId;
  final bool isActive;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateClassSubjectStateVariables.fromJson(Map<String, dynamic> json):
  
  classSubjectId = nativeFromJson<String>(json['classSubjectId']),
  subjectName = nativeFromJson<String>(json['subjectName']),
  isActive = nativeFromJson<bool>(json['isActive']) {
  
  
  
  
    teacherId = Optional.optional(nativeFromJson, nativeToJson);
    teacherId.value = json['teacherId'] == null ? null : nativeFromJson<String>(json['teacherId']);
  
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateClassSubjectStateVariables otherTyped = other as UpdateClassSubjectStateVariables;
    return classSubjectId == otherTyped.classSubjectId && 
    subjectName == otherTyped.subjectName && 
    teacherId == otherTyped.teacherId && 
    isActive == otherTyped.isActive;
    
  }
  @override
  int get hashCode => Object.hashAll([classSubjectId.hashCode, subjectName.hashCode, teacherId.hashCode, isActive.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['classSubjectId'] = nativeToJson<String>(classSubjectId);
    json['subjectName'] = nativeToJson<String>(subjectName);
    if(teacherId.state == OptionalState.set) {
      json['teacherId'] = teacherId.toJson();
    }
    json['isActive'] = nativeToJson<bool>(isActive);
    return json;
  }

  UpdateClassSubjectStateVariables({
    required this.classSubjectId,
    required this.subjectName,
    required this.teacherId,
    required this.isActive,
  });
}

