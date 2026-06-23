part of 'schoolerp.dart';

class CreateActivityVariablesBuilder {
  String organizationId;
  String branchId;
  Optional<String> _classId = Optional.optional(nativeFromJson, nativeToJson);
  String title;
  String message;
  Optional<DateTime> _activityDate = Optional.optional(nativeFromJson, nativeToJson);
  String createdBy;

  final FirebaseDataConnect _dataConnect;  CreateActivityVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }
  CreateActivityVariablesBuilder activityDate(DateTime? t) {
   _activityDate.value = t;
   return this;
  }

  CreateActivityVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.title,required  this.message,required  this.createdBy,});
  Deserializer<CreateActivityData> dataDeserializer = (dynamic json)  => CreateActivityData.fromJson(jsonDecode(json));
  Serializer<CreateActivityVariables> varsSerializer = (CreateActivityVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateActivityData, CreateActivityVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateActivityData, CreateActivityVariables> ref() {
    CreateActivityVariables vars= CreateActivityVariables(organizationId: organizationId,branchId: branchId,classId: _classId,title: title,message: message,activityDate: _activityDate,createdBy: createdBy,);
    return _dataConnect.mutation("CreateActivity", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateActivityActivityInsert {
  final String id;
  CreateActivityActivityInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateActivityActivityInsert otherTyped = other as CreateActivityActivityInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateActivityActivityInsert({
    required this.id,
  });
}

@immutable
class CreateActivityData {
  final CreateActivityActivityInsert activity_insert;
  CreateActivityData.fromJson(dynamic json):
  
  activity_insert = CreateActivityActivityInsert.fromJson(json['activity_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateActivityData otherTyped = other as CreateActivityData;
    return activity_insert == otherTyped.activity_insert;
    
  }
  @override
  int get hashCode => activity_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['activity_insert'] = activity_insert.toJson();
    return json;
  }

  CreateActivityData({
    required this.activity_insert,
  });
}

@immutable
class CreateActivityVariables {
  final String organizationId;
  final String branchId;
  late final Optional<String>classId;
  final String title;
  final String message;
  late final Optional<DateTime>activityDate;
  final String createdBy;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateActivityVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  title = nativeFromJson<String>(json['title']),
  message = nativeFromJson<String>(json['message']),
  createdBy = nativeFromJson<String>(json['createdBy']) {
  
  
  
  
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

    final CreateActivityVariables otherTyped = other as CreateActivityVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    title == otherTyped.title && 
    message == otherTyped.message && 
    activityDate == otherTyped.activityDate && 
    createdBy == otherTyped.createdBy;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, classId.hashCode, title.hashCode, message.hashCode, activityDate.hashCode, createdBy.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    if(classId.state == OptionalState.set) {
      json['classId'] = classId.toJson();
    }
    json['title'] = nativeToJson<String>(title);
    json['message'] = nativeToJson<String>(message);
    if(activityDate.state == OptionalState.set) {
      json['activityDate'] = activityDate.toJson();
    }
    json['createdBy'] = nativeToJson<String>(createdBy);
    return json;
  }

  CreateActivityVariables({
    required this.organizationId,
    required this.branchId,
    required this.classId,
    required this.title,
    required this.message,
    required this.activityDate,
    required this.createdBy,
  });
}

