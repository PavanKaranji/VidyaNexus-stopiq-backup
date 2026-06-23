part of 'schoolerp.dart';

class UpdateClassWindowEntryVariablesBuilder {
  String classWindowEntryId;
  Optional<String> _classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _subjectId = Optional.optional(nativeFromJson, nativeToJson);
  String subject;
  String description;

  final FirebaseDataConnect _dataConnect;  UpdateClassWindowEntryVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  UpdateClassWindowEntryVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }

  UpdateClassWindowEntryVariablesBuilder(this._dataConnect, {required  this.classWindowEntryId,required  this.subject,required  this.description,});
  Deserializer<UpdateClassWindowEntryData> dataDeserializer = (dynamic json)  => UpdateClassWindowEntryData.fromJson(jsonDecode(json));
  Serializer<UpdateClassWindowEntryVariables> varsSerializer = (UpdateClassWindowEntryVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateClassWindowEntryData, UpdateClassWindowEntryVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateClassWindowEntryData, UpdateClassWindowEntryVariables> ref() {
    UpdateClassWindowEntryVariables vars= UpdateClassWindowEntryVariables(classWindowEntryId: classWindowEntryId,classSubjectId: _classSubjectId,subjectId: _subjectId,subject: subject,description: description,);
    return _dataConnect.mutation("UpdateClassWindowEntry", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateClassWindowEntryClassWindowEntryUpdate {
  final String id;
  UpdateClassWindowEntryClassWindowEntryUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateClassWindowEntryClassWindowEntryUpdate otherTyped = other as UpdateClassWindowEntryClassWindowEntryUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateClassWindowEntryClassWindowEntryUpdate({
    required this.id,
  });
}

@immutable
class UpdateClassWindowEntryData {
  final UpdateClassWindowEntryClassWindowEntryUpdate? classWindowEntry_update;
  UpdateClassWindowEntryData.fromJson(dynamic json):
  
  classWindowEntry_update = json['classWindowEntry_update'] == null ? null : UpdateClassWindowEntryClassWindowEntryUpdate.fromJson(json['classWindowEntry_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateClassWindowEntryData otherTyped = other as UpdateClassWindowEntryData;
    return classWindowEntry_update == otherTyped.classWindowEntry_update;
    
  }
  @override
  int get hashCode => classWindowEntry_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (classWindowEntry_update != null) {
      json['classWindowEntry_update'] = classWindowEntry_update!.toJson();
    }
    return json;
  }

  UpdateClassWindowEntryData({
    this.classWindowEntry_update,
  });
}

@immutable
class UpdateClassWindowEntryVariables {
  final String classWindowEntryId;
  late final Optional<String>classSubjectId;
  late final Optional<String>subjectId;
  final String subject;
  final String description;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateClassWindowEntryVariables.fromJson(Map<String, dynamic> json):
  
  classWindowEntryId = nativeFromJson<String>(json['classWindowEntryId']),
  subject = nativeFromJson<String>(json['subject']),
  description = nativeFromJson<String>(json['description']) {
  
  
  
    classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
    classSubjectId.value = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']);
  
  
    subjectId = Optional.optional(nativeFromJson, nativeToJson);
    subjectId.value = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']);
  
  
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateClassWindowEntryVariables otherTyped = other as UpdateClassWindowEntryVariables;
    return classWindowEntryId == otherTyped.classWindowEntryId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    subject == otherTyped.subject && 
    description == otherTyped.description;
    
  }
  @override
  int get hashCode => Object.hashAll([classWindowEntryId.hashCode, classSubjectId.hashCode, subjectId.hashCode, subject.hashCode, description.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['classWindowEntryId'] = nativeToJson<String>(classWindowEntryId);
    if(classSubjectId.state == OptionalState.set) {
      json['classSubjectId'] = classSubjectId.toJson();
    }
    if(subjectId.state == OptionalState.set) {
      json['subjectId'] = subjectId.toJson();
    }
    json['subject'] = nativeToJson<String>(subject);
    json['description'] = nativeToJson<String>(description);
    return json;
  }

  UpdateClassWindowEntryVariables({
    required this.classWindowEntryId,
    required this.classSubjectId,
    required this.subjectId,
    required this.subject,
    required this.description,
  });
}

