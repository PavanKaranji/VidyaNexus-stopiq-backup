part of 'schoolerp.dart';

class AssignClassSubjectTeacherVariablesBuilder {
  String classSubjectId;
  Optional<String> _teacherId = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  AssignClassSubjectTeacherVariablesBuilder teacherId(String? t) {
   _teacherId.value = t;
   return this;
  }

  AssignClassSubjectTeacherVariablesBuilder(this._dataConnect, {required  this.classSubjectId,});
  Deserializer<AssignClassSubjectTeacherData> dataDeserializer = (dynamic json)  => AssignClassSubjectTeacherData.fromJson(jsonDecode(json));
  Serializer<AssignClassSubjectTeacherVariables> varsSerializer = (AssignClassSubjectTeacherVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<AssignClassSubjectTeacherData, AssignClassSubjectTeacherVariables>> execute() {
    return ref().execute();
  }

  MutationRef<AssignClassSubjectTeacherData, AssignClassSubjectTeacherVariables> ref() {
    AssignClassSubjectTeacherVariables vars= AssignClassSubjectTeacherVariables(classSubjectId: classSubjectId,teacherId: _teacherId,);
    return _dataConnect.mutation("AssignClassSubjectTeacher", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class AssignClassSubjectTeacherClassSubjectUpdate {
  final String id;
  AssignClassSubjectTeacherClassSubjectUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final AssignClassSubjectTeacherClassSubjectUpdate otherTyped = other as AssignClassSubjectTeacherClassSubjectUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  AssignClassSubjectTeacherClassSubjectUpdate({
    required this.id,
  });
}

@immutable
class AssignClassSubjectTeacherData {
  final AssignClassSubjectTeacherClassSubjectUpdate? classSubject_update;
  AssignClassSubjectTeacherData.fromJson(dynamic json):
  
  classSubject_update = json['classSubject_update'] == null ? null : AssignClassSubjectTeacherClassSubjectUpdate.fromJson(json['classSubject_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final AssignClassSubjectTeacherData otherTyped = other as AssignClassSubjectTeacherData;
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

  AssignClassSubjectTeacherData({
    this.classSubject_update,
  });
}

@immutable
class AssignClassSubjectTeacherVariables {
  final String classSubjectId;
  late final Optional<String>teacherId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  AssignClassSubjectTeacherVariables.fromJson(Map<String, dynamic> json):
  
  classSubjectId = nativeFromJson<String>(json['classSubjectId']) {
  
  
  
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

    final AssignClassSubjectTeacherVariables otherTyped = other as AssignClassSubjectTeacherVariables;
    return classSubjectId == otherTyped.classSubjectId && 
    teacherId == otherTyped.teacherId;
    
  }
  @override
  int get hashCode => Object.hashAll([classSubjectId.hashCode, teacherId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['classSubjectId'] = nativeToJson<String>(classSubjectId);
    if(teacherId.state == OptionalState.set) {
      json['teacherId'] = teacherId.toJson();
    }
    return json;
  }

  AssignClassSubjectTeacherVariables({
    required this.classSubjectId,
    required this.teacherId,
  });
}

