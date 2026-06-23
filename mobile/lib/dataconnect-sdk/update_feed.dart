part of 'schoolerp.dart';

class UpdateFeedVariablesBuilder {
  String feedId;
  Optional<String> _classId = Optional.optional(nativeFromJson, nativeToJson);
  String title;
  String message;
  Optional<String> _externalUrl = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  UpdateFeedVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }
  UpdateFeedVariablesBuilder externalUrl(String? t) {
   _externalUrl.value = t;
   return this;
  }

  UpdateFeedVariablesBuilder(this._dataConnect, {required  this.feedId,required  this.title,required  this.message,});
  Deserializer<UpdateFeedData> dataDeserializer = (dynamic json)  => UpdateFeedData.fromJson(jsonDecode(json));
  Serializer<UpdateFeedVariables> varsSerializer = (UpdateFeedVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateFeedData, UpdateFeedVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateFeedData, UpdateFeedVariables> ref() {
    UpdateFeedVariables vars= UpdateFeedVariables(feedId: feedId,classId: _classId,title: title,message: message,externalUrl: _externalUrl,);
    return _dataConnect.mutation("UpdateFeed", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateFeedFeedUpdate {
  final String id;
  UpdateFeedFeedUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateFeedFeedUpdate otherTyped = other as UpdateFeedFeedUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateFeedFeedUpdate({
    required this.id,
  });
}

@immutable
class UpdateFeedData {
  final UpdateFeedFeedUpdate? feed_update;
  UpdateFeedData.fromJson(dynamic json):
  
  feed_update = json['feed_update'] == null ? null : UpdateFeedFeedUpdate.fromJson(json['feed_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateFeedData otherTyped = other as UpdateFeedData;
    return feed_update == otherTyped.feed_update;
    
  }
  @override
  int get hashCode => feed_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (feed_update != null) {
      json['feed_update'] = feed_update!.toJson();
    }
    return json;
  }

  UpdateFeedData({
    this.feed_update,
  });
}

@immutable
class UpdateFeedVariables {
  final String feedId;
  late final Optional<String>classId;
  final String title;
  final String message;
  late final Optional<String>externalUrl;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateFeedVariables.fromJson(Map<String, dynamic> json):
  
  feedId = nativeFromJson<String>(json['feedId']),
  title = nativeFromJson<String>(json['title']),
  message = nativeFromJson<String>(json['message']) {
  
  
  
    classId = Optional.optional(nativeFromJson, nativeToJson);
    classId.value = json['classId'] == null ? null : nativeFromJson<String>(json['classId']);
  
  
  
  
    externalUrl = Optional.optional(nativeFromJson, nativeToJson);
    externalUrl.value = json['externalUrl'] == null ? null : nativeFromJson<String>(json['externalUrl']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateFeedVariables otherTyped = other as UpdateFeedVariables;
    return feedId == otherTyped.feedId && 
    classId == otherTyped.classId && 
    title == otherTyped.title && 
    message == otherTyped.message && 
    externalUrl == otherTyped.externalUrl;
    
  }
  @override
  int get hashCode => Object.hashAll([feedId.hashCode, classId.hashCode, title.hashCode, message.hashCode, externalUrl.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['feedId'] = nativeToJson<String>(feedId);
    if(classId.state == OptionalState.set) {
      json['classId'] = classId.toJson();
    }
    json['title'] = nativeToJson<String>(title);
    json['message'] = nativeToJson<String>(message);
    if(externalUrl.state == OptionalState.set) {
      json['externalUrl'] = externalUrl.toJson();
    }
    return json;
  }

  UpdateFeedVariables({
    required this.feedId,
    required this.classId,
    required this.title,
    required this.message,
    required this.externalUrl,
  });
}

