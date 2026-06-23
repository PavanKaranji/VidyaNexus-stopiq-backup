part of 'mobileauth.dart';

class CreateParentUserForCurrentAuthVariablesBuilder {
  String organizationId;
  String branchId;
  String name;
  String email;
  Optional<String> _phone = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  CreateParentUserForCurrentAuthVariablesBuilder phone(String? t) {
   _phone.value = t;
   return this;
  }

  CreateParentUserForCurrentAuthVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.name,required  this.email,});
  Deserializer<CreateParentUserForCurrentAuthData> dataDeserializer = (dynamic json)  => CreateParentUserForCurrentAuthData.fromJson(jsonDecode(json));
  Serializer<CreateParentUserForCurrentAuthVariables> varsSerializer = (CreateParentUserForCurrentAuthVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateParentUserForCurrentAuthData, CreateParentUserForCurrentAuthVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateParentUserForCurrentAuthData, CreateParentUserForCurrentAuthVariables> ref() {
    CreateParentUserForCurrentAuthVariables vars= CreateParentUserForCurrentAuthVariables(organizationId: organizationId,branchId: branchId,name: name,email: email,phone: _phone,);
    return _dataConnect.mutation("CreateParentUserForCurrentAuth", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateParentUserForCurrentAuthUserInsert {
  final String id;
  CreateParentUserForCurrentAuthUserInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateParentUserForCurrentAuthUserInsert otherTyped = other as CreateParentUserForCurrentAuthUserInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateParentUserForCurrentAuthUserInsert({
    required this.id,
  });
}

@immutable
class CreateParentUserForCurrentAuthData {
  final CreateParentUserForCurrentAuthUserInsert user_insert;
  CreateParentUserForCurrentAuthData.fromJson(dynamic json):
  
  user_insert = CreateParentUserForCurrentAuthUserInsert.fromJson(json['user_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateParentUserForCurrentAuthData otherTyped = other as CreateParentUserForCurrentAuthData;
    return user_insert == otherTyped.user_insert;
    
  }
  @override
  int get hashCode => user_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['user_insert'] = user_insert.toJson();
    return json;
  }

  CreateParentUserForCurrentAuthData({
    required this.user_insert,
  });
}

@immutable
class CreateParentUserForCurrentAuthVariables {
  final String organizationId;
  final String branchId;
  final String name;
  final String email;
  late final Optional<String>phone;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateParentUserForCurrentAuthVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  name = nativeFromJson<String>(json['name']),
  email = nativeFromJson<String>(json['email']) {
  
  
  
  
  
  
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

    final CreateParentUserForCurrentAuthVariables otherTyped = other as CreateParentUserForCurrentAuthVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    name == otherTyped.name && 
    email == otherTyped.email && 
    phone == otherTyped.phone;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, name.hashCode, email.hashCode, phone.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['name'] = nativeToJson<String>(name);
    json['email'] = nativeToJson<String>(email);
    if(phone.state == OptionalState.set) {
      json['phone'] = phone.toJson();
    }
    return json;
  }

  CreateParentUserForCurrentAuthVariables({
    required this.organizationId,
    required this.branchId,
    required this.name,
    required this.email,
    required this.phone,
  });
}

