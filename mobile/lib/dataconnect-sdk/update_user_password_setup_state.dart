part of 'schoolerp.dart';

class UpdateUserPasswordSetupStateVariablesBuilder {
  String userId;
  bool requiresPasswordSetup;

  final FirebaseDataConnect _dataConnect;
  UpdateUserPasswordSetupStateVariablesBuilder(this._dataConnect, {required  this.userId,required  this.requiresPasswordSetup,});
  Deserializer<UpdateUserPasswordSetupStateData> dataDeserializer = (dynamic json)  => UpdateUserPasswordSetupStateData.fromJson(jsonDecode(json));
  Serializer<UpdateUserPasswordSetupStateVariables> varsSerializer = (UpdateUserPasswordSetupStateVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateUserPasswordSetupStateData, UpdateUserPasswordSetupStateVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateUserPasswordSetupStateData, UpdateUserPasswordSetupStateVariables> ref() {
    UpdateUserPasswordSetupStateVariables vars= UpdateUserPasswordSetupStateVariables(userId: userId,requiresPasswordSetup: requiresPasswordSetup,);
    return _dataConnect.mutation("UpdateUserPasswordSetupState", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateUserPasswordSetupStateUserUpdate {
  final String id;
  UpdateUserPasswordSetupStateUserUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateUserPasswordSetupStateUserUpdate otherTyped = other as UpdateUserPasswordSetupStateUserUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateUserPasswordSetupStateUserUpdate({
    required this.id,
  });
}

@immutable
class UpdateUserPasswordSetupStateData {
  final UpdateUserPasswordSetupStateUserUpdate? user_update;
  UpdateUserPasswordSetupStateData.fromJson(dynamic json):
  
  user_update = json['user_update'] == null ? null : UpdateUserPasswordSetupStateUserUpdate.fromJson(json['user_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateUserPasswordSetupStateData otherTyped = other as UpdateUserPasswordSetupStateData;
    return user_update == otherTyped.user_update;
    
  }
  @override
  int get hashCode => user_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (user_update != null) {
      json['user_update'] = user_update!.toJson();
    }
    return json;
  }

  UpdateUserPasswordSetupStateData({
    this.user_update,
  });
}

@immutable
class UpdateUserPasswordSetupStateVariables {
  final String userId;
  final bool requiresPasswordSetup;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateUserPasswordSetupStateVariables.fromJson(Map<String, dynamic> json):
  
  userId = nativeFromJson<String>(json['userId']),
  requiresPasswordSetup = nativeFromJson<bool>(json['requiresPasswordSetup']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateUserPasswordSetupStateVariables otherTyped = other as UpdateUserPasswordSetupStateVariables;
    return userId == otherTyped.userId && 
    requiresPasswordSetup == otherTyped.requiresPasswordSetup;
    
  }
  @override
  int get hashCode => Object.hashAll([userId.hashCode, requiresPasswordSetup.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['userId'] = nativeToJson<String>(userId);
    json['requiresPasswordSetup'] = nativeToJson<bool>(requiresPasswordSetup);
    return json;
  }

  UpdateUserPasswordSetupStateVariables({
    required this.userId,
    required this.requiresPasswordSetup,
  });
}

