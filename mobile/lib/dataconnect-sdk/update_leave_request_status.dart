part of 'schoolerp.dart';

class UpdateLeaveRequestStatusVariablesBuilder {
  String leaveRequestId;
  String status;
  String approverId;
  Optional<String> _approverComment = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  UpdateLeaveRequestStatusVariablesBuilder approverComment(String? t) {
   _approverComment.value = t;
   return this;
  }

  UpdateLeaveRequestStatusVariablesBuilder(this._dataConnect, {required  this.leaveRequestId,required  this.status,required  this.approverId,});
  Deserializer<UpdateLeaveRequestStatusData> dataDeserializer = (dynamic json)  => UpdateLeaveRequestStatusData.fromJson(jsonDecode(json));
  Serializer<UpdateLeaveRequestStatusVariables> varsSerializer = (UpdateLeaveRequestStatusVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateLeaveRequestStatusData, UpdateLeaveRequestStatusVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateLeaveRequestStatusData, UpdateLeaveRequestStatusVariables> ref() {
    UpdateLeaveRequestStatusVariables vars= UpdateLeaveRequestStatusVariables(leaveRequestId: leaveRequestId,status: status,approverId: approverId,approverComment: _approverComment,);
    return _dataConnect.mutation("UpdateLeaveRequestStatus", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateLeaveRequestStatusLeaveRequestUpdate {
  final String id;
  UpdateLeaveRequestStatusLeaveRequestUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateLeaveRequestStatusLeaveRequestUpdate otherTyped = other as UpdateLeaveRequestStatusLeaveRequestUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateLeaveRequestStatusLeaveRequestUpdate({
    required this.id,
  });
}

@immutable
class UpdateLeaveRequestStatusData {
  final UpdateLeaveRequestStatusLeaveRequestUpdate? leaveRequest_update;
  UpdateLeaveRequestStatusData.fromJson(dynamic json):
  
  leaveRequest_update = json['leaveRequest_update'] == null ? null : UpdateLeaveRequestStatusLeaveRequestUpdate.fromJson(json['leaveRequest_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateLeaveRequestStatusData otherTyped = other as UpdateLeaveRequestStatusData;
    return leaveRequest_update == otherTyped.leaveRequest_update;
    
  }
  @override
  int get hashCode => leaveRequest_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (leaveRequest_update != null) {
      json['leaveRequest_update'] = leaveRequest_update!.toJson();
    }
    return json;
  }

  UpdateLeaveRequestStatusData({
    this.leaveRequest_update,
  });
}

@immutable
class UpdateLeaveRequestStatusVariables {
  final String leaveRequestId;
  final String status;
  final String approverId;
  late final Optional<String>approverComment;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateLeaveRequestStatusVariables.fromJson(Map<String, dynamic> json):
  
  leaveRequestId = nativeFromJson<String>(json['leaveRequestId']),
  status = nativeFromJson<String>(json['status']),
  approverId = nativeFromJson<String>(json['approverId']) {
  
  
  
  
  
    approverComment = Optional.optional(nativeFromJson, nativeToJson);
    approverComment.value = json['approverComment'] == null ? null : nativeFromJson<String>(json['approverComment']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateLeaveRequestStatusVariables otherTyped = other as UpdateLeaveRequestStatusVariables;
    return leaveRequestId == otherTyped.leaveRequestId && 
    status == otherTyped.status && 
    approverId == otherTyped.approverId && 
    approverComment == otherTyped.approverComment;
    
  }
  @override
  int get hashCode => Object.hashAll([leaveRequestId.hashCode, status.hashCode, approverId.hashCode, approverComment.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['leaveRequestId'] = nativeToJson<String>(leaveRequestId);
    json['status'] = nativeToJson<String>(status);
    json['approverId'] = nativeToJson<String>(approverId);
    if(approverComment.state == OptionalState.set) {
      json['approverComment'] = approverComment.toJson();
    }
    return json;
  }

  UpdateLeaveRequestStatusVariables({
    required this.leaveRequestId,
    required this.status,
    required this.approverId,
    required this.approverComment,
  });
}

