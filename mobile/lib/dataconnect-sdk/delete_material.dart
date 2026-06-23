part of 'schoolerp.dart';

class DeleteMaterialVariablesBuilder {
  String materialId;

  final FirebaseDataConnect _dataConnect;
  DeleteMaterialVariablesBuilder(this._dataConnect, {required  this.materialId,});
  Deserializer<DeleteMaterialData> dataDeserializer = (dynamic json)  => DeleteMaterialData.fromJson(jsonDecode(json));
  Serializer<DeleteMaterialVariables> varsSerializer = (DeleteMaterialVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<DeleteMaterialData, DeleteMaterialVariables>> execute() {
    return ref().execute();
  }

  MutationRef<DeleteMaterialData, DeleteMaterialVariables> ref() {
    DeleteMaterialVariables vars= DeleteMaterialVariables(materialId: materialId,);
    return _dataConnect.mutation("DeleteMaterial", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class DeleteMaterialMaterialDelete {
  final String id;
  DeleteMaterialMaterialDelete.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteMaterialMaterialDelete otherTyped = other as DeleteMaterialMaterialDelete;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  DeleteMaterialMaterialDelete({
    required this.id,
  });
}

@immutable
class DeleteMaterialData {
  final DeleteMaterialMaterialDelete? material_delete;
  DeleteMaterialData.fromJson(dynamic json):
  
  material_delete = json['material_delete'] == null ? null : DeleteMaterialMaterialDelete.fromJson(json['material_delete']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteMaterialData otherTyped = other as DeleteMaterialData;
    return material_delete == otherTyped.material_delete;
    
  }
  @override
  int get hashCode => material_delete.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (material_delete != null) {
      json['material_delete'] = material_delete!.toJson();
    }
    return json;
  }

  DeleteMaterialData({
    this.material_delete,
  });
}

@immutable
class DeleteMaterialVariables {
  final String materialId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  DeleteMaterialVariables.fromJson(Map<String, dynamic> json):
  
  materialId = nativeFromJson<String>(json['materialId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteMaterialVariables otherTyped = other as DeleteMaterialVariables;
    return materialId == otherTyped.materialId;
    
  }
  @override
  int get hashCode => materialId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['materialId'] = nativeToJson<String>(materialId);
    return json;
  }

  DeleteMaterialVariables({
    required this.materialId,
  });
}

