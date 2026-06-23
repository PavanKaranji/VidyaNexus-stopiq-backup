part of 'schoolerp.dart';

class CreateUserVariablesBuilder {
  String firebaseUid;
  Optional<String> _organizationId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _branchId = Optional.optional(nativeFromJson, nativeToJson);
  String name;
  String email;
  Optional<String> _phone = Optional.optional(nativeFromJson, nativeToJson);
  String role;

  final FirebaseDataConnect _dataConnect;  CreateUserVariablesBuilder organizationId(String? t) {
   _organizationId.value = t;
   return this;
  }
  CreateUserVariablesBuilder branchId(String? t) {
   _branchId.value = t;
   return this;
  }
  CreateUserVariablesBuilder phone(String? t) {
   _phone.value = t;
   return this;
  }

  CreateUserVariablesBuilder(this._dataConnect, {required  this.firebaseUid,required  this.name,required  this.email,required  this.role,});
  Deserializer<CreateUserData> dataDeserializer = (dynamic json)  => CreateUserData.fromJson(jsonDecode(json));
  Serializer<CreateUserVariables> varsSerializer = (CreateUserVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateUserData, CreateUserVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateUserData, CreateUserVariables> ref() {
    CreateUserVariables vars= CreateUserVariables(firebaseUid: firebaseUid,organizationId: _organizationId,branchId: _branchId,name: name,email: email,phone: _phone,role: role,);
    return _dataConnect.mutation("CreateUser", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateUserUserInsert {
  final String id;
  CreateUserUserInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateUserUserInsert otherTyped = other as CreateUserUserInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateUserUserInsert({
    required this.id,
  });
}

@immutable
class CreateUserData {
  final CreateUserUserInsert user_insert;
  CreateUserData.fromJson(dynamic json):
  
  user_insert = CreateUserUserInsert.fromJson(json['user_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateUserData otherTyped = other as CreateUserData;
    return user_insert == otherTyped.user_insert;
    
  }
  @override
  int get hashCode => user_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['user_insert'] = user_insert.toJson();
    return json;
  }

  CreateUserData({
    required this.user_insert,
  });
}

@immutable
class CreateUserVariables {
  final String firebaseUid;
  late final Optional<String>organizationId;
  late final Optional<String>branchId;
  final String name;
  final String email;
  late final Optional<String>phone;
  final String role;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateUserVariables.fromJson(Map<String, dynamic> json):
  
  firebaseUid = nativeFromJson<String>(json['firebaseUid']),
  name = nativeFromJson<String>(json['name']),
  email = nativeFromJson<String>(json['email']),
  role = nativeFromJson<String>(json['role']) {
  
  
  
    organizationId = Optional.optional(nativeFromJson, nativeToJson);
    organizationId.value = json['organizationId'] == null ? null : nativeFromJson<String>(json['organizationId']);
  
  
    branchId = Optional.optional(nativeFromJson, nativeToJson);
    branchId.value = json['branchId'] == null ? null : nativeFromJson<String>(json['branchId']);
  
  
  
  
    phone = Optional.optional(nativeFromJson, nativeToJson);
    phone.value = json['phone'] == null ? null : nativeFromJson<String>(json['phone']);
  
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateUserVariables otherTyped = other as CreateUserVariables;
    return firebaseUid == otherTyped.firebaseUid && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    name == otherTyped.name && 
    email == otherTyped.email && 
    phone == otherTyped.phone && 
    role == otherTyped.role;
    
  }
  @override
  int get hashCode => Object.hashAll([firebaseUid.hashCode, organizationId.hashCode, branchId.hashCode, name.hashCode, email.hashCode, phone.hashCode, role.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['firebaseUid'] = nativeToJson<String>(firebaseUid);
    if(organizationId.state == OptionalState.set) {
      json['organizationId'] = organizationId.toJson();
    }
    if(branchId.state == OptionalState.set) {
      json['branchId'] = branchId.toJson();
    }
    json['name'] = nativeToJson<String>(name);
    json['email'] = nativeToJson<String>(email);
    if(phone.state == OptionalState.set) {
      json['phone'] = phone.toJson();
    }
    json['role'] = nativeToJson<String>(role);
    return json;
  }

  CreateUserVariables({
    required this.firebaseUid,
    required this.organizationId,
    required this.branchId,
    required this.name,
    required this.email,
    required this.phone,
    required this.role,
  });
}

