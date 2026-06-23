part of 'schoolerp.dart';

class UpdateMarkVariablesBuilder {
  String markId;
  Optional<String> _classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _subjectId = Optional.optional(nativeFromJson, nativeToJson);
  String subject;
  String examType;
  double marks;
  Optional<double> _maxMarks = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  UpdateMarkVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  UpdateMarkVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  UpdateMarkVariablesBuilder maxMarks(double? t) {
   _maxMarks.value = t;
   return this;
  }

  UpdateMarkVariablesBuilder(this._dataConnect, {required  this.markId,required  this.subject,required  this.examType,required  this.marks,});
  Deserializer<UpdateMarkData> dataDeserializer = (dynamic json)  => UpdateMarkData.fromJson(jsonDecode(json));
  Serializer<UpdateMarkVariables> varsSerializer = (UpdateMarkVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateMarkData, UpdateMarkVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateMarkData, UpdateMarkVariables> ref() {
    UpdateMarkVariables vars= UpdateMarkVariables(markId: markId,classSubjectId: _classSubjectId,subjectId: _subjectId,subject: subject,examType: examType,marks: marks,maxMarks: _maxMarks,);
    return _dataConnect.mutation("UpdateMark", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateMarkMarkUpdate {
  final String id;
  UpdateMarkMarkUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateMarkMarkUpdate otherTyped = other as UpdateMarkMarkUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateMarkMarkUpdate({
    required this.id,
  });
}

@immutable
class UpdateMarkData {
  final UpdateMarkMarkUpdate? mark_update;
  UpdateMarkData.fromJson(dynamic json):
  
  mark_update = json['mark_update'] == null ? null : UpdateMarkMarkUpdate.fromJson(json['mark_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateMarkData otherTyped = other as UpdateMarkData;
    return mark_update == otherTyped.mark_update;
    
  }
  @override
  int get hashCode => mark_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (mark_update != null) {
      json['mark_update'] = mark_update!.toJson();
    }
    return json;
  }

  UpdateMarkData({
    this.mark_update,
  });
}

@immutable
class UpdateMarkVariables {
  final String markId;
  late final Optional<String>classSubjectId;
  late final Optional<String>subjectId;
  final String subject;
  final String examType;
  final double marks;
  late final Optional<double>maxMarks;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateMarkVariables.fromJson(Map<String, dynamic> json):
  
  markId = nativeFromJson<String>(json['markId']),
  subject = nativeFromJson<String>(json['subject']),
  examType = nativeFromJson<String>(json['examType']),
  marks = nativeFromJson<double>(json['marks']) {
  
  
  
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

    final UpdateMarkVariables otherTyped = other as UpdateMarkVariables;
    return markId == otherTyped.markId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    subject == otherTyped.subject && 
    examType == otherTyped.examType && 
    marks == otherTyped.marks && 
    maxMarks == otherTyped.maxMarks;
    
  }
  @override
  int get hashCode => Object.hashAll([markId.hashCode, classSubjectId.hashCode, subjectId.hashCode, subject.hashCode, examType.hashCode, marks.hashCode, maxMarks.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['markId'] = nativeToJson<String>(markId);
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
    return json;
  }

  UpdateMarkVariables({
    required this.markId,
    required this.classSubjectId,
    required this.subjectId,
    required this.subject,
    required this.examType,
    required this.marks,
    required this.maxMarks,
  });
}

