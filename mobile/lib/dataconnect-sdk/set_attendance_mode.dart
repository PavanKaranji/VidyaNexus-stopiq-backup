part of 'schoolerp.dart';

class SetAttendanceModeVariablesBuilder {
  String academicYearId;
  String attendanceMode;

  final FirebaseDataConnect _dataConnect;
  SetAttendanceModeVariablesBuilder(this._dataConnect, {required  this.academicYearId,required  this.attendanceMode,});
  Deserializer<SetAttendanceModeData> dataDeserializer = (dynamic json)  => SetAttendanceModeData.fromJson(jsonDecode(json));
  Serializer<SetAttendanceModeVariables> varsSerializer = (SetAttendanceModeVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<SetAttendanceModeData, SetAttendanceModeVariables>> execute() {
    return ref().execute();
  }

  MutationRef<SetAttendanceModeData, SetAttendanceModeVariables> ref() {
    SetAttendanceModeVariables vars= SetAttendanceModeVariables(academicYearId: academicYearId,attendanceMode: attendanceMode,);
    return _dataConnect.mutation("SetAttendanceMode", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class SetAttendanceModeAcademicYearUpdate {
  final String id;
  SetAttendanceModeAcademicYearUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final SetAttendanceModeAcademicYearUpdate otherTyped = other as SetAttendanceModeAcademicYearUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  SetAttendanceModeAcademicYearUpdate({
    required this.id,
  });
}

@immutable
class SetAttendanceModeData {
  final SetAttendanceModeAcademicYearUpdate? academicYear_update;
  SetAttendanceModeData.fromJson(dynamic json):
  
  academicYear_update = json['academicYear_update'] == null ? null : SetAttendanceModeAcademicYearUpdate.fromJson(json['academicYear_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final SetAttendanceModeData otherTyped = other as SetAttendanceModeData;
    return academicYear_update == otherTyped.academicYear_update;
    
  }
  @override
  int get hashCode => academicYear_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (academicYear_update != null) {
      json['academicYear_update'] = academicYear_update!.toJson();
    }
    return json;
  }

  SetAttendanceModeData({
    this.academicYear_update,
  });
}

@immutable
class SetAttendanceModeVariables {
  final String academicYearId;
  final String attendanceMode;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  SetAttendanceModeVariables.fromJson(Map<String, dynamic> json):
  
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  attendanceMode = nativeFromJson<String>(json['attendanceMode']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final SetAttendanceModeVariables otherTyped = other as SetAttendanceModeVariables;
    return academicYearId == otherTyped.academicYearId && 
    attendanceMode == otherTyped.attendanceMode;
    
  }
  @override
  int get hashCode => Object.hashAll([academicYearId.hashCode, attendanceMode.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    json['attendanceMode'] = nativeToJson<String>(attendanceMode);
    return json;
  }

  SetAttendanceModeVariables({
    required this.academicYearId,
    required this.attendanceMode,
  });
}

