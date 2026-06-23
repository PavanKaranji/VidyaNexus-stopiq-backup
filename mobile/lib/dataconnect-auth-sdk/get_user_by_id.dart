part of 'mobileauth.dart';

class GetUserByIdVariablesBuilder {
  String userId;

  final FirebaseDataConnect _dataConnect;
  GetUserByIdVariablesBuilder(this._dataConnect, {required  this.userId,});
  Deserializer<GetUserByIdData> dataDeserializer = (dynamic json)  => GetUserByIdData.fromJson(jsonDecode(json));
  Serializer<GetUserByIdVariables> varsSerializer = (GetUserByIdVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetUserByIdData, GetUserByIdVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetUserByIdData, GetUserByIdVariables> ref() {
    GetUserByIdVariables vars= GetUserByIdVariables(userId: userId,);
    return _dataConnect.query("GetUserById", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetUserByIdUsers {
  final String id;
  final String firebaseUid;
  final String name;
  final String email;
  final String? phone;
  final String role;
  final bool requiresPasswordSetup;
  final String? organizationId;
  final String? branchId;
  final GetUserByIdUsersOrganization? organization;
  final GetUserByIdUsersBranch? branch;
  GetUserByIdUsers.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  firebaseUid = nativeFromJson<String>(json['firebaseUid']),
  name = nativeFromJson<String>(json['name']),
  email = nativeFromJson<String>(json['email']),
  phone = json['phone'] == null ? null : nativeFromJson<String>(json['phone']),
  role = nativeFromJson<String>(json['role']),
  requiresPasswordSetup = nativeFromJson<bool>(json['requiresPasswordSetup']),
  organizationId = json['organizationId'] == null ? null : nativeFromJson<String>(json['organizationId']),
  branchId = json['branchId'] == null ? null : nativeFromJson<String>(json['branchId']),
  organization = json['organization'] == null ? null : GetUserByIdUsersOrganization.fromJson(json['organization']),
  branch = json['branch'] == null ? null : GetUserByIdUsersBranch.fromJson(json['branch']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetUserByIdUsers otherTyped = other as GetUserByIdUsers;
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

  GetUserByIdUsers({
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
class GetUserByIdUsersOrganization {
  final String id;
  final String name;
  GetUserByIdUsersOrganization.fromJson(dynamic json):
  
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

    final GetUserByIdUsersOrganization otherTyped = other as GetUserByIdUsersOrganization;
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

  GetUserByIdUsersOrganization({
    required this.id,
    required this.name,
  });
}

@immutable
class GetUserByIdUsersBranch {
  final String id;
  final String name;
  final String? address;
  GetUserByIdUsersBranch.fromJson(dynamic json):
  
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

    final GetUserByIdUsersBranch otherTyped = other as GetUserByIdUsersBranch;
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

  GetUserByIdUsersBranch({
    required this.id,
    required this.name,
    this.address,
  });
}

@immutable
class GetUserByIdData {
  final List<GetUserByIdUsers> users;
  GetUserByIdData.fromJson(dynamic json):
  
  users = (json['users'] as List<dynamic>)
        .map((e) => GetUserByIdUsers.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetUserByIdData otherTyped = other as GetUserByIdData;
    return users == otherTyped.users;
    
  }
  @override
  int get hashCode => users.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['users'] = users.map((e) => e.toJson()).toList();
    return json;
  }

  GetUserByIdData({
    required this.users,
  });
}

@immutable
class GetUserByIdVariables {
  final String userId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetUserByIdVariables.fromJson(Map<String, dynamic> json):
  
  userId = nativeFromJson<String>(json['userId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetUserByIdVariables otherTyped = other as GetUserByIdVariables;
    return userId == otherTyped.userId;
    
  }
  @override
  int get hashCode => userId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['userId'] = nativeToJson<String>(userId);
    return json;
  }

  GetUserByIdVariables({
    required this.userId,
  });
}

