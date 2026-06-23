part of 'schoolerp.dart';

class CreateMemoVariablesBuilder {
  String organizationId;
  String branchId;
  Optional<String> _classId = Optional.optional(nativeFromJson, nativeToJson);
  String title;
  String message;
  String createdBy;

  final FirebaseDataConnect _dataConnect;  CreateMemoVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }

  CreateMemoVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.title,required  this.message,required  this.createdBy,});
  Deserializer<CreateMemoData> dataDeserializer = (dynamic json)  => CreateMemoData.fromJson(jsonDecode(json));
  Serializer<CreateMemoVariables> varsSerializer = (CreateMemoVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateMemoData, CreateMemoVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateMemoData, CreateMemoVariables> ref() {
    CreateMemoVariables vars= CreateMemoVariables(organizationId: organizationId,branchId: branchId,classId: _classId,title: title,message: message,createdBy: createdBy,);
    return _dataConnect.mutation("CreateMemo", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateMemoMemoInsert {
  final String id;
  CreateMemoMemoInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateMemoMemoInsert otherTyped = other as CreateMemoMemoInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateMemoMemoInsert({
    required this.id,
  });
}

@immutable
class CreateMemoData {
  final CreateMemoMemoInsert memo_insert;
  CreateMemoData.fromJson(dynamic json):
  
  memo_insert = CreateMemoMemoInsert.fromJson(json['memo_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateMemoData otherTyped = other as CreateMemoData;
    return memo_insert == otherTyped.memo_insert;
    
  }
  @override
  int get hashCode => memo_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['memo_insert'] = memo_insert.toJson();
    return json;
  }

  CreateMemoData({
    required this.memo_insert,
  });
}

@immutable
class CreateMemoVariables {
  final String organizationId;
  final String branchId;
  late final Optional<String>classId;
  final String title;
  final String message;
  final String createdBy;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateMemoVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  title = nativeFromJson<String>(json['title']),
  message = nativeFromJson<String>(json['message']),
  createdBy = nativeFromJson<String>(json['createdBy']) {
  
  
  
  
    classId = Optional.optional(nativeFromJson, nativeToJson);
    classId.value = json['classId'] == null ? null : nativeFromJson<String>(json['classId']);
  
  
  
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateMemoVariables otherTyped = other as CreateMemoVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    title == otherTyped.title && 
    message == otherTyped.message && 
    createdBy == otherTyped.createdBy;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, classId.hashCode, title.hashCode, message.hashCode, createdBy.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    if(classId.state == OptionalState.set) {
      json['classId'] = classId.toJson();
    }
    json['title'] = nativeToJson<String>(title);
    json['message'] = nativeToJson<String>(message);
    json['createdBy'] = nativeToJson<String>(createdBy);
    return json;
  }

  CreateMemoVariables({
    required this.organizationId,
    required this.branchId,
    required this.classId,
    required this.title,
    required this.message,
    required this.createdBy,
  });
}

