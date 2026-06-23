part of 'schoolerp.dart';

class RecordAttendanceVariablesBuilder {
  String studentId;
  String classId;
  DateTime date;
  String status;

  final FirebaseDataConnect _dataConnect;
  RecordAttendanceVariablesBuilder(this._dataConnect, {required  this.studentId,required  this.classId,required  this.date,required  this.status,});
  Deserializer<RecordAttendanceData> dataDeserializer = (dynamic json)  => RecordAttendanceData.fromJson(jsonDecode(json));
  Serializer<RecordAttendanceVariables> varsSerializer = (RecordAttendanceVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<RecordAttendanceData, RecordAttendanceVariables>> execute() {
    return ref().execute();
  }

  MutationRef<RecordAttendanceData, RecordAttendanceVariables> ref() {
    RecordAttendanceVariables vars= RecordAttendanceVariables(studentId: studentId,classId: classId,date: date,status: status,);
    return _dataConnect.mutation("RecordAttendance", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class RecordAttendanceAttendanceRecordInsert {
  final String id;
  RecordAttendanceAttendanceRecordInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordAttendanceAttendanceRecordInsert otherTyped = other as RecordAttendanceAttendanceRecordInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  RecordAttendanceAttendanceRecordInsert({
    required this.id,
  });
}

@immutable
class RecordAttendanceData {
  final RecordAttendanceAttendanceRecordInsert attendanceRecord_insert;
  RecordAttendanceData.fromJson(dynamic json):
  
  attendanceRecord_insert = RecordAttendanceAttendanceRecordInsert.fromJson(json['attendanceRecord_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordAttendanceData otherTyped = other as RecordAttendanceData;
    return attendanceRecord_insert == otherTyped.attendanceRecord_insert;
    
  }
  @override
  int get hashCode => attendanceRecord_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['attendanceRecord_insert'] = attendanceRecord_insert.toJson();
    return json;
  }

  RecordAttendanceData({
    required this.attendanceRecord_insert,
  });
}

@immutable
class RecordAttendanceVariables {
  final String studentId;
  final String classId;
  final DateTime date;
  final String status;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  RecordAttendanceVariables.fromJson(Map<String, dynamic> json):
  
  studentId = nativeFromJson<String>(json['studentId']),
  classId = nativeFromJson<String>(json['classId']),
  date = nativeFromJson<DateTime>(json['date']),
  status = nativeFromJson<String>(json['status']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final RecordAttendanceVariables otherTyped = other as RecordAttendanceVariables;
    return studentId == otherTyped.studentId && 
    classId == otherTyped.classId && 
    date == otherTyped.date && 
    status == otherTyped.status;
    
  }
  @override
  int get hashCode => Object.hashAll([studentId.hashCode, classId.hashCode, date.hashCode, status.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['studentId'] = nativeToJson<String>(studentId);
    json['classId'] = nativeToJson<String>(classId);
    json['date'] = nativeToJson<DateTime>(date);
    json['status'] = nativeToJson<String>(status);
    return json;
  }

  RecordAttendanceVariables({
    required this.studentId,
    required this.classId,
    required this.date,
    required this.status,
  });
}

