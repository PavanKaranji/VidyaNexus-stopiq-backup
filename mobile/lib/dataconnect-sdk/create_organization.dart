part of 'schoolerp.dart';

class CreateOrganizationVariablesBuilder {
  String name;

  final FirebaseDataConnect _dataConnect;
  CreateOrganizationVariablesBuilder(this._dataConnect, {required  this.name,});
  Deserializer<CreateOrganizationData> dataDeserializer = (dynamic json)  => CreateOrganizationData.fromJson(jsonDecode(json));
  Serializer<CreateOrganizationVariables> varsSerializer = (CreateOrganizationVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateOrganizationData, CreateOrganizationVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateOrganizationData, CreateOrganizationVariables> ref() {
    CreateOrganizationVariables vars= CreateOrganizationVariables(name: name,);
    return _dataConnect.mutation("CreateOrganization", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateOrganizationOrganizationInsert {
  final String id;
  CreateOrganizationOrganizationInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateOrganizationOrganizationInsert otherTyped = other as CreateOrganizationOrganizationInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateOrganizationOrganizationInsert({
    required this.id,
  });
}

@immutable
class CreateOrganizationData {
  final CreateOrganizationOrganizationInsert organization_insert;
  CreateOrganizationData.fromJson(dynamic json):
  
  organization_insert = CreateOrganizationOrganizationInsert.fromJson(json['organization_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateOrganizationData otherTyped = other as CreateOrganizationData;
    return organization_insert == otherTyped.organization_insert;
    
  }
  @override
  int get hashCode => organization_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organization_insert'] = organization_insert.toJson();
    return json;
  }

  CreateOrganizationData({
    required this.organization_insert,
  });
}

@immutable
class CreateOrganizationVariables {
  final String name;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateOrganizationVariables.fromJson(Map<String, dynamic> json):
  
  name = nativeFromJson<String>(json['name']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateOrganizationVariables otherTyped = other as CreateOrganizationVariables;
    return name == otherTyped.name;
    
  }
  @override
  int get hashCode => name.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['name'] = nativeToJson<String>(name);
    return json;
  }

  CreateOrganizationVariables({
    required this.name,
  });
}

