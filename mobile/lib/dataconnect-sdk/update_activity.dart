part of 'schoolerp.dart';

class UpdateActivityVariablesBuilder {
  String activityId;
  Optional<String> _classId = Optional.optional(nativeFromJson, nativeToJson);
  String title;
  String message;
  Optional<DateTime> _activityDate = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  UpdateActivityVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }
  UpdateActivityVariablesBuilder activityDate(DateTime? t) {
   _activityDate.value = t;
   return this;
  }

  UpdateActivityVariablesBuilder(this._dataConnect, {required  this.activityId,required  this.title,required  this.message,});
  Deserializer<UpdateActivityData> dataDeserializer = (dynamic json)  => UpdateActivityData.fromJson(jsonDecode(json));
  Serializer<UpdateActivityVariables> varsSerializer = (UpdateActivityVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateActivityData, UpdateActivityVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateActivityData, UpdateActivityVariables> ref() {
    UpdateActivityVariables vars= UpdateActivityVariables(activityId: activityId,classId: _classId,title: title,message: message,activityDate: _activityDate,);
    return _dataConnect.mutation("UpdateActivity", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateActivityActivityUpdate {
  final String id;
  UpdateActivityActivityUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateActivityActivityUpdate otherTyped = other as UpdateActivityActivityUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateActivityActivityUpdate({
    required this.id,
  });
}

@immutable
class UpdateActivityData {
  final UpdateActivityActivityUpdate? activity_update;
  UpdateActivityData.fromJson(dynamic json):
  
  activity_update = json['activity_update'] == null ? null : UpdateActivityActivityUpdate.fromJson(json['activity_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateActivityData otherTyped = other as UpdateActivityData;
    return activity_update == otherTyped.activity_update;
    
  }
  @override
  int get hashCode => activity_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (activity_update != null) {
      json['activity_update'] = activity_update!.toJson();
    }
    return json;
  }

  UpdateActivityData({
    this.activity_update,
  });
}

@immutable
class UpdateActivityVariables {
  final String activityId;
  late final Optional<String>classId;
  final String title;
  final String message;
  late final Optional<DateTime>activityDate;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateActivityVariables.fromJson(Map<String, dynamic> json):
  
  activityId = nativeFromJson<String>(json['activityId']),
  title = nativeFromJson<String>(json['title']),
  message = nativeFromJson<String>(json['message']) {
  
  
  
    classId = Optional.optional(nativeFromJson, nativeToJson);
    classId.value = json['classId'] == null ? null : nativeFromJson<String>(json['classId']);
  
  
  
  
    activityDate = Optional.optional(nativeFromJson, nativeToJson);
    activityDate.value = json['activityDate'] == null ? null : nativeFromJson<DateTime>(json['activityDate']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateActivityVariables otherTyped = other as UpdateActivityVariables;
    return activityId == otherTyped.activityId && 
    classId == otherTyped.classId && 
    title == otherTyped.title && 
    message == otherTyped.message && 
    activityDate == otherTyped.activityDate;
    
  }
  @override
  int get hashCode => Object.hashAll([activityId.hashCode, classId.hashCode, title.hashCode, message.hashCode, activityDate.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['activityId'] = nativeToJson<String>(activityId);
    if(classId.state == OptionalState.set) {
      json['classId'] = classId.toJson();
    }
    json['title'] = nativeToJson<String>(title);
    json['message'] = nativeToJson<String>(message);
    if(activityDate.state == OptionalState.set) {
      json['activityDate'] = activityDate.toJson();
    }
    return json;
  }

  UpdateActivityVariables({
    required this.activityId,
    required this.classId,
    required this.title,
    required this.message,
    required this.activityDate,
  });
}

