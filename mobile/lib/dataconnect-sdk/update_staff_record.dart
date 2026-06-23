part of 'schoolerp.dart';

class UpdateStaffRecordVariablesBuilder {
  String staffId;
  String designation;
  bool isClassTeacher;

  final FirebaseDataConnect _dataConnect;
  UpdateStaffRecordVariablesBuilder(this._dataConnect, {required  this.staffId,required  this.designation,required  this.isClassTeacher,});
  Deserializer<UpdateStaffRecordData> dataDeserializer = (dynamic json)  => UpdateStaffRecordData.fromJson(jsonDecode(json));
  Serializer<UpdateStaffRecordVariables> varsSerializer = (UpdateStaffRecordVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateStaffRecordData, UpdateStaffRecordVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateStaffRecordData, UpdateStaffRecordVariables> ref() {
    UpdateStaffRecordVariables vars= UpdateStaffRecordVariables(staffId: staffId,designation: designation,isClassTeacher: isClassTeacher,);
    return _dataConnect.mutation("UpdateStaffRecord", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateStaffRecordStaffMemberUpdate {
  final String id;
  UpdateStaffRecordStaffMemberUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateStaffRecordStaffMemberUpdate otherTyped = other as UpdateStaffRecordStaffMemberUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateStaffRecordStaffMemberUpdate({
    required this.id,
  });
}

@immutable
class UpdateStaffRecordData {
  final UpdateStaffRecordStaffMemberUpdate? staffMember_update;
  UpdateStaffRecordData.fromJson(dynamic json):
  
  staffMember_update = json['staffMember_update'] == null ? null : UpdateStaffRecordStaffMemberUpdate.fromJson(json['staffMember_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateStaffRecordData otherTyped = other as UpdateStaffRecordData;
    return staffMember_update == otherTyped.staffMember_update;
    
  }
  @override
  int get hashCode => staffMember_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (staffMember_update != null) {
      json['staffMember_update'] = staffMember_update!.toJson();
    }
    return json;
  }

  UpdateStaffRecordData({
    this.staffMember_update,
  });
}

@immutable
class UpdateStaffRecordVariables {
  final String staffId;
  final String designation;
  final bool isClassTeacher;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateStaffRecordVariables.fromJson(Map<String, dynamic> json):
  
  staffId = nativeFromJson<String>(json['staffId']),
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

    final UpdateStaffRecordVariables otherTyped = other as UpdateStaffRecordVariables;
    return staffId == otherTyped.staffId && 
    designation == otherTyped.designation && 
    isClassTeacher == otherTyped.isClassTeacher;
    
  }
  @override
  int get hashCode => Object.hashAll([staffId.hashCode, designation.hashCode, isClassTeacher.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['staffId'] = nativeToJson<String>(staffId);
    json['designation'] = nativeToJson<String>(designation);
    json['isClassTeacher'] = nativeToJson<bool>(isClassTeacher);
    return json;
  }

  UpdateStaffRecordVariables({
    required this.staffId,
    required this.designation,
    required this.isClassTeacher,
  });
}

