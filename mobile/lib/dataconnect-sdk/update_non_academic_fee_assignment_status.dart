part of 'schoolerp.dart';

class UpdateNonAcademicFeeAssignmentStatusVariablesBuilder {
  String nonAcademicFeeAssignmentId;
  String status;
  Optional<DateTime> _paidDate = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _statusNote = Optional.optional(nativeFromJson, nativeToJson);
  Optional<Timestamp> _closedAt = Optional.optional((json) => json['closedAt'] = Timestamp.fromJson(json['closedAt']), defaultSerializer);

  final FirebaseDataConnect _dataConnect;  UpdateNonAcademicFeeAssignmentStatusVariablesBuilder paidDate(DateTime? t) {
   _paidDate.value = t;
   return this;
  }
  UpdateNonAcademicFeeAssignmentStatusVariablesBuilder statusNote(String? t) {
   _statusNote.value = t;
   return this;
  }
  UpdateNonAcademicFeeAssignmentStatusVariablesBuilder closedAt(Timestamp? t) {
   _closedAt.value = t;
   return this;
  }

  UpdateNonAcademicFeeAssignmentStatusVariablesBuilder(this._dataConnect, {required  this.nonAcademicFeeAssignmentId,required  this.status,});
  Deserializer<UpdateNonAcademicFeeAssignmentStatusData> dataDeserializer = (dynamic json)  => UpdateNonAcademicFeeAssignmentStatusData.fromJson(jsonDecode(json));
  Serializer<UpdateNonAcademicFeeAssignmentStatusVariables> varsSerializer = (UpdateNonAcademicFeeAssignmentStatusVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateNonAcademicFeeAssignmentStatusData, UpdateNonAcademicFeeAssignmentStatusVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateNonAcademicFeeAssignmentStatusData, UpdateNonAcademicFeeAssignmentStatusVariables> ref() {
    UpdateNonAcademicFeeAssignmentStatusVariables vars= UpdateNonAcademicFeeAssignmentStatusVariables(nonAcademicFeeAssignmentId: nonAcademicFeeAssignmentId,status: status,paidDate: _paidDate,statusNote: _statusNote,closedAt: _closedAt,);
    return _dataConnect.mutation("UpdateNonAcademicFeeAssignmentStatus", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateNonAcademicFeeAssignmentStatusNonAcademicFeeAssignmentUpdate {
  final String id;
  UpdateNonAcademicFeeAssignmentStatusNonAcademicFeeAssignmentUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateNonAcademicFeeAssignmentStatusNonAcademicFeeAssignmentUpdate otherTyped = other as UpdateNonAcademicFeeAssignmentStatusNonAcademicFeeAssignmentUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateNonAcademicFeeAssignmentStatusNonAcademicFeeAssignmentUpdate({
    required this.id,
  });
}

@immutable
class UpdateNonAcademicFeeAssignmentStatusData {
  final UpdateNonAcademicFeeAssignmentStatusNonAcademicFeeAssignmentUpdate? nonAcademicFeeAssignment_update;
  UpdateNonAcademicFeeAssignmentStatusData.fromJson(dynamic json):
  
  nonAcademicFeeAssignment_update = json['nonAcademicFeeAssignment_update'] == null ? null : UpdateNonAcademicFeeAssignmentStatusNonAcademicFeeAssignmentUpdate.fromJson(json['nonAcademicFeeAssignment_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateNonAcademicFeeAssignmentStatusData otherTyped = other as UpdateNonAcademicFeeAssignmentStatusData;
    return nonAcademicFeeAssignment_update == otherTyped.nonAcademicFeeAssignment_update;
    
  }
  @override
  int get hashCode => nonAcademicFeeAssignment_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (nonAcademicFeeAssignment_update != null) {
      json['nonAcademicFeeAssignment_update'] = nonAcademicFeeAssignment_update!.toJson();
    }
    return json;
  }

  UpdateNonAcademicFeeAssignmentStatusData({
    this.nonAcademicFeeAssignment_update,
  });
}

@immutable
class UpdateNonAcademicFeeAssignmentStatusVariables {
  final String nonAcademicFeeAssignmentId;
  final String status;
  late final Optional<DateTime>paidDate;
  late final Optional<String>statusNote;
  late final Optional<Timestamp>closedAt;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateNonAcademicFeeAssignmentStatusVariables.fromJson(Map<String, dynamic> json):
  
  nonAcademicFeeAssignmentId = nativeFromJson<String>(json['nonAcademicFeeAssignmentId']),
  status = nativeFromJson<String>(json['status']) {
  
  
  
  
    paidDate = Optional.optional(nativeFromJson, nativeToJson);
    paidDate.value = json['paidDate'] == null ? null : nativeFromJson<DateTime>(json['paidDate']);
  
  
    statusNote = Optional.optional(nativeFromJson, nativeToJson);
    statusNote.value = json['statusNote'] == null ? null : nativeFromJson<String>(json['statusNote']);
  
  
    closedAt = Optional.optional((json) => json['closedAt'] = Timestamp.fromJson(json['closedAt']), defaultSerializer);
    closedAt.value = json['closedAt'] == null ? null : Timestamp.fromJson(json['closedAt']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateNonAcademicFeeAssignmentStatusVariables otherTyped = other as UpdateNonAcademicFeeAssignmentStatusVariables;
    return nonAcademicFeeAssignmentId == otherTyped.nonAcademicFeeAssignmentId && 
    status == otherTyped.status && 
    paidDate == otherTyped.paidDate && 
    statusNote == otherTyped.statusNote && 
    closedAt == otherTyped.closedAt;
    
  }
  @override
  int get hashCode => Object.hashAll([nonAcademicFeeAssignmentId.hashCode, status.hashCode, paidDate.hashCode, statusNote.hashCode, closedAt.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['nonAcademicFeeAssignmentId'] = nativeToJson<String>(nonAcademicFeeAssignmentId);
    json['status'] = nativeToJson<String>(status);
    if(paidDate.state == OptionalState.set) {
      json['paidDate'] = paidDate.toJson();
    }
    if(statusNote.state == OptionalState.set) {
      json['statusNote'] = statusNote.toJson();
    }
    if(closedAt.state == OptionalState.set) {
      json['closedAt'] = closedAt.toJson();
    }
    return json;
  }

  UpdateNonAcademicFeeAssignmentStatusVariables({
    required this.nonAcademicFeeAssignmentId,
    required this.status,
    required this.paidDate,
    required this.statusNote,
    required this.closedAt,
  });
}

