part of 'schoolerp.dart';

class CreateFeeConfigVariablesBuilder {
  String organizationId;
  String branchId;
  String name;
  double amount;
  String frequency;

  final FirebaseDataConnect _dataConnect;
  CreateFeeConfigVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.name,required  this.amount,required  this.frequency,});
  Deserializer<CreateFeeConfigData> dataDeserializer = (dynamic json)  => CreateFeeConfigData.fromJson(jsonDecode(json));
  Serializer<CreateFeeConfigVariables> varsSerializer = (CreateFeeConfigVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateFeeConfigData, CreateFeeConfigVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateFeeConfigData, CreateFeeConfigVariables> ref() {
    CreateFeeConfigVariables vars= CreateFeeConfigVariables(organizationId: organizationId,branchId: branchId,name: name,amount: amount,frequency: frequency,);
    return _dataConnect.mutation("CreateFeeConfig", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateFeeConfigFeeConfigInsert {
  final String id;
  CreateFeeConfigFeeConfigInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeConfigFeeConfigInsert otherTyped = other as CreateFeeConfigFeeConfigInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateFeeConfigFeeConfigInsert({
    required this.id,
  });
}

@immutable
class CreateFeeConfigData {
  final CreateFeeConfigFeeConfigInsert feeConfig_insert;
  CreateFeeConfigData.fromJson(dynamic json):
  
  feeConfig_insert = CreateFeeConfigFeeConfigInsert.fromJson(json['feeConfig_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeConfigData otherTyped = other as CreateFeeConfigData;
    return feeConfig_insert == otherTyped.feeConfig_insert;
    
  }
  @override
  int get hashCode => feeConfig_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['feeConfig_insert'] = feeConfig_insert.toJson();
    return json;
  }

  CreateFeeConfigData({
    required this.feeConfig_insert,
  });
}

@immutable
class CreateFeeConfigVariables {
  final String organizationId;
  final String branchId;
  final String name;
  final double amount;
  final String frequency;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateFeeConfigVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  name = nativeFromJson<String>(json['name']),
  amount = nativeFromJson<double>(json['amount']),
  frequency = nativeFromJson<String>(json['frequency']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeConfigVariables otherTyped = other as CreateFeeConfigVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    name == otherTyped.name && 
    amount == otherTyped.amount && 
    frequency == otherTyped.frequency;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, name.hashCode, amount.hashCode, frequency.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['name'] = nativeToJson<String>(name);
    json['amount'] = nativeToJson<double>(amount);
    json['frequency'] = nativeToJson<String>(frequency);
    return json;
  }

  CreateFeeConfigVariables({
    required this.organizationId,
    required this.branchId,
    required this.name,
    required this.amount,
    required this.frequency,
  });
}

