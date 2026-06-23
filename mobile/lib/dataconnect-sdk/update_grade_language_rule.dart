part of 'schoolerp.dart';

class UpdateGradeLanguageRuleVariablesBuilder {
  String gradeLanguageRuleId;
  Optional<bool> _studentChoiceEnabled = Optional.optional(nativeFromJson, nativeToJson);
  Optional<bool> _firstLanguageRequired = Optional.optional(nativeFromJson, nativeToJson);
  Optional<bool> _secondLanguageRequired = Optional.optional(nativeFromJson, nativeToJson);
  Optional<bool> _thirdLanguageEnabled = Optional.optional(nativeFromJson, nativeToJson);
  Optional<bool> _thirdLanguageRequired = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  UpdateGradeLanguageRuleVariablesBuilder studentChoiceEnabled(bool t) {
   _studentChoiceEnabled.value = t;
   return this;
  }
  UpdateGradeLanguageRuleVariablesBuilder firstLanguageRequired(bool t) {
   _firstLanguageRequired.value = t;
   return this;
  }
  UpdateGradeLanguageRuleVariablesBuilder secondLanguageRequired(bool t) {
   _secondLanguageRequired.value = t;
   return this;
  }
  UpdateGradeLanguageRuleVariablesBuilder thirdLanguageEnabled(bool t) {
   _thirdLanguageEnabled.value = t;
   return this;
  }
  UpdateGradeLanguageRuleVariablesBuilder thirdLanguageRequired(bool t) {
   _thirdLanguageRequired.value = t;
   return this;
  }

  UpdateGradeLanguageRuleVariablesBuilder(this._dataConnect, {required  this.gradeLanguageRuleId,});
  Deserializer<UpdateGradeLanguageRuleData> dataDeserializer = (dynamic json)  => UpdateGradeLanguageRuleData.fromJson(jsonDecode(json));
  Serializer<UpdateGradeLanguageRuleVariables> varsSerializer = (UpdateGradeLanguageRuleVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateGradeLanguageRuleData, UpdateGradeLanguageRuleVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateGradeLanguageRuleData, UpdateGradeLanguageRuleVariables> ref() {
    UpdateGradeLanguageRuleVariables vars= UpdateGradeLanguageRuleVariables(gradeLanguageRuleId: gradeLanguageRuleId,studentChoiceEnabled: _studentChoiceEnabled,firstLanguageRequired: _firstLanguageRequired,secondLanguageRequired: _secondLanguageRequired,thirdLanguageEnabled: _thirdLanguageEnabled,thirdLanguageRequired: _thirdLanguageRequired,);
    return _dataConnect.mutation("UpdateGradeLanguageRule", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateGradeLanguageRuleGradeLanguageRuleUpdate {
  final String id;
  UpdateGradeLanguageRuleGradeLanguageRuleUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateGradeLanguageRuleGradeLanguageRuleUpdate otherTyped = other as UpdateGradeLanguageRuleGradeLanguageRuleUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateGradeLanguageRuleGradeLanguageRuleUpdate({
    required this.id,
  });
}

@immutable
class UpdateGradeLanguageRuleData {
  final UpdateGradeLanguageRuleGradeLanguageRuleUpdate? gradeLanguageRule_update;
  UpdateGradeLanguageRuleData.fromJson(dynamic json):
  
  gradeLanguageRule_update = json['gradeLanguageRule_update'] == null ? null : UpdateGradeLanguageRuleGradeLanguageRuleUpdate.fromJson(json['gradeLanguageRule_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateGradeLanguageRuleData otherTyped = other as UpdateGradeLanguageRuleData;
    return gradeLanguageRule_update == otherTyped.gradeLanguageRule_update;
    
  }
  @override
  int get hashCode => gradeLanguageRule_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (gradeLanguageRule_update != null) {
      json['gradeLanguageRule_update'] = gradeLanguageRule_update!.toJson();
    }
    return json;
  }

  UpdateGradeLanguageRuleData({
    this.gradeLanguageRule_update,
  });
}

@immutable
class UpdateGradeLanguageRuleVariables {
  final String gradeLanguageRuleId;
  late final Optional<bool>studentChoiceEnabled;
  late final Optional<bool>firstLanguageRequired;
  late final Optional<bool>secondLanguageRequired;
  late final Optional<bool>thirdLanguageEnabled;
  late final Optional<bool>thirdLanguageRequired;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateGradeLanguageRuleVariables.fromJson(Map<String, dynamic> json):
  
  gradeLanguageRuleId = nativeFromJson<String>(json['gradeLanguageRuleId']) {
  
  
  
    studentChoiceEnabled = Optional.optional(nativeFromJson, nativeToJson);
    studentChoiceEnabled.value = json['studentChoiceEnabled'] == null ? null : nativeFromJson<bool>(json['studentChoiceEnabled']);
  
  
    firstLanguageRequired = Optional.optional(nativeFromJson, nativeToJson);
    firstLanguageRequired.value = json['firstLanguageRequired'] == null ? null : nativeFromJson<bool>(json['firstLanguageRequired']);
  
  
    secondLanguageRequired = Optional.optional(nativeFromJson, nativeToJson);
    secondLanguageRequired.value = json['secondLanguageRequired'] == null ? null : nativeFromJson<bool>(json['secondLanguageRequired']);
  
  
    thirdLanguageEnabled = Optional.optional(nativeFromJson, nativeToJson);
    thirdLanguageEnabled.value = json['thirdLanguageEnabled'] == null ? null : nativeFromJson<bool>(json['thirdLanguageEnabled']);
  
  
    thirdLanguageRequired = Optional.optional(nativeFromJson, nativeToJson);
    thirdLanguageRequired.value = json['thirdLanguageRequired'] == null ? null : nativeFromJson<bool>(json['thirdLanguageRequired']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateGradeLanguageRuleVariables otherTyped = other as UpdateGradeLanguageRuleVariables;
    return gradeLanguageRuleId == otherTyped.gradeLanguageRuleId && 
    studentChoiceEnabled == otherTyped.studentChoiceEnabled && 
    firstLanguageRequired == otherTyped.firstLanguageRequired && 
    secondLanguageRequired == otherTyped.secondLanguageRequired && 
    thirdLanguageEnabled == otherTyped.thirdLanguageEnabled && 
    thirdLanguageRequired == otherTyped.thirdLanguageRequired;
    
  }
  @override
  int get hashCode => Object.hashAll([gradeLanguageRuleId.hashCode, studentChoiceEnabled.hashCode, firstLanguageRequired.hashCode, secondLanguageRequired.hashCode, thirdLanguageEnabled.hashCode, thirdLanguageRequired.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['gradeLanguageRuleId'] = nativeToJson<String>(gradeLanguageRuleId);
    if(studentChoiceEnabled.state == OptionalState.set) {
      json['studentChoiceEnabled'] = studentChoiceEnabled.toJson();
    }
    if(firstLanguageRequired.state == OptionalState.set) {
      json['firstLanguageRequired'] = firstLanguageRequired.toJson();
    }
    if(secondLanguageRequired.state == OptionalState.set) {
      json['secondLanguageRequired'] = secondLanguageRequired.toJson();
    }
    if(thirdLanguageEnabled.state == OptionalState.set) {
      json['thirdLanguageEnabled'] = thirdLanguageEnabled.toJson();
    }
    if(thirdLanguageRequired.state == OptionalState.set) {
      json['thirdLanguageRequired'] = thirdLanguageRequired.toJson();
    }
    return json;
  }

  UpdateGradeLanguageRuleVariables({
    required this.gradeLanguageRuleId,
    required this.studentChoiceEnabled,
    required this.firstLanguageRequired,
    required this.secondLanguageRequired,
    required this.thirdLanguageEnabled,
    required this.thirdLanguageRequired,
  });
}

