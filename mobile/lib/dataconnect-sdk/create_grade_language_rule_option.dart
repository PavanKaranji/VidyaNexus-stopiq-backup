part of 'schoolerp.dart';

class CreateGradeLanguageRuleOptionVariablesBuilder {
  String organizationId;
  String branchId;
  String gradeLanguageRuleId;
  String languageOptionId;
  String languageSlot;
  Optional<bool> _isDefault = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  CreateGradeLanguageRuleOptionVariablesBuilder isDefault(bool t) {
   _isDefault.value = t;
   return this;
  }

  CreateGradeLanguageRuleOptionVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.gradeLanguageRuleId,required  this.languageOptionId,required  this.languageSlot,});
  Deserializer<CreateGradeLanguageRuleOptionData> dataDeserializer = (dynamic json)  => CreateGradeLanguageRuleOptionData.fromJson(jsonDecode(json));
  Serializer<CreateGradeLanguageRuleOptionVariables> varsSerializer = (CreateGradeLanguageRuleOptionVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateGradeLanguageRuleOptionData, CreateGradeLanguageRuleOptionVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateGradeLanguageRuleOptionData, CreateGradeLanguageRuleOptionVariables> ref() {
    CreateGradeLanguageRuleOptionVariables vars= CreateGradeLanguageRuleOptionVariables(organizationId: organizationId,branchId: branchId,gradeLanguageRuleId: gradeLanguageRuleId,languageOptionId: languageOptionId,languageSlot: languageSlot,isDefault: _isDefault,);
    return _dataConnect.mutation("CreateGradeLanguageRuleOption", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateGradeLanguageRuleOptionGradeLanguageRuleOptionInsert {
  final String id;
  CreateGradeLanguageRuleOptionGradeLanguageRuleOptionInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateGradeLanguageRuleOptionGradeLanguageRuleOptionInsert otherTyped = other as CreateGradeLanguageRuleOptionGradeLanguageRuleOptionInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateGradeLanguageRuleOptionGradeLanguageRuleOptionInsert({
    required this.id,
  });
}

@immutable
class CreateGradeLanguageRuleOptionData {
  final CreateGradeLanguageRuleOptionGradeLanguageRuleOptionInsert gradeLanguageRuleOption_insert;
  CreateGradeLanguageRuleOptionData.fromJson(dynamic json):
  
  gradeLanguageRuleOption_insert = CreateGradeLanguageRuleOptionGradeLanguageRuleOptionInsert.fromJson(json['gradeLanguageRuleOption_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateGradeLanguageRuleOptionData otherTyped = other as CreateGradeLanguageRuleOptionData;
    return gradeLanguageRuleOption_insert == otherTyped.gradeLanguageRuleOption_insert;
    
  }
  @override
  int get hashCode => gradeLanguageRuleOption_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['gradeLanguageRuleOption_insert'] = gradeLanguageRuleOption_insert.toJson();
    return json;
  }

  CreateGradeLanguageRuleOptionData({
    required this.gradeLanguageRuleOption_insert,
  });
}

@immutable
class CreateGradeLanguageRuleOptionVariables {
  final String organizationId;
  final String branchId;
  final String gradeLanguageRuleId;
  final String languageOptionId;
  final String languageSlot;
  late final Optional<bool>isDefault;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateGradeLanguageRuleOptionVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  gradeLanguageRuleId = nativeFromJson<String>(json['gradeLanguageRuleId']),
  languageOptionId = nativeFromJson<String>(json['languageOptionId']),
  languageSlot = nativeFromJson<String>(json['languageSlot']) {
  
  
  
  
  
  
  
    isDefault = Optional.optional(nativeFromJson, nativeToJson);
    isDefault.value = json['isDefault'] == null ? null : nativeFromJson<bool>(json['isDefault']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateGradeLanguageRuleOptionVariables otherTyped = other as CreateGradeLanguageRuleOptionVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    gradeLanguageRuleId == otherTyped.gradeLanguageRuleId && 
    languageOptionId == otherTyped.languageOptionId && 
    languageSlot == otherTyped.languageSlot && 
    isDefault == otherTyped.isDefault;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, gradeLanguageRuleId.hashCode, languageOptionId.hashCode, languageSlot.hashCode, isDefault.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['gradeLanguageRuleId'] = nativeToJson<String>(gradeLanguageRuleId);
    json['languageOptionId'] = nativeToJson<String>(languageOptionId);
    json['languageSlot'] = nativeToJson<String>(languageSlot);
    if(isDefault.state == OptionalState.set) {
      json['isDefault'] = isDefault.toJson();
    }
    return json;
  }

  CreateGradeLanguageRuleOptionVariables({
    required this.organizationId,
    required this.branchId,
    required this.gradeLanguageRuleId,
    required this.languageOptionId,
    required this.languageSlot,
    required this.isDefault,
  });
}

