part of 'schoolerp.dart';

class CreateBranchVariablesBuilder {
  String organizationId;
  String name;
  Optional<String> _address = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  CreateBranchVariablesBuilder address(String? t) {
   _address.value = t;
   return this;
  }

  CreateBranchVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.name,});
  Deserializer<CreateBranchData> dataDeserializer = (dynamic json)  => CreateBranchData.fromJson(jsonDecode(json));
  Serializer<CreateBranchVariables> varsSerializer = (CreateBranchVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateBranchData, CreateBranchVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateBranchData, CreateBranchVariables> ref() {
    CreateBranchVariables vars= CreateBranchVariables(organizationId: organizationId,name: name,address: _address,);
    return _dataConnect.mutation("CreateBranch", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateBranchBranchInsert {
  final String id;
  CreateBranchBranchInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateBranchBranchInsert otherTyped = other as CreateBranchBranchInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateBranchBranchInsert({
    required this.id,
  });
}

@immutable
class CreateBranchData {
  final CreateBranchBranchInsert branch_insert;
  CreateBranchData.fromJson(dynamic json):
  
  branch_insert = CreateBranchBranchInsert.fromJson(json['branch_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateBranchData otherTyped = other as CreateBranchData;
    return branch_insert == otherTyped.branch_insert;
    
  }
  @override
  int get hashCode => branch_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branch_insert'] = branch_insert.toJson();
    return json;
  }

  CreateBranchData({
    required this.branch_insert,
  });
}

@immutable
class CreateBranchVariables {
  final String organizationId;
  final String name;
  late final Optional<String>address;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateBranchVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  name = nativeFromJson<String>(json['name']) {
  
  
  
  
    address = Optional.optional(nativeFromJson, nativeToJson);
    address.value = json['address'] == null ? null : nativeFromJson<String>(json['address']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateBranchVariables otherTyped = other as CreateBranchVariables;
    return organizationId == otherTyped.organizationId && 
    name == otherTyped.name && 
    address == otherTyped.address;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, name.hashCode, address.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['name'] = nativeToJson<String>(name);
    if(address.state == OptionalState.set) {
      json['address'] = address.toJson();
    }
    return json;
  }

  CreateBranchVariables({
    required this.organizationId,
    required this.name,
    required this.address,
  });
}

