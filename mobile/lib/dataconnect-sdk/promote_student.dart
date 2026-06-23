part of 'schoolerp.dart';

class PromoteStudentVariablesBuilder {
  String organizationId;
  String branchId;
  String studentId;
  String sourceClassId;
  String targetClassId;
  String targetAcademicYearId;
  DateTime actionDate;
  String createdBy;
  Optional<String> _notes = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  PromoteStudentVariablesBuilder notes(String? t) {
   _notes.value = t;
   return this;
  }

  PromoteStudentVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.studentId,required  this.sourceClassId,required  this.targetClassId,required  this.targetAcademicYearId,required  this.actionDate,required  this.createdBy,});
  Deserializer<PromoteStudentData> dataDeserializer = (dynamic json)  => PromoteStudentData.fromJson(jsonDecode(json));
  Serializer<PromoteStudentVariables> varsSerializer = (PromoteStudentVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<PromoteStudentData, PromoteStudentVariables>> execute() {
    return ref().execute();
  }

  MutationRef<PromoteStudentData, PromoteStudentVariables> ref() {
    PromoteStudentVariables vars= PromoteStudentVariables(organizationId: organizationId,branchId: branchId,studentId: studentId,sourceClassId: sourceClassId,targetClassId: targetClassId,targetAcademicYearId: targetAcademicYearId,actionDate: actionDate,createdBy: createdBy,notes: _notes,);
    return _dataConnect.mutation("PromoteStudent", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class PromoteStudentStudentUpdate {
  final String id;
  PromoteStudentStudentUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final PromoteStudentStudentUpdate otherTyped = other as PromoteStudentStudentUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  PromoteStudentStudentUpdate({
    required this.id,
  });
}

@immutable
class PromoteStudentStudentAcademicRecordInsert {
  final String id;
  PromoteStudentStudentAcademicRecordInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final PromoteStudentStudentAcademicRecordInsert otherTyped = other as PromoteStudentStudentAcademicRecordInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  PromoteStudentStudentAcademicRecordInsert({
    required this.id,
  });
}

@immutable
class PromoteStudentData {
  final PromoteStudentStudentUpdate? student_update;
  final PromoteStudentStudentAcademicRecordInsert studentAcademicRecord_insert;
  PromoteStudentData.fromJson(dynamic json):
  
  student_update = json['student_update'] == null ? null : PromoteStudentStudentUpdate.fromJson(json['student_update']),
  studentAcademicRecord_insert = PromoteStudentStudentAcademicRecordInsert.fromJson(json['studentAcademicRecord_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final PromoteStudentData otherTyped = other as PromoteStudentData;
    return student_update == otherTyped.student_update && 
    studentAcademicRecord_insert == otherTyped.studentAcademicRecord_insert;
    
  }
  @override
  int get hashCode => Object.hashAll([student_update.hashCode, studentAcademicRecord_insert.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (student_update != null) {
      json['student_update'] = student_update!.toJson();
    }
    json['studentAcademicRecord_insert'] = studentAcademicRecord_insert.toJson();
    return json;
  }

  PromoteStudentData({
    this.student_update,
    required this.studentAcademicRecord_insert,
  });
}

@immutable
class PromoteStudentVariables {
  final String organizationId;
  final String branchId;
  final String studentId;
  final String sourceClassId;
  final String targetClassId;
  final String targetAcademicYearId;
  final DateTime actionDate;
  final String createdBy;
  late final Optional<String>notes;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  PromoteStudentVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  studentId = nativeFromJson<String>(json['studentId']),
  sourceClassId = nativeFromJson<String>(json['sourceClassId']),
  targetClassId = nativeFromJson<String>(json['targetClassId']),
  targetAcademicYearId = nativeFromJson<String>(json['targetAcademicYearId']),
  actionDate = nativeFromJson<DateTime>(json['actionDate']),
  createdBy = nativeFromJson<String>(json['createdBy']) {
  
  
  
  
  
  
  
  
  
  
    notes = Optional.optional(nativeFromJson, nativeToJson);
    notes.value = json['notes'] == null ? null : nativeFromJson<String>(json['notes']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final PromoteStudentVariables otherTyped = other as PromoteStudentVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    studentId == otherTyped.studentId && 
    sourceClassId == otherTyped.sourceClassId && 
    targetClassId == otherTyped.targetClassId && 
    targetAcademicYearId == otherTyped.targetAcademicYearId && 
    actionDate == otherTyped.actionDate && 
    createdBy == otherTyped.createdBy && 
    notes == otherTyped.notes;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, studentId.hashCode, sourceClassId.hashCode, targetClassId.hashCode, targetAcademicYearId.hashCode, actionDate.hashCode, createdBy.hashCode, notes.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['studentId'] = nativeToJson<String>(studentId);
    json['sourceClassId'] = nativeToJson<String>(sourceClassId);
    json['targetClassId'] = nativeToJson<String>(targetClassId);
    json['targetAcademicYearId'] = nativeToJson<String>(targetAcademicYearId);
    json['actionDate'] = nativeToJson<DateTime>(actionDate);
    json['createdBy'] = nativeToJson<String>(createdBy);
    if(notes.state == OptionalState.set) {
      json['notes'] = notes.toJson();
    }
    return json;
  }

  PromoteStudentVariables({
    required this.organizationId,
    required this.branchId,
    required this.studentId,
    required this.sourceClassId,
    required this.targetClassId,
    required this.targetAcademicYearId,
    required this.actionDate,
    required this.createdBy,
    required this.notes,
  });
}

