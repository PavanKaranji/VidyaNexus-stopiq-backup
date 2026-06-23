part of 'schoolerp.dart';

class UpdateBranchFeeSettingVariablesBuilder {
  String branchFeeSettingId;
  Optional<bool> _reminderOnlyMode = Optional.optional(nativeFromJson, nativeToJson);
  Optional<bool> _closeRequiresPaid = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  UpdateBranchFeeSettingVariablesBuilder reminderOnlyMode(bool t) {
   _reminderOnlyMode.value = t;
   return this;
  }
  UpdateBranchFeeSettingVariablesBuilder closeRequiresPaid(bool t) {
   _closeRequiresPaid.value = t;
   return this;
  }

  UpdateBranchFeeSettingVariablesBuilder(this._dataConnect, {required  this.branchFeeSettingId,});
  Deserializer<UpdateBranchFeeSettingData> dataDeserializer = (dynamic json)  => UpdateBranchFeeSettingData.fromJson(jsonDecode(json));
  Serializer<UpdateBranchFeeSettingVariables> varsSerializer = (UpdateBranchFeeSettingVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateBranchFeeSettingData, UpdateBranchFeeSettingVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateBranchFeeSettingData, UpdateBranchFeeSettingVariables> ref() {
    UpdateBranchFeeSettingVariables vars= UpdateBranchFeeSettingVariables(branchFeeSettingId: branchFeeSettingId,reminderOnlyMode: _reminderOnlyMode,closeRequiresPaid: _closeRequiresPaid,);
    return _dataConnect.mutation("UpdateBranchFeeSetting", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateBranchFeeSettingBranchFeeSettingUpdate {
  final String id;
  UpdateBranchFeeSettingBranchFeeSettingUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateBranchFeeSettingBranchFeeSettingUpdate otherTyped = other as UpdateBranchFeeSettingBranchFeeSettingUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateBranchFeeSettingBranchFeeSettingUpdate({
    required this.id,
  });
}

@immutable
class UpdateBranchFeeSettingData {
  final UpdateBranchFeeSettingBranchFeeSettingUpdate? branchFeeSetting_update;
  UpdateBranchFeeSettingData.fromJson(dynamic json):
  
  branchFeeSetting_update = json['branchFeeSetting_update'] == null ? null : UpdateBranchFeeSettingBranchFeeSettingUpdate.fromJson(json['branchFeeSetting_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateBranchFeeSettingData otherTyped = other as UpdateBranchFeeSettingData;
    return branchFeeSetting_update == otherTyped.branchFeeSetting_update;
    
  }
  @override
  int get hashCode => branchFeeSetting_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (branchFeeSetting_update != null) {
      json['branchFeeSetting_update'] = branchFeeSetting_update!.toJson();
    }
    return json;
  }

  UpdateBranchFeeSettingData({
    this.branchFeeSetting_update,
  });
}

@immutable
class UpdateBranchFeeSettingVariables {
  final String branchFeeSettingId;
  late final Optional<bool>reminderOnlyMode;
  late final Optional<bool>closeRequiresPaid;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateBranchFeeSettingVariables.fromJson(Map<String, dynamic> json):
  
  branchFeeSettingId = nativeFromJson<String>(json['branchFeeSettingId']) {
  
  
  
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

    final UpdateBranchFeeSettingVariables otherTyped = other as UpdateBranchFeeSettingVariables;
    return branchFeeSettingId == otherTyped.branchFeeSettingId && 
    reminderOnlyMode == otherTyped.reminderOnlyMode && 
    closeRequiresPaid == otherTyped.closeRequiresPaid;
    
  }
  @override
  int get hashCode => Object.hashAll([branchFeeSettingId.hashCode, reminderOnlyMode.hashCode, closeRequiresPaid.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branchFeeSettingId'] = nativeToJson<String>(branchFeeSettingId);
    if(reminderOnlyMode.state == OptionalState.set) {
      json['reminderOnlyMode'] = reminderOnlyMode.toJson();
    }
    if(closeRequiresPaid.state == OptionalState.set) {
      json['closeRequiresPaid'] = closeRequiresPaid.toJson();
    }
    return json;
  }

  UpdateBranchFeeSettingVariables({
    required this.branchFeeSettingId,
    required this.reminderOnlyMode,
    required this.closeRequiresPaid,
  });
}

