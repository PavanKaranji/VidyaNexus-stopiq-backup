part of 'schoolerp.dart';

class GetBranchHolidaysVariablesBuilder {
  String branchId;
  DateTime date;

  final FirebaseDataConnect _dataConnect;
  GetBranchHolidaysVariablesBuilder(this._dataConnect, {required  this.branchId,required  this.date,});
  Deserializer<GetBranchHolidaysData> dataDeserializer = (dynamic json)  => GetBranchHolidaysData.fromJson(jsonDecode(json));
  Serializer<GetBranchHolidaysVariables> varsSerializer = (GetBranchHolidaysVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetBranchHolidaysData, GetBranchHolidaysVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetBranchHolidaysData, GetBranchHolidaysVariables> ref() {
    GetBranchHolidaysVariables vars= GetBranchHolidaysVariables(branchId: branchId,date: date,);
    return _dataConnect.query("GetBranchHolidays", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetBranchHolidaysHolidays {
  final String id;
  final String? branchId;
  final String title;
  final DateTime date;
  final String? description;
  GetBranchHolidaysHolidays.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  branchId = json['branchId'] == null ? null : nativeFromJson<String>(json['branchId']),
  title = nativeFromJson<String>(json['title']),
  date = nativeFromJson<DateTime>(json['date']),
  description = json['description'] == null ? null : nativeFromJson<String>(json['description']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchHolidaysHolidays otherTyped = other as GetBranchHolidaysHolidays;
    return id == otherTyped.id && 
    branchId == otherTyped.branchId && 
    title == otherTyped.title && 
    date == otherTyped.date && 
    description == otherTyped.description;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, branchId.hashCode, title.hashCode, date.hashCode, description.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    if (branchId != null) {
      json['branchId'] = nativeToJson<String?>(branchId);
    }
    json['title'] = nativeToJson<String>(title);
    json['date'] = nativeToJson<DateTime>(date);
    if (description != null) {
      json['description'] = nativeToJson<String?>(description);
    }
    return json;
  }

  GetBranchHolidaysHolidays({
    required this.id,
    this.branchId,
    required this.title,
    required this.date,
    this.description,
  });
}

@immutable
class GetBranchHolidaysData {
  final List<GetBranchHolidaysHolidays> holidays;
  GetBranchHolidaysData.fromJson(dynamic json):
  
  holidays = (json['holidays'] as List<dynamic>)
        .map((e) => GetBranchHolidaysHolidays.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchHolidaysData otherTyped = other as GetBranchHolidaysData;
    return holidays == otherTyped.holidays;
    
  }
  @override
  int get hashCode => holidays.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['holidays'] = holidays.map((e) => e.toJson()).toList();
    return json;
  }

  GetBranchHolidaysData({
    required this.holidays,
  });
}

@immutable
class GetBranchHolidaysVariables {
  final String branchId;
  final DateTime date;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetBranchHolidaysVariables.fromJson(Map<String, dynamic> json):
  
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

    final GetBranchHolidaysVariables otherTyped = other as GetBranchHolidaysVariables;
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

  GetBranchHolidaysVariables({
    required this.branchId,
    required this.date,
  });
}

