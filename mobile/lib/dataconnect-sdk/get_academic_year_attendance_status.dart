part of 'schoolerp.dart';

class GetAcademicYearAttendanceStatusVariablesBuilder {
  String academicYearId;

  final FirebaseDataConnect _dataConnect;
  GetAcademicYearAttendanceStatusVariablesBuilder(this._dataConnect, {required  this.academicYearId,});
  Deserializer<GetAcademicYearAttendanceStatusData> dataDeserializer = (dynamic json)  => GetAcademicYearAttendanceStatusData.fromJson(jsonDecode(json));
  Serializer<GetAcademicYearAttendanceStatusVariables> varsSerializer = (GetAcademicYearAttendanceStatusVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetAcademicYearAttendanceStatusData, GetAcademicYearAttendanceStatusVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetAcademicYearAttendanceStatusData, GetAcademicYearAttendanceStatusVariables> ref() {
    GetAcademicYearAttendanceStatusVariables vars= GetAcademicYearAttendanceStatusVariables(academicYearId: academicYearId,);
    return _dataConnect.query("GetAcademicYearAttendanceStatus", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetAcademicYearAttendanceStatusAcademicYears {
  final String id;
  final String branchId;
  final String organizationId;
  final String? attendanceMode;
  GetAcademicYearAttendanceStatusAcademicYears.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  branchId = nativeFromJson<String>(json['branchId']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  attendanceMode = json['attendanceMode'] == null ? null : nativeFromJson<String>(json['attendanceMode']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetAcademicYearAttendanceStatusAcademicYears otherTyped = other as GetAcademicYearAttendanceStatusAcademicYears;
    return id == otherTyped.id && 
    branchId == otherTyped.branchId && 
    organizationId == otherTyped.organizationId && 
    attendanceMode == otherTyped.attendanceMode;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, branchId.hashCode, organizationId.hashCode, attendanceMode.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['branchId'] = nativeToJson<String>(branchId);
    json['organizationId'] = nativeToJson<String>(organizationId);
    if (attendanceMode != null) {
      json['attendanceMode'] = nativeToJson<String?>(attendanceMode);
    }
    return json;
  }

  GetAcademicYearAttendanceStatusAcademicYears({
    required this.id,
    required this.branchId,
    required this.organizationId,
    this.attendanceMode,
  });
}

@immutable
class GetAcademicYearAttendanceStatusAttendance {
  final String id;
  GetAcademicYearAttendanceStatusAttendance.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetAcademicYearAttendanceStatusAttendance otherTyped = other as GetAcademicYearAttendanceStatusAttendance;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  GetAcademicYearAttendanceStatusAttendance({
    required this.id,
  });
}

@immutable
class GetAcademicYearAttendanceStatusPeriodAttendanceRecords {
  final String id;
  GetAcademicYearAttendanceStatusPeriodAttendanceRecords.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetAcademicYearAttendanceStatusPeriodAttendanceRecords otherTyped = other as GetAcademicYearAttendanceStatusPeriodAttendanceRecords;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  GetAcademicYearAttendanceStatusPeriodAttendanceRecords({
    required this.id,
  });
}

@immutable
class GetAcademicYearAttendanceStatusData {
  final List<GetAcademicYearAttendanceStatusAcademicYears> academicYears;
  final List<GetAcademicYearAttendanceStatusAttendance> attendance;
  final List<GetAcademicYearAttendanceStatusPeriodAttendanceRecords> periodAttendanceRecords;
  GetAcademicYearAttendanceStatusData.fromJson(dynamic json):
  
  academicYears = (json['academicYears'] as List<dynamic>)
        .map((e) => GetAcademicYearAttendanceStatusAcademicYears.fromJson(e))
        .toList(),
  attendance = (json['attendance'] as List<dynamic>)
        .map((e) => GetAcademicYearAttendanceStatusAttendance.fromJson(e))
        .toList(),
  periodAttendanceRecords = (json['periodAttendanceRecords'] as List<dynamic>)
        .map((e) => GetAcademicYearAttendanceStatusPeriodAttendanceRecords.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetAcademicYearAttendanceStatusData otherTyped = other as GetAcademicYearAttendanceStatusData;
    return academicYears == otherTyped.academicYears && 
    attendance == otherTyped.attendance && 
    periodAttendanceRecords == otherTyped.periodAttendanceRecords;
    
  }
  @override
  int get hashCode => Object.hashAll([academicYears.hashCode, attendance.hashCode, periodAttendanceRecords.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['academicYears'] = academicYears.map((e) => e.toJson()).toList();
    json['attendance'] = attendance.map((e) => e.toJson()).toList();
    json['periodAttendanceRecords'] = periodAttendanceRecords.map((e) => e.toJson()).toList();
    return json;
  }

  GetAcademicYearAttendanceStatusData({
    required this.academicYears,
    required this.attendance,
    required this.periodAttendanceRecords,
  });
}

@immutable
class GetAcademicYearAttendanceStatusVariables {
  final String academicYearId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetAcademicYearAttendanceStatusVariables.fromJson(Map<String, dynamic> json):
  
  academicYearId = nativeFromJson<String>(json['academicYearId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetAcademicYearAttendanceStatusVariables otherTyped = other as GetAcademicYearAttendanceStatusVariables;
    return academicYearId == otherTyped.academicYearId;
    
  }
  @override
  int get hashCode => academicYearId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    return json;
  }

  GetAcademicYearAttendanceStatusVariables({
    required this.academicYearId,
  });
}

