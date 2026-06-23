part of 'schoolerp.dart';

class RecordPeriodAttendanceVariablesBuilder {
  String organizationId;
  String branchId;
  String studentId;
  String classId;
  DateTime date;
  int periodNumber;
  String status;
  Optional<String> _teacherId = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  RecordPeriodAttendanceVariablesBuilder teacherId(String? t) {
   _teacherId.value = t;
   return this;
  }

  RecordPeriodAttendanceVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.studentId,required  this.classId,required  this.date,required  this.periodNumber,required  this.status,});
  Deserializer<RecordPeriodAttendanceData> dataDeserializer = (dynamic json)  => RecordPeriodAttendanceData.fromJson(jsonDecode(json));
  Serializer<RecordPeriodAttendanceVariables> varsSerializer = (RecordPeriodAttendanceVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<RecordPeriodAttendanceData, RecordPeriodAttendanceVariables>> execute() {
    return ref().execute();
  }

  MutationRef<RecordPeriodAttendanceData, RecordPeriodAttendanceVariables> ref() {
    RecordPeriodAttendanceVariables vars= RecordPeriodAttendanceVariables(organizationId: organizationId,branchId: branchId,studentId: studentId,classId: classId,date: date,periodNumber: periodNumber,status: status,teacherId: _teacherId,);
    return _dataConnect.mutation("RecordPeriodAttendance", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class RecordPeriodAttendancePeriodAttendanceInsert {
  final String id;
  RecordPeriodAttendancePeriodAttendanceInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordPeriodAttendancePeriodAttendanceInsert otherTyped = other as RecordPeriodAttendancePeriodAttendanceInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  RecordPeriodAttendancePeriodAttendanceInsert({
    required this.id,
  });
}

@immutable
class RecordPeriodAttendanceData {
  final RecordPeriodAttendancePeriodAttendanceInsert periodAttendance_insert;
  RecordPeriodAttendanceData.fromJson(dynamic json):
  
  periodAttendance_insert = RecordPeriodAttendancePeriodAttendanceInsert.fromJson(json['periodAttendance_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordPeriodAttendanceData otherTyped = other as RecordPeriodAttendanceData;
    return periodAttendance_insert == otherTyped.periodAttendance_insert;
    
  }
  @override
  int get hashCode => periodAttendance_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['periodAttendance_insert'] = periodAttendance_insert.toJson();
    return json;
  }

  RecordPeriodAttendanceData({
    required this.periodAttendance_insert,
  });
}

@immutable
class RecordPeriodAttendanceVariables {
  final String organizationId;
  final String branchId;
  final String studentId;
  final String classId;
  final DateTime date;
  final int periodNumber;
  final String status;
  late final Optional<String>teacherId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  RecordPeriodAttendanceVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  studentId = nativeFromJson<String>(json['studentId']),
  classId = nativeFromJson<String>(json['classId']),
  date = nativeFromJson<DateTime>(json['date']),
  periodNumber = nativeFromJson<int>(json['periodNumber']),
  status = nativeFromJson<String>(json['status']) {
  
  
  
  
  
  
  
  
  
    teacherId = Optional.optional(nativeFromJson, nativeToJson);
    teacherId.value = json['teacherId'] == null ? null : nativeFromJson<String>(json['teacherId']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordPeriodAttendanceVariables otherTyped = other as RecordPeriodAttendanceVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    studentId == otherTyped.studentId && 
    classId == otherTyped.classId && 
    date == otherTyped.date && 
    periodNumber == otherTyped.periodNumber && 
    status == otherTyped.status && 
    teacherId == otherTyped.teacherId;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, studentId.hashCode, classId.hashCode, date.hashCode, periodNumber.hashCode, status.hashCode, teacherId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['studentId'] = nativeToJson<String>(studentId);
    json['classId'] = nativeToJson<String>(classId);
    json['date'] = nativeToJson<DateTime>(date);
    json['periodNumber'] = nativeToJson<int>(periodNumber);
    json['status'] = nativeToJson<String>(status);
    if(teacherId.state == OptionalState.set) {
      json['teacherId'] = teacherId.toJson();
    }
    return json;
  }

  RecordPeriodAttendanceVariables({
    required this.organizationId,
    required this.branchId,
    required this.studentId,
    required this.classId,
    required this.date,
    required this.periodNumber,
    required this.status,
    required this.teacherId,
  });
}

