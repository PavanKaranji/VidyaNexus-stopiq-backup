part of 'schoolerp.dart';

class CreateFeeComponentVariablesBuilder {
  String feeStructureId;
  String name;
  String type;
  String frequency;

  final FirebaseDataConnect _dataConnect;
  CreateFeeComponentVariablesBuilder(this._dataConnect, {required  this.feeStructureId,required  this.name,required  this.type,required  this.frequency,});
  Deserializer<CreateFeeComponentData> dataDeserializer = (dynamic json)  => CreateFeeComponentData.fromJson(jsonDecode(json));
  Serializer<CreateFeeComponentVariables> varsSerializer = (CreateFeeComponentVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateFeeComponentData, CreateFeeComponentVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateFeeComponentData, CreateFeeComponentVariables> ref() {
    CreateFeeComponentVariables vars= CreateFeeComponentVariables(feeStructureId: feeStructureId,name: name,type: type,frequency: frequency,);
    return _dataConnect.mutation("CreateFeeComponent", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateFeeComponentFeeComponentInsert {
  final String id;
  CreateFeeComponentFeeComponentInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeComponentFeeComponentInsert otherTyped = other as CreateFeeComponentFeeComponentInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateFeeComponentFeeComponentInsert({
    required this.id,
  });
}

@immutable
class CreateFeeComponentData {
  final CreateFeeComponentFeeComponentInsert feeComponent_insert;
  CreateFeeComponentData.fromJson(dynamic json):
  
  feeComponent_insert = CreateFeeComponentFeeComponentInsert.fromJson(json['feeComponent_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeComponentData otherTyped = other as CreateFeeComponentData;
    return feeComponent_insert == otherTyped.feeComponent_insert;
    
  }
  @override
  int get hashCode => feeComponent_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['feeComponent_insert'] = feeComponent_insert.toJson();
    return json;
  }

  CreateFeeComponentData({
    required this.feeComponent_insert,
  });
}

@immutable
class CreateFeeComponentVariables {
  final String feeStructureId;
  final String name;
  final String type;
  final String frequency;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateFeeComponentVariables.fromJson(Map<String, dynamic> json):
  
  feeStructureId = nativeFromJson<String>(json['feeStructureId']),
  name = nativeFromJson<String>(json['name']),
  type = nativeFromJson<String>(json['type']),
  frequency = nativeFromJson<String>(json['frequency']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeComponentVariables otherTyped = other as CreateFeeComponentVariables;
    return feeStructureId == otherTyped.feeStructureId && 
    name == otherTyped.name && 
    type == otherTyped.type && 
    frequency == otherTyped.frequency;
    
  }
  @override
  int get hashCode => Object.hashAll([feeStructureId.hashCode, name.hashCode, type.hashCode, frequency.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['feeStructureId'] = nativeToJson<String>(feeStructureId);
    json['name'] = nativeToJson<String>(name);
    json['type'] = nativeToJson<String>(type);
    json['frequency'] = nativeToJson<String>(frequency);
    return json;
  }

  CreateFeeComponentVariables({
    required this.feeStructureId,
    required this.name,
    required this.type,
    required this.frequency,
  });
}

