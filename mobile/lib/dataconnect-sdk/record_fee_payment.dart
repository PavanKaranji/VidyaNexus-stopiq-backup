part of 'schoolerp.dart';

class RecordFeePaymentVariablesBuilder {
  String studentId;
  double amountPaid;
  DateTime paymentDate;
  String paymentMode;
  Optional<String> _reference = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  RecordFeePaymentVariablesBuilder reference(String? t) {
   _reference.value = t;
   return this;
  }

  RecordFeePaymentVariablesBuilder(this._dataConnect, {required  this.studentId,required  this.amountPaid,required  this.paymentDate,required  this.paymentMode,});
  Deserializer<RecordFeePaymentData> dataDeserializer = (dynamic json)  => RecordFeePaymentData.fromJson(jsonDecode(json));
  Serializer<RecordFeePaymentVariables> varsSerializer = (RecordFeePaymentVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<RecordFeePaymentData, RecordFeePaymentVariables>> execute() {
    return ref().execute();
  }

  MutationRef<RecordFeePaymentData, RecordFeePaymentVariables> ref() {
    RecordFeePaymentVariables vars= RecordFeePaymentVariables(studentId: studentId,amountPaid: amountPaid,paymentDate: paymentDate,paymentMode: paymentMode,reference: _reference,);
    return _dataConnect.mutation("RecordFeePayment", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class RecordFeePaymentFeePaymentInsert {
  final String id;
  RecordFeePaymentFeePaymentInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordFeePaymentFeePaymentInsert otherTyped = other as RecordFeePaymentFeePaymentInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  RecordFeePaymentFeePaymentInsert({
    required this.id,
  });
}

@immutable
class RecordFeePaymentData {
  final RecordFeePaymentFeePaymentInsert feePayment_insert;
  RecordFeePaymentData.fromJson(dynamic json):
  
  feePayment_insert = RecordFeePaymentFeePaymentInsert.fromJson(json['feePayment_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordFeePaymentData otherTyped = other as RecordFeePaymentData;
    return feePayment_insert == otherTyped.feePayment_insert;
    
  }
  @override
  int get hashCode => feePayment_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['feePayment_insert'] = feePayment_insert.toJson();
    return json;
  }

  RecordFeePaymentData({
    required this.feePayment_insert,
  });
}

@immutable
class RecordFeePaymentVariables {
  final String studentId;
  final double amountPaid;
  final DateTime paymentDate;
  final String paymentMode;
  late final Optional<String>reference;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  RecordFeePaymentVariables.fromJson(Map<String, dynamic> json):
  
  studentId = nativeFromJson<String>(json['studentId']),
  amountPaid = nativeFromJson<double>(json['amountPaid']),
  paymentDate = nativeFromJson<DateTime>(json['paymentDate']),
  paymentMode = nativeFromJson<String>(json['paymentMode']) {
  
  
  
  
  
  
    reference = Optional.optional(nativeFromJson, nativeToJson);
    reference.value = json['reference'] == null ? null : nativeFromJson<String>(json['reference']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordFeePaymentVariables otherTyped = other as RecordFeePaymentVariables;
    return studentId == otherTyped.studentId && 
    amountPaid == otherTyped.amountPaid && 
    paymentDate == otherTyped.paymentDate && 
    paymentMode == otherTyped.paymentMode && 
    reference == otherTyped.reference;
    
  }
  @override
  int get hashCode => Object.hashAll([studentId.hashCode, amountPaid.hashCode, paymentDate.hashCode, paymentMode.hashCode, reference.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['studentId'] = nativeToJson<String>(studentId);
    json['amountPaid'] = nativeToJson<double>(amountPaid);
    json['paymentDate'] = nativeToJson<DateTime>(paymentDate);
    json['paymentMode'] = nativeToJson<String>(paymentMode);
    if(reference.state == OptionalState.set) {
      json['reference'] = reference.toJson();
    }
    return json;
  }

  RecordFeePaymentVariables({
    required this.studentId,
    required this.amountPaid,
    required this.paymentDate,
    required this.paymentMode,
    required this.reference,
  });
}

