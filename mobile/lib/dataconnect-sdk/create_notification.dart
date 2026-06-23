part of 'schoolerp.dart';

class CreateNotificationVariablesBuilder {
  String organizationId;
  String branchId;
  String userId;
  String title;
  String message;
  String type;
  Optional<String> _classId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _studentId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _clickAction = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _metadata = Optional.optional(nativeFromJson, nativeToJson);
  String createdBy;

  final FirebaseDataConnect _dataConnect;  CreateNotificationVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }
  CreateNotificationVariablesBuilder studentId(String? t) {
   _studentId.value = t;
   return this;
  }
  CreateNotificationVariablesBuilder clickAction(String? t) {
   _clickAction.value = t;
   return this;
  }
  CreateNotificationVariablesBuilder metadata(String? t) {
   _metadata.value = t;
   return this;
  }

  CreateNotificationVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.userId,required  this.title,required  this.message,required  this.type,required  this.createdBy,});
  Deserializer<CreateNotificationData> dataDeserializer = (dynamic json)  => CreateNotificationData.fromJson(jsonDecode(json));
  Serializer<CreateNotificationVariables> varsSerializer = (CreateNotificationVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateNotificationData, CreateNotificationVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateNotificationData, CreateNotificationVariables> ref() {
    CreateNotificationVariables vars= CreateNotificationVariables(organizationId: organizationId,branchId: branchId,userId: userId,title: title,message: message,type: type,classId: _classId,studentId: _studentId,clickAction: _clickAction,metadata: _metadata,createdBy: createdBy,);
    return _dataConnect.mutation("CreateNotification", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateNotificationNotificationInsert {
  final String id;
  CreateNotificationNotificationInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateNotificationNotificationInsert otherTyped = other as CreateNotificationNotificationInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateNotificationNotificationInsert({
    required this.id,
  });
}

@immutable
class CreateNotificationData {
  final CreateNotificationNotificationInsert notification_insert;
  CreateNotificationData.fromJson(dynamic json):
  
  notification_insert = CreateNotificationNotificationInsert.fromJson(json['notification_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateNotificationData otherTyped = other as CreateNotificationData;
    return notification_insert == otherTyped.notification_insert;
    
  }
  @override
  int get hashCode => notification_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['notification_insert'] = notification_insert.toJson();
    return json;
  }

  CreateNotificationData({
    required this.notification_insert,
  });
}

@immutable
class CreateNotificationVariables {
  final String organizationId;
  final String branchId;
  final String userId;
  final String title;
  final String message;
  final String type;
  late final Optional<String>classId;
  late final Optional<String>studentId;
  late final Optional<String>clickAction;
  late final Optional<String>metadata;
  final String createdBy;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateNotificationVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  userId = nativeFromJson<String>(json['userId']),
  title = nativeFromJson<String>(json['title']),
  message = nativeFromJson<String>(json['message']),
  type = nativeFromJson<String>(json['type']),
  createdBy = nativeFromJson<String>(json['createdBy']) {
  
  
  
  
  
  
  
  
    classId = Optional.optional(nativeFromJson, nativeToJson);
    classId.value = json['classId'] == null ? null : nativeFromJson<String>(json['classId']);
  
  
    studentId = Optional.optional(nativeFromJson, nativeToJson);
    studentId.value = json['studentId'] == null ? null : nativeFromJson<String>(json['studentId']);
  
  
    clickAction = Optional.optional(nativeFromJson, nativeToJson);
    clickAction.value = json['clickAction'] == null ? null : nativeFromJson<String>(json['clickAction']);
  
  
    metadata = Optional.optional(nativeFromJson, nativeToJson);
    metadata.value = json['metadata'] == null ? null : nativeFromJson<String>(json['metadata']);
  
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateNotificationVariables otherTyped = other as CreateNotificationVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    userId == otherTyped.userId && 
    title == otherTyped.title && 
    message == otherTyped.message && 
    type == otherTyped.type && 
    classId == otherTyped.classId && 
    studentId == otherTyped.studentId && 
    clickAction == otherTyped.clickAction && 
    metadata == otherTyped.metadata && 
    createdBy == otherTyped.createdBy;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, userId.hashCode, title.hashCode, message.hashCode, type.hashCode, classId.hashCode, studentId.hashCode, clickAction.hashCode, metadata.hashCode, createdBy.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['userId'] = nativeToJson<String>(userId);
    json['title'] = nativeToJson<String>(title);
    json['message'] = nativeToJson<String>(message);
    json['type'] = nativeToJson<String>(type);
    if(classId.state == OptionalState.set) {
      json['classId'] = classId.toJson();
    }
    if(studentId.state == OptionalState.set) {
      json['studentId'] = studentId.toJson();
    }
    if(clickAction.state == OptionalState.set) {
      json['clickAction'] = clickAction.toJson();
    }
    if(metadata.state == OptionalState.set) {
      json['metadata'] = metadata.toJson();
    }
    json['createdBy'] = nativeToJson<String>(createdBy);
    return json;
  }

  CreateNotificationVariables({
    required this.organizationId,
    required this.branchId,
    required this.userId,
    required this.title,
    required this.message,
    required this.type,
    required this.classId,
    required this.studentId,
    required this.clickAction,
    required this.metadata,
    required this.createdBy,
  });
}

