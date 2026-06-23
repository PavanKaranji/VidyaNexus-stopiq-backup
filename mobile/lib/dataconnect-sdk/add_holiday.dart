part of 'schoolerp.dart';

class AddHolidayVariablesBuilder {
  String organizationId;
  String branchId;
  String title;
  DateTime date;
  Optional<String> _description = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  AddHolidayVariablesBuilder description(String? t) {
   _description.value = t;
   return this;
  }

  AddHolidayVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.title,required  this.date,});
  Deserializer<AddHolidayData> dataDeserializer = (dynamic json)  => AddHolidayData.fromJson(jsonDecode(json));
  Serializer<AddHolidayVariables> varsSerializer = (AddHolidayVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<AddHolidayData, AddHolidayVariables>> execute() {
    return ref().execute();
  }

  MutationRef<AddHolidayData, AddHolidayVariables> ref() {
    AddHolidayVariables vars= AddHolidayVariables(organizationId: organizationId,branchId: branchId,title: title,date: date,description: _description,);
    return _dataConnect.mutation("AddHoliday", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class AddHolidayHolidayInsert {
  final String id;
  AddHolidayHolidayInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final AddHolidayHolidayInsert otherTyped = other as AddHolidayHolidayInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  AddHolidayHolidayInsert({
    required this.id,
  });
}

@immutable
class AddHolidayData {
  final AddHolidayHolidayInsert holiday_insert;
  AddHolidayData.fromJson(dynamic json):
  
  holiday_insert = AddHolidayHolidayInsert.fromJson(json['holiday_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final AddHolidayData otherTyped = other as AddHolidayData;
    return holiday_insert == otherTyped.holiday_insert;
    
  }
  @override
  int get hashCode => holiday_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['holiday_insert'] = holiday_insert.toJson();
    return json;
  }

  AddHolidayData({
    required this.holiday_insert,
  });
}

@immutable
class AddHolidayVariables {
  final String organizationId;
  final String branchId;
  final String title;
  final DateTime date;
  late final Optional<String>description;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  AddHolidayVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  title = nativeFromJson<String>(json['title']),
  date = nativeFromJson<DateTime>(json['date']) {
  
  
  
  
  
  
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

    final AddHolidayVariables otherTyped = other as AddHolidayVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    title == otherTyped.title && 
    date == otherTyped.date && 
    description == otherTyped.description;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, title.hashCode, date.hashCode, description.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['title'] = nativeToJson<String>(title);
    json['date'] = nativeToJson<DateTime>(date);
    if(description.state == OptionalState.set) {
      json['description'] = description.toJson();
    }
    return json;
  }

  AddHolidayVariables({
    required this.organizationId,
    required this.branchId,
    required this.title,
    required this.date,
    required this.description,
  });
}

