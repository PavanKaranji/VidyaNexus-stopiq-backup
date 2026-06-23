part of 'schoolerp.dart';

class GetOrganizationBranchesVariablesBuilder {
  String organizationId;

  final FirebaseDataConnect _dataConnect;
  GetOrganizationBranchesVariablesBuilder(this._dataConnect, {required  this.organizationId,});
  Deserializer<GetOrganizationBranchesData> dataDeserializer = (dynamic json)  => GetOrganizationBranchesData.fromJson(jsonDecode(json));
  Serializer<GetOrganizationBranchesVariables> varsSerializer = (GetOrganizationBranchesVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetOrganizationBranchesData, GetOrganizationBranchesVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetOrganizationBranchesData, GetOrganizationBranchesVariables> ref() {
    GetOrganizationBranchesVariables vars= GetOrganizationBranchesVariables(organizationId: organizationId,);
    return _dataConnect.query("GetOrganizationBranches", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetOrganizationBranchesBranches {
  final String id;
  final String name;
  final String? address;
  final String organizationId;
  GetOrganizationBranchesBranches.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  address = json['address'] == null ? null : nativeFromJson<String>(json['address']),
  organizationId = nativeFromJson<String>(json['organizationId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetOrganizationBranchesBranches otherTyped = other as GetOrganizationBranchesBranches;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    address == otherTyped.address && 
    organizationId == otherTyped.organizationId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, address.hashCode, organizationId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (address != null) {
      json['address'] = nativeToJson<String?>(address);
    }
    json['organizationId'] = nativeToJson<String>(organizationId);
    return json;
  }

  GetOrganizationBranchesBranches({
    required this.id,
    required this.name,
    this.address,
    required this.organizationId,
  });
}

@immutable
class GetOrganizationBranchesData {
  final List<GetOrganizationBranchesBranches> branches;
  GetOrganizationBranchesData.fromJson(dynamic json):
  
  branches = (json['branches'] as List<dynamic>)
        .map((e) => GetOrganizationBranchesBranches.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetOrganizationBranchesData otherTyped = other as GetOrganizationBranchesData;
    return branches == otherTyped.branches;
    
  }
  @override
  int get hashCode => branches.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branches'] = branches.map((e) => e.toJson()).toList();
    return json;
  }

  GetOrganizationBranchesData({
    required this.branches,
  });
}

@immutable
class GetOrganizationBranchesVariables {
  final String organizationId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetOrganizationBranchesVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetOrganizationBranchesVariables otherTyped = other as GetOrganizationBranchesVariables;
    return organizationId == otherTyped.organizationId;
    
  }
  @override
  int get hashCode => organizationId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    return json;
  }

  GetOrganizationBranchesVariables({
    required this.organizationId,
  });
}

