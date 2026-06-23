part of 'schoolerp.dart';

class CreateParentProfileVariablesBuilder {
  String organizationId;
  String branchId;
  String userId;
  String name;
  Optional<String> _phone = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _email = Optional.optional(nativeFromJson, nativeToJson);
  String createdBy;

  final FirebaseDataConnect _dataConnect;  CreateParentProfileVariablesBuilder phone(String? t) {
   _phone.value = t;
   return this;
  }
  CreateParentProfileVariablesBuilder email(String? t) {
   _email.value = t;
   return this;
  }

  CreateParentProfileVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.userId,required  this.name,required  this.createdBy,});
  Deserializer<CreateParentProfileData> dataDeserializer = (dynamic json)  => CreateParentProfileData.fromJson(jsonDecode(json));
  Serializer<CreateParentProfileVariables> varsSerializer = (CreateParentProfileVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateParentProfileData, CreateParentProfileVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateParentProfileData, CreateParentProfileVariables> ref() {
    CreateParentProfileVariables vars= CreateParentProfileVariables(organizationId: organizationId,branchId: branchId,userId: userId,name: name,phone: _phone,email: _email,createdBy: createdBy,);
    return _dataConnect.mutation("CreateParentProfile", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateParentProfileParentProfileInsert {
  final String id;
  CreateParentProfileParentProfileInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateParentProfileParentProfileInsert otherTyped = other as CreateParentProfileParentProfileInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateParentProfileParentProfileInsert({
    required this.id,
  });
}

@immutable
class CreateParentProfileData {
  final CreateParentProfileParentProfileInsert parentProfile_insert;
  CreateParentProfileData.fromJson(dynamic json):
  
  parentProfile_insert = CreateParentProfileParentProfileInsert.fromJson(json['parentProfile_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateParentProfileData otherTyped = other as CreateParentProfileData;
    return parentProfile_insert == otherTyped.parentProfile_insert;
    
  }
  @override
  int get hashCode => parentProfile_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['parentProfile_insert'] = parentProfile_insert.toJson();
    return json;
  }

  CreateParentProfileData({
    required this.parentProfile_insert,
  });
}

@immutable
class CreateParentProfileVariables {
  final String organizationId;
  final String branchId;
  final String userId;
  final String name;
  late final Optional<String>phone;
  late final Optional<String>email;
  final String createdBy;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateParentProfileVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  userId = nativeFromJson<String>(json['userId']),
  name = nativeFromJson<String>(json['name']),
  createdBy = nativeFromJson<String>(json['createdBy']) {
  
  
  
  
  
  
    phone = Optional.optional(nativeFromJson, nativeToJson);
    phone.value = json['phone'] == null ? null : nativeFromJson<String>(json['phone']);
  
  
    email = Optional.optional(nativeFromJson, nativeToJson);
    email.value = json['email'] == null ? null : nativeFromJson<String>(json['email']);
  
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateParentProfileVariables otherTyped = other as CreateParentProfileVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    userId == otherTyped.userId && 
    name == otherTyped.name && 
    phone == otherTyped.phone && 
    email == otherTyped.email && 
    createdBy == otherTyped.createdBy;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, userId.hashCode, name.hashCode, phone.hashCode, email.hashCode, createdBy.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['userId'] = nativeToJson<String>(userId);
    json['name'] = nativeToJson<String>(name);
    if(phone.state == OptionalState.set) {
      json['phone'] = phone.toJson();
    }
    if(email.state == OptionalState.set) {
      json['email'] = email.toJson();
    }
    json['createdBy'] = nativeToJson<String>(createdBy);
    return json;
  }

  CreateParentProfileVariables({
    required this.organizationId,
    required this.branchId,
    required this.userId,
    required this.name,
    required this.phone,
    required this.email,
    required this.createdBy,
  });
}

