part of 'schoolerp.dart';

class UpdateEventVariablesBuilder {
  String eventId;
  String organizationId;
  String branchId;
  String title;
  Optional<String> _description = Optional.optional(nativeFromJson, nativeToJson);
  DateTime eventDate;

  final FirebaseDataConnect _dataConnect;  UpdateEventVariablesBuilder description(String? t) {
   _description.value = t;
   return this;
  }

  UpdateEventVariablesBuilder(this._dataConnect, {required  this.eventId,required  this.organizationId,required  this.branchId,required  this.title,required  this.eventDate,});
  Deserializer<UpdateEventData> dataDeserializer = (dynamic json)  => UpdateEventData.fromJson(jsonDecode(json));
  Serializer<UpdateEventVariables> varsSerializer = (UpdateEventVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateEventData, UpdateEventVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateEventData, UpdateEventVariables> ref() {
    UpdateEventVariables vars= UpdateEventVariables(eventId: eventId,organizationId: organizationId,branchId: branchId,title: title,description: _description,eventDate: eventDate,);
    return _dataConnect.mutation("UpdateEvent", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateEventEventUpdate {
  final String id;
  UpdateEventEventUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateEventEventUpdate otherTyped = other as UpdateEventEventUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateEventEventUpdate({
    required this.id,
  });
}

@immutable
class UpdateEventData {
  final UpdateEventEventUpdate? event_update;
  UpdateEventData.fromJson(dynamic json):
  
  event_update = json['event_update'] == null ? null : UpdateEventEventUpdate.fromJson(json['event_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateEventData otherTyped = other as UpdateEventData;
    return event_update == otherTyped.event_update;
    
  }
  @override
  int get hashCode => event_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (event_update != null) {
      json['event_update'] = event_update!.toJson();
    }
    return json;
  }

  UpdateEventData({
    this.event_update,
  });
}

@immutable
class UpdateEventVariables {
  final String eventId;
  final String organizationId;
  final String branchId;
  final String title;
  late final Optional<String>description;
  final DateTime eventDate;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateEventVariables.fromJson(Map<String, dynamic> json):
  
  eventId = nativeFromJson<String>(json['eventId']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  title = nativeFromJson<String>(json['title']),
  eventDate = nativeFromJson<DateTime>(json['eventDate']) {
  
  
  
  
  
  
    description = Optional.optional(nativeFromJson, nativeToJson);
    description.value = json['description'] == null ? null : nativeFromJson<String>(json['description']);
  
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateEventVariables otherTyped = other as UpdateEventVariables;
    return eventId == otherTyped.eventId && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    title == otherTyped.title && 
    description == otherTyped.description && 
    eventDate == otherTyped.eventDate;
    
  }
  @override
  int get hashCode => Object.hashAll([eventId.hashCode, organizationId.hashCode, branchId.hashCode, title.hashCode, description.hashCode, eventDate.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['eventId'] = nativeToJson<String>(eventId);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['title'] = nativeToJson<String>(title);
    if(description.state == OptionalState.set) {
      json['description'] = description.toJson();
    }
    json['eventDate'] = nativeToJson<DateTime>(eventDate);
    return json;
  }

  UpdateEventVariables({
    required this.eventId,
    required this.organizationId,
    required this.branchId,
    required this.title,
    required this.description,
    required this.eventDate,
  });
}

