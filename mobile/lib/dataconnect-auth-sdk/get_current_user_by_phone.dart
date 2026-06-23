part of 'mobileauth.dart';

class GetCurrentUserByPhoneVariablesBuilder {
  String phone;

  final FirebaseDataConnect _dataConnect;
  GetCurrentUserByPhoneVariablesBuilder(this._dataConnect, {required  this.phone,});
  Deserializer<GetCurrentUserByPhoneData> dataDeserializer = (dynamic json)  => GetCurrentUserByPhoneData.fromJson(jsonDecode(json));
  Serializer<GetCurrentUserByPhoneVariables> varsSerializer = (GetCurrentUserByPhoneVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetCurrentUserByPhoneData, GetCurrentUserByPhoneVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetCurrentUserByPhoneData, GetCurrentUserByPhoneVariables> ref() {
    GetCurrentUserByPhoneVariables vars= GetCurrentUserByPhoneVariables(phone: phone,);
    return _dataConnect.query("GetCurrentUserByPhone", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetCurrentUserByPhoneUsers {
  final String id;
  final String firebaseUid;
  final String name;
  final String email;
  final String? phone;
  final String role;
  final bool requiresPasswordSetup;
  final String? organizationId;
  final String? branchId;
  final GetCurrentUserByPhoneUsersOrganization? organization;
  final GetCurrentUserByPhoneUsersBranch? branch;
  GetCurrentUserByPhoneUsers.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  firebaseUid = nativeFromJson<String>(json['firebaseUid']),
  name = nativeFromJson<String>(json['name']),
  email = nativeFromJson<String>(json['email']),
  phone = json['phone'] == null ? null : nativeFromJson<String>(json['phone']),
  role = nativeFromJson<String>(json['role']),
  requiresPasswordSetup = nativeFromJson<bool>(json['requiresPasswordSetup']),
  organizationId = json['organizationId'] == null ? null : nativeFromJson<String>(json['organizationId']),
  branchId = json['branchId'] == null ? null : nativeFromJson<String>(json['branchId']),
  organization = json['organization'] == null ? null : GetCurrentUserByPhoneUsersOrganization.fromJson(json['organization']),
  branch = json['branch'] == null ? null : GetCurrentUserByPhoneUsersBranch.fromJson(json['branch']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetCurrentUserByPhoneUsers otherTyped = other as GetCurrentUserByPhoneUsers;
    return id == otherTyped.id && 
    firebaseUid == otherTyped.firebaseUid && 
    name == otherTyped.name && 
    email == otherTyped.email && 
    phone == otherTyped.phone && 
    role == otherTyped.role && 
    requiresPasswordSetup == otherTyped.requiresPasswordSetup && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    organization == otherTyped.organization && 
    branch == otherTyped.branch;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, firebaseUid.hashCode, name.hashCode, email.hashCode, phone.hashCode, role.hashCode, requiresPasswordSetup.hashCode, organizationId.hashCode, branchId.hashCode, organization.hashCode, branch.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['firebaseUid'] = nativeToJson<String>(firebaseUid);
    json['name'] = nativeToJson<String>(name);
    json['email'] = nativeToJson<String>(email);
    if (phone != null) {
      json['phone'] = nativeToJson<String?>(phone);
    }
    json['role'] = nativeToJson<String>(role);
    json['requiresPasswordSetup'] = nativeToJson<bool>(requiresPasswordSetup);
    if (organizationId != null) {
      json['organizationId'] = nativeToJson<String?>(organizationId);
    }
    if (branchId != null) {
      json['branchId'] = nativeToJson<String?>(branchId);
    }
    if (organization != null) {
      json['organization'] = organization!.toJson();
    }
    if (branch != null) {
      json['branch'] = branch!.toJson();
    }
    return json;
  }

  GetCurrentUserByPhoneUsers({
    required this.id,
    required this.firebaseUid,
    required this.name,
    required this.email,
    this.phone,
    required this.role,
    required this.requiresPasswordSetup,
    this.organizationId,
    this.branchId,
    this.organization,
    this.branch,
  });
}

@immutable
class GetCurrentUserByPhoneUsersOrganization {
  final String id;
  final String name;
  GetCurrentUserByPhoneUsersOrganization.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetCurrentUserByPhoneUsersOrganization otherTyped = other as GetCurrentUserByPhoneUsersOrganization;
    return id == otherTyped.id && 
    name == otherTyped.name;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    return json;
  }

  GetCurrentUserByPhoneUsersOrganization({
    required this.id,
    required this.name,
  });
}

@immutable
class GetCurrentUserByPhoneUsersBranch {
  final String id;
  final String name;
  final String? address;
  GetCurrentUserByPhoneUsersBranch.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  address = json['address'] == null ? null : nativeFromJson<String>(json['address']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetCurrentUserByPhoneUsersBranch otherTyped = other as GetCurrentUserByPhoneUsersBranch;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    address == otherTyped.address;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, address.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (address != null) {
      json['address'] = nativeToJson<String?>(address);
    }
    return json;
  }

  GetCurrentUserByPhoneUsersBranch({
    required this.id,
    required this.name,
    this.address,
  });
}

@immutable
class GetCurrentUserByPhoneData {
  final List<GetCurrentUserByPhoneUsers> users;
  GetCurrentUserByPhoneData.fromJson(dynamic json):
  
  users = (json['users'] as List<dynamic>)
        .map((e) => GetCurrentUserByPhoneUsers.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetCurrentUserByPhoneData otherTyped = other as GetCurrentUserByPhoneData;
    return users == otherTyped.users;
    
  }
  @override
  int get hashCode => users.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['users'] = users.map((e) => e.toJson()).toList();
    return json;
  }

  GetCurrentUserByPhoneData({
    required this.users,
  });
}

@immutable
class GetCurrentUserByPhoneVariables {
  final String phone;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetCurrentUserByPhoneVariables.fromJson(Map<String, dynamic> json):
  
  phone = nativeFromJson<String>(json['phone']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetCurrentUserByPhoneVariables otherTyped = other as GetCurrentUserByPhoneVariables;
    return phone == otherTyped.phone;
    
  }
  @override
  int get hashCode => phone.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['phone'] = nativeToJson<String>(phone);
    return json;
  }

  GetCurrentUserByPhoneVariables({
    required this.phone,
  });
}

