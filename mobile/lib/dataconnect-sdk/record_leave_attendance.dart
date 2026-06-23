part of 'schoolerp.dart';

class RecordLeaveAttendanceVariablesBuilder {
  String studentId;
  String classId;
  DateTime date;

  final FirebaseDataConnect _dataConnect;
  RecordLeaveAttendanceVariablesBuilder(this._dataConnect, {required  this.studentId,required  this.classId,required  this.date,});
  Deserializer<RecordLeaveAttendanceData> dataDeserializer = (dynamic json)  => RecordLeaveAttendanceData.fromJson(jsonDecode(json));
  Serializer<RecordLeaveAttendanceVariables> varsSerializer = (RecordLeaveAttendanceVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<RecordLeaveAttendanceData, RecordLeaveAttendanceVariables>> execute() {
    return ref().execute();
  }

  MutationRef<RecordLeaveAttendanceData, RecordLeaveAttendanceVariables> ref() {
    RecordLeaveAttendanceVariables vars= RecordLeaveAttendanceVariables(studentId: studentId,classId: classId,date: date,);
    return _dataConnect.mutation("RecordLeaveAttendance", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class RecordLeaveAttendanceAttendanceRecordInsert {
  final String id;
  RecordLeaveAttendanceAttendanceRecordInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordLeaveAttendanceAttendanceRecordInsert otherTyped = other as RecordLeaveAttendanceAttendanceRecordInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  RecordLeaveAttendanceAttendanceRecordInsert({
    required this.id,
  });
}

@immutable
class RecordLeaveAttendanceData {
  final RecordLeaveAttendanceAttendanceRecordInsert attendanceRecord_insert;
  RecordLeaveAttendanceData.fromJson(dynamic json):
  
  attendanceRecord_insert = RecordLeaveAttendanceAttendanceRecordInsert.fromJson(json['attendanceRecord_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordLeaveAttendanceData otherTyped = other as RecordLeaveAttendanceData;
    return attendanceRecord_insert == otherTyped.attendanceRecord_insert;
    
  }
  @override
  int get hashCode => attendanceRecord_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['attendanceRecord_insert'] = attendanceRecord_insert.toJson();
    return json;
  }

  RecordLeaveAttendanceData({
    required this.attendanceRecord_insert,
  });
}

@immutable
class RecordLeaveAttendanceVariables {
  final String studentId;
  final String classId;
  final DateTime date;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  RecordLeaveAttendanceVariables.fromJson(Map<String, dynamic> json):
  
  studentId = nativeFromJson<String>(json['studentId']),
  classId = nativeFromJson<String>(json['classId']),
  date = nativeFromJson<DateTime>(json['date']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordLeaveAttendanceVariables otherTyped = other as RecordLeaveAttendanceVariables;
    return studentId == otherTyped.studentId && 
    classId == otherTyped.classId && 
    date == otherTyped.date;
    
  }
  @override
  int get hashCode => Object.hashAll([studentId.hashCode, classId.hashCode, date.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['studentId'] = nativeToJson<String>(studentId);
    json['classId'] = nativeToJson<String>(classId);
    json['date'] = nativeToJson<DateTime>(date);
    return json;
  }

  RecordLeaveAttendanceVariables({
    required this.studentId,
    required this.classId,
    required this.date,
  });
}

