part of 'schoolerp.dart';

class RegisterDeviceTokenVariablesBuilder {
  String userId;
  String token;
  Optional<String> _platform = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _deviceId = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  RegisterDeviceTokenVariablesBuilder platform(String t) {
   _platform.value = t;
   return this;
  }
  RegisterDeviceTokenVariablesBuilder deviceId(String? t) {
   _deviceId.value = t;
   return this;
  }

  RegisterDeviceTokenVariablesBuilder(this._dataConnect, {required  this.userId,required  this.token,});
  Deserializer<RegisterDeviceTokenData> dataDeserializer = (dynamic json)  => RegisterDeviceTokenData.fromJson(jsonDecode(json));
  Serializer<RegisterDeviceTokenVariables> varsSerializer = (RegisterDeviceTokenVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<RegisterDeviceTokenData, RegisterDeviceTokenVariables>> execute() {
    return ref().execute();
  }

  MutationRef<RegisterDeviceTokenData, RegisterDeviceTokenVariables> ref() {
    RegisterDeviceTokenVariables vars= RegisterDeviceTokenVariables(userId: userId,token: token,platform: _platform,deviceId: _deviceId,);
    return _dataConnect.mutation("RegisterDeviceToken", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class RegisterDeviceTokenDeviceTokenInsert {
  final String id;
  RegisterDeviceTokenDeviceTokenInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RegisterDeviceTokenDeviceTokenInsert otherTyped = other as RegisterDeviceTokenDeviceTokenInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  RegisterDeviceTokenDeviceTokenInsert({
    required this.id,
  });
}

@immutable
class RegisterDeviceTokenData {
  final RegisterDeviceTokenDeviceTokenInsert deviceToken_insert;
  RegisterDeviceTokenData.fromJson(dynamic json):
  
  deviceToken_insert = RegisterDeviceTokenDeviceTokenInsert.fromJson(json['deviceToken_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RegisterDeviceTokenData otherTyped = other as RegisterDeviceTokenData;
    return deviceToken_insert == otherTyped.deviceToken_insert;
    
  }
  @override
  int get hashCode => deviceToken_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['deviceToken_insert'] = deviceToken_insert.toJson();
    return json;
  }

  RegisterDeviceTokenData({
    required this.deviceToken_insert,
  });
}

@immutable
class RegisterDeviceTokenVariables {
  final String userId;
  final String token;
  late final Optional<String>platform;
  late final Optional<String>deviceId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  RegisterDeviceTokenVariables.fromJson(Map<String, dynamic> json):
  
  userId = nativeFromJson<String>(json['userId']),
  token = nativeFromJson<String>(json['token']) {
  
  
  
  
    platform = Optional.optional(nativeFromJson, nativeToJson);
    platform.value = json['platform'] == null ? null : nativeFromJson<String>(json['platform']);
  
  
    deviceId = Optional.optional(nativeFromJson, nativeToJson);
    deviceId.value = json['deviceId'] == null ? null : nativeFromJson<String>(json['deviceId']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RegisterDeviceTokenVariables otherTyped = other as RegisterDeviceTokenVariables;
    return userId == otherTyped.userId && 
    token == otherTyped.token && 
    platform == otherTyped.platform && 
    deviceId == otherTyped.deviceId;
    
  }
  @override
  int get hashCode => Object.hashAll([userId.hashCode, token.hashCode, platform.hashCode, deviceId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['userId'] = nativeToJson<String>(userId);
    json['token'] = nativeToJson<String>(token);
    if(platform.state == OptionalState.set) {
      json['platform'] = platform.toJson();
    }
    if(deviceId.state == OptionalState.set) {
      json['deviceId'] = deviceId.toJson();
    }
    return json;
  }

  RegisterDeviceTokenVariables({
    required this.userId,
    required this.token,
    required this.platform,
    required this.deviceId,
  });
}

