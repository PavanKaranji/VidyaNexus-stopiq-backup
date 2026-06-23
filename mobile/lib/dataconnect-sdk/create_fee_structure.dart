part of 'schoolerp.dart';

class CreateFeeStructureVariablesBuilder {
  String organizationId;
  String branchId;
  String name;
  Optional<String> _academicYearId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<bool> _isActive = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  CreateFeeStructureVariablesBuilder academicYearId(String? t) {
   _academicYearId.value = t;
   return this;
  }
  CreateFeeStructureVariablesBuilder isActive(bool t) {
   _isActive.value = t;
   return this;
  }

  CreateFeeStructureVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.name,});
  Deserializer<CreateFeeStructureData> dataDeserializer = (dynamic json)  => CreateFeeStructureData.fromJson(jsonDecode(json));
  Serializer<CreateFeeStructureVariables> varsSerializer = (CreateFeeStructureVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateFeeStructureData, CreateFeeStructureVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateFeeStructureData, CreateFeeStructureVariables> ref() {
    CreateFeeStructureVariables vars= CreateFeeStructureVariables(organizationId: organizationId,branchId: branchId,name: name,academicYearId: _academicYearId,isActive: _isActive,);
    return _dataConnect.mutation("CreateFeeStructure", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateFeeStructureFeeStructureInsert {
  final String id;
  CreateFeeStructureFeeStructureInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeStructureFeeStructureInsert otherTyped = other as CreateFeeStructureFeeStructureInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateFeeStructureFeeStructureInsert({
    required this.id,
  });
}

@immutable
class CreateFeeStructureData {
  final CreateFeeStructureFeeStructureInsert feeStructure_insert;
  CreateFeeStructureData.fromJson(dynamic json):
  
  feeStructure_insert = CreateFeeStructureFeeStructureInsert.fromJson(json['feeStructure_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeStructureData otherTyped = other as CreateFeeStructureData;
    return feeStructure_insert == otherTyped.feeStructure_insert;
    
  }
  @override
  int get hashCode => feeStructure_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['feeStructure_insert'] = feeStructure_insert.toJson();
    return json;
  }

  CreateFeeStructureData({
    required this.feeStructure_insert,
  });
}

@immutable
class CreateFeeStructureVariables {
  final String organizationId;
  final String branchId;
  final String name;
  late final Optional<String>academicYearId;
  late final Optional<bool>isActive;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateFeeStructureVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  name = nativeFromJson<String>(json['name']) {
  
  
  
  
  
    academicYearId = Optional.optional(nativeFromJson, nativeToJson);
    academicYearId.value = json['academicYearId'] == null ? null : nativeFromJson<String>(json['academicYearId']);
  
  
    isActive = Optional.optional(nativeFromJson, nativeToJson);
    isActive.value = json['isActive'] == null ? null : nativeFromJson<bool>(json['isActive']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeStructureVariables otherTyped = other as CreateFeeStructureVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    name == otherTyped.name && 
    academicYearId == otherTyped.academicYearId && 
    isActive == otherTyped.isActive;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, name.hashCode, academicYearId.hashCode, isActive.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['name'] = nativeToJson<String>(name);
    if(academicYearId.state == OptionalState.set) {
      json['academicYearId'] = academicYearId.toJson();
    }
    if(isActive.state == OptionalState.set) {
      json['isActive'] = isActive.toJson();
    }
    return json;
  }

  CreateFeeStructureVariables({
    required this.organizationId,
    required this.branchId,
    required this.name,
    required this.academicYearId,
    required this.isActive,
  });
}

