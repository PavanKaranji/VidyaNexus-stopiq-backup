part of 'schoolerp.dart';

class CreateExamScheduleVariablesBuilder {
  String organizationId;
  String branchId;
  String academicYearId;
  String classId;
  Optional<String> _classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _subjectId = Optional.optional(nativeFromJson, nativeToJson);
  String subject;
  String examType;
  String examLabel;
  DateTime examDate;
  String startTime;
  String endTime;
  Optional<double> _maxMarks = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _syllabus = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _instructions = Optional.optional(nativeFromJson, nativeToJson);
  String createdBy;

  final FirebaseDataConnect _dataConnect;  CreateExamScheduleVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  CreateExamScheduleVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  CreateExamScheduleVariablesBuilder maxMarks(double? t) {
   _maxMarks.value = t;
   return this;
  }
  CreateExamScheduleVariablesBuilder syllabus(String? t) {
   _syllabus.value = t;
   return this;
  }
  CreateExamScheduleVariablesBuilder instructions(String? t) {
   _instructions.value = t;
   return this;
  }

  CreateExamScheduleVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.academicYearId,required  this.classId,required  this.subject,required  this.examType,required  this.examLabel,required  this.examDate,required  this.startTime,required  this.endTime,required  this.createdBy,});
  Deserializer<CreateExamScheduleData> dataDeserializer = (dynamic json)  => CreateExamScheduleData.fromJson(jsonDecode(json));
  Serializer<CreateExamScheduleVariables> varsSerializer = (CreateExamScheduleVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateExamScheduleData, CreateExamScheduleVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateExamScheduleData, CreateExamScheduleVariables> ref() {
    CreateExamScheduleVariables vars= CreateExamScheduleVariables(organizationId: organizationId,branchId: branchId,academicYearId: academicYearId,classId: classId,classSubjectId: _classSubjectId,subjectId: _subjectId,subject: subject,examType: examType,examLabel: examLabel,examDate: examDate,startTime: startTime,endTime: endTime,maxMarks: _maxMarks,syllabus: _syllabus,instructions: _instructions,createdBy: createdBy,);
    return _dataConnect.mutation("CreateExamSchedule", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateExamScheduleExamScheduleInsert {
  final String id;
  CreateExamScheduleExamScheduleInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateExamScheduleExamScheduleInsert otherTyped = other as CreateExamScheduleExamScheduleInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateExamScheduleExamScheduleInsert({
    required this.id,
  });
}

@immutable
class CreateExamScheduleData {
  final CreateExamScheduleExamScheduleInsert examSchedule_insert;
  CreateExamScheduleData.fromJson(dynamic json):
  
  examSchedule_insert = CreateExamScheduleExamScheduleInsert.fromJson(json['examSchedule_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateExamScheduleData otherTyped = other as CreateExamScheduleData;
    return examSchedule_insert == otherTyped.examSchedule_insert;
    
  }
  @override
  int get hashCode => examSchedule_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['examSchedule_insert'] = examSchedule_insert.toJson();
    return json;
  }

  CreateExamScheduleData({
    required this.examSchedule_insert,
  });
}

@immutable
class CreateExamScheduleVariables {
  final String organizationId;
  final String branchId;
  final String academicYearId;
  final String classId;
  late final Optional<String>classSubjectId;
  late final Optional<String>subjectId;
  final String subject;
  final String examType;
  final String examLabel;
  final DateTime examDate;
  final String startTime;
  final String endTime;
  late final Optional<double>maxMarks;
  late final Optional<String>syllabus;
  late final Optional<String>instructions;
  final String createdBy;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateExamScheduleVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  classId = nativeFromJson<String>(json['classId']),
  subject = nativeFromJson<String>(json['subject']),
  examType = nativeFromJson<String>(json['examType']),
  examLabel = nativeFromJson<String>(json['examLabel']),
  examDate = nativeFromJson<DateTime>(json['examDate']),
  startTime = nativeFromJson<String>(json['startTime']),
  endTime = nativeFromJson<String>(json['endTime']),
  createdBy = nativeFromJson<String>(json['createdBy']) {
  
  
  
  
  
  
    classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
    classSubjectId.value = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']);
  
  
    subjectId = Optional.optional(nativeFromJson, nativeToJson);
    subjectId.value = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']);
  
  
  
  
  
  
  
  
    maxMarks = Optional.optional(nativeFromJson, nativeToJson);
    maxMarks.value = json['maxMarks'] == null ? null : nativeFromJson<double>(json['maxMarks']);
  
  
    syllabus = Optional.optional(nativeFromJson, nativeToJson);
    syllabus.value = json['syllabus'] == null ? null : nativeFromJson<String>(json['syllabus']);
  
  
    instructions = Optional.optional(nativeFromJson, nativeToJson);
    instructions.value = json['instructions'] == null ? null : nativeFromJson<String>(json['instructions']);
  
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateExamScheduleVariables otherTyped = other as CreateExamScheduleVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    academicYearId == otherTyped.academicYearId && 
    classId == otherTyped.classId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    subject == otherTyped.subject && 
    examType == otherTyped.examType && 
    examLabel == otherTyped.examLabel && 
    examDate == otherTyped.examDate && 
    startTime == otherTyped.startTime && 
    endTime == otherTyped.endTime && 
    maxMarks == otherTyped.maxMarks && 
    syllabus == otherTyped.syllabus && 
    instructions == otherTyped.instructions && 
    createdBy == otherTyped.createdBy;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, academicYearId.hashCode, classId.hashCode, classSubjectId.hashCode, subjectId.hashCode, subject.hashCode, examType.hashCode, examLabel.hashCode, examDate.hashCode, startTime.hashCode, endTime.hashCode, maxMarks.hashCode, syllabus.hashCode, instructions.hashCode, createdBy.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    json['classId'] = nativeToJson<String>(classId);
    if(classSubjectId.state == OptionalState.set) {
      json['classSubjectId'] = classSubjectId.toJson();
    }
    if(subjectId.state == OptionalState.set) {
      json['subjectId'] = subjectId.toJson();
    }
    json['subject'] = nativeToJson<String>(subject);
    json['examType'] = nativeToJson<String>(examType);
    json['examLabel'] = nativeToJson<String>(examLabel);
    json['examDate'] = nativeToJson<DateTime>(examDate);
    json['startTime'] = nativeToJson<String>(startTime);
    json['endTime'] = nativeToJson<String>(endTime);
    if(maxMarks.state == OptionalState.set) {
      json['maxMarks'] = maxMarks.toJson();
    }
    if(syllabus.state == OptionalState.set) {
      json['syllabus'] = syllabus.toJson();
    }
    if(instructions.state == OptionalState.set) {
      json['instructions'] = instructions.toJson();
    }
    json['createdBy'] = nativeToJson<String>(createdBy);
    return json;
  }

  CreateExamScheduleVariables({
    required this.organizationId,
    required this.branchId,
    required this.academicYearId,
    required this.classId,
    required this.classSubjectId,
    required this.subjectId,
    required this.subject,
    required this.examType,
    required this.examLabel,
    required this.examDate,
    required this.startTime,
    required this.endTime,
    required this.maxMarks,
    required this.syllabus,
    required this.instructions,
    required this.createdBy,
  });
}

