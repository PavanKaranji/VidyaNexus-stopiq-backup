part of 'schoolerp.dart';

class CreateFeeInstallmentVariablesBuilder {
  String feeStructureId;
  String name;
  double amount;
  DateTime dueDate;

  final FirebaseDataConnect _dataConnect;
  CreateFeeInstallmentVariablesBuilder(this._dataConnect, {required  this.feeStructureId,required  this.name,required  this.amount,required  this.dueDate,});
  Deserializer<CreateFeeInstallmentData> dataDeserializer = (dynamic json)  => CreateFeeInstallmentData.fromJson(jsonDecode(json));
  Serializer<CreateFeeInstallmentVariables> varsSerializer = (CreateFeeInstallmentVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateFeeInstallmentData, CreateFeeInstallmentVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateFeeInstallmentData, CreateFeeInstallmentVariables> ref() {
    CreateFeeInstallmentVariables vars= CreateFeeInstallmentVariables(feeStructureId: feeStructureId,name: name,amount: amount,dueDate: dueDate,);
    return _dataConnect.mutation("CreateFeeInstallment", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateFeeInstallmentFeeInstallmentInsert {
  final String id;
  CreateFeeInstallmentFeeInstallmentInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeInstallmentFeeInstallmentInsert otherTyped = other as CreateFeeInstallmentFeeInstallmentInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateFeeInstallmentFeeInstallmentInsert({
    required this.id,
  });
}

@immutable
class CreateFeeInstallmentData {
  final CreateFeeInstallmentFeeInstallmentInsert feeInstallment_insert;
  CreateFeeInstallmentData.fromJson(dynamic json):
  
  feeInstallment_insert = CreateFeeInstallmentFeeInstallmentInsert.fromJson(json['feeInstallment_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeInstallmentData otherTyped = other as CreateFeeInstallmentData;
    return feeInstallment_insert == otherTyped.feeInstallment_insert;
    
  }
  @override
  int get hashCode => feeInstallment_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['feeInstallment_insert'] = feeInstallment_insert.toJson();
    return json;
  }

  CreateFeeInstallmentData({
    required this.feeInstallment_insert,
  });
}

@immutable
class CreateFeeInstallmentVariables {
  final String feeStructureId;
  final String name;
  final double amount;
  final DateTime dueDate;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateFeeInstallmentVariables.fromJson(Map<String, dynamic> json):
  
  feeStructureId = nativeFromJson<String>(json['feeStructureId']),
  name = nativeFromJson<String>(json['name']),
  amount = nativeFromJson<double>(json['amount']),
  dueDate = nativeFromJson<DateTime>(json['dueDate']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeInstallmentVariables otherTyped = other as CreateFeeInstallmentVariables;
    return feeStructureId == otherTyped.feeStructureId && 
    name == otherTyped.name && 
    amount == otherTyped.amount && 
    dueDate == otherTyped.dueDate;
    
  }
  @override
  int get hashCode => Object.hashAll([feeStructureId.hashCode, name.hashCode, amount.hashCode, dueDate.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['feeStructureId'] = nativeToJson<String>(feeStructureId);
    json['name'] = nativeToJson<String>(name);
    json['amount'] = nativeToJson<double>(amount);
    json['dueDate'] = nativeToJson<DateTime>(dueDate);
    return json;
  }

  CreateFeeInstallmentVariables({
    required this.feeStructureId,
    required this.name,
    required this.amount,
    required this.dueDate,
  });
}

