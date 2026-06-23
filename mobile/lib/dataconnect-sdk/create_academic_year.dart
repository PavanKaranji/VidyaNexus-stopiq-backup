part of 'schoolerp.dart';

class CreateAcademicYearVariablesBuilder {
  String organizationId;
  String branchId;
  String name;
  DateTime startDate;
  DateTime endDate;
  bool isActive;

  final FirebaseDataConnect _dataConnect;
  CreateAcademicYearVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.name,required  this.startDate,required  this.endDate,required  this.isActive,});
  Deserializer<CreateAcademicYearData> dataDeserializer = (dynamic json)  => CreateAcademicYearData.fromJson(jsonDecode(json));
  Serializer<CreateAcademicYearVariables> varsSerializer = (CreateAcademicYearVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateAcademicYearData, CreateAcademicYearVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateAcademicYearData, CreateAcademicYearVariables> ref() {
    CreateAcademicYearVariables vars= CreateAcademicYearVariables(organizationId: organizationId,branchId: branchId,name: name,startDate: startDate,endDate: endDate,isActive: isActive,);
    return _dataConnect.mutation("CreateAcademicYear", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateAcademicYearAcademicYearInsert {
  final String id;
  CreateAcademicYearAcademicYearInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateAcademicYearAcademicYearInsert otherTyped = other as CreateAcademicYearAcademicYearInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateAcademicYearAcademicYearInsert({
    required this.id,
  });
}

@immutable
class CreateAcademicYearData {
  final CreateAcademicYearAcademicYearInsert academicYear_insert;
  CreateAcademicYearData.fromJson(dynamic json):
  
  academicYear_insert = CreateAcademicYearAcademicYearInsert.fromJson(json['academicYear_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateAcademicYearData otherTyped = other as CreateAcademicYearData;
    return academicYear_insert == otherTyped.academicYear_insert;
    
  }
  @override
  int get hashCode => academicYear_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['academicYear_insert'] = academicYear_insert.toJson();
    return json;
  }

  CreateAcademicYearData({
    required this.academicYear_insert,
  });
}

@immutable
class CreateAcademicYearVariables {
  final String organizationId;
  final String branchId;
  final String name;
  final DateTime startDate;
  final DateTime endDate;
  final bool isActive;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateAcademicYearVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  name = nativeFromJson<String>(json['name']),
  startDate = nativeFromJson<DateTime>(json['startDate']),
  endDate = nativeFromJson<DateTime>(json['endDate']),
  isActive = nativeFromJson<bool>(json['isActive']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateAcademicYearVariables otherTyped = other as CreateAcademicYearVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    name == otherTyped.name && 
    startDate == otherTyped.startDate && 
    endDate == otherTyped.endDate && 
    isActive == otherTyped.isActive;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, name.hashCode, startDate.hashCode, endDate.hashCode, isActive.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['name'] = nativeToJson<String>(name);
    json['startDate'] = nativeToJson<DateTime>(startDate);
    json['endDate'] = nativeToJson<DateTime>(endDate);
    json['isActive'] = nativeToJson<bool>(isActive);
    return json;
  }

  CreateAcademicYearVariables({
    required this.organizationId,
    required this.branchId,
    required this.name,
    required this.startDate,
    required this.endDate,
    required this.isActive,
  });
}

