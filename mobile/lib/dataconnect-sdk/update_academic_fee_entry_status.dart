part of 'schoolerp.dart';

class UpdateAcademicFeeEntryStatusVariablesBuilder {
  String academicFeeEntryId;
  String status;
  Optional<DateTime> _paidDate = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _statusNote = Optional.optional(nativeFromJson, nativeToJson);
  Optional<Timestamp> _closedAt = Optional.optional((json) => json['closedAt'] = Timestamp.fromJson(json['closedAt']), defaultSerializer);

  final FirebaseDataConnect _dataConnect;  UpdateAcademicFeeEntryStatusVariablesBuilder paidDate(DateTime? t) {
   _paidDate.value = t;
   return this;
  }
  UpdateAcademicFeeEntryStatusVariablesBuilder statusNote(String? t) {
   _statusNote.value = t;
   return this;
  }
  UpdateAcademicFeeEntryStatusVariablesBuilder closedAt(Timestamp? t) {
   _closedAt.value = t;
   return this;
  }

  UpdateAcademicFeeEntryStatusVariablesBuilder(this._dataConnect, {required  this.academicFeeEntryId,required  this.status,});
  Deserializer<UpdateAcademicFeeEntryStatusData> dataDeserializer = (dynamic json)  => UpdateAcademicFeeEntryStatusData.fromJson(jsonDecode(json));
  Serializer<UpdateAcademicFeeEntryStatusVariables> varsSerializer = (UpdateAcademicFeeEntryStatusVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateAcademicFeeEntryStatusData, UpdateAcademicFeeEntryStatusVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateAcademicFeeEntryStatusData, UpdateAcademicFeeEntryStatusVariables> ref() {
    UpdateAcademicFeeEntryStatusVariables vars= UpdateAcademicFeeEntryStatusVariables(academicFeeEntryId: academicFeeEntryId,status: status,paidDate: _paidDate,statusNote: _statusNote,closedAt: _closedAt,);
    return _dataConnect.mutation("UpdateAcademicFeeEntryStatus", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateAcademicFeeEntryStatusAcademicFeeEntryUpdate {
  final String id;
  UpdateAcademicFeeEntryStatusAcademicFeeEntryUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateAcademicFeeEntryStatusAcademicFeeEntryUpdate otherTyped = other as UpdateAcademicFeeEntryStatusAcademicFeeEntryUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateAcademicFeeEntryStatusAcademicFeeEntryUpdate({
    required this.id,
  });
}

@immutable
class UpdateAcademicFeeEntryStatusData {
  final UpdateAcademicFeeEntryStatusAcademicFeeEntryUpdate? academicFeeEntry_update;
  UpdateAcademicFeeEntryStatusData.fromJson(dynamic json):
  
  academicFeeEntry_update = json['academicFeeEntry_update'] == null ? null : UpdateAcademicFeeEntryStatusAcademicFeeEntryUpdate.fromJson(json['academicFeeEntry_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateAcademicFeeEntryStatusData otherTyped = other as UpdateAcademicFeeEntryStatusData;
    return academicFeeEntry_update == otherTyped.academicFeeEntry_update;
    
  }
  @override
  int get hashCode => academicFeeEntry_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (academicFeeEntry_update != null) {
      json['academicFeeEntry_update'] = academicFeeEntry_update!.toJson();
    }
    return json;
  }

  UpdateAcademicFeeEntryStatusData({
    this.academicFeeEntry_update,
  });
}

@immutable
class UpdateAcademicFeeEntryStatusVariables {
  final String academicFeeEntryId;
  final String status;
  late final Optional<DateTime>paidDate;
  late final Optional<String>statusNote;
  late final Optional<Timestamp>closedAt;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateAcademicFeeEntryStatusVariables.fromJson(Map<String, dynamic> json):
  
  academicFeeEntryId = nativeFromJson<String>(json['academicFeeEntryId']),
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

    final UpdateAcademicFeeEntryStatusVariables otherTyped = other as UpdateAcademicFeeEntryStatusVariables;
    return academicFeeEntryId == otherTyped.academicFeeEntryId && 
    status == otherTyped.status && 
    paidDate == otherTyped.paidDate && 
    statusNote == otherTyped.statusNote && 
    closedAt == otherTyped.closedAt;
    
  }
  @override
  int get hashCode => Object.hashAll([academicFeeEntryId.hashCode, status.hashCode, paidDate.hashCode, statusNote.hashCode, closedAt.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['academicFeeEntryId'] = nativeToJson<String>(academicFeeEntryId);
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

  UpdateAcademicFeeEntryStatusVariables({
    required this.academicFeeEntryId,
    required this.status,
    required this.paidDate,
    required this.statusNote,
    required this.closedAt,
  });
}

