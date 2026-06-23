part of 'schoolerp.dart';

class CreateSchoolSyllabusConfigVariablesBuilder {
  String organizationId;
  String branchId;
  String academicYearId;
  String syllabusId;

  final FirebaseDataConnect _dataConnect;
  CreateSchoolSyllabusConfigVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.academicYearId,required  this.syllabusId,});
  Deserializer<CreateSchoolSyllabusConfigData> dataDeserializer = (dynamic json)  => CreateSchoolSyllabusConfigData.fromJson(jsonDecode(json));
  Serializer<CreateSchoolSyllabusConfigVariables> varsSerializer = (CreateSchoolSyllabusConfigVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateSchoolSyllabusConfigData, CreateSchoolSyllabusConfigVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateSchoolSyllabusConfigData, CreateSchoolSyllabusConfigVariables> ref() {
    CreateSchoolSyllabusConfigVariables vars= CreateSchoolSyllabusConfigVariables(organizationId: organizationId,branchId: branchId,academicYearId: academicYearId,syllabusId: syllabusId,);
    return _dataConnect.mutation("CreateSchoolSyllabusConfig", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateSchoolSyllabusConfigSchoolSyllabusConfigInsert {
  final String id;
  CreateSchoolSyllabusConfigSchoolSyllabusConfigInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateSchoolSyllabusConfigSchoolSyllabusConfigInsert otherTyped = other as CreateSchoolSyllabusConfigSchoolSyllabusConfigInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateSchoolSyllabusConfigSchoolSyllabusConfigInsert({
    required this.id,
  });
}

@immutable
class CreateSchoolSyllabusConfigData {
  final CreateSchoolSyllabusConfigSchoolSyllabusConfigInsert schoolSyllabusConfig_insert;
  CreateSchoolSyllabusConfigData.fromJson(dynamic json):
  
  schoolSyllabusConfig_insert = CreateSchoolSyllabusConfigSchoolSyllabusConfigInsert.fromJson(json['schoolSyllabusConfig_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateSchoolSyllabusConfigData otherTyped = other as CreateSchoolSyllabusConfigData;
    return schoolSyllabusConfig_insert == otherTyped.schoolSyllabusConfig_insert;
    
  }
  @override
  int get hashCode => schoolSyllabusConfig_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['schoolSyllabusConfig_insert'] = schoolSyllabusConfig_insert.toJson();
    return json;
  }

  CreateSchoolSyllabusConfigData({
    required this.schoolSyllabusConfig_insert,
  });
}

@immutable
class CreateSchoolSyllabusConfigVariables {
  final String organizationId;
  final String branchId;
  final String academicYearId;
  final String syllabusId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateSchoolSyllabusConfigVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  syllabusId = nativeFromJson<String>(json['syllabusId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateSchoolSyllabusConfigVariables otherTyped = other as CreateSchoolSyllabusConfigVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    academicYearId == otherTyped.academicYearId && 
    syllabusId == otherTyped.syllabusId;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, academicYearId.hashCode, syllabusId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    json['syllabusId'] = nativeToJson<String>(syllabusId);
    return json;
  }

  CreateSchoolSyllabusConfigVariables({
    required this.organizationId,
    required this.branchId,
    required this.academicYearId,
    required this.syllabusId,
  });
}

