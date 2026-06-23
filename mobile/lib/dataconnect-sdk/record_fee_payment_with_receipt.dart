part of 'schoolerp.dart';

class RecordFeePaymentWithReceiptVariablesBuilder {
  String paymentId;
  String receiptId;
  String organizationId;
  String branchId;
  String studentId;
  double amountPaid;
  DateTime paymentDate;
  String paymentMode;
  Optional<String> _reference = Optional.optional(nativeFromJson, nativeToJson);
  String receiptNumber;
  String feeTitle;
  String feeCategory;
  double subtotalAmount;
  Optional<double> _discountAmount = Optional.optional(nativeFromJson, nativeToJson);
  Optional<double> _balanceAfterPayment = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _paymentReference = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _receiptMetadata = Optional.optional(nativeFromJson, nativeToJson);
  String issuedBy;
  Optional<String> _gatewayProvider = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _gatewayOrderId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _gatewayPaymentId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _gatewaySignature = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _gatewayExternalReference = Optional.optional(nativeFromJson, nativeToJson);
  double gatewayExpectedAmount;
  Optional<double> _gatewayReceivedAmount = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _gatewayCurrency = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _gatewayStatus = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _gatewayRawPayload = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  RecordFeePaymentWithReceiptVariablesBuilder reference(String? t) {
   _reference.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder discountAmount(double t) {
   _discountAmount.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder balanceAfterPayment(double t) {
   _balanceAfterPayment.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder paymentReference(String? t) {
   _paymentReference.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder receiptMetadata(String? t) {
   _receiptMetadata.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewayProvider(String t) {
   _gatewayProvider.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewayOrderId(String? t) {
   _gatewayOrderId.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewayPaymentId(String? t) {
   _gatewayPaymentId.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewaySignature(String? t) {
   _gatewaySignature.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewayExternalReference(String? t) {
   _gatewayExternalReference.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewayReceivedAmount(double? t) {
   _gatewayReceivedAmount.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewayCurrency(String t) {
   _gatewayCurrency.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewayStatus(String t) {
   _gatewayStatus.value = t;
   return this;
  }
  RecordFeePaymentWithReceiptVariablesBuilder gatewayRawPayload(String? t) {
   _gatewayRawPayload.value = t;
   return this;
  }

  RecordFeePaymentWithReceiptVariablesBuilder(this._dataConnect, {required  this.paymentId,required  this.receiptId,required  this.organizationId,required  this.branchId,required  this.studentId,required  this.amountPaid,required  this.paymentDate,required  this.paymentMode,required  this.receiptNumber,required  this.feeTitle,required  this.feeCategory,required  this.subtotalAmount,required  this.issuedBy,required  this.gatewayExpectedAmount,});
  Deserializer<RecordFeePaymentWithReceiptData> dataDeserializer = (dynamic json)  => RecordFeePaymentWithReceiptData.fromJson(jsonDecode(json));
  Serializer<RecordFeePaymentWithReceiptVariables> varsSerializer = (RecordFeePaymentWithReceiptVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<RecordFeePaymentWithReceiptData, RecordFeePaymentWithReceiptVariables>> execute() {
    return ref().execute();
  }

  MutationRef<RecordFeePaymentWithReceiptData, RecordFeePaymentWithReceiptVariables> ref() {
    RecordFeePaymentWithReceiptVariables vars= RecordFeePaymentWithReceiptVariables(paymentId: paymentId,receiptId: receiptId,organizationId: organizationId,branchId: branchId,studentId: studentId,amountPaid: amountPaid,paymentDate: paymentDate,paymentMode: paymentMode,reference: _reference,receiptNumber: receiptNumber,feeTitle: feeTitle,feeCategory: feeCategory,subtotalAmount: subtotalAmount,discountAmount: _discountAmount,balanceAfterPayment: _balanceAfterPayment,paymentReference: _paymentReference,receiptMetadata: _receiptMetadata,issuedBy: issuedBy,gatewayProvider: _gatewayProvider,gatewayOrderId: _gatewayOrderId,gatewayPaymentId: _gatewayPaymentId,gatewaySignature: _gatewaySignature,gatewayExternalReference: _gatewayExternalReference,gatewayExpectedAmount: gatewayExpectedAmount,gatewayReceivedAmount: _gatewayReceivedAmount,gatewayCurrency: _gatewayCurrency,gatewayStatus: _gatewayStatus,gatewayRawPayload: _gatewayRawPayload,);
    return _dataConnect.mutation("RecordFeePaymentWithReceipt", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class RecordFeePaymentWithReceiptFeePaymentInsert {
  final String id;
  RecordFeePaymentWithReceiptFeePaymentInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordFeePaymentWithReceiptFeePaymentInsert otherTyped = other as RecordFeePaymentWithReceiptFeePaymentInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  RecordFeePaymentWithReceiptFeePaymentInsert({
    required this.id,
  });
}

@immutable
class RecordFeePaymentWithReceiptFeeReceiptInsert {
  final String id;
  RecordFeePaymentWithReceiptFeeReceiptInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordFeePaymentWithReceiptFeeReceiptInsert otherTyped = other as RecordFeePaymentWithReceiptFeeReceiptInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  RecordFeePaymentWithReceiptFeeReceiptInsert({
    required this.id,
  });
}

@immutable
class RecordFeePaymentWithReceiptPaymentGatewayReconciliationInsert {
  final String id;
  RecordFeePaymentWithReceiptPaymentGatewayReconciliationInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordFeePaymentWithReceiptPaymentGatewayReconciliationInsert otherTyped = other as RecordFeePaymentWithReceiptPaymentGatewayReconciliationInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  RecordFeePaymentWithReceiptPaymentGatewayReconciliationInsert({
    required this.id,
  });
}

@immutable
class RecordFeePaymentWithReceiptData {
  final RecordFeePaymentWithReceiptFeePaymentInsert feePayment_insert;
  final RecordFeePaymentWithReceiptFeeReceiptInsert feeReceipt_insert;
  final RecordFeePaymentWithReceiptPaymentGatewayReconciliationInsert paymentGatewayReconciliation_insert;
  RecordFeePaymentWithReceiptData.fromJson(dynamic json):
  
  feePayment_insert = RecordFeePaymentWithReceiptFeePaymentInsert.fromJson(json['feePayment_insert']),
  feeReceipt_insert = RecordFeePaymentWithReceiptFeeReceiptInsert.fromJson(json['feeReceipt_insert']),
  paymentGatewayReconciliation_insert = RecordFeePaymentWithReceiptPaymentGatewayReconciliationInsert.fromJson(json['paymentGatewayReconciliation_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordFeePaymentWithReceiptData otherTyped = other as RecordFeePaymentWithReceiptData;
    return feePayment_insert == otherTyped.feePayment_insert && 
    feeReceipt_insert == otherTyped.feeReceipt_insert && 
    paymentGatewayReconciliation_insert == otherTyped.paymentGatewayReconciliation_insert;
    
  }
  @override
  int get hashCode => Object.hashAll([feePayment_insert.hashCode, feeReceipt_insert.hashCode, paymentGatewayReconciliation_insert.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['feePayment_insert'] = feePayment_insert.toJson();
    json['feeReceipt_insert'] = feeReceipt_insert.toJson();
    json['paymentGatewayReconciliation_insert'] = paymentGatewayReconciliation_insert.toJson();
    return json;
  }

  RecordFeePaymentWithReceiptData({
    required this.feePayment_insert,
    required this.feeReceipt_insert,
    required this.paymentGatewayReconciliation_insert,
  });
}

@immutable
class RecordFeePaymentWithReceiptVariables {
  final String paymentId;
  final String receiptId;
  final String organizationId;
  final String branchId;
  final String studentId;
  final double amountPaid;
  final DateTime paymentDate;
  final String paymentMode;
  late final Optional<String>reference;
  final String receiptNumber;
  final String feeTitle;
  final String feeCategory;
  final double subtotalAmount;
  late final Optional<double>discountAmount;
  late final Optional<double>balanceAfterPayment;
  late final Optional<String>paymentReference;
  late final Optional<String>receiptMetadata;
  final String issuedBy;
  late final Optional<String>gatewayProvider;
  late final Optional<String>gatewayOrderId;
  late final Optional<String>gatewayPaymentId;
  late final Optional<String>gatewaySignature;
  late final Optional<String>gatewayExternalReference;
  final double gatewayExpectedAmount;
  late final Optional<double>gatewayReceivedAmount;
  late final Optional<String>gatewayCurrency;
  late final Optional<String>gatewayStatus;
  late final Optional<String>gatewayRawPayload;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  RecordFeePaymentWithReceiptVariables.fromJson(Map<String, dynamic> json):
  
  paymentId = nativeFromJson<String>(json['paymentId']),
  receiptId = nativeFromJson<String>(json['receiptId']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  studentId = nativeFromJson<String>(json['studentId']),
  amountPaid = nativeFromJson<double>(json['amountPaid']),
  paymentDate = nativeFromJson<DateTime>(json['paymentDate']),
  paymentMode = nativeFromJson<String>(json['paymentMode']),
  receiptNumber = nativeFromJson<String>(json['receiptNumber']),
  feeTitle = nativeFromJson<String>(json['feeTitle']),
  feeCategory = nativeFromJson<String>(json['feeCategory']),
  subtotalAmount = nativeFromJson<double>(json['subtotalAmount']),
  issuedBy = nativeFromJson<String>(json['issuedBy']),
  gatewayExpectedAmount = nativeFromJson<double>(json['gatewayExpectedAmount']) {
  
  
  
  
  
  
  
  
  
  
    reference = Optional.optional(nativeFromJson, nativeToJson);
    reference.value = json['reference'] == null ? null : nativeFromJson<String>(json['reference']);
  
  
  
  
  
  
    discountAmount = Optional.optional(nativeFromJson, nativeToJson);
    discountAmount.value = json['discountAmount'] == null ? null : nativeFromJson<double>(json['discountAmount']);
  
  
    balanceAfterPayment = Optional.optional(nativeFromJson, nativeToJson);
    balanceAfterPayment.value = json['balanceAfterPayment'] == null ? null : nativeFromJson<double>(json['balanceAfterPayment']);
  
  
    paymentReference = Optional.optional(nativeFromJson, nativeToJson);
    paymentReference.value = json['paymentReference'] == null ? null : nativeFromJson<String>(json['paymentReference']);
  
  
    receiptMetadata = Optional.optional(nativeFromJson, nativeToJson);
    receiptMetadata.value = json['receiptMetadata'] == null ? null : nativeFromJson<String>(json['receiptMetadata']);
  
  
  
    gatewayProvider = Optional.optional(nativeFromJson, nativeToJson);
    gatewayProvider.value = json['gatewayProvider'] == null ? null : nativeFromJson<String>(json['gatewayProvider']);
  
  
    gatewayOrderId = Optional.optional(nativeFromJson, nativeToJson);
    gatewayOrderId.value = json['gatewayOrderId'] == null ? null : nativeFromJson<String>(json['gatewayOrderId']);
  
  
    gatewayPaymentId = Optional.optional(nativeFromJson, nativeToJson);
    gatewayPaymentId.value = json['gatewayPaymentId'] == null ? null : nativeFromJson<String>(json['gatewayPaymentId']);
  
  
    gatewaySignature = Optional.optional(nativeFromJson, nativeToJson);
    gatewaySignature.value = json['gatewaySignature'] == null ? null : nativeFromJson<String>(json['gatewaySignature']);
  
  
    gatewayExternalReference = Optional.optional(nativeFromJson, nativeToJson);
    gatewayExternalReference.value = json['gatewayExternalReference'] == null ? null : nativeFromJson<String>(json['gatewayExternalReference']);
  
  
  
    gatewayReceivedAmount = Optional.optional(nativeFromJson, nativeToJson);
    gatewayReceivedAmount.value = json['gatewayReceivedAmount'] == null ? null : nativeFromJson<double>(json['gatewayReceivedAmount']);
  
  
    gatewayCurrency = Optional.optional(nativeFromJson, nativeToJson);
    gatewayCurrency.value = json['gatewayCurrency'] == null ? null : nativeFromJson<String>(json['gatewayCurrency']);
  
  
    gatewayStatus = Optional.optional(nativeFromJson, nativeToJson);
    gatewayStatus.value = json['gatewayStatus'] == null ? null : nativeFromJson<String>(json['gatewayStatus']);
  
  
    gatewayRawPayload = Optional.optional(nativeFromJson, nativeToJson);
    gatewayRawPayload.value = json['gatewayRawPayload'] == null ? null : nativeFromJson<String>(json['gatewayRawPayload']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordFeePaymentWithReceiptVariables otherTyped = other as RecordFeePaymentWithReceiptVariables;
    return paymentId == otherTyped.paymentId && 
    receiptId == otherTyped.receiptId && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    studentId == otherTyped.studentId && 
    amountPaid == otherTyped.amountPaid && 
    paymentDate == otherTyped.paymentDate && 
    paymentMode == otherTyped.paymentMode && 
    reference == otherTyped.reference && 
    receiptNumber == otherTyped.receiptNumber && 
    feeTitle == otherTyped.feeTitle && 
    feeCategory == otherTyped.feeCategory && 
    subtotalAmount == otherTyped.subtotalAmount && 
    discountAmount == otherTyped.discountAmount && 
    balanceAfterPayment == otherTyped.balanceAfterPayment && 
    paymentReference == otherTyped.paymentReference && 
    receiptMetadata == otherTyped.receiptMetadata && 
    issuedBy == otherTyped.issuedBy && 
    gatewayProvider == otherTyped.gatewayProvider && 
    gatewayOrderId == otherTyped.gatewayOrderId && 
    gatewayPaymentId == otherTyped.gatewayPaymentId && 
    gatewaySignature == otherTyped.gatewaySignature && 
    gatewayExternalReference == otherTyped.gatewayExternalReference && 
    gatewayExpectedAmount == otherTyped.gatewayExpectedAmount && 
    gatewayReceivedAmount == otherTyped.gatewayReceivedAmount && 
    gatewayCurrency == otherTyped.gatewayCurrency && 
    gatewayStatus == otherTyped.gatewayStatus && 
    gatewayRawPayload == otherTyped.gatewayRawPayload;
    
  }
  @override
  int get hashCode => Object.hashAll([paymentId.hashCode, receiptId.hashCode, organizationId.hashCode, branchId.hashCode, studentId.hashCode, amountPaid.hashCode, paymentDate.hashCode, paymentMode.hashCode, reference.hashCode, receiptNumber.hashCode, feeTitle.hashCode, feeCategory.hashCode, subtotalAmount.hashCode, discountAmount.hashCode, balanceAfterPayment.hashCode, paymentReference.hashCode, receiptMetadata.hashCode, issuedBy.hashCode, gatewayProvider.hashCode, gatewayOrderId.hashCode, gatewayPaymentId.hashCode, gatewaySignature.hashCode, gatewayExternalReference.hashCode, gatewayExpectedAmount.hashCode, gatewayReceivedAmount.hashCode, gatewayCurrency.hashCode, gatewayStatus.hashCode, gatewayRawPayload.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['paymentId'] = nativeToJson<String>(paymentId);
    json['receiptId'] = nativeToJson<String>(receiptId);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['studentId'] = nativeToJson<String>(studentId);
    json['amountPaid'] = nativeToJson<double>(amountPaid);
    json['paymentDate'] = nativeToJson<DateTime>(paymentDate);
    json['paymentMode'] = nativeToJson<String>(paymentMode);
    if(reference.state == OptionalState.set) {
      json['reference'] = reference.toJson();
    }
    json['receiptNumber'] = nativeToJson<String>(receiptNumber);
    json['feeTitle'] = nativeToJson<String>(feeTitle);
    json['feeCategory'] = nativeToJson<String>(feeCategory);
    json['subtotalAmount'] = nativeToJson<double>(subtotalAmount);
    if(discountAmount.state == OptionalState.set) {
      json['discountAmount'] = discountAmount.toJson();
    }
    if(balanceAfterPayment.state == OptionalState.set) {
      json['balanceAfterPayment'] = balanceAfterPayment.toJson();
    }
    if(paymentReference.state == OptionalState.set) {
      json['paymentReference'] = paymentReference.toJson();
    }
    if(receiptMetadata.state == OptionalState.set) {
      json['receiptMetadata'] = receiptMetadata.toJson();
    }
    json['issuedBy'] = nativeToJson<String>(issuedBy);
    if(gatewayProvider.state == OptionalState.set) {
      json['gatewayProvider'] = gatewayProvider.toJson();
    }
    if(gatewayOrderId.state == OptionalState.set) {
      json['gatewayOrderId'] = gatewayOrderId.toJson();
    }
    if(gatewayPaymentId.state == OptionalState.set) {
      json['gatewayPaymentId'] = gatewayPaymentId.toJson();
    }
    if(gatewaySignature.state == OptionalState.set) {
      json['gatewaySignature'] = gatewaySignature.toJson();
    }
    if(gatewayExternalReference.state == OptionalState.set) {
      json['gatewayExternalReference'] = gatewayExternalReference.toJson();
    }
    json['gatewayExpectedAmount'] = nativeToJson<double>(gatewayExpectedAmount);
    if(gatewayReceivedAmount.state == OptionalState.set) {
      json['gatewayReceivedAmount'] = gatewayReceivedAmount.toJson();
    }
    if(gatewayCurrency.state == OptionalState.set) {
      json['gatewayCurrency'] = gatewayCurrency.toJson();
    }
    if(gatewayStatus.state == OptionalState.set) {
      json['gatewayStatus'] = gatewayStatus.toJson();
    }
    if(gatewayRawPayload.state == OptionalState.set) {
      json['gatewayRawPayload'] = gatewayRawPayload.toJson();
    }
    return json;
  }

  RecordFeePaymentWithReceiptVariables({
    required this.paymentId,
    required this.receiptId,
    required this.organizationId,
    required this.branchId,
    required this.studentId,
    required this.amountPaid,
    required this.paymentDate,
    required this.paymentMode,
    required this.reference,
    required this.receiptNumber,
    required this.feeTitle,
    required this.feeCategory,
    required this.subtotalAmount,
    required this.discountAmount,
    required this.balanceAfterPayment,
    required this.paymentReference,
    required this.receiptMetadata,
    required this.issuedBy,
    required this.gatewayProvider,
    required this.gatewayOrderId,
    required this.gatewayPaymentId,
    required this.gatewaySignature,
    required this.gatewayExternalReference,
    required this.gatewayExpectedAmount,
    required this.gatewayReceivedAmount,
    required this.gatewayCurrency,
    required this.gatewayStatus,
    required this.gatewayRawPayload,
  });
}

