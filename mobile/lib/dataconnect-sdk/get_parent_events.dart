part of 'schoolerp.dart';

class GetParentEventsVariablesBuilder {
  String branchId;
  DateTime date;

  final FirebaseDataConnect _dataConnect;
  GetParentEventsVariablesBuilder(this._dataConnect, {required  this.branchId,required  this.date,});
  Deserializer<GetParentEventsData> dataDeserializer = (dynamic json)  => GetParentEventsData.fromJson(jsonDecode(json));
  Serializer<GetParentEventsVariables> varsSerializer = (GetParentEventsVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetParentEventsData, GetParentEventsVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetParentEventsData, GetParentEventsVariables> ref() {
    GetParentEventsVariables vars= GetParentEventsVariables(branchId: branchId,date: date,);
    return _dataConnect.query("GetParentEvents", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetParentEventsEvents {
  final String id;
  final String branchId;
  final String title;
  final String? description;
  final DateTime eventDate;
  GetParentEventsEvents.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  branchId = nativeFromJson<String>(json['branchId']),
  title = nativeFromJson<String>(json['title']),
  description = json['description'] == null ? null : nativeFromJson<String>(json['description']),
  eventDate = nativeFromJson<DateTime>(json['eventDate']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentEventsEvents otherTyped = other as GetParentEventsEvents;
    return id == otherTyped.id && 
    branchId == otherTyped.branchId && 
    title == otherTyped.title && 
    description == otherTyped.description && 
    eventDate == otherTyped.eventDate;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, branchId.hashCode, title.hashCode, description.hashCode, eventDate.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['branchId'] = nativeToJson<String>(branchId);
    json['title'] = nativeToJson<String>(title);
    if (description != null) {
      json['description'] = nativeToJson<String?>(description);
    }
    json['eventDate'] = nativeToJson<DateTime>(eventDate);
    return json;
  }

  GetParentEventsEvents({
    required this.id,
    required this.branchId,
    required this.title,
    this.description,
    required this.eventDate,
  });
}

@immutable
class GetParentEventsData {
  final List<GetParentEventsEvents> events;
  GetParentEventsData.fromJson(dynamic json):
  
  events = (json['events'] as List<dynamic>)
        .map((e) => GetParentEventsEvents.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentEventsData otherTyped = other as GetParentEventsData;
    return events == otherTyped.events;
    
  }
  @override
  int get hashCode => events.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['events'] = events.map((e) => e.toJson()).toList();
    return json;
  }

  GetParentEventsData({
    required this.events,
  });
}

@immutable
class GetParentEventsVariables {
  final String branchId;
  final DateTime date;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetParentEventsVariables.fromJson(Map<String, dynamic> json):
  
  branchId = nativeFromJson<String>(json['branchId']),
  date = nativeFromJson<DateTime>(json['date']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentEventsVariables otherTyped = other as GetParentEventsVariables;
    return branchId == otherTyped.branchId && 
    date == otherTyped.date;
    
  }
  @override
  int get hashCode => Object.hashAll([branchId.hashCode, date.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branchId'] = nativeToJson<String>(branchId);
    json['date'] = nativeToJson<DateTime>(date);
    return json;
  }

  GetParentEventsVariables({
    required this.branchId,
    required this.date,
  });
}

