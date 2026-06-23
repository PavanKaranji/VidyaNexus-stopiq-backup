part of 'schoolerp.dart';

class CreateBranchFeeSettingVariablesBuilder {
  String organizationId;
  String branchId;
  Optional<bool> _reminderOnlyMode = Optional.optional(nativeFromJson, nativeToJson);
  Optional<bool> _closeRequiresPaid = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  CreateBranchFeeSettingVariablesBuilder reminderOnlyMode(bool t) {
   _reminderOnlyMode.value = t;
   return this;
  }
  CreateBranchFeeSettingVariablesBuilder closeRequiresPaid(bool t) {
   _closeRequiresPaid.value = t;
   return this;
  }

  CreateBranchFeeSettingVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,});
  Deserializer<CreateBranchFeeSettingData> dataDeserializer = (dynamic json)  => CreateBranchFeeSettingData.fromJson(jsonDecode(json));
  Serializer<CreateBranchFeeSettingVariables> varsSerializer = (CreateBranchFeeSettingVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateBranchFeeSettingData, CreateBranchFeeSettingVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateBranchFeeSettingData, CreateBranchFeeSettingVariables> ref() {
    CreateBranchFeeSettingVariables vars= CreateBranchFeeSettingVariables(organizationId: organizationId,branchId: branchId,reminderOnlyMode: _reminderOnlyMode,closeRequiresPaid: _closeRequiresPaid,);
    return _dataConnect.mutation("CreateBranchFeeSetting", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateBranchFeeSettingBranchFeeSettingInsert {
  final String id;
  CreateBranchFeeSettingBranchFeeSettingInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateBranchFeeSettingBranchFeeSettingInsert otherTyped = other as CreateBranchFeeSettingBranchFeeSettingInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateBranchFeeSettingBranchFeeSettingInsert({
    required this.id,
  });
}

@immutable
class CreateBranchFeeSettingData {
  final CreateBranchFeeSettingBranchFeeSettingInsert branchFeeSetting_insert;
  CreateBranchFeeSettingData.fromJson(dynamic json):
  
  branchFeeSetting_insert = CreateBranchFeeSettingBranchFeeSettingInsert.fromJson(json['branchFeeSetting_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateBranchFeeSettingData otherTyped = other as CreateBranchFeeSettingData;
    return branchFeeSetting_insert == otherTyped.branchFeeSetting_insert;
    
  }
  @override
  int get hashCode => branchFeeSetting_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branchFeeSetting_insert'] = branchFeeSetting_insert.toJson();
    return json;
  }

  CreateBranchFeeSettingData({
    required this.branchFeeSetting_insert,
  });
}

@immutable
class CreateBranchFeeSettingVariables {
  final String organizationId;
  final String branchId;
  late final Optional<bool>reminderOnlyMode;
  late final Optional<bool>closeRequiresPaid;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateBranchFeeSettingVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']) {
  
  
  
  
    reminderOnlyMode = Optional.optional(nativeFromJson, nativeToJson);
    reminderOnlyMode.value = json['reminderOnlyMode'] == null ? null : nativeFromJson<bool>(json['reminderOnlyMode']);
  
  
    closeRequiresPaid = Optional.optional(nativeFromJson, nativeToJson);
    closeRequiresPaid.value = json['closeRequiresPaid'] == null ? null : nativeFromJson<bool>(json['closeRequiresPaid']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateBranchFeeSettingVariables otherTyped = other as CreateBranchFeeSettingVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    reminderOnlyMode == otherTyped.reminderOnlyMode && 
    closeRequiresPaid == otherTyped.closeRequiresPaid;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, reminderOnlyMode.hashCode, closeRequiresPaid.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    if(reminderOnlyMode.state == OptionalState.set) {
      json['reminderOnlyMode'] = reminderOnlyMode.toJson();
    }
    if(closeRequiresPaid.state == OptionalState.set) {
      json['closeRequiresPaid'] = closeRequiresPaid.toJson();
    }
    return json;
  }

  CreateBranchFeeSettingVariables({
    required this.organizationId,
    required this.branchId,
    required this.reminderOnlyMode,
    required this.closeRequiresPaid,
  });
}

