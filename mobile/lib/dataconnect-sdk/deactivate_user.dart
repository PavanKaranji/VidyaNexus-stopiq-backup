part of 'schoolerp.dart';

class DeactivateUserVariablesBuilder {
  String userId;

  final FirebaseDataConnect _dataConnect;
  DeactivateUserVariablesBuilder(this._dataConnect, {required  this.userId,});
  Deserializer<DeactivateUserData> dataDeserializer = (dynamic json)  => DeactivateUserData.fromJson(jsonDecode(json));
  Serializer<DeactivateUserVariables> varsSerializer = (DeactivateUserVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<DeactivateUserData, DeactivateUserVariables>> execute() {
    return ref().execute();
  }

  MutationRef<DeactivateUserData, DeactivateUserVariables> ref() {
    DeactivateUserVariables vars= DeactivateUserVariables(userId: userId,);
    return _dataConnect.mutation("DeactivateUser", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class DeactivateUserUserUpdate {
  final String id;
  DeactivateUserUserUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeactivateUserUserUpdate otherTyped = other as DeactivateUserUserUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  DeactivateUserUserUpdate({
    required this.id,
  });
}

@immutable
class DeactivateUserData {
  final DeactivateUserUserUpdate? user_update;
  DeactivateUserData.fromJson(dynamic json):
  
  user_update = json['user_update'] == null ? null : DeactivateUserUserUpdate.fromJson(json['user_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeactivateUserData otherTyped = other as DeactivateUserData;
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

  DeactivateUserData({
    this.user_update,
  });
}

@immutable
class DeactivateUserVariables {
  final String userId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  DeactivateUserVariables.fromJson(Map<String, dynamic> json):
  
  userId = nativeFromJson<String>(json['userId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeactivateUserVariables otherTyped = other as DeactivateUserVariables;
    return userId == otherTyped.userId;
    
  }
  @override
  int get hashCode => userId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['userId'] = nativeToJson<String>(userId);
    return json;
  }

  DeactivateUserVariables({
    required this.userId,
  });
}

