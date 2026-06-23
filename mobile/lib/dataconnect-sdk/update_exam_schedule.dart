part of 'schoolerp.dart';

class UpdateExamScheduleVariablesBuilder {
  String examScheduleId;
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
  String updatedBy;

  final FirebaseDataConnect _dataConnect;  UpdateExamScheduleVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  UpdateExamScheduleVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  UpdateExamScheduleVariablesBuilder maxMarks(double? t) {
   _maxMarks.value = t;
   return this;
  }
  UpdateExamScheduleVariablesBuilder syllabus(String? t) {
   _syllabus.value = t;
   return this;
  }
  UpdateExamScheduleVariablesBuilder instructions(String? t) {
   _instructions.value = t;
   return this;
  }

  UpdateExamScheduleVariablesBuilder(this._dataConnect, {required  this.examScheduleId,required  this.subject,required  this.examType,required  this.examLabel,required  this.examDate,required  this.startTime,required  this.endTime,required  this.updatedBy,});
  Deserializer<UpdateExamScheduleData> dataDeserializer = (dynamic json)  => UpdateExamScheduleData.fromJson(jsonDecode(json));
  Serializer<UpdateExamScheduleVariables> varsSerializer = (UpdateExamScheduleVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateExamScheduleData, UpdateExamScheduleVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateExamScheduleData, UpdateExamScheduleVariables> ref() {
    UpdateExamScheduleVariables vars= UpdateExamScheduleVariables(examScheduleId: examScheduleId,classSubjectId: _classSubjectId,subjectId: _subjectId,subject: subject,examType: examType,examLabel: examLabel,examDate: examDate,startTime: startTime,endTime: endTime,maxMarks: _maxMarks,syllabus: _syllabus,instructions: _instructions,updatedBy: updatedBy,);
    return _dataConnect.mutation("UpdateExamSchedule", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateExamScheduleExamScheduleUpdate {
  final String id;
  UpdateExamScheduleExamScheduleUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateExamScheduleExamScheduleUpdate otherTyped = other as UpdateExamScheduleExamScheduleUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateExamScheduleExamScheduleUpdate({
    required this.id,
  });
}

@immutable
class UpdateExamScheduleData {
  final UpdateExamScheduleExamScheduleUpdate? examSchedule_update;
  UpdateExamScheduleData.fromJson(dynamic json):
  
  examSchedule_update = json['examSchedule_update'] == null ? null : UpdateExamScheduleExamScheduleUpdate.fromJson(json['examSchedule_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateExamScheduleData otherTyped = other as UpdateExamScheduleData;
    return examSchedule_update == otherTyped.examSchedule_update;
    
  }
  @override
  int get hashCode => examSchedule_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (examSchedule_update != null) {
      json['examSchedule_update'] = examSchedule_update!.toJson();
    }
    return json;
  }

  UpdateExamScheduleData({
    this.examSchedule_update,
  });
}

@immutable
class UpdateExamScheduleVariables {
  final String examScheduleId;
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
  final String updatedBy;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateExamScheduleVariables.fromJson(Map<String, dynamic> json):
  
  examScheduleId = nativeFromJson<String>(json['examScheduleId']),
  subject = nativeFromJson<String>(json['subject']),
  examType = nativeFromJson<String>(json['examType']),
  examLabel = nativeFromJson<String>(json['examLabel']),
  examDate = nativeFromJson<DateTime>(json['examDate']),
  startTime = nativeFromJson<String>(json['startTime']),
  endTime = nativeFromJson<String>(json['endTime']),
  updatedBy = nativeFromJson<String>(json['updatedBy']) {
  
  
  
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

    final UpdateExamScheduleVariables otherTyped = other as UpdateExamScheduleVariables;
    return examScheduleId == otherTyped.examScheduleId && 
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
    updatedBy == otherTyped.updatedBy;
    
  }
  @override
  int get hashCode => Object.hashAll([examScheduleId.hashCode, classSubjectId.hashCode, subjectId.hashCode, subject.hashCode, examType.hashCode, examLabel.hashCode, examDate.hashCode, startTime.hashCode, endTime.hashCode, maxMarks.hashCode, syllabus.hashCode, instructions.hashCode, updatedBy.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['examScheduleId'] = nativeToJson<String>(examScheduleId);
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
    json['updatedBy'] = nativeToJson<String>(updatedBy);
    return json;
  }

  UpdateExamScheduleVariables({
    required this.examScheduleId,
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
    required this.updatedBy,
  });
}

