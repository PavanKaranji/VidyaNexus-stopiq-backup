part of 'schoolerp.dart';

class UpdateAssignmentVariablesBuilder {
  String assignmentId;
  Optional<String> _classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _subjectId = Optional.optional(nativeFromJson, nativeToJson);
  String title;
  Optional<String> _description = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _fileUrl = Optional.optional(nativeFromJson, nativeToJson);
  Optional<DateTime> _dueDate = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  UpdateAssignmentVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  UpdateAssignmentVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  UpdateAssignmentVariablesBuilder description(String? t) {
   _description.value = t;
   return this;
  }
  UpdateAssignmentVariablesBuilder fileUrl(String? t) {
   _fileUrl.value = t;
   return this;
  }
  UpdateAssignmentVariablesBuilder dueDate(DateTime? t) {
   _dueDate.value = t;
   return this;
  }

  UpdateAssignmentVariablesBuilder(this._dataConnect, {required  this.assignmentId,required  this.title,});
  Deserializer<UpdateAssignmentData> dataDeserializer = (dynamic json)  => UpdateAssignmentData.fromJson(jsonDecode(json));
  Serializer<UpdateAssignmentVariables> varsSerializer = (UpdateAssignmentVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateAssignmentData, UpdateAssignmentVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateAssignmentData, UpdateAssignmentVariables> ref() {
    UpdateAssignmentVariables vars= UpdateAssignmentVariables(assignmentId: assignmentId,classSubjectId: _classSubjectId,subjectId: _subjectId,title: title,description: _description,fileUrl: _fileUrl,dueDate: _dueDate,);
    return _dataConnect.mutation("UpdateAssignment", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateAssignmentAssignmentUpdate {
  final String id;
  UpdateAssignmentAssignmentUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateAssignmentAssignmentUpdate otherTyped = other as UpdateAssignmentAssignmentUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateAssignmentAssignmentUpdate({
    required this.id,
  });
}

@immutable
class UpdateAssignmentData {
  final UpdateAssignmentAssignmentUpdate? assignment_update;
  UpdateAssignmentData.fromJson(dynamic json):
  
  assignment_update = json['assignment_update'] == null ? null : UpdateAssignmentAssignmentUpdate.fromJson(json['assignment_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateAssignmentData otherTyped = other as UpdateAssignmentData;
    return assignment_update == otherTyped.assignment_update;
    
  }
  @override
  int get hashCode => assignment_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (assignment_update != null) {
      json['assignment_update'] = assignment_update!.toJson();
    }
    return json;
  }

  UpdateAssignmentData({
    this.assignment_update,
  });
}

@immutable
class UpdateAssignmentVariables {
  final String assignmentId;
  late final Optional<String>classSubjectId;
  late final Optional<String>subjectId;
  final String title;
  late final Optional<String>description;
  late final Optional<String>fileUrl;
  late final Optional<DateTime>dueDate;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateAssignmentVariables.fromJson(Map<String, dynamic> json):
  
  assignmentId = nativeFromJson<String>(json['assignmentId']),
  title = nativeFromJson<String>(json['title']) {
  
  
  
    classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
    classSubjectId.value = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']);
  
  
    subjectId = Optional.optional(nativeFromJson, nativeToJson);
    subjectId.value = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']);
  
  
  
    description = Optional.optional(nativeFromJson, nativeToJson);
    description.value = json['description'] == null ? null : nativeFromJson<String>(json['description']);
  
  
    fileUrl = Optional.optional(nativeFromJson, nativeToJson);
    fileUrl.value = json['fileUrl'] == null ? null : nativeFromJson<String>(json['fileUrl']);
  
  
    dueDate = Optional.optional(nativeFromJson, nativeToJson);
    dueDate.value = json['dueDate'] == null ? null : nativeFromJson<DateTime>(json['dueDate']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateAssignmentVariables otherTyped = other as UpdateAssignmentVariables;
    return assignmentId == otherTyped.assignmentId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    title == otherTyped.title && 
    description == otherTyped.description && 
    fileUrl == otherTyped.fileUrl && 
    dueDate == otherTyped.dueDate;
    
  }
  @override
  int get hashCode => Object.hashAll([assignmentId.hashCode, classSubjectId.hashCode, subjectId.hashCode, title.hashCode, description.hashCode, fileUrl.hashCode, dueDate.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['assignmentId'] = nativeToJson<String>(assignmentId);
    if(classSubjectId.state == OptionalState.set) {
      json['classSubjectId'] = classSubjectId.toJson();
    }
    if(subjectId.state == OptionalState.set) {
      json['subjectId'] = subjectId.toJson();
    }
    json['title'] = nativeToJson<String>(title);
    if(description.state == OptionalState.set) {
      json['description'] = description.toJson();
    }
    if(fileUrl.state == OptionalState.set) {
      json['fileUrl'] = fileUrl.toJson();
    }
    if(dueDate.state == OptionalState.set) {
      json['dueDate'] = dueDate.toJson();
    }
    return json;
  }

  UpdateAssignmentVariables({
    required this.assignmentId,
    required this.classSubjectId,
    required this.subjectId,
    required this.title,
    required this.description,
    required this.fileUrl,
    required this.dueDate,
  });
}

