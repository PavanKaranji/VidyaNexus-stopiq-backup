part of 'schoolerp.dart';

class UpdateTimetableEntryVariablesBuilder {
  String timetableEntryId;
  String classId;
  int dayOfWeek;
  int periodNumber;
  Optional<String> _classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _subjectId = Optional.optional(nativeFromJson, nativeToJson);
  String subject;
  String teacherId;
  Optional<String> _topic = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  UpdateTimetableEntryVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  UpdateTimetableEntryVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  UpdateTimetableEntryVariablesBuilder topic(String? t) {
   _topic.value = t;
   return this;
  }

  UpdateTimetableEntryVariablesBuilder(this._dataConnect, {required  this.timetableEntryId,required  this.classId,required  this.dayOfWeek,required  this.periodNumber,required  this.subject,required  this.teacherId,});
  Deserializer<UpdateTimetableEntryData> dataDeserializer = (dynamic json)  => UpdateTimetableEntryData.fromJson(jsonDecode(json));
  Serializer<UpdateTimetableEntryVariables> varsSerializer = (UpdateTimetableEntryVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateTimetableEntryData, UpdateTimetableEntryVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateTimetableEntryData, UpdateTimetableEntryVariables> ref() {
    UpdateTimetableEntryVariables vars= UpdateTimetableEntryVariables(timetableEntryId: timetableEntryId,classId: classId,dayOfWeek: dayOfWeek,periodNumber: periodNumber,classSubjectId: _classSubjectId,subjectId: _subjectId,subject: subject,teacherId: teacherId,topic: _topic,);
    return _dataConnect.mutation("UpdateTimetableEntry", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateTimetableEntryTimetableEntryUpdate {
  final String id;
  UpdateTimetableEntryTimetableEntryUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateTimetableEntryTimetableEntryUpdate otherTyped = other as UpdateTimetableEntryTimetableEntryUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateTimetableEntryTimetableEntryUpdate({
    required this.id,
  });
}

@immutable
class UpdateTimetableEntryData {
  final UpdateTimetableEntryTimetableEntryUpdate? timetableEntry_update;
  UpdateTimetableEntryData.fromJson(dynamic json):
  
  timetableEntry_update = json['timetableEntry_update'] == null ? null : UpdateTimetableEntryTimetableEntryUpdate.fromJson(json['timetableEntry_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateTimetableEntryData otherTyped = other as UpdateTimetableEntryData;
    return timetableEntry_update == otherTyped.timetableEntry_update;
    
  }
  @override
  int get hashCode => timetableEntry_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (timetableEntry_update != null) {
      json['timetableEntry_update'] = timetableEntry_update!.toJson();
    }
    return json;
  }

  UpdateTimetableEntryData({
    this.timetableEntry_update,
  });
}

@immutable
class UpdateTimetableEntryVariables {
  final String timetableEntryId;
  final String classId;
  final int dayOfWeek;
  final int periodNumber;
  late final Optional<String>classSubjectId;
  late final Optional<String>subjectId;
  final String subject;
  final String teacherId;
  late final Optional<String>topic;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateTimetableEntryVariables.fromJson(Map<String, dynamic> json):
  
  timetableEntryId = nativeFromJson<String>(json['timetableEntryId']),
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

    final UpdateTimetableEntryVariables otherTyped = other as UpdateTimetableEntryVariables;
    return timetableEntryId == otherTyped.timetableEntryId && 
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
  int get hashCode => Object.hashAll([timetableEntryId.hashCode, classId.hashCode, dayOfWeek.hashCode, periodNumber.hashCode, classSubjectId.hashCode, subjectId.hashCode, subject.hashCode, teacherId.hashCode, topic.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['timetableEntryId'] = nativeToJson<String>(timetableEntryId);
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

  UpdateTimetableEntryVariables({
    required this.timetableEntryId,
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

