part of 'schoolerp.dart';

class UpdateMaterialVariablesBuilder {
  String materialId;
  Optional<String> _classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _subjectId = Optional.optional(nativeFromJson, nativeToJson);
  String title;
  Optional<String> _description = Optional.optional(nativeFromJson, nativeToJson);
  String fileUrl;

  final FirebaseDataConnect _dataConnect;  UpdateMaterialVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  UpdateMaterialVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }
  UpdateMaterialVariablesBuilder description(String? t) {
   _description.value = t;
   return this;
  }

  UpdateMaterialVariablesBuilder(this._dataConnect, {required  this.materialId,required  this.title,required  this.fileUrl,});
  Deserializer<UpdateMaterialData> dataDeserializer = (dynamic json)  => UpdateMaterialData.fromJson(jsonDecode(json));
  Serializer<UpdateMaterialVariables> varsSerializer = (UpdateMaterialVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateMaterialData, UpdateMaterialVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateMaterialData, UpdateMaterialVariables> ref() {
    UpdateMaterialVariables vars= UpdateMaterialVariables(materialId: materialId,classSubjectId: _classSubjectId,subjectId: _subjectId,title: title,description: _description,fileUrl: fileUrl,);
    return _dataConnect.mutation("UpdateMaterial", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateMaterialMaterialUpdate {
  final String id;
  UpdateMaterialMaterialUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateMaterialMaterialUpdate otherTyped = other as UpdateMaterialMaterialUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateMaterialMaterialUpdate({
    required this.id,
  });
}

@immutable
class UpdateMaterialData {
  final UpdateMaterialMaterialUpdate? material_update;
  UpdateMaterialData.fromJson(dynamic json):
  
  material_update = json['material_update'] == null ? null : UpdateMaterialMaterialUpdate.fromJson(json['material_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateMaterialData otherTyped = other as UpdateMaterialData;
    return material_update == otherTyped.material_update;
    
  }
  @override
  int get hashCode => material_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (material_update != null) {
      json['material_update'] = material_update!.toJson();
    }
    return json;
  }

  UpdateMaterialData({
    this.material_update,
  });
}

@immutable
class UpdateMaterialVariables {
  final String materialId;
  late final Optional<String>classSubjectId;
  late final Optional<String>subjectId;
  final String title;
  late final Optional<String>description;
  final String fileUrl;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateMaterialVariables.fromJson(Map<String, dynamic> json):
  
  materialId = nativeFromJson<String>(json['materialId']),
  title = nativeFromJson<String>(json['title']),
  fileUrl = nativeFromJson<String>(json['fileUrl']) {
  
  
  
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

    final UpdateMaterialVariables otherTyped = other as UpdateMaterialVariables;
    return materialId == otherTyped.materialId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    title == otherTyped.title && 
    description == otherTyped.description && 
    fileUrl == otherTyped.fileUrl;
    
  }
  @override
  int get hashCode => Object.hashAll([materialId.hashCode, classSubjectId.hashCode, subjectId.hashCode, title.hashCode, description.hashCode, fileUrl.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['materialId'] = nativeToJson<String>(materialId);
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
    return json;
  }

  UpdateMaterialVariables({
    required this.materialId,
    required this.classSubjectId,
    required this.subjectId,
    required this.title,
    required this.description,
    required this.fileUrl,
  });
}

