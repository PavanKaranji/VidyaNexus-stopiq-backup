part of 'schoolerp.dart';

class CreateClassVariablesBuilder {
  String organizationId;
  String branchId;
  String academicYearId;
  int grade;
  String section;
  Optional<String> _classTeacherId = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  CreateClassVariablesBuilder classTeacherId(String? t) {
   _classTeacherId.value = t;
   return this;
  }

  CreateClassVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.academicYearId,required  this.grade,required  this.section,});
  Deserializer<CreateClassData> dataDeserializer = (dynamic json)  => CreateClassData.fromJson(jsonDecode(json));
  Serializer<CreateClassVariables> varsSerializer = (CreateClassVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateClassData, CreateClassVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateClassData, CreateClassVariables> ref() {
    CreateClassVariables vars= CreateClassVariables(organizationId: organizationId,branchId: branchId,academicYearId: academicYearId,grade: grade,section: section,classTeacherId: _classTeacherId,);
    return _dataConnect.mutation("CreateClass", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateClassClassInsert {
  final String id;
  CreateClassClassInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateClassClassInsert otherTyped = other as CreateClassClassInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateClassClassInsert({
    required this.id,
  });
}

@immutable
class CreateClassData {
  final CreateClassClassInsert class_insert;
  CreateClassData.fromJson(dynamic json):
  
  class_insert = CreateClassClassInsert.fromJson(json['class_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateClassData otherTyped = other as CreateClassData;
    return class_insert == otherTyped.class_insert;
    
  }
  @override
  int get hashCode => class_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['class_insert'] = class_insert.toJson();
    return json;
  }

  CreateClassData({
    required this.class_insert,
  });
}

@immutable
class CreateClassVariables {
  final String organizationId;
  final String branchId;
  final String academicYearId;
  final int grade;
  final String section;
  late final Optional<String>classTeacherId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateClassVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']) {
  
  
  
  
  
  
  
    classTeacherId = Optional.optional(nativeFromJson, nativeToJson);
    classTeacherId.value = json['classTeacherId'] == null ? null : nativeFromJson<String>(json['classTeacherId']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateClassVariables otherTyped = other as CreateClassVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    academicYearId == otherTyped.academicYearId && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    classTeacherId == otherTyped.classTeacherId;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, academicYearId.hashCode, grade.hashCode, section.hashCode, classTeacherId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    if(classTeacherId.state == OptionalState.set) {
      json['classTeacherId'] = classTeacherId.toJson();
    }
    return json;
  }

  CreateClassVariables({
    required this.organizationId,
    required this.branchId,
    required this.academicYearId,
    required this.grade,
    required this.section,
    required this.classTeacherId,
  });
}

