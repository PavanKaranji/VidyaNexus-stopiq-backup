part of 'schoolerp.dart';

class CreateFeedVariablesBuilder {
  String organizationId;
  String branchId;
  Optional<String> _classId = Optional.optional(nativeFromJson, nativeToJson);
  String title;
  String message;
  Optional<String> _externalUrl = Optional.optional(nativeFromJson, nativeToJson);
  String createdBy;

  final FirebaseDataConnect _dataConnect;  CreateFeedVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }
  CreateFeedVariablesBuilder externalUrl(String? t) {
   _externalUrl.value = t;
   return this;
  }

  CreateFeedVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.title,required  this.message,required  this.createdBy,});
  Deserializer<CreateFeedData> dataDeserializer = (dynamic json)  => CreateFeedData.fromJson(jsonDecode(json));
  Serializer<CreateFeedVariables> varsSerializer = (CreateFeedVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateFeedData, CreateFeedVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateFeedData, CreateFeedVariables> ref() {
    CreateFeedVariables vars= CreateFeedVariables(organizationId: organizationId,branchId: branchId,classId: _classId,title: title,message: message,externalUrl: _externalUrl,createdBy: createdBy,);
    return _dataConnect.mutation("CreateFeed", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateFeedFeedInsert {
  final String id;
  CreateFeedFeedInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeedFeedInsert otherTyped = other as CreateFeedFeedInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateFeedFeedInsert({
    required this.id,
  });
}

@immutable
class CreateFeedData {
  final CreateFeedFeedInsert feed_insert;
  CreateFeedData.fromJson(dynamic json):
  
  feed_insert = CreateFeedFeedInsert.fromJson(json['feed_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeedData otherTyped = other as CreateFeedData;
    return feed_insert == otherTyped.feed_insert;
    
  }
  @override
  int get hashCode => feed_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['feed_insert'] = feed_insert.toJson();
    return json;
  }

  CreateFeedData({
    required this.feed_insert,
  });
}

@immutable
class CreateFeedVariables {
  final String organizationId;
  final String branchId;
  late final Optional<String>classId;
  final String title;
  final String message;
  late final Optional<String>externalUrl;
  final String createdBy;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateFeedVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  title = nativeFromJson<String>(json['title']),
  message = nativeFromJson<String>(json['message']),
  createdBy = nativeFromJson<String>(json['createdBy']) {
  
  
  
  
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

    final CreateFeedVariables otherTyped = other as CreateFeedVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    title == otherTyped.title && 
    message == otherTyped.message && 
    externalUrl == otherTyped.externalUrl && 
    createdBy == otherTyped.createdBy;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, classId.hashCode, title.hashCode, message.hashCode, externalUrl.hashCode, createdBy.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    if(classId.state == OptionalState.set) {
      json['classId'] = classId.toJson();
    }
    json['title'] = nativeToJson<String>(title);
    json['message'] = nativeToJson<String>(message);
    if(externalUrl.state == OptionalState.set) {
      json['externalUrl'] = externalUrl.toJson();
    }
    json['createdBy'] = nativeToJson<String>(createdBy);
    return json;
  }

  CreateFeedVariables({
    required this.organizationId,
    required this.branchId,
    required this.classId,
    required this.title,
    required this.message,
    required this.externalUrl,
    required this.createdBy,
  });
}

