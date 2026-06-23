part of 'schoolerp.dart';

class PassoutStudentVariablesBuilder {
  String organizationId;
  String branchId;
  String studentId;
  String sourceClassId;
  String academicYearId;
  DateTime actionDate;
  String createdBy;
  Optional<String> _notes = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  PassoutStudentVariablesBuilder notes(String? t) {
   _notes.value = t;
   return this;
  }

  PassoutStudentVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.studentId,required  this.sourceClassId,required  this.academicYearId,required  this.actionDate,required  this.createdBy,});
  Deserializer<PassoutStudentData> dataDeserializer = (dynamic json)  => PassoutStudentData.fromJson(jsonDecode(json));
  Serializer<PassoutStudentVariables> varsSerializer = (PassoutStudentVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<PassoutStudentData, PassoutStudentVariables>> execute() {
    return ref().execute();
  }

  MutationRef<PassoutStudentData, PassoutStudentVariables> ref() {
    PassoutStudentVariables vars= PassoutStudentVariables(organizationId: organizationId,branchId: branchId,studentId: studentId,sourceClassId: sourceClassId,academicYearId: academicYearId,actionDate: actionDate,createdBy: createdBy,notes: _notes,);
    return _dataConnect.mutation("PassoutStudent", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class PassoutStudentStudentUpdate {
  final String id;
  PassoutStudentStudentUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final PassoutStudentStudentUpdate otherTyped = other as PassoutStudentStudentUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  PassoutStudentStudentUpdate({
    required this.id,
  });
}

@immutable
class PassoutStudentStudentAcademicRecordInsert {
  final String id;
  PassoutStudentStudentAcademicRecordInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final PassoutStudentStudentAcademicRecordInsert otherTyped = other as PassoutStudentStudentAcademicRecordInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  PassoutStudentStudentAcademicRecordInsert({
    required this.id,
  });
}

@immutable
class PassoutStudentData {
  final PassoutStudentStudentUpdate? student_update;
  final PassoutStudentStudentAcademicRecordInsert studentAcademicRecord_insert;
  PassoutStudentData.fromJson(dynamic json):
  
  student_update = json['student_update'] == null ? null : PassoutStudentStudentUpdate.fromJson(json['student_update']),
  studentAcademicRecord_insert = PassoutStudentStudentAcademicRecordInsert.fromJson(json['studentAcademicRecord_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final PassoutStudentData otherTyped = other as PassoutStudentData;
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

  PassoutStudentData({
    this.student_update,
    required this.studentAcademicRecord_insert,
  });
}

@immutable
class PassoutStudentVariables {
  final String organizationId;
  final String branchId;
  final String studentId;
  final String sourceClassId;
  final String academicYearId;
  final DateTime actionDate;
  final String createdBy;
  late final Optional<String>notes;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  PassoutStudentVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  studentId = nativeFromJson<String>(json['studentId']),
  sourceClassId = nativeFromJson<String>(json['sourceClassId']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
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

    final PassoutStudentVariables otherTyped = other as PassoutStudentVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    studentId == otherTyped.studentId && 
    sourceClassId == otherTyped.sourceClassId && 
    academicYearId == otherTyped.academicYearId && 
    actionDate == otherTyped.actionDate && 
    createdBy == otherTyped.createdBy && 
    notes == otherTyped.notes;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, studentId.hashCode, sourceClassId.hashCode, academicYearId.hashCode, actionDate.hashCode, createdBy.hashCode, notes.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['studentId'] = nativeToJson<String>(studentId);
    json['sourceClassId'] = nativeToJson<String>(sourceClassId);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    json['actionDate'] = nativeToJson<DateTime>(actionDate);
    json['createdBy'] = nativeToJson<String>(createdBy);
    if(notes.state == OptionalState.set) {
      json['notes'] = notes.toJson();
    }
    return json;
  }

  PassoutStudentVariables({
    required this.organizationId,
    required this.branchId,
    required this.studentId,
    required this.sourceClassId,
    required this.academicYearId,
    required this.actionDate,
    required this.createdBy,
    required this.notes,
  });
}

