part of 'schoolerp.dart';

class CreateMaterialVariablesBuilder {
  String organizationId;
  String branchId;
  String classId;
  Optional<String> _classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _subjectId = Optional.optional(nativeFromJson, nativeToJson);
  String title;
  Optional<String> _description = Optional.optional(nativeFromJson, nativeToJson);
  String fileUrl;
  String createdBy;

  final FirebaseDataConnect _dataConnect;  CreateMaterialVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  CreateMaterialVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  CreateMaterialVariablesBuilder description(String? t) {
   _description.value = t;
   return this;
  }

  CreateMaterialVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.classId,required  this.title,required  this.fileUrl,required  this.createdBy,});
  Deserializer<CreateMaterialData> dataDeserializer = (dynamic json)  => CreateMaterialData.fromJson(jsonDecode(json));
  Serializer<CreateMaterialVariables> varsSerializer = (CreateMaterialVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateMaterialData, CreateMaterialVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateMaterialData, CreateMaterialVariables> ref() {
    CreateMaterialVariables vars= CreateMaterialVariables(organizationId: organizationId,branchId: branchId,classId: classId,classSubjectId: _classSubjectId,subjectId: _subjectId,title: title,description: _description,fileUrl: fileUrl,createdBy: createdBy,);
    return _dataConnect.mutation("CreateMaterial", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateMaterialMaterialInsert {
  final String id;
  CreateMaterialMaterialInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateMaterialMaterialInsert otherTyped = other as CreateMaterialMaterialInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateMaterialMaterialInsert({
    required this.id,
  });
}

@immutable
class CreateMaterialData {
  final CreateMaterialMaterialInsert material_insert;
  CreateMaterialData.fromJson(dynamic json):
  
  material_insert = CreateMaterialMaterialInsert.fromJson(json['material_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateMaterialData otherTyped = other as CreateMaterialData;
    return material_insert == otherTyped.material_insert;
    
  }
  @override
  int get hashCode => material_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['material_insert'] = material_insert.toJson();
    return json;
  }

  CreateMaterialData({
    required this.material_insert,
  });
}

@immutable
class CreateMaterialVariables {
  final String organizationId;
  final String branchId;
  final String classId;
  late final Optional<String>classSubjectId;
  late final Optional<String>subjectId;
  final String title;
  late final Optional<String>description;
  final String fileUrl;
  final String createdBy;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateMaterialVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  classId = nativeFromJson<String>(json['classId']),
  title = nativeFromJson<String>(json['title']),
  fileUrl = nativeFromJson<String>(json['fileUrl']),
  createdBy = nativeFromJson<String>(json['createdBy']) {
  
  
  
  
  
    classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
    classSubjectId.value = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']);
  
  
    subjectId = Optional.optional(nativeFromJson, nativeToJson);
    subjectId.value = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']);
  
  
  
    description = Optional.optional(nativeFromJson, nativeToJson);
    description.value = json['description'] == null ? null : nativeFromJson<String>(json['description']);
  
  
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateMaterialVariables otherTyped = other as CreateMaterialVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    title == otherTyped.title && 
    description == otherTyped.description && 
    fileUrl == otherTyped.fileUrl && 
    createdBy == otherTyped.createdBy;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, classId.hashCode, classSubjectId.hashCode, subjectId.hashCode, title.hashCode, description.hashCode, fileUrl.hashCode, createdBy.hashCode]);
  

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
    json['fileUrl'] = nativeToJson<String>(fileUrl);
    json['createdBy'] = nativeToJson<String>(createdBy);
    return json;
  }

  CreateMaterialVariables({
    required this.organizationId,
    required this.branchId,
    required this.classId,
    required this.classSubjectId,
    required this.subjectId,
    required this.title,
    required this.description,
    required this.fileUrl,
    required this.createdBy,
  });
}

