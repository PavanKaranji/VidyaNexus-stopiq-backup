part of 'schoolerp.dart';

class CreateTimetableEntryVariablesBuilder {
  String organizationId;
  String branchId;
  String classId;
  int dayOfWeek;
  int periodNumber;
  Optional<String> _classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _subjectId = Optional.optional(nativeFromJson, nativeToJson);
  String subject;
  String teacherId;
  Optional<String> _topic = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  CreateTimetableEntryVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  CreateTimetableEntryVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  CreateTimetableEntryVariablesBuilder topic(String? t) {
   _topic.value = t;
   return this;
  }

  CreateTimetableEntryVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.classId,required  this.dayOfWeek,required  this.periodNumber,required  this.subject,required  this.teacherId,});
  Deserializer<CreateTimetableEntryData> dataDeserializer = (dynamic json)  => CreateTimetableEntryData.fromJson(jsonDecode(json));
  Serializer<CreateTimetableEntryVariables> varsSerializer = (CreateTimetableEntryVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateTimetableEntryData, CreateTimetableEntryVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateTimetableEntryData, CreateTimetableEntryVariables> ref() {
    CreateTimetableEntryVariables vars= CreateTimetableEntryVariables(organizationId: organizationId,branchId: branchId,classId: classId,dayOfWeek: dayOfWeek,periodNumber: periodNumber,classSubjectId: _classSubjectId,subjectId: _subjectId,subject: subject,teacherId: teacherId,topic: _topic,);
    return _dataConnect.mutation("CreateTimetableEntry", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateTimetableEntryTimetableEntryInsert {
  final String id;
  CreateTimetableEntryTimetableEntryInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateTimetableEntryTimetableEntryInsert otherTyped = other as CreateTimetableEntryTimetableEntryInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateTimetableEntryTimetableEntryInsert({
    required this.id,
  });
}

@immutable
class CreateTimetableEntryData {
  final CreateTimetableEntryTimetableEntryInsert timetableEntry_insert;
  CreateTimetableEntryData.fromJson(dynamic json):
  
  timetableEntry_insert = CreateTimetableEntryTimetableEntryInsert.fromJson(json['timetableEntry_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateTimetableEntryData otherTyped = other as CreateTimetableEntryData;
    return timetableEntry_insert == otherTyped.timetableEntry_insert;
    
  }
  @override
  int get hashCode => timetableEntry_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['timetableEntry_insert'] = timetableEntry_insert.toJson();
    return json;
  }

  CreateTimetableEntryData({
    required this.timetableEntry_insert,
  });
}

@immutable
class CreateTimetableEntryVariables {
  final String organizationId;
  final String branchId;
  final String classId;
  final int dayOfWeek;
  final int periodNumber;
  late final Optional<String>classSubjectId;
  late final Optional<String>subjectId;
  final String subject;
  final String teacherId;
  late final Optional<String>topic;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateTimetableEntryVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  classId = nativeFromJson<String>(json['classId']),
  dayOfWeek = nativeFromJson<int>(json['dayOfWeek']),
  periodNumber = nativeFromJson<int>(json['periodNumber']),
  subject = nativeFromJson<String>(json['subject']),
  teacherId = nativeFromJson<String>(json['teacherId']) {
  
  
  
  
  
  
  
    classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
    classSubjectId.value = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']);
  
  
    subjectId = Optional.optional(nativeFromJson, nativeToJson);
    subjectId.value = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']);
  
  
  
  
    topic = Optional.optional(nativeFromJson, nativeToJson);
    topic.value = json['topic'] == null ? null : nativeFromJson<String>(json['topic']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateTimetableEntryVariables otherTyped = other as CreateTimetableEntryVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    dayOfWeek == otherTyped.dayOfWeek && 
    periodNumber == otherTyped.periodNumber && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    subject == otherTyped.subject && 
    teacherId == otherTyped.teacherId && 
    topic == otherTyped.topic;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, classId.hashCode, dayOfWeek.hashCode, periodNumber.hashCode, classSubjectId.hashCode, subjectId.hashCode, subject.hashCode, teacherId.hashCode, topic.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['classId'] = nativeToJson<String>(classId);
    json['dayOfWeek'] = nativeToJson<int>(dayOfWeek);
    json['periodNumber'] = nativeToJson<int>(periodNumber);
    if(classSubjectId.state == OptionalState.set) {
      json['classSubjectId'] = classSubjectId.toJson();
    }
    if(subjectId.state == OptionalState.set) {
      json['subjectId'] = subjectId.toJson();
    }
    json['subject'] = nativeToJson<String>(subject);
    json['teacherId'] = nativeToJson<String>(teacherId);
    if(topic.state == OptionalState.set) {
      json['topic'] = topic.toJson();
    }
    return json;
  }

  CreateTimetableEntryVariables({
    required this.organizationId,
    required this.branchId,
    required this.classId,
    required this.dayOfWeek,
    required this.periodNumber,
    required this.classSubjectId,
    required this.subjectId,
    required this.subject,
    required this.teacherId,
    required this.topic,
  });
}

