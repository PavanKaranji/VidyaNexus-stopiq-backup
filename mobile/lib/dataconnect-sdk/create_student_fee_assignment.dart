part of 'schoolerp.dart';

class CreateStudentFeeAssignmentVariablesBuilder {
  String studentId;
  String feeStructureId;
  double totalAmount;
  DateTime assignedDate;

  final FirebaseDataConnect _dataConnect;
  CreateStudentFeeAssignmentVariablesBuilder(this._dataConnect, {required  this.studentId,required  this.feeStructureId,required  this.totalAmount,required  this.assignedDate,});
  Deserializer<CreateStudentFeeAssignmentData> dataDeserializer = (dynamic json)  => CreateStudentFeeAssignmentData.fromJson(jsonDecode(json));
  Serializer<CreateStudentFeeAssignmentVariables> varsSerializer = (CreateStudentFeeAssignmentVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateStudentFeeAssignmentData, CreateStudentFeeAssignmentVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateStudentFeeAssignmentData, CreateStudentFeeAssignmentVariables> ref() {
    CreateStudentFeeAssignmentVariables vars= CreateStudentFeeAssignmentVariables(studentId: studentId,feeStructureId: feeStructureId,totalAmount: totalAmount,assignedDate: assignedDate,);
    return _dataConnect.mutation("CreateStudentFeeAssignment", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateStudentFeeAssignmentStudentFeeAssignmentInsert {
  final String id;
  CreateStudentFeeAssignmentStudentFeeAssignmentInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateStudentFeeAssignmentStudentFeeAssignmentInsert otherTyped = other as CreateStudentFeeAssignmentStudentFeeAssignmentInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateStudentFeeAssignmentStudentFeeAssignmentInsert({
    required this.id,
  });
}

@immutable
class CreateStudentFeeAssignmentData {
  final CreateStudentFeeAssignmentStudentFeeAssignmentInsert studentFeeAssignment_insert;
  CreateStudentFeeAssignmentData.fromJson(dynamic json):
  
  studentFeeAssignment_insert = CreateStudentFeeAssignmentStudentFeeAssignmentInsert.fromJson(json['studentFeeAssignment_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateStudentFeeAssignmentData otherTyped = other as CreateStudentFeeAssignmentData;
    return studentFeeAssignment_insert == otherTyped.studentFeeAssignment_insert;
    
  }
  @override
  int get hashCode => studentFeeAssignment_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['studentFeeAssignment_insert'] = studentFeeAssignment_insert.toJson();
    return json;
  }

  CreateStudentFeeAssignmentData({
    required this.studentFeeAssignment_insert,
  });
}

@immutable
class CreateStudentFeeAssignmentVariables {
  final String studentId;
  final String feeStructureId;
  final double totalAmount;
  final DateTime assignedDate;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateStudentFeeAssignmentVariables.fromJson(Map<String, dynamic> json):
  
  studentId = nativeFromJson<String>(json['studentId']),
  feeStructureId = nativeFromJson<String>(json['feeStructureId']),
  totalAmount = nativeFromJson<double>(json['totalAmount']),
  assignedDate = nativeFromJson<DateTime>(json['assignedDate']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateStudentFeeAssignmentVariables otherTyped = other as CreateStudentFeeAssignmentVariables;
    return studentId == otherTyped.studentId && 
    feeStructureId == otherTyped.feeStructureId && 
    totalAmount == otherTyped.totalAmount && 
    assignedDate == otherTyped.assignedDate;
    
  }
  @override
  int get hashCode => Object.hashAll([studentId.hashCode, feeStructureId.hashCode, totalAmount.hashCode, assignedDate.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['studentId'] = nativeToJson<String>(studentId);
    json['feeStructureId'] = nativeToJson<String>(feeStructureId);
    json['totalAmount'] = nativeToJson<double>(totalAmount);
    json['assignedDate'] = nativeToJson<DateTime>(assignedDate);
    return json;
  }

  CreateStudentFeeAssignmentVariables({
    required this.studentId,
    required this.feeStructureId,
    required this.totalAmount,
    required this.assignedDate,
  });
}

