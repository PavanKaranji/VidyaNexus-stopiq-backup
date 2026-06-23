part of 'schoolerp.dart';

class CreateLeaveRequestVariablesBuilder {
  String organizationId;
  String branchId;
  Optional<String> _studentId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _classId = Optional.optional(nativeFromJson, nativeToJson);
  String requesterId;
  Optional<String> _leaveType = Optional.optional(nativeFromJson, nativeToJson);
  DateTime fromDate;
  DateTime toDate;
  String reason;

  final FirebaseDataConnect _dataConnect;  CreateLeaveRequestVariablesBuilder studentId(String? t) {
   _studentId.value = t;
   return this;
  }
  CreateLeaveRequestVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }
  CreateLeaveRequestVariablesBuilder leaveType(String t) {
   _leaveType.value = t;
   return this;
  }

  CreateLeaveRequestVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.requesterId,required  this.fromDate,required  this.toDate,required  this.reason,});
  Deserializer<CreateLeaveRequestData> dataDeserializer = (dynamic json)  => CreateLeaveRequestData.fromJson(jsonDecode(json));
  Serializer<CreateLeaveRequestVariables> varsSerializer = (CreateLeaveRequestVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateLeaveRequestData, CreateLeaveRequestVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateLeaveRequestData, CreateLeaveRequestVariables> ref() {
    CreateLeaveRequestVariables vars= CreateLeaveRequestVariables(organizationId: organizationId,branchId: branchId,studentId: _studentId,classId: _classId,requesterId: requesterId,leaveType: _leaveType,fromDate: fromDate,toDate: toDate,reason: reason,);
    return _dataConnect.mutation("CreateLeaveRequest", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateLeaveRequestLeaveRequestInsert {
  final String id;
  CreateLeaveRequestLeaveRequestInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateLeaveRequestLeaveRequestInsert otherTyped = other as CreateLeaveRequestLeaveRequestInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateLeaveRequestLeaveRequestInsert({
    required this.id,
  });
}

@immutable
class CreateLeaveRequestData {
  final CreateLeaveRequestLeaveRequestInsert leaveRequest_insert;
  CreateLeaveRequestData.fromJson(dynamic json):
  
  leaveRequest_insert = CreateLeaveRequestLeaveRequestInsert.fromJson(json['leaveRequest_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateLeaveRequestData otherTyped = other as CreateLeaveRequestData;
    return leaveRequest_insert == otherTyped.leaveRequest_insert;
    
  }
  @override
  int get hashCode => leaveRequest_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['leaveRequest_insert'] = leaveRequest_insert.toJson();
    return json;
  }

  CreateLeaveRequestData({
    required this.leaveRequest_insert,
  });
}

@immutable
class CreateLeaveRequestVariables {
  final String organizationId;
  final String branchId;
  late final Optional<String>studentId;
  late final Optional<String>classId;
  final String requesterId;
  late final Optional<String>leaveType;
  final DateTime fromDate;
  final DateTime toDate;
  final String reason;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateLeaveRequestVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  requesterId = nativeFromJson<String>(json['requesterId']),
  fromDate = nativeFromJson<DateTime>(json['fromDate']),
  toDate = nativeFromJson<DateTime>(json['toDate']),
  reason = nativeFromJson<String>(json['reason']) {
  
  
  
  
    studentId = Optional.optional(nativeFromJson, nativeToJson);
    studentId.value = json['studentId'] == null ? null : nativeFromJson<String>(json['studentId']);
  
  
    classId = Optional.optional(nativeFromJson, nativeToJson);
    classId.value = json['classId'] == null ? null : nativeFromJson<String>(json['classId']);
  
  
  
    leaveType = Optional.optional(nativeFromJson, nativeToJson);
    leaveType.value = json['leaveType'] == null ? null : nativeFromJson<String>(json['leaveType']);
  
  
  
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateLeaveRequestVariables otherTyped = other as CreateLeaveRequestVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    studentId == otherTyped.studentId && 
    classId == otherTyped.classId && 
    requesterId == otherTyped.requesterId && 
    leaveType == otherTyped.leaveType && 
    fromDate == otherTyped.fromDate && 
    toDate == otherTyped.toDate && 
    reason == otherTyped.reason;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, studentId.hashCode, classId.hashCode, requesterId.hashCode, leaveType.hashCode, fromDate.hashCode, toDate.hashCode, reason.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    if(studentId.state == OptionalState.set) {
      json['studentId'] = studentId.toJson();
    }
    if(classId.state == OptionalState.set) {
      json['classId'] = classId.toJson();
    }
    json['requesterId'] = nativeToJson<String>(requesterId);
    if(leaveType.state == OptionalState.set) {
      json['leaveType'] = leaveType.toJson();
    }
    json['fromDate'] = nativeToJson<DateTime>(fromDate);
    json['toDate'] = nativeToJson<DateTime>(toDate);
    json['reason'] = nativeToJson<String>(reason);
    return json;
  }

  CreateLeaveRequestVariables({
    required this.organizationId,
    required this.branchId,
    required this.studentId,
    required this.classId,
    required this.requesterId,
    required this.leaveType,
    required this.fromDate,
    required this.toDate,
    required this.reason,
  });
}

