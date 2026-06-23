part of 'schoolerp.dart';

class AssignClassTeacherVariablesBuilder {
  String classId;
  Optional<String> _classTeacherId = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  AssignClassTeacherVariablesBuilder classTeacherId(String? t) {
   _classTeacherId.value = t;
   return this;
  }

  AssignClassTeacherVariablesBuilder(this._dataConnect, {required  this.classId,});
  Deserializer<AssignClassTeacherData> dataDeserializer = (dynamic json)  => AssignClassTeacherData.fromJson(jsonDecode(json));
  Serializer<AssignClassTeacherVariables> varsSerializer = (AssignClassTeacherVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<AssignClassTeacherData, AssignClassTeacherVariables>> execute() {
    return ref().execute();
  }

  MutationRef<AssignClassTeacherData, AssignClassTeacherVariables> ref() {
    AssignClassTeacherVariables vars= AssignClassTeacherVariables(classId: classId,classTeacherId: _classTeacherId,);
    return _dataConnect.mutation("AssignClassTeacher", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class AssignClassTeacherClassUpdate {
  final String id;
  AssignClassTeacherClassUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final AssignClassTeacherClassUpdate otherTyped = other as AssignClassTeacherClassUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  AssignClassTeacherClassUpdate({
    required this.id,
  });
}

@immutable
class AssignClassTeacherData {
  final AssignClassTeacherClassUpdate? class_update;
  AssignClassTeacherData.fromJson(dynamic json):
  
  class_update = json['class_update'] == null ? null : AssignClassTeacherClassUpdate.fromJson(json['class_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final AssignClassTeacherData otherTyped = other as AssignClassTeacherData;
    return class_update == otherTyped.class_update;
    
  }
  @override
  int get hashCode => class_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (class_update != null) {
      json['class_update'] = class_update!.toJson();
    }
    return json;
  }

  AssignClassTeacherData({
    this.class_update,
  });
}

@immutable
class AssignClassTeacherVariables {
  final String classId;
  late final Optional<String>classTeacherId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  AssignClassTeacherVariables.fromJson(Map<String, dynamic> json):
  
  classId = nativeFromJson<String>(json['classId']) {
  
  
  
    classTeacherId = Optional.optional(nativeFromJson, nativeToJson);
    classTeacherId.value = json['classTeacherId'] == null ? null : nativeFromJson<String>(json['classTeacherId']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final AssignClassTeacherVariables otherTyped = other as AssignClassTeacherVariables;
    return classId == otherTyped.classId && 
    classTeacherId == otherTyped.classTeacherId;
    
  }
  @override
  int get hashCode => Object.hashAll([classId.hashCode, classTeacherId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['classId'] = nativeToJson<String>(classId);
    if(classTeacherId.state == OptionalState.set) {
      json['classTeacherId'] = classTeacherId.toJson();
    }
    return json;
  }

  AssignClassTeacherVariables({
    required this.classId,
    required this.classTeacherId,
  });
}

