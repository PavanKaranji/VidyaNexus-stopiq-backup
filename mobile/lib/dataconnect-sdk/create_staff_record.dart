part of 'schoolerp.dart';

class CreateStaffRecordVariablesBuilder {
  String organizationId;
  String branchId;
  String userId;
  String designation;
  bool isClassTeacher;

  final FirebaseDataConnect _dataConnect;
  CreateStaffRecordVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.userId,required  this.designation,required  this.isClassTeacher,});
  Deserializer<CreateStaffRecordData> dataDeserializer = (dynamic json)  => CreateStaffRecordData.fromJson(jsonDecode(json));
  Serializer<CreateStaffRecordVariables> varsSerializer = (CreateStaffRecordVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateStaffRecordData, CreateStaffRecordVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateStaffRecordData, CreateStaffRecordVariables> ref() {
    CreateStaffRecordVariables vars= CreateStaffRecordVariables(organizationId: organizationId,branchId: branchId,userId: userId,designation: designation,isClassTeacher: isClassTeacher,);
    return _dataConnect.mutation("CreateStaffRecord", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateStaffRecordStaffMemberInsert {
  final String id;
  CreateStaffRecordStaffMemberInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateStaffRecordStaffMemberInsert otherTyped = other as CreateStaffRecordStaffMemberInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateStaffRecordStaffMemberInsert({
    required this.id,
  });
}

@immutable
class CreateStaffRecordData {
  final CreateStaffRecordStaffMemberInsert staffMember_insert;
  CreateStaffRecordData.fromJson(dynamic json):
  
  staffMember_insert = CreateStaffRecordStaffMemberInsert.fromJson(json['staffMember_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateStaffRecordData otherTyped = other as CreateStaffRecordData;
    return staffMember_insert == otherTyped.staffMember_insert;
    
  }
  @override
  int get hashCode => staffMember_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['staffMember_insert'] = staffMember_insert.toJson();
    return json;
  }

  CreateStaffRecordData({
    required this.staffMember_insert,
  });
}

@immutable
class CreateStaffRecordVariables {
  final String organizationId;
  final String branchId;
  final String userId;
  final String designation;
  final bool isClassTeacher;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateStaffRecordVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  userId = nativeFromJson<String>(json['userId']),
  designation = nativeFromJson<String>(json['designation']),
  isClassTeacher = nativeFromJson<bool>(json['isClassTeacher']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateStaffRecordVariables otherTyped = other as CreateStaffRecordVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    userId == otherTyped.userId && 
    designation == otherTyped.designation && 
    isClassTeacher == otherTyped.isClassTeacher;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, userId.hashCode, designation.hashCode, isClassTeacher.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['userId'] = nativeToJson<String>(userId);
    json['designation'] = nativeToJson<String>(designation);
    json['isClassTeacher'] = nativeToJson<bool>(isClassTeacher);
    return json;
  }

  CreateStaffRecordVariables({
    required this.organizationId,
    required this.branchId,
    required this.userId,
    required this.designation,
    required this.isClassTeacher,
  });
}

