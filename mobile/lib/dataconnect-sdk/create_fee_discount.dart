part of 'schoolerp.dart';

class CreateFeeDiscountVariablesBuilder {
  String studentId;
  String feeStructureId;
  Optional<String> _feeComponentId = Optional.optional(nativeFromJson, nativeToJson);
  String discountType;
  double value;
  String reason;
  String appliesTo;

  final FirebaseDataConnect _dataConnect;  CreateFeeDiscountVariablesBuilder feeComponentId(String? t) {
   _feeComponentId.value = t;
   return this;
  }

  CreateFeeDiscountVariablesBuilder(this._dataConnect, {required  this.studentId,required  this.feeStructureId,required  this.discountType,required  this.value,required  this.reason,required  this.appliesTo,});
  Deserializer<CreateFeeDiscountData> dataDeserializer = (dynamic json)  => CreateFeeDiscountData.fromJson(jsonDecode(json));
  Serializer<CreateFeeDiscountVariables> varsSerializer = (CreateFeeDiscountVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateFeeDiscountData, CreateFeeDiscountVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateFeeDiscountData, CreateFeeDiscountVariables> ref() {
    CreateFeeDiscountVariables vars= CreateFeeDiscountVariables(studentId: studentId,feeStructureId: feeStructureId,feeComponentId: _feeComponentId,discountType: discountType,value: value,reason: reason,appliesTo: appliesTo,);
    return _dataConnect.mutation("CreateFeeDiscount", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateFeeDiscountFeeDiscountInsert {
  final String id;
  CreateFeeDiscountFeeDiscountInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeDiscountFeeDiscountInsert otherTyped = other as CreateFeeDiscountFeeDiscountInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateFeeDiscountFeeDiscountInsert({
    required this.id,
  });
}

@immutable
class CreateFeeDiscountData {
  final CreateFeeDiscountFeeDiscountInsert feeDiscount_insert;
  CreateFeeDiscountData.fromJson(dynamic json):
  
  feeDiscount_insert = CreateFeeDiscountFeeDiscountInsert.fromJson(json['feeDiscount_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeDiscountData otherTyped = other as CreateFeeDiscountData;
    return feeDiscount_insert == otherTyped.feeDiscount_insert;
    
  }
  @override
  int get hashCode => feeDiscount_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['feeDiscount_insert'] = feeDiscount_insert.toJson();
    return json;
  }

  CreateFeeDiscountData({
    required this.feeDiscount_insert,
  });
}

@immutable
class CreateFeeDiscountVariables {
  final String studentId;
  final String feeStructureId;
  late final Optional<String>feeComponentId;
  final String discountType;
  final double value;
  final String reason;
  final String appliesTo;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateFeeDiscountVariables.fromJson(Map<String, dynamic> json):
  
  studentId = nativeFromJson<String>(json['studentId']),
  feeStructureId = nativeFromJson<String>(json['feeStructureId']),
  discountType = nativeFromJson<String>(json['discountType']),
  value = nativeFromJson<double>(json['value']),
  reason = nativeFromJson<String>(json['reason']),
  appliesTo = nativeFromJson<String>(json['appliesTo']) {
  
  
  
  
    feeComponentId = Optional.optional(nativeFromJson, nativeToJson);
    feeComponentId.value = json['feeComponentId'] == null ? null : nativeFromJson<String>(json['feeComponentId']);
  
  
  
  
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeDiscountVariables otherTyped = other as CreateFeeDiscountVariables;
    return studentId == otherTyped.studentId && 
    feeStructureId == otherTyped.feeStructureId && 
    feeComponentId == otherTyped.feeComponentId && 
    discountType == otherTyped.discountType && 
    value == otherTyped.value && 
    reason == otherTyped.reason && 
    appliesTo == otherTyped.appliesTo;
    
  }
  @override
  int get hashCode => Object.hashAll([studentId.hashCode, feeStructureId.hashCode, feeComponentId.hashCode, discountType.hashCode, value.hashCode, reason.hashCode, appliesTo.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['studentId'] = nativeToJson<String>(studentId);
    json['feeStructureId'] = nativeToJson<String>(feeStructureId);
    if(feeComponentId.state == OptionalState.set) {
      json['feeComponentId'] = feeComponentId.toJson();
    }
    json['discountType'] = nativeToJson<String>(discountType);
    json['value'] = nativeToJson<double>(value);
    json['reason'] = nativeToJson<String>(reason);
    json['appliesTo'] = nativeToJson<String>(appliesTo);
    return json;
  }

  CreateFeeDiscountVariables({
    required this.studentId,
    required this.feeStructureId,
    required this.feeComponentId,
    required this.discountType,
    required this.value,
    required this.reason,
    required this.appliesTo,
  });
}

