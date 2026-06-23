part of 'schoolerp.dart';

class CreateNonAcademicFeeAssignmentVariablesBuilder {
  String studentId;
  String nonAcademicFeeItemId;
  double totalAmount;
  DateTime assignedDate;
  Optional<String> _status = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _statusNote = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  CreateNonAcademicFeeAssignmentVariablesBuilder status(String t) {
   _status.value = t;
   return this;
  }
  CreateNonAcademicFeeAssignmentVariablesBuilder statusNote(String? t) {
   _statusNote.value = t;
   return this;
  }

  CreateNonAcademicFeeAssignmentVariablesBuilder(this._dataConnect, {required  this.studentId,required  this.nonAcademicFeeItemId,required  this.totalAmount,required  this.assignedDate,});
  Deserializer<CreateNonAcademicFeeAssignmentData> dataDeserializer = (dynamic json)  => CreateNonAcademicFeeAssignmentData.fromJson(jsonDecode(json));
  Serializer<CreateNonAcademicFeeAssignmentVariables> varsSerializer = (CreateNonAcademicFeeAssignmentVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateNonAcademicFeeAssignmentData, CreateNonAcademicFeeAssignmentVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateNonAcademicFeeAssignmentData, CreateNonAcademicFeeAssignmentVariables> ref() {
    CreateNonAcademicFeeAssignmentVariables vars= CreateNonAcademicFeeAssignmentVariables(studentId: studentId,nonAcademicFeeItemId: nonAcademicFeeItemId,totalAmount: totalAmount,assignedDate: assignedDate,status: _status,statusNote: _statusNote,);
    return _dataConnect.mutation("CreateNonAcademicFeeAssignment", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateNonAcademicFeeAssignmentNonAcademicFeeAssignmentInsert {
  final String id;
  CreateNonAcademicFeeAssignmentNonAcademicFeeAssignmentInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateNonAcademicFeeAssignmentNonAcademicFeeAssignmentInsert otherTyped = other as CreateNonAcademicFeeAssignmentNonAcademicFeeAssignmentInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateNonAcademicFeeAssignmentNonAcademicFeeAssignmentInsert({
    required this.id,
  });
}

@immutable
class CreateNonAcademicFeeAssignmentData {
  final CreateNonAcademicFeeAssignmentNonAcademicFeeAssignmentInsert nonAcademicFeeAssignment_insert;
  CreateNonAcademicFeeAssignmentData.fromJson(dynamic json):
  
  nonAcademicFeeAssignment_insert = CreateNonAcademicFeeAssignmentNonAcademicFeeAssignmentInsert.fromJson(json['nonAcademicFeeAssignment_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateNonAcademicFeeAssignmentData otherTyped = other as CreateNonAcademicFeeAssignmentData;
    return nonAcademicFeeAssignment_insert == otherTyped.nonAcademicFeeAssignment_insert;
    
  }
  @override
  int get hashCode => nonAcademicFeeAssignment_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['nonAcademicFeeAssignment_insert'] = nonAcademicFeeAssignment_insert.toJson();
    return json;
  }

  CreateNonAcademicFeeAssignmentData({
    required this.nonAcademicFeeAssignment_insert,
  });
}

@immutable
class CreateNonAcademicFeeAssignmentVariables {
  final String studentId;
  final String nonAcademicFeeItemId;
  final double totalAmount;
  final DateTime assignedDate;
  late final Optional<String>status;
  late final Optional<String>statusNote;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateNonAcademicFeeAssignmentVariables.fromJson(Map<String, dynamic> json):
  
  studentId = nativeFromJson<String>(json['studentId']),
  nonAcademicFeeItemId = nativeFromJson<String>(json['nonAcademicFeeItemId']),
  totalAmount = nativeFromJson<double>(json['totalAmount']),
  assignedDate = nativeFromJson<DateTime>(json['assignedDate']) {
  
  
  
  
  
  
    status = Optional.optional(nativeFromJson, nativeToJson);
    status.value = json['status'] == null ? null : nativeFromJson<String>(json['status']);
  
  
    statusNote = Optional.optional(nativeFromJson, nativeToJson);
    statusNote.value = json['statusNote'] == null ? null : nativeFromJson<String>(json['statusNote']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateNonAcademicFeeAssignmentVariables otherTyped = other as CreateNonAcademicFeeAssignmentVariables;
    return studentId == otherTyped.studentId && 
    nonAcademicFeeItemId == otherTyped.nonAcademicFeeItemId && 
    totalAmount == otherTyped.totalAmount && 
    assignedDate == otherTyped.assignedDate && 
    status == otherTyped.status && 
    statusNote == otherTyped.statusNote;
    
  }
  @override
  int get hashCode => Object.hashAll([studentId.hashCode, nonAcademicFeeItemId.hashCode, totalAmount.hashCode, assignedDate.hashCode, status.hashCode, statusNote.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['studentId'] = nativeToJson<String>(studentId);
    json['nonAcademicFeeItemId'] = nativeToJson<String>(nonAcademicFeeItemId);
    json['totalAmount'] = nativeToJson<double>(totalAmount);
    json['assignedDate'] = nativeToJson<DateTime>(assignedDate);
    if(status.state == OptionalState.set) {
      json['status'] = status.toJson();
    }
    if(statusNote.state == OptionalState.set) {
      json['statusNote'] = statusNote.toJson();
    }
    return json;
  }

  CreateNonAcademicFeeAssignmentVariables({
    required this.studentId,
    required this.nonAcademicFeeItemId,
    required this.totalAmount,
    required this.assignedDate,
    required this.status,
    required this.statusNote,
  });
}

