part of 'schoolerp.dart';

class UpdateStudentLanguageSelectionVariablesBuilder {
  String studentLanguageSelectionId;
  String languageOptionId;
  Optional<String> _classSubjectId = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  UpdateStudentLanguageSelectionVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }

  UpdateStudentLanguageSelectionVariablesBuilder(this._dataConnect, {required  this.studentLanguageSelectionId,required  this.languageOptionId,});
  Deserializer<UpdateStudentLanguageSelectionData> dataDeserializer = (dynamic json)  => UpdateStudentLanguageSelectionData.fromJson(jsonDecode(json));
  Serializer<UpdateStudentLanguageSelectionVariables> varsSerializer = (UpdateStudentLanguageSelectionVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateStudentLanguageSelectionData, UpdateStudentLanguageSelectionVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateStudentLanguageSelectionData, UpdateStudentLanguageSelectionVariables> ref() {
    UpdateStudentLanguageSelectionVariables vars= UpdateStudentLanguageSelectionVariables(studentLanguageSelectionId: studentLanguageSelectionId,languageOptionId: languageOptionId,classSubjectId: _classSubjectId,);
    return _dataConnect.mutation("UpdateStudentLanguageSelection", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateStudentLanguageSelectionStudentLanguageSelectionUpdate {
  final String id;
  UpdateStudentLanguageSelectionStudentLanguageSelectionUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateStudentLanguageSelectionStudentLanguageSelectionUpdate otherTyped = other as UpdateStudentLanguageSelectionStudentLanguageSelectionUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateStudentLanguageSelectionStudentLanguageSelectionUpdate({
    required this.id,
  });
}

@immutable
class UpdateStudentLanguageSelectionData {
  final UpdateStudentLanguageSelectionStudentLanguageSelectionUpdate? studentLanguageSelection_update;
  UpdateStudentLanguageSelectionData.fromJson(dynamic json):
  
  studentLanguageSelection_update = json['studentLanguageSelection_update'] == null ? null : UpdateStudentLanguageSelectionStudentLanguageSelectionUpdate.fromJson(json['studentLanguageSelection_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateStudentLanguageSelectionData otherTyped = other as UpdateStudentLanguageSelectionData;
    return studentLanguageSelection_update == otherTyped.studentLanguageSelection_update;
    
  }
  @override
  int get hashCode => studentLanguageSelection_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (studentLanguageSelection_update != null) {
      json['studentLanguageSelection_update'] = studentLanguageSelection_update!.toJson();
    }
    return json;
  }

  UpdateStudentLanguageSelectionData({
    this.studentLanguageSelection_update,
  });
}

@immutable
class UpdateStudentLanguageSelectionVariables {
  final String studentLanguageSelectionId;
  final String languageOptionId;
  late final Optional<String>classSubjectId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateStudentLanguageSelectionVariables.fromJson(Map<String, dynamic> json):
  
  studentLanguageSelectionId = nativeFromJson<String>(json['studentLanguageSelectionId']),
  languageOptionId = nativeFromJson<String>(json['languageOptionId']) {
  
  
  
  
    classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
    classSubjectId.value = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateStudentLanguageSelectionVariables otherTyped = other as UpdateStudentLanguageSelectionVariables;
    return studentLanguageSelectionId == otherTyped.studentLanguageSelectionId && 
    languageOptionId == otherTyped.languageOptionId && 
    classSubjectId == otherTyped.classSubjectId;
    
  }
  @override
  int get hashCode => Object.hashAll([studentLanguageSelectionId.hashCode, languageOptionId.hashCode, classSubjectId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['studentLanguageSelectionId'] = nativeToJson<String>(studentLanguageSelectionId);
    json['languageOptionId'] = nativeToJson<String>(languageOptionId);
    if(classSubjectId.state == OptionalState.set) {
      json['classSubjectId'] = classSubjectId.toJson();
    }
    return json;
  }

  UpdateStudentLanguageSelectionVariables({
    required this.studentLanguageSelectionId,
    required this.languageOptionId,
    required this.classSubjectId,
  });
}

