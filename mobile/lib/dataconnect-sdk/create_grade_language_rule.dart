part of 'schoolerp.dart';

class CreateGradeLanguageRuleVariablesBuilder {
  String organizationId;
  String branchId;
  int grade;
  Optional<bool> _studentChoiceEnabled = Optional.optional(nativeFromJson, nativeToJson);
  Optional<bool> _firstLanguageRequired = Optional.optional(nativeFromJson, nativeToJson);
  Optional<bool> _secondLanguageRequired = Optional.optional(nativeFromJson, nativeToJson);
  Optional<bool> _thirdLanguageEnabled = Optional.optional(nativeFromJson, nativeToJson);
  Optional<bool> _thirdLanguageRequired = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  CreateGradeLanguageRuleVariablesBuilder studentChoiceEnabled(bool t) {
   _studentChoiceEnabled.value = t;
   return this;
  }
  CreateGradeLanguageRuleVariablesBuilder firstLanguageRequired(bool t) {
   _firstLanguageRequired.value = t;
   return this;
  }
  CreateGradeLanguageRuleVariablesBuilder secondLanguageRequired(bool t) {
   _secondLanguageRequired.value = t;
   return this;
  }
  CreateGradeLanguageRuleVariablesBuilder thirdLanguageEnabled(bool t) {
   _thirdLanguageEnabled.value = t;
   return this;
  }
  CreateGradeLanguageRuleVariablesBuilder thirdLanguageRequired(bool t) {
   _thirdLanguageRequired.value = t;
   return this;
  }

  CreateGradeLanguageRuleVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.grade,});
  Deserializer<CreateGradeLanguageRuleData> dataDeserializer = (dynamic json)  => CreateGradeLanguageRuleData.fromJson(jsonDecode(json));
  Serializer<CreateGradeLanguageRuleVariables> varsSerializer = (CreateGradeLanguageRuleVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateGradeLanguageRuleData, CreateGradeLanguageRuleVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateGradeLanguageRuleData, CreateGradeLanguageRuleVariables> ref() {
    CreateGradeLanguageRuleVariables vars= CreateGradeLanguageRuleVariables(organizationId: organizationId,branchId: branchId,grade: grade,studentChoiceEnabled: _studentChoiceEnabled,firstLanguageRequired: _firstLanguageRequired,secondLanguageRequired: _secondLanguageRequired,thirdLanguageEnabled: _thirdLanguageEnabled,thirdLanguageRequired: _thirdLanguageRequired,);
    return _dataConnect.mutation("CreateGradeLanguageRule", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateGradeLanguageRuleGradeLanguageRuleInsert {
  final String id;
  CreateGradeLanguageRuleGradeLanguageRuleInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateGradeLanguageRuleGradeLanguageRuleInsert otherTyped = other as CreateGradeLanguageRuleGradeLanguageRuleInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateGradeLanguageRuleGradeLanguageRuleInsert({
    required this.id,
  });
}

@immutable
class CreateGradeLanguageRuleData {
  final CreateGradeLanguageRuleGradeLanguageRuleInsert gradeLanguageRule_insert;
  CreateGradeLanguageRuleData.fromJson(dynamic json):
  
  gradeLanguageRule_insert = CreateGradeLanguageRuleGradeLanguageRuleInsert.fromJson(json['gradeLanguageRule_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateGradeLanguageRuleData otherTyped = other as CreateGradeLanguageRuleData;
    return gradeLanguageRule_insert == otherTyped.gradeLanguageRule_insert;
    
  }
  @override
  int get hashCode => gradeLanguageRule_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['gradeLanguageRule_insert'] = gradeLanguageRule_insert.toJson();
    return json;
  }

  CreateGradeLanguageRuleData({
    required this.gradeLanguageRule_insert,
  });
}

@immutable
class CreateGradeLanguageRuleVariables {
  final String organizationId;
  final String branchId;
  final int grade;
  late final Optional<bool>studentChoiceEnabled;
  late final Optional<bool>firstLanguageRequired;
  late final Optional<bool>secondLanguageRequired;
  late final Optional<bool>thirdLanguageEnabled;
  late final Optional<bool>thirdLanguageRequired;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateGradeLanguageRuleVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  grade = nativeFromJson<int>(json['grade']) {
  
  
  
  
  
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

    final CreateGradeLanguageRuleVariables otherTyped = other as CreateGradeLanguageRuleVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    grade == otherTyped.grade && 
    studentChoiceEnabled == otherTyped.studentChoiceEnabled && 
    firstLanguageRequired == otherTyped.firstLanguageRequired && 
    secondLanguageRequired == otherTyped.secondLanguageRequired && 
    thirdLanguageEnabled == otherTyped.thirdLanguageEnabled && 
    thirdLanguageRequired == otherTyped.thirdLanguageRequired;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, grade.hashCode, studentChoiceEnabled.hashCode, firstLanguageRequired.hashCode, secondLanguageRequired.hashCode, thirdLanguageEnabled.hashCode, thirdLanguageRequired.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['grade'] = nativeToJson<int>(grade);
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

  CreateGradeLanguageRuleVariables({
    required this.organizationId,
    required this.branchId,
    required this.grade,
    required this.studentChoiceEnabled,
    required this.firstLanguageRequired,
    required this.secondLanguageRequired,
    required this.thirdLanguageEnabled,
    required this.thirdLanguageRequired,
  });
}

