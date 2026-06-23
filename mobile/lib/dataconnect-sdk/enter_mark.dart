part of 'schoolerp.dart';

class EnterMarkVariablesBuilder {
  String organizationId;
  String branchId;
  String classId;
  String studentId;
  Optional<String> _classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _subjectId = Optional.optional(nativeFromJson, nativeToJson);
  String subject;
  String examType;
  double marks;
  Optional<double> _maxMarks = Optional.optional(nativeFromJson, nativeToJson);
  String createdBy;

  final FirebaseDataConnect _dataConnect;  EnterMarkVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  EnterMarkVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  EnterMarkVariablesBuilder maxMarks(double? t) {
   _maxMarks.value = t;
   return this;
  }

  EnterMarkVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.classId,required  this.studentId,required  this.subject,required  this.examType,required  this.marks,required  this.createdBy,});
  Deserializer<EnterMarkData> dataDeserializer = (dynamic json)  => EnterMarkData.fromJson(jsonDecode(json));
  Serializer<EnterMarkVariables> varsSerializer = (EnterMarkVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<EnterMarkData, EnterMarkVariables>> execute() {
    return ref().execute();
  }

  MutationRef<EnterMarkData, EnterMarkVariables> ref() {
    EnterMarkVariables vars= EnterMarkVariables(organizationId: organizationId,branchId: branchId,classId: classId,studentId: studentId,classSubjectId: _classSubjectId,subjectId: _subjectId,subject: subject,examType: examType,marks: marks,maxMarks: _maxMarks,createdBy: createdBy,);
    return _dataConnect.mutation("EnterMark", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class EnterMarkMarkInsert {
  final String id;
  EnterMarkMarkInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final EnterMarkMarkInsert otherTyped = other as EnterMarkMarkInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  EnterMarkMarkInsert({
    required this.id,
  });
}

@immutable
class EnterMarkData {
  final EnterMarkMarkInsert mark_insert;
  EnterMarkData.fromJson(dynamic json):
  
  mark_insert = EnterMarkMarkInsert.fromJson(json['mark_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final EnterMarkData otherTyped = other as EnterMarkData;
    return mark_insert == otherTyped.mark_insert;
    
  }
  @override
  int get hashCode => mark_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['mark_insert'] = mark_insert.toJson();
    return json;
  }

  EnterMarkData({
    required this.mark_insert,
  });
}

@immutable
class EnterMarkVariables {
  final String organizationId;
  final String branchId;
  final String classId;
  final String studentId;
  late final Optional<String>classSubjectId;
  late final Optional<String>subjectId;
  final String subject;
  final String examType;
  final double marks;
  late final Optional<double>maxMarks;
  final String createdBy;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  EnterMarkVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  classId = nativeFromJson<String>(json['classId']),
  studentId = nativeFromJson<String>(json['studentId']),
  subject = nativeFromJson<String>(json['subject']),
  examType = nativeFromJson<String>(json['examType']),
  marks = nativeFromJson<double>(json['marks']),
  createdBy = nativeFromJson<String>(json['createdBy']) {
  
  
  
  
  
  
    classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
    classSubjectId.value = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']);
  
  
    subjectId = Optional.optional(nativeFromJson, nativeToJson);
    subjectId.value = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']);
  
  
  
  
  
    maxMarks = Optional.optional(nativeFromJson, nativeToJson);
    maxMarks.value = json['maxMarks'] == null ? null : nativeFromJson<double>(json['maxMarks']);
  
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final EnterMarkVariables otherTyped = other as EnterMarkVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    studentId == otherTyped.studentId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    subject == otherTyped.subject && 
    examType == otherTyped.examType && 
    marks == otherTyped.marks && 
    maxMarks == otherTyped.maxMarks && 
    createdBy == otherTyped.createdBy;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, classId.hashCode, studentId.hashCode, classSubjectId.hashCode, subjectId.hashCode, subject.hashCode, examType.hashCode, marks.hashCode, maxMarks.hashCode, createdBy.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['classId'] = nativeToJson<String>(classId);
    json['studentId'] = nativeToJson<String>(studentId);
    if(classSubjectId.state == OptionalState.set) {
      json['classSubjectId'] = classSubjectId.toJson();
    }
    if(subjectId.state == OptionalState.set) {
      json['subjectId'] = subjectId.toJson();
    }
    json['subject'] = nativeToJson<String>(subject);
    json['examType'] = nativeToJson<String>(examType);
    json['marks'] = nativeToJson<double>(marks);
    if(maxMarks.state == OptionalState.set) {
      json['maxMarks'] = maxMarks.toJson();
    }
    json['createdBy'] = nativeToJson<String>(createdBy);
    return json;
  }

  EnterMarkVariables({
    required this.organizationId,
    required this.branchId,
    required this.classId,
    required this.studentId,
    required this.classSubjectId,
    required this.subjectId,
    required this.subject,
    required this.examType,
    required this.marks,
    required this.maxMarks,
    required this.createdBy,
  });
}

