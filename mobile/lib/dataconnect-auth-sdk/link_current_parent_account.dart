part of 'mobileauth.dart';

class LinkCurrentParentAccountVariablesBuilder {
  String userId;

  final FirebaseDataConnect _dataConnect;
  LinkCurrentParentAccountVariablesBuilder(this._dataConnect, {required  this.userId,});
  Deserializer<LinkCurrentParentAccountData> dataDeserializer = (dynamic json)  => LinkCurrentParentAccountData.fromJson(jsonDecode(json));
  Serializer<LinkCurrentParentAccountVariables> varsSerializer = (LinkCurrentParentAccountVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<LinkCurrentParentAccountData, LinkCurrentParentAccountVariables>> execute() {
    return ref().execute();
  }

  MutationRef<LinkCurrentParentAccountData, LinkCurrentParentAccountVariables> ref() {
    LinkCurrentParentAccountVariables vars= LinkCurrentParentAccountVariables(userId: userId,);
    return _dataConnect.mutation("LinkCurrentParentAccount", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class LinkCurrentParentAccountUserUpdate {
  final String id;
  LinkCurrentParentAccountUserUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final LinkCurrentParentAccountUserUpdate otherTyped = other as LinkCurrentParentAccountUserUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  LinkCurrentParentAccountUserUpdate({
    required this.id,
  });
}

@immutable
class LinkCurrentParentAccountData {
  final LinkCurrentParentAccountUserUpdate? user_update;
  LinkCurrentParentAccountData.fromJson(dynamic json):
  
  user_update = json['user_update'] == null ? null : LinkCurrentParentAccountUserUpdate.fromJson(json['user_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final LinkCurrentParentAccountData otherTyped = other as LinkCurrentParentAccountData;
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

  LinkCurrentParentAccountData({
    this.user_update,
  });
}

@immutable
class LinkCurrentParentAccountVariables {
  final String userId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  LinkCurrentParentAccountVariables.fromJson(Map<String, dynamic> json):
  
  userId = nativeFromJson<String>(json['userId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final LinkCurrentParentAccountVariables otherTyped = other as LinkCurrentParentAccountVariables;
    return userId == otherTyped.userId;
    
  }
  @override
  int get hashCode => userId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['userId'] = nativeToJson<String>(userId);
    return json;
  }

  LinkCurrentParentAccountVariables({
    required this.userId,
  });
}

