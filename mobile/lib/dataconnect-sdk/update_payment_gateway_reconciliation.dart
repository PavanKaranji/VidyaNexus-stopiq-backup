part of 'schoolerp.dart';

class UpdatePaymentGatewayReconciliationVariablesBuilder {
  String paymentGatewayReconciliationId;
  Optional<String> _providerOrderId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _providerPaymentId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _providerSignature = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _externalReference = Optional.optional(nativeFromJson, nativeToJson);
  Optional<double> _receivedAmount = Optional.optional(nativeFromJson, nativeToJson);
  String status;
  Optional<String> _rawPayload = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _reconciledBy = Optional.optional(nativeFromJson, nativeToJson);
  Optional<Timestamp> _reconciledAt = Optional.optional((json) => json['reconciledAt'] = Timestamp.fromJson(json['reconciledAt']), defaultSerializer);

  final FirebaseDataConnect _dataConnect;  UpdatePaymentGatewayReconciliationVariablesBuilder providerOrderId(String? t) {
   _providerOrderId.value = t;
   return this;
  }
  UpdatePaymentGatewayReconciliationVariablesBuilder providerPaymentId(String? t) {
   _providerPaymentId.value = t;
   return this;
  }
  UpdatePaymentGatewayReconciliationVariablesBuilder providerSignature(String? t) {
   _providerSignature.value = t;
   return this;
  }
  UpdatePaymentGatewayReconciliationVariablesBuilder externalReference(String? t) {
   _externalReference.value = t;
   return this;
  }
  UpdatePaymentGatewayReconciliationVariablesBuilder receivedAmount(double? t) {
   _receivedAmount.value = t;
   return this;
  }
  UpdatePaymentGatewayReconciliationVariablesBuilder rawPayload(String? t) {
   _rawPayload.value = t;
   return this;
  }
  UpdatePaymentGatewayReconciliationVariablesBuilder reconciledBy(String? t) {
   _reconciledBy.value = t;
   return this;
  }
  UpdatePaymentGatewayReconciliationVariablesBuilder reconciledAt(Timestamp? t) {
   _reconciledAt.value = t;
   return this;
  }

  UpdatePaymentGatewayReconciliationVariablesBuilder(this._dataConnect, {required  this.paymentGatewayReconciliationId,required  this.status,});
  Deserializer<UpdatePaymentGatewayReconciliationData> dataDeserializer = (dynamic json)  => UpdatePaymentGatewayReconciliationData.fromJson(jsonDecode(json));
  Serializer<UpdatePaymentGatewayReconciliationVariables> varsSerializer = (UpdatePaymentGatewayReconciliationVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdatePaymentGatewayReconciliationData, UpdatePaymentGatewayReconciliationVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdatePaymentGatewayReconciliationData, UpdatePaymentGatewayReconciliationVariables> ref() {
    UpdatePaymentGatewayReconciliationVariables vars= UpdatePaymentGatewayReconciliationVariables(paymentGatewayReconciliationId: paymentGatewayReconciliationId,providerOrderId: _providerOrderId,providerPaymentId: _providerPaymentId,providerSignature: _providerSignature,externalReference: _externalReference,receivedAmount: _receivedAmount,status: status,rawPayload: _rawPayload,reconciledBy: _reconciledBy,reconciledAt: _reconciledAt,);
    return _dataConnect.mutation("UpdatePaymentGatewayReconciliation", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdatePaymentGatewayReconciliationPaymentGatewayReconciliationUpdate {
  final String id;
  UpdatePaymentGatewayReconciliationPaymentGatewayReconciliationUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdatePaymentGatewayReconciliationPaymentGatewayReconciliationUpdate otherTyped = other as UpdatePaymentGatewayReconciliationPaymentGatewayReconciliationUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdatePaymentGatewayReconciliationPaymentGatewayReconciliationUpdate({
    required this.id,
  });
}

@immutable
class UpdatePaymentGatewayReconciliationData {
  final UpdatePaymentGatewayReconciliationPaymentGatewayReconciliationUpdate? paymentGatewayReconciliation_update;
  UpdatePaymentGatewayReconciliationData.fromJson(dynamic json):
  
  paymentGatewayReconciliation_update = json['paymentGatewayReconciliation_update'] == null ? null : UpdatePaymentGatewayReconciliationPaymentGatewayReconciliationUpdate.fromJson(json['paymentGatewayReconciliation_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdatePaymentGatewayReconciliationData otherTyped = other as UpdatePaymentGatewayReconciliationData;
    return paymentGatewayReconciliation_update == otherTyped.paymentGatewayReconciliation_update;
    
  }
  @override
  int get hashCode => paymentGatewayReconciliation_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (paymentGatewayReconciliation_update != null) {
      json['paymentGatewayReconciliation_update'] = paymentGatewayReconciliation_update!.toJson();
    }
    return json;
  }

  UpdatePaymentGatewayReconciliationData({
    this.paymentGatewayReconciliation_update,
  });
}

@immutable
class UpdatePaymentGatewayReconciliationVariables {
  final String paymentGatewayReconciliationId;
  late final Optional<String>providerOrderId;
  late final Optional<String>providerPaymentId;
  late final Optional<String>providerSignature;
  late final Optional<String>externalReference;
  late final Optional<double>receivedAmount;
  final String status;
  late final Optional<String>rawPayload;
  late final Optional<String>reconciledBy;
  late final Optional<Timestamp>reconciledAt;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdatePaymentGatewayReconciliationVariables.fromJson(Map<String, dynamic> json):
  
  paymentGatewayReconciliationId = nativeFromJson<String>(json['paymentGatewayReconciliationId']),
  status = nativeFromJson<String>(json['status']) {
  
  
  
    providerOrderId = Optional.optional(nativeFromJson, nativeToJson);
    providerOrderId.value = json['providerOrderId'] == null ? null : nativeFromJson<String>(json['providerOrderId']);
  
  
    providerPaymentId = Optional.optional(nativeFromJson, nativeToJson);
    providerPaymentId.value = json['providerPaymentId'] == null ? null : nativeFromJson<String>(json['providerPaymentId']);
  
  
    providerSignature = Optional.optional(nativeFromJson, nativeToJson);
    providerSignature.value = json['providerSignature'] == null ? null : nativeFromJson<String>(json['providerSignature']);
  
  
    externalReference = Optional.optional(nativeFromJson, nativeToJson);
    externalReference.value = json['externalReference'] == null ? null : nativeFromJson<String>(json['externalReference']);
  
  
    receivedAmount = Optional.optional(nativeFromJson, nativeToJson);
    receivedAmount.value = json['receivedAmount'] == null ? null : nativeFromJson<double>(json['receivedAmount']);
  
  
  
    rawPayload = Optional.optional(nativeFromJson, nativeToJson);
    rawPayload.value = json['rawPayload'] == null ? null : nativeFromJson<String>(json['rawPayload']);
  
  
    reconciledBy = Optional.optional(nativeFromJson, nativeToJson);
    reconciledBy.value = json['reconciledBy'] == null ? null : nativeFromJson<String>(json['reconciledBy']);
  
  
    reconciledAt = Optional.optional((json) => json['reconciledAt'] = Timestamp.fromJson(json['reconciledAt']), defaultSerializer);
    reconciledAt.value = json['reconciledAt'] == null ? null : Timestamp.fromJson(json['reconciledAt']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdatePaymentGatewayReconciliationVariables otherTyped = other as UpdatePaymentGatewayReconciliationVariables;
    return paymentGatewayReconciliationId == otherTyped.paymentGatewayReconciliationId && 
    providerOrderId == otherTyped.providerOrderId && 
    providerPaymentId == otherTyped.providerPaymentId && 
    providerSignature == otherTyped.providerSignature && 
    externalReference == otherTyped.externalReference && 
    receivedAmount == otherTyped.receivedAmount && 
    status == otherTyped.status && 
    rawPayload == otherTyped.rawPayload && 
    reconciledBy == otherTyped.reconciledBy && 
    reconciledAt == otherTyped.reconciledAt;
    
  }
  @override
  int get hashCode => Object.hashAll([paymentGatewayReconciliationId.hashCode, providerOrderId.hashCode, providerPaymentId.hashCode, providerSignature.hashCode, externalReference.hashCode, receivedAmount.hashCode, status.hashCode, rawPayload.hashCode, reconciledBy.hashCode, reconciledAt.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['paymentGatewayReconciliationId'] = nativeToJson<String>(paymentGatewayReconciliationId);
    if(providerOrderId.state == OptionalState.set) {
      json['providerOrderId'] = providerOrderId.toJson();
    }
    if(providerPaymentId.state == OptionalState.set) {
      json['providerPaymentId'] = providerPaymentId.toJson();
    }
    if(providerSignature.state == OptionalState.set) {
      json['providerSignature'] = providerSignature.toJson();
    }
    if(externalReference.state == OptionalState.set) {
      json['externalReference'] = externalReference.toJson();
    }
    if(receivedAmount.state == OptionalState.set) {
      json['receivedAmount'] = receivedAmount.toJson();
    }
    json['status'] = nativeToJson<String>(status);
    if(rawPayload.state == OptionalState.set) {
      json['rawPayload'] = rawPayload.toJson();
    }
    if(reconciledBy.state == OptionalState.set) {
      json['reconciledBy'] = reconciledBy.toJson();
    }
    if(reconciledAt.state == OptionalState.set) {
      json['reconciledAt'] = reconciledAt.toJson();
    }
    return json;
  }

  UpdatePaymentGatewayReconciliationVariables({
    required this.paymentGatewayReconciliationId,
    required this.providerOrderId,
    required this.providerPaymentId,
    required this.providerSignature,
    required this.externalReference,
    required this.receivedAmount,
    required this.status,
    required this.rawPayload,
    required this.reconciledBy,
    required this.reconciledAt,
  });
}

