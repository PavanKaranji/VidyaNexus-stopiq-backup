part of 'schoolerp.dart';

class CreateTeacherProfileVariablesBuilder {
  String organizationId;
  String branchId;
  String userId;
  String name;
  Optional<String> _phone = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _email = Optional.optional(nativeFromJson, nativeToJson);
  String createdBy;

  final FirebaseDataConnect _dataConnect;  CreateTeacherProfileVariablesBuilder phone(String? t) {
   _phone.value = t;
   return this;
  }
  CreateTeacherProfileVariablesBuilder email(String? t) {
   _email.value = t;
   return this;
  }

  CreateTeacherProfileVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.userId,required  this.name,required  this.createdBy,});
  Deserializer<CreateTeacherProfileData> dataDeserializer = (dynamic json)  => CreateTeacherProfileData.fromJson(jsonDecode(json));
  Serializer<CreateTeacherProfileVariables> varsSerializer = (CreateTeacherProfileVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateTeacherProfileData, CreateTeacherProfileVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateTeacherProfileData, CreateTeacherProfileVariables> ref() {
    CreateTeacherProfileVariables vars= CreateTeacherProfileVariables(organizationId: organizationId,branchId: branchId,userId: userId,name: name,phone: _phone,email: _email,createdBy: createdBy,);
    return _dataConnect.mutation("CreateTeacherProfile", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateTeacherProfileTeacherProfileInsert {
  final String id;
  CreateTeacherProfileTeacherProfileInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateTeacherProfileTeacherProfileInsert otherTyped = other as CreateTeacherProfileTeacherProfileInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateTeacherProfileTeacherProfileInsert({
    required this.id,
  });
}

@immutable
class CreateTeacherProfileData {
  final CreateTeacherProfileTeacherProfileInsert teacherProfile_insert;
  CreateTeacherProfileData.fromJson(dynamic json):
  
  teacherProfile_insert = CreateTeacherProfileTeacherProfileInsert.fromJson(json['teacherProfile_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateTeacherProfileData otherTyped = other as CreateTeacherProfileData;
    return teacherProfile_insert == otherTyped.teacherProfile_insert;
    
  }
  @override
  int get hashCode => teacherProfile_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['teacherProfile_insert'] = teacherProfile_insert.toJson();
    return json;
  }

  CreateTeacherProfileData({
    required this.teacherProfile_insert,
  });
}

@immutable
class CreateTeacherProfileVariables {
  final String organizationId;
  final String branchId;
  final String userId;
  final String name;
  late final Optional<String>phone;
  late final Optional<String>email;
  final String createdBy;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateTeacherProfileVariables.fromJson(Map<String, dynamic> json):
  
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

    final CreateTeacherProfileVariables otherTyped = other as CreateTeacherProfileVariables;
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

  CreateTeacherProfileVariables({
    required this.organizationId,
    required this.branchId,
    required this.userId,
    required this.name,
    required this.phone,
    required this.email,
    required this.createdBy,
  });
}

