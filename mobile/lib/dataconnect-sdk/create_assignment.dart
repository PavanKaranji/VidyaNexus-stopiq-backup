part of 'schoolerp.dart';

class CreateAssignmentVariablesBuilder {
  String organizationId;
  String branchId;
  String classId;
  Optional<String> _classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _subjectId = Optional.optional(nativeFromJson, nativeToJson);
  String title;
  Optional<String> _description = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _fileUrl = Optional.optional(nativeFromJson, nativeToJson);
  Optional<DateTime> _dueDate = Optional.optional(nativeFromJson, nativeToJson);
  String createdBy;

  final FirebaseDataConnect _dataConnect;  CreateAssignmentVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  CreateAssignmentVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  CreateAssignmentVariablesBuilder description(String? t) {
   _description.value = t;
   return this;
  }
  CreateAssignmentVariablesBuilder fileUrl(String? t) {
   _fileUrl.value = t;
   return this;
  }
  CreateAssignmentVariablesBuilder dueDate(DateTime? t) {
   _dueDate.value = t;
   return this;
  }

  CreateAssignmentVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.classId,required  this.title,required  this.createdBy,});
  Deserializer<CreateAssignmentData> dataDeserializer = (dynamic json)  => CreateAssignmentData.fromJson(jsonDecode(json));
  Serializer<CreateAssignmentVariables> varsSerializer = (CreateAssignmentVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateAssignmentData, CreateAssignmentVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateAssignmentData, CreateAssignmentVariables> ref() {
    CreateAssignmentVariables vars= CreateAssignmentVariables(organizationId: organizationId,branchId: branchId,classId: classId,classSubjectId: _classSubjectId,subjectId: _subjectId,title: title,description: _description,fileUrl: _fileUrl,dueDate: _dueDate,createdBy: createdBy,);
    return _dataConnect.mutation("CreateAssignment", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateAssignmentAssignmentInsert {
  final String id;
  CreateAssignmentAssignmentInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateAssignmentAssignmentInsert otherTyped = other as CreateAssignmentAssignmentInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateAssignmentAssignmentInsert({
    required this.id,
  });
}

@immutable
class CreateAssignmentData {
  final CreateAssignmentAssignmentInsert assignment_insert;
  CreateAssignmentData.fromJson(dynamic json):
  
  assignment_insert = CreateAssignmentAssignmentInsert.fromJson(json['assignment_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateAssignmentData otherTyped = other as CreateAssignmentData;
    return assignment_insert == otherTyped.assignment_insert;
    
  }
  @override
  int get hashCode => assignment_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['assignment_insert'] = assignment_insert.toJson();
    return json;
  }

  CreateAssignmentData({
    required this.assignment_insert,
  });
}

@immutable
class CreateAssignmentVariables {
  final String organizationId;
  final String branchId;
  final String classId;
  late final Optional<String>classSubjectId;
  late final Optional<String>subjectId;
  final String title;
  late final Optional<String>description;
  late final Optional<String>fileUrl;
  late final Optional<DateTime>dueDate;
  final String createdBy;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateAssignmentVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  classId = nativeFromJson<String>(json['classId']),
  title = nativeFromJson<String>(json['title']),
  createdBy = nativeFromJson<String>(json['createdBy']) {
  
  
  
  
  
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

    final CreateAssignmentVariables otherTyped = other as CreateAssignmentVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    title == otherTyped.title && 
    description == otherTyped.description && 
    fileUrl == otherTyped.fileUrl && 
    dueDate == otherTyped.dueDate && 
    createdBy == otherTyped.createdBy;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, classId.hashCode, classSubjectId.hashCode, subjectId.hashCode, title.hashCode, description.hashCode, fileUrl.hashCode, dueDate.hashCode, createdBy.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['classId'] = nativeToJson<String>(classId);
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
    json['createdBy'] = nativeToJson<String>(createdBy);
    return json;
  }

  CreateAssignmentVariables({
    required this.organizationId,
    required this.branchId,
    required this.classId,
    required this.classSubjectId,
    required this.subjectId,
    required this.title,
    required this.description,
    required this.fileUrl,
    required this.dueDate,
    required this.createdBy,
  });
}

