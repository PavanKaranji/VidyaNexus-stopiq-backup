part of 'schoolerp.dart';

class UpdateDeviceTokenVariablesBuilder {
  String deviceTokenId;
  Optional<String> _platform = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _deviceId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<bool> _isActive = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  UpdateDeviceTokenVariablesBuilder platform(String t) {
   _platform.value = t;
   return this;
  }
  UpdateDeviceTokenVariablesBuilder deviceId(String? t) {
   _deviceId.value = t;
   return this;
  }
  UpdateDeviceTokenVariablesBuilder isActive(bool t) {
   _isActive.value = t;
   return this;
  }

  UpdateDeviceTokenVariablesBuilder(this._dataConnect, {required  this.deviceTokenId,});
  Deserializer<UpdateDeviceTokenData> dataDeserializer = (dynamic json)  => UpdateDeviceTokenData.fromJson(jsonDecode(json));
  Serializer<UpdateDeviceTokenVariables> varsSerializer = (UpdateDeviceTokenVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateDeviceTokenData, UpdateDeviceTokenVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateDeviceTokenData, UpdateDeviceTokenVariables> ref() {
    UpdateDeviceTokenVariables vars= UpdateDeviceTokenVariables(deviceTokenId: deviceTokenId,platform: _platform,deviceId: _deviceId,isActive: _isActive,);
    return _dataConnect.mutation("UpdateDeviceToken", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateDeviceTokenDeviceTokenUpdate {
  final String id;
  UpdateDeviceTokenDeviceTokenUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateDeviceTokenDeviceTokenUpdate otherTyped = other as UpdateDeviceTokenDeviceTokenUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateDeviceTokenDeviceTokenUpdate({
    required this.id,
  });
}

@immutable
class UpdateDeviceTokenData {
  final UpdateDeviceTokenDeviceTokenUpdate? deviceToken_update;
  UpdateDeviceTokenData.fromJson(dynamic json):
  
  deviceToken_update = json['deviceToken_update'] == null ? null : UpdateDeviceTokenDeviceTokenUpdate.fromJson(json['deviceToken_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateDeviceTokenData otherTyped = other as UpdateDeviceTokenData;
    return deviceToken_update == otherTyped.deviceToken_update;
    
  }
  @override
  int get hashCode => deviceToken_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (deviceToken_update != null) {
      json['deviceToken_update'] = deviceToken_update!.toJson();
    }
    return json;
  }

  UpdateDeviceTokenData({
    this.deviceToken_update,
  });
}

@immutable
class UpdateDeviceTokenVariables {
  final String deviceTokenId;
  late final Optional<String>platform;
  late final Optional<String>deviceId;
  late final Optional<bool>isActive;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateDeviceTokenVariables.fromJson(Map<String, dynamic> json):
  
  deviceTokenId = nativeFromJson<String>(json['deviceTokenId']) {
  
  
  
    platform = Optional.optional(nativeFromJson, nativeToJson);
    platform.value = json['platform'] == null ? null : nativeFromJson<String>(json['platform']);
  
  
    deviceId = Optional.optional(nativeFromJson, nativeToJson);
    deviceId.value = json['deviceId'] == null ? null : nativeFromJson<String>(json['deviceId']);
  
  
    isActive = Optional.optional(nativeFromJson, nativeToJson);
    isActive.value = json['isActive'] == null ? null : nativeFromJson<bool>(json['isActive']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateDeviceTokenVariables otherTyped = other as UpdateDeviceTokenVariables;
    return deviceTokenId == otherTyped.deviceTokenId && 
    platform == otherTyped.platform && 
    deviceId == otherTyped.deviceId && 
    isActive == otherTyped.isActive;
    
  }
  @override
  int get hashCode => Object.hashAll([deviceTokenId.hashCode, platform.hashCode, deviceId.hashCode, isActive.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['deviceTokenId'] = nativeToJson<String>(deviceTokenId);
    if(platform.state == OptionalState.set) {
      json['platform'] = platform.toJson();
    }
    if(deviceId.state == OptionalState.set) {
      json['deviceId'] = deviceId.toJson();
    }
    if(isActive.state == OptionalState.set) {
      json['isActive'] = isActive.toJson();
    }
    return json;
  }

  UpdateDeviceTokenVariables({
    required this.deviceTokenId,
    required this.platform,
    required this.deviceId,
    required this.isActive,
  });
}

