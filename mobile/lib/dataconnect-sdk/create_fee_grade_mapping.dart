part of 'schoolerp.dart';

class CreateFeeGradeMappingVariablesBuilder {
  String feeStructureId;
  int gradeFrom;
  int gradeTo;
  double totalAmount;

  final FirebaseDataConnect _dataConnect;
  CreateFeeGradeMappingVariablesBuilder(this._dataConnect, {required  this.feeStructureId,required  this.gradeFrom,required  this.gradeTo,required  this.totalAmount,});
  Deserializer<CreateFeeGradeMappingData> dataDeserializer = (dynamic json)  => CreateFeeGradeMappingData.fromJson(jsonDecode(json));
  Serializer<CreateFeeGradeMappingVariables> varsSerializer = (CreateFeeGradeMappingVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateFeeGradeMappingData, CreateFeeGradeMappingVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateFeeGradeMappingData, CreateFeeGradeMappingVariables> ref() {
    CreateFeeGradeMappingVariables vars= CreateFeeGradeMappingVariables(feeStructureId: feeStructureId,gradeFrom: gradeFrom,gradeTo: gradeTo,totalAmount: totalAmount,);
    return _dataConnect.mutation("CreateFeeGradeMapping", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateFeeGradeMappingFeeGradeMappingInsert {
  final String id;
  CreateFeeGradeMappingFeeGradeMappingInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeGradeMappingFeeGradeMappingInsert otherTyped = other as CreateFeeGradeMappingFeeGradeMappingInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateFeeGradeMappingFeeGradeMappingInsert({
    required this.id,
  });
}

@immutable
class CreateFeeGradeMappingData {
  final CreateFeeGradeMappingFeeGradeMappingInsert feeGradeMapping_insert;
  CreateFeeGradeMappingData.fromJson(dynamic json):
  
  feeGradeMapping_insert = CreateFeeGradeMappingFeeGradeMappingInsert.fromJson(json['feeGradeMapping_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeGradeMappingData otherTyped = other as CreateFeeGradeMappingData;
    return feeGradeMapping_insert == otherTyped.feeGradeMapping_insert;
    
  }
  @override
  int get hashCode => feeGradeMapping_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['feeGradeMapping_insert'] = feeGradeMapping_insert.toJson();
    return json;
  }

  CreateFeeGradeMappingData({
    required this.feeGradeMapping_insert,
  });
}

@immutable
class CreateFeeGradeMappingVariables {
  final String feeStructureId;
  final int gradeFrom;
  final int gradeTo;
  final double totalAmount;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateFeeGradeMappingVariables.fromJson(Map<String, dynamic> json):
  
  feeStructureId = nativeFromJson<String>(json['feeStructureId']),
  gradeFrom = nativeFromJson<int>(json['gradeFrom']),
  gradeTo = nativeFromJson<int>(json['gradeTo']),
  totalAmount = nativeFromJson<double>(json['totalAmount']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeGradeMappingVariables otherTyped = other as CreateFeeGradeMappingVariables;
    return feeStructureId == otherTyped.feeStructureId && 
    gradeFrom == otherTyped.gradeFrom && 
    gradeTo == otherTyped.gradeTo && 
    totalAmount == otherTyped.totalAmount;
    
  }
  @override
  int get hashCode => Object.hashAll([feeStructureId.hashCode, gradeFrom.hashCode, gradeTo.hashCode, totalAmount.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['feeStructureId'] = nativeToJson<String>(feeStructureId);
    json['gradeFrom'] = nativeToJson<int>(gradeFrom);
    json['gradeTo'] = nativeToJson<int>(gradeTo);
    json['totalAmount'] = nativeToJson<double>(totalAmount);
    return json;
  }

  CreateFeeGradeMappingVariables({
    required this.feeStructureId,
    required this.gradeFrom,
    required this.gradeTo,
    required this.totalAmount,
  });
}

