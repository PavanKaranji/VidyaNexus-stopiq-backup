part of 'schoolerp.dart';

class MarkFeeReceiptDownloadedVariablesBuilder {
  String feeReceiptId;

  final FirebaseDataConnect _dataConnect;
  MarkFeeReceiptDownloadedVariablesBuilder(this._dataConnect, {required  this.feeReceiptId,});
  Deserializer<MarkFeeReceiptDownloadedData> dataDeserializer = (dynamic json)  => MarkFeeReceiptDownloadedData.fromJson(jsonDecode(json));
  Serializer<MarkFeeReceiptDownloadedVariables> varsSerializer = (MarkFeeReceiptDownloadedVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<MarkFeeReceiptDownloadedData, MarkFeeReceiptDownloadedVariables>> execute() {
    return ref().execute();
  }

  MutationRef<MarkFeeReceiptDownloadedData, MarkFeeReceiptDownloadedVariables> ref() {
    MarkFeeReceiptDownloadedVariables vars= MarkFeeReceiptDownloadedVariables(feeReceiptId: feeReceiptId,);
    return _dataConnect.mutation("MarkFeeReceiptDownloaded", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class MarkFeeReceiptDownloadedFeeReceiptUpdate {
  final String id;
  MarkFeeReceiptDownloadedFeeReceiptUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final MarkFeeReceiptDownloadedFeeReceiptUpdate otherTyped = other as MarkFeeReceiptDownloadedFeeReceiptUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  MarkFeeReceiptDownloadedFeeReceiptUpdate({
    required this.id,
  });
}

@immutable
class MarkFeeReceiptDownloadedData {
  final MarkFeeReceiptDownloadedFeeReceiptUpdate? feeReceipt_update;
  MarkFeeReceiptDownloadedData.fromJson(dynamic json):
  
  feeReceipt_update = json['feeReceipt_update'] == null ? null : MarkFeeReceiptDownloadedFeeReceiptUpdate.fromJson(json['feeReceipt_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final MarkFeeReceiptDownloadedData otherTyped = other as MarkFeeReceiptDownloadedData;
    return feeReceipt_update == otherTyped.feeReceipt_update;
    
  }
  @override
  int get hashCode => feeReceipt_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (feeReceipt_update != null) {
      json['feeReceipt_update'] = feeReceipt_update!.toJson();
    }
    return json;
  }

  MarkFeeReceiptDownloadedData({
    this.feeReceipt_update,
  });
}

@immutable
class MarkFeeReceiptDownloadedVariables {
  final String feeReceiptId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  MarkFeeReceiptDownloadedVariables.fromJson(Map<String, dynamic> json):
  
  feeReceiptId = nativeFromJson<String>(json['feeReceiptId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final MarkFeeReceiptDownloadedVariables otherTyped = other as MarkFeeReceiptDownloadedVariables;
    return feeReceiptId == otherTyped.feeReceiptId;
    
  }
  @override
  int get hashCode => feeReceiptId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['feeReceiptId'] = nativeToJson<String>(feeReceiptId);
    return json;
  }

  MarkFeeReceiptDownloadedVariables({
    required this.feeReceiptId,
  });
}

