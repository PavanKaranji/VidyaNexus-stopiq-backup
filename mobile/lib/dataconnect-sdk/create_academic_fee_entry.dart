part of 'schoolerp.dart';

class CreateAcademicFeeEntryVariablesBuilder {
  String organizationId;
  String branchId;
  String academicYearId;
  String studentId;
  Optional<String> _classId = Optional.optional(nativeFromJson, nativeToJson);
  String name;
  double amount;
  DateTime dueDate;
  String createdBy;

  final FirebaseDataConnect _dataConnect;  CreateAcademicFeeEntryVariablesBuilder classId(String? t) {
   _classId.value = t;
   return this;
  }

  CreateAcademicFeeEntryVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.academicYearId,required  this.studentId,required  this.name,required  this.amount,required  this.dueDate,required  this.createdBy,});
  Deserializer<CreateAcademicFeeEntryData> dataDeserializer = (dynamic json)  => CreateAcademicFeeEntryData.fromJson(jsonDecode(json));
  Serializer<CreateAcademicFeeEntryVariables> varsSerializer = (CreateAcademicFeeEntryVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateAcademicFeeEntryData, CreateAcademicFeeEntryVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateAcademicFeeEntryData, CreateAcademicFeeEntryVariables> ref() {
    CreateAcademicFeeEntryVariables vars= CreateAcademicFeeEntryVariables(organizationId: organizationId,branchId: branchId,academicYearId: academicYearId,studentId: studentId,classId: _classId,name: name,amount: amount,dueDate: dueDate,createdBy: createdBy,);
    return _dataConnect.mutation("CreateAcademicFeeEntry", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateAcademicFeeEntryAcademicFeeEntryInsert {
  final String id;
  CreateAcademicFeeEntryAcademicFeeEntryInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateAcademicFeeEntryAcademicFeeEntryInsert otherTyped = other as CreateAcademicFeeEntryAcademicFeeEntryInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateAcademicFeeEntryAcademicFeeEntryInsert({
    required this.id,
  });
}

@immutable
class CreateAcademicFeeEntryData {
  final CreateAcademicFeeEntryAcademicFeeEntryInsert academicFeeEntry_insert;
  CreateAcademicFeeEntryData.fromJson(dynamic json):
  
  academicFeeEntry_insert = CreateAcademicFeeEntryAcademicFeeEntryInsert.fromJson(json['academicFeeEntry_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateAcademicFeeEntryData otherTyped = other as CreateAcademicFeeEntryData;
    return academicFeeEntry_insert == otherTyped.academicFeeEntry_insert;
    
  }
  @override
  int get hashCode => academicFeeEntry_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['academicFeeEntry_insert'] = academicFeeEntry_insert.toJson();
    return json;
  }

  CreateAcademicFeeEntryData({
    required this.academicFeeEntry_insert,
  });
}

@immutable
class CreateAcademicFeeEntryVariables {
  final String organizationId;
  final String branchId;
  final String academicYearId;
  final String studentId;
  late final Optional<String>classId;
  final String name;
  final double amount;
  final DateTime dueDate;
  final String createdBy;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateAcademicFeeEntryVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  studentId = nativeFromJson<String>(json['studentId']),
  name = nativeFromJson<String>(json['name']),
  amount = nativeFromJson<double>(json['amount']),
  dueDate = nativeFromJson<DateTime>(json['dueDate']),
  createdBy = nativeFromJson<String>(json['createdBy']) {
  
  
  
  
  
  
    classId = Optional.optional(nativeFromJson, nativeToJson);
    classId.value = json['classId'] == null ? null : nativeFromJson<String>(json['classId']);
  
  
  
  
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateAcademicFeeEntryVariables otherTyped = other as CreateAcademicFeeEntryVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    academicYearId == otherTyped.academicYearId && 
    studentId == otherTyped.studentId && 
    classId == otherTyped.classId && 
    name == otherTyped.name && 
    amount == otherTyped.amount && 
    dueDate == otherTyped.dueDate && 
    createdBy == otherTyped.createdBy;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, academicYearId.hashCode, studentId.hashCode, classId.hashCode, name.hashCode, amount.hashCode, dueDate.hashCode, createdBy.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    json['studentId'] = nativeToJson<String>(studentId);
    if(classId.state == OptionalState.set) {
      json['classId'] = classId.toJson();
    }
    json['name'] = nativeToJson<String>(name);
    json['amount'] = nativeToJson<double>(amount);
    json['dueDate'] = nativeToJson<DateTime>(dueDate);
    json['createdBy'] = nativeToJson<String>(createdBy);
    return json;
  }

  CreateAcademicFeeEntryVariables({
    required this.organizationId,
    required this.branchId,
    required this.academicYearId,
    required this.studentId,
    required this.classId,
    required this.name,
    required this.amount,
    required this.dueDate,
    required this.createdBy,
  });
}

