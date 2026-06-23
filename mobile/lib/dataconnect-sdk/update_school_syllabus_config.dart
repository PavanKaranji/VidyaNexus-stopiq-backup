part of 'schoolerp.dart';

class UpdateSchoolSyllabusConfigVariablesBuilder {
  String id;
  String syllabusId;

  final FirebaseDataConnect _dataConnect;
  UpdateSchoolSyllabusConfigVariablesBuilder(this._dataConnect, {required  this.id,required  this.syllabusId,});
  Deserializer<UpdateSchoolSyllabusConfigData> dataDeserializer = (dynamic json)  => UpdateSchoolSyllabusConfigData.fromJson(jsonDecode(json));
  Serializer<UpdateSchoolSyllabusConfigVariables> varsSerializer = (UpdateSchoolSyllabusConfigVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateSchoolSyllabusConfigData, UpdateSchoolSyllabusConfigVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateSchoolSyllabusConfigData, UpdateSchoolSyllabusConfigVariables> ref() {
    UpdateSchoolSyllabusConfigVariables vars= UpdateSchoolSyllabusConfigVariables(id: id,syllabusId: syllabusId,);
    return _dataConnect.mutation("UpdateSchoolSyllabusConfig", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateSchoolSyllabusConfigSchoolSyllabusConfigUpdate {
  final String id;
  UpdateSchoolSyllabusConfigSchoolSyllabusConfigUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateSchoolSyllabusConfigSchoolSyllabusConfigUpdate otherTyped = other as UpdateSchoolSyllabusConfigSchoolSyllabusConfigUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateSchoolSyllabusConfigSchoolSyllabusConfigUpdate({
    required this.id,
  });
}

@immutable
class UpdateSchoolSyllabusConfigData {
  final UpdateSchoolSyllabusConfigSchoolSyllabusConfigUpdate? schoolSyllabusConfig_update;
  UpdateSchoolSyllabusConfigData.fromJson(dynamic json):
  
  schoolSyllabusConfig_update = json['schoolSyllabusConfig_update'] == null ? null : UpdateSchoolSyllabusConfigSchoolSyllabusConfigUpdate.fromJson(json['schoolSyllabusConfig_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateSchoolSyllabusConfigData otherTyped = other as UpdateSchoolSyllabusConfigData;
    return schoolSyllabusConfig_update == otherTyped.schoolSyllabusConfig_update;
    
  }
  @override
  int get hashCode => schoolSyllabusConfig_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (schoolSyllabusConfig_update != null) {
      json['schoolSyllabusConfig_update'] = schoolSyllabusConfig_update!.toJson();
    }
    return json;
  }

  UpdateSchoolSyllabusConfigData({
    this.schoolSyllabusConfig_update,
  });
}

@immutable
class UpdateSchoolSyllabusConfigVariables {
  final String id;
  final String syllabusId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateSchoolSyllabusConfigVariables.fromJson(Map<String, dynamic> json):
  
  id = nativeFromJson<String>(json['id']),
  syllabusId = nativeFromJson<String>(json['syllabusId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateSchoolSyllabusConfigVariables otherTyped = other as UpdateSchoolSyllabusConfigVariables;
    return id == otherTyped.id && 
    syllabusId == otherTyped.syllabusId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, syllabusId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['syllabusId'] = nativeToJson<String>(syllabusId);
    return json;
  }

  UpdateSchoolSyllabusConfigVariables({
    required this.id,
    required this.syllabusId,
  });
}

