part of 'mobileauth.dart';

class GetCurrentUserContextVariablesBuilder {
  
  final FirebaseDataConnect _dataConnect;
  GetCurrentUserContextVariablesBuilder(this._dataConnect, );
  Deserializer<GetCurrentUserContextData> dataDeserializer = (dynamic json)  => GetCurrentUserContextData.fromJson(jsonDecode(json));
  
  Future<QueryResult<GetCurrentUserContextData, void>> execute() {
    return ref().execute();
  }

  QueryRef<GetCurrentUserContextData, void> ref() {
    
    return _dataConnect.query("GetCurrentUserContext", dataDeserializer, emptySerializer, null);
  }
}

@immutable
class GetCurrentUserContextUsers {
  final String id;
  final String firebaseUid;
  final String name;
  final String email;
  final String? phone;
  final String role;
  final bool requiresPasswordSetup;
  final String? organizationId;
  final String? branchId;
  final GetCurrentUserContextUsersOrganization? organization;
  final GetCurrentUserContextUsersBranch? branch;
  GetCurrentUserContextUsers.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  firebaseUid = nativeFromJson<String>(json['firebaseUid']),
  name = nativeFromJson<String>(json['name']),
  email = nativeFromJson<String>(json['email']),
  phone = json['phone'] == null ? null : nativeFromJson<String>(json['phone']),
  role = nativeFromJson<String>(json['role']),
  requiresPasswordSetup = nativeFromJson<bool>(json['requiresPasswordSetup']),
  organizationId = json['organizationId'] == null ? null : nativeFromJson<String>(json['organizationId']),
  branchId = json['branchId'] == null ? null : nativeFromJson<String>(json['branchId']),
  organization = json['organization'] == null ? null : GetCurrentUserContextUsersOrganization.fromJson(json['organization']),
  branch = json['branch'] == null ? null : GetCurrentUserContextUsersBranch.fromJson(json['branch']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetCurrentUserContextUsers otherTyped = other as GetCurrentUserContextUsers;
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

  GetCurrentUserContextUsers({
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
class GetCurrentUserContextUsersOrganization {
  final String id;
  final String name;
  GetCurrentUserContextUsersOrganization.fromJson(dynamic json):
  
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

    final GetCurrentUserContextUsersOrganization otherTyped = other as GetCurrentUserContextUsersOrganization;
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

  GetCurrentUserContextUsersOrganization({
    required this.id,
    required this.name,
  });
}

@immutable
class GetCurrentUserContextUsersBranch {
  final String id;
  final String name;
  final String? address;
  GetCurrentUserContextUsersBranch.fromJson(dynamic json):
  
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

    final GetCurrentUserContextUsersBranch otherTyped = other as GetCurrentUserContextUsersBranch;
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

  GetCurrentUserContextUsersBranch({
    required this.id,
    required this.name,
    this.address,
  });
}

@immutable
class GetCurrentUserContextData {
  final List<GetCurrentUserContextUsers> users;
  GetCurrentUserContextData.fromJson(dynamic json):
  
  users = (json['users'] as List<dynamic>)
        .map((e) => GetCurrentUserContextUsers.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetCurrentUserContextData otherTyped = other as GetCurrentUserContextData;
    return users == otherTyped.users;
    
  }
  @override
  int get hashCode => users.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['users'] = users.map((e) => e.toJson()).toList();
    return json;
  }

  GetCurrentUserContextData({
    required this.users,
  });
}

