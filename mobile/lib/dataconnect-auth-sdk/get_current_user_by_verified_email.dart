part of 'mobileauth.dart';

class GetCurrentUserByVerifiedEmailVariablesBuilder {
  
  final FirebaseDataConnect _dataConnect;
  GetCurrentUserByVerifiedEmailVariablesBuilder(this._dataConnect, );
  Deserializer<GetCurrentUserByVerifiedEmailData> dataDeserializer = (dynamic json)  => GetCurrentUserByVerifiedEmailData.fromJson(jsonDecode(json));
  
  Future<QueryResult<GetCurrentUserByVerifiedEmailData, void>> execute() {
    return ref().execute();
  }

  QueryRef<GetCurrentUserByVerifiedEmailData, void> ref() {
    
    return _dataConnect.query("GetCurrentUserByVerifiedEmail", dataDeserializer, emptySerializer, null);
  }
}

@immutable
class GetCurrentUserByVerifiedEmailUsers {
  final String id;
  final String firebaseUid;
  final String name;
  final String email;
  final String? phone;
  final String role;
  final bool requiresPasswordSetup;
  final String? organizationId;
  final String? branchId;
  final GetCurrentUserByVerifiedEmailUsersOrganization? organization;
  final GetCurrentUserByVerifiedEmailUsersBranch? branch;
  GetCurrentUserByVerifiedEmailUsers.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  firebaseUid = nativeFromJson<String>(json['firebaseUid']),
  name = nativeFromJson<String>(json['name']),
  email = nativeFromJson<String>(json['email']),
  phone = json['phone'] == null ? null : nativeFromJson<String>(json['phone']),
  role = nativeFromJson<String>(json['role']),
  requiresPasswordSetup = nativeFromJson<bool>(json['requiresPasswordSetup']),
  organizationId = json['organizationId'] == null ? null : nativeFromJson<String>(json['organizationId']),
  branchId = json['branchId'] == null ? null : nativeFromJson<String>(json['branchId']),
  organization = json['organization'] == null ? null : GetCurrentUserByVerifiedEmailUsersOrganization.fromJson(json['organization']),
  branch = json['branch'] == null ? null : GetCurrentUserByVerifiedEmailUsersBranch.fromJson(json['branch']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetCurrentUserByVerifiedEmailUsers otherTyped = other as GetCurrentUserByVerifiedEmailUsers;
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

  GetCurrentUserByVerifiedEmailUsers({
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
class GetCurrentUserByVerifiedEmailUsersOrganization {
  final String id;
  final String name;
  GetCurrentUserByVerifiedEmailUsersOrganization.fromJson(dynamic json):
  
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

    final GetCurrentUserByVerifiedEmailUsersOrganization otherTyped = other as GetCurrentUserByVerifiedEmailUsersOrganization;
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

  GetCurrentUserByVerifiedEmailUsersOrganization({
    required this.id,
    required this.name,
  });
}

@immutable
class GetCurrentUserByVerifiedEmailUsersBranch {
  final String id;
  final String name;
  final String? address;
  GetCurrentUserByVerifiedEmailUsersBranch.fromJson(dynamic json):
  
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

    final GetCurrentUserByVerifiedEmailUsersBranch otherTyped = other as GetCurrentUserByVerifiedEmailUsersBranch;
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

  GetCurrentUserByVerifiedEmailUsersBranch({
    required this.id,
    required this.name,
    this.address,
  });
}

@immutable
class GetCurrentUserByVerifiedEmailData {
  final List<GetCurrentUserByVerifiedEmailUsers> users;
  GetCurrentUserByVerifiedEmailData.fromJson(dynamic json):
  
  users = (json['users'] as List<dynamic>)
        .map((e) => GetCurrentUserByVerifiedEmailUsers.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetCurrentUserByVerifiedEmailData otherTyped = other as GetCurrentUserByVerifiedEmailData;
    return users == otherTyped.users;
    
  }
  @override
  int get hashCode => users.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['users'] = users.map((e) => e.toJson()).toList();
    return json;
  }

  GetCurrentUserByVerifiedEmailData({
    required this.users,
  });
}

