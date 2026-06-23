part of 'schoolerp.dart';

class GetPlatformAdminOrganizationsVariablesBuilder {
  Optional<int> _limit = Optional.optional(nativeFromJson, nativeToJson);
  Optional<int> _offset = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;
  GetPlatformAdminOrganizationsVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetPlatformAdminOrganizationsVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  GetPlatformAdminOrganizationsVariablesBuilder(this._dataConnect, );
  Deserializer<GetPlatformAdminOrganizationsData> dataDeserializer = (dynamic json)  => GetPlatformAdminOrganizationsData.fromJson(jsonDecode(json));
  Serializer<GetPlatformAdminOrganizationsVariables> varsSerializer = (GetPlatformAdminOrganizationsVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetPlatformAdminOrganizationsData, GetPlatformAdminOrganizationsVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetPlatformAdminOrganizationsData, GetPlatformAdminOrganizationsVariables> ref() {
    GetPlatformAdminOrganizationsVariables vars= GetPlatformAdminOrganizationsVariables(limit: _limit,offset: _offset,);
    return _dataConnect.query("GetPlatformAdminOrganizations", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetPlatformAdminOrganizationsUsers {
  final String id;
  final String role;
  GetPlatformAdminOrganizationsUsers.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  role = nativeFromJson<String>(json['role']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPlatformAdminOrganizationsUsers otherTyped = other as GetPlatformAdminOrganizationsUsers;
    return id == otherTyped.id && 
    role == otherTyped.role;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, role.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['role'] = nativeToJson<String>(role);
    return json;
  }

  GetPlatformAdminOrganizationsUsers({
    required this.id,
    required this.role,
  });
}

@immutable
class GetPlatformAdminOrganizationsOrganizations {
  final String id;
  final String name;
  final Timestamp createdAt;
  GetPlatformAdminOrganizationsOrganizations.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  createdAt = Timestamp.fromJson(json['createdAt']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPlatformAdminOrganizationsOrganizations otherTyped = other as GetPlatformAdminOrganizationsOrganizations;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    createdAt == otherTyped.createdAt;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, createdAt.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['createdAt'] = createdAt.toJson();
    return json;
  }

  GetPlatformAdminOrganizationsOrganizations({
    required this.id,
    required this.name,
    required this.createdAt,
  });
}

@immutable
class GetPlatformAdminOrganizationsData {
  final List<GetPlatformAdminOrganizationsUsers> users;
  final List<GetPlatformAdminOrganizationsOrganizations> organizations;
  GetPlatformAdminOrganizationsData.fromJson(dynamic json):
  
  users = (json['users'] as List<dynamic>)
        .map((e) => GetPlatformAdminOrganizationsUsers.fromJson(e))
        .toList(),
  organizations = (json['organizations'] as List<dynamic>)
        .map((e) => GetPlatformAdminOrganizationsOrganizations.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPlatformAdminOrganizationsData otherTyped = other as GetPlatformAdminOrganizationsData;
    return users == otherTyped.users && 
    organizations == otherTyped.organizations;
    
  }
  @override
  int get hashCode => Object.hashAll([users.hashCode, organizations.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['users'] = users.map((e) => e.toJson()).toList();
    json['organizations'] = organizations.map((e) => e.toJson()).toList();
    return json;
  }

  GetPlatformAdminOrganizationsData({
    required this.users,
    required this.organizations,
  });
}

@immutable
class GetPlatformAdminOrganizationsVariables {
  late final Optional<int>limit;
  late final Optional<int>offset;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetPlatformAdminOrganizationsVariables.fromJson(Map<String, dynamic> json) {
  
  
    limit = Optional.optional(nativeFromJson, nativeToJson);
    limit.value = json['limit'] == null ? null : nativeFromJson<int>(json['limit']);
  
  
    offset = Optional.optional(nativeFromJson, nativeToJson);
    offset.value = json['offset'] == null ? null : nativeFromJson<int>(json['offset']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPlatformAdminOrganizationsVariables otherTyped = other as GetPlatformAdminOrganizationsVariables;
    return limit == otherTyped.limit && 
    offset == otherTyped.offset;
    
  }
  @override
  int get hashCode => Object.hashAll([limit.hashCode, offset.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if(limit.state == OptionalState.set) {
      json['limit'] = limit.toJson();
    }
    if(offset.state == OptionalState.set) {
      json['offset'] = offset.toJson();
    }
    return json;
  }

  GetPlatformAdminOrganizationsVariables({
    required this.limit,
    required this.offset,
  });
}

