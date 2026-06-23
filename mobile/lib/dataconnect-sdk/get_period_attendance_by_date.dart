part of 'schoolerp.dart';

class GetPeriodAttendanceByDateVariablesBuilder {
  String classId;
  DateTime date;

  final FirebaseDataConnect _dataConnect;
  GetPeriodAttendanceByDateVariablesBuilder(this._dataConnect, {required  this.classId,required  this.date,});
  Deserializer<GetPeriodAttendanceByDateData> dataDeserializer = (dynamic json)  => GetPeriodAttendanceByDateData.fromJson(jsonDecode(json));
  Serializer<GetPeriodAttendanceByDateVariables> varsSerializer = (GetPeriodAttendanceByDateVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetPeriodAttendanceByDateData, GetPeriodAttendanceByDateVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetPeriodAttendanceByDateData, GetPeriodAttendanceByDateVariables> ref() {
    GetPeriodAttendanceByDateVariables vars= GetPeriodAttendanceByDateVariables(classId: classId,date: date,);
    return _dataConnect.query("GetPeriodAttendanceByDate", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetPeriodAttendanceByDatePeriodAttendanceRecords {
  final String id;
  final String studentId;
  final String classId;
  final DateTime date;
  final int periodNumber;
  final String status;
  final String? teacherId;
  final GetPeriodAttendanceByDatePeriodAttendanceRecordsStudent student;
  final GetPeriodAttendanceByDatePeriodAttendanceRecordsTeacher? teacher;
  GetPeriodAttendanceByDatePeriodAttendanceRecords.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  classId = nativeFromJson<String>(json['classId']),
  date = nativeFromJson<DateTime>(json['date']),
  periodNumber = nativeFromJson<int>(json['periodNumber']),
  status = nativeFromJson<String>(json['status']),
  teacherId = json['teacherId'] == null ? null : nativeFromJson<String>(json['teacherId']),
  student = GetPeriodAttendanceByDatePeriodAttendanceRecordsStudent.fromJson(json['student']),
  teacher = json['teacher'] == null ? null : GetPeriodAttendanceByDatePeriodAttendanceRecordsTeacher.fromJson(json['teacher']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPeriodAttendanceByDatePeriodAttendanceRecords otherTyped = other as GetPeriodAttendanceByDatePeriodAttendanceRecords;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    classId == otherTyped.classId && 
    date == otherTyped.date && 
    periodNumber == otherTyped.periodNumber && 
    status == otherTyped.status && 
    teacherId == otherTyped.teacherId && 
    student == otherTyped.student && 
    teacher == otherTyped.teacher;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, classId.hashCode, date.hashCode, periodNumber.hashCode, status.hashCode, teacherId.hashCode, student.hashCode, teacher.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['studentId'] = nativeToJson<String>(studentId);
    json['classId'] = nativeToJson<String>(classId);
    json['date'] = nativeToJson<DateTime>(date);
    json['periodNumber'] = nativeToJson<int>(periodNumber);
    json['status'] = nativeToJson<String>(status);
    if (teacherId != null) {
      json['teacherId'] = nativeToJson<String?>(teacherId);
    }
    json['student'] = student.toJson();
    if (teacher != null) {
      json['teacher'] = teacher!.toJson();
    }
    return json;
  }

  GetPeriodAttendanceByDatePeriodAttendanceRecords({
    required this.id,
    required this.studentId,
    required this.classId,
    required this.date,
    required this.periodNumber,
    required this.status,
    this.teacherId,
    required this.student,
    this.teacher,
  });
}

@immutable
class GetPeriodAttendanceByDatePeriodAttendanceRecordsStudent {
  final String id;
  final String name;
  GetPeriodAttendanceByDatePeriodAttendanceRecordsStudent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPeriodAttendanceByDatePeriodAttendanceRecordsStudent otherTyped = other as GetPeriodAttendanceByDatePeriodAttendanceRecordsStudent;
    return id == otherTyped.id && 
    name == otherTyped.name;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    return json;
  }

  GetPeriodAttendanceByDatePeriodAttendanceRecordsStudent({
    required this.id,
    required this.name,
  });
}

@immutable
class GetPeriodAttendanceByDatePeriodAttendanceRecordsTeacher {
  final String id;
  final String name;
  GetPeriodAttendanceByDatePeriodAttendanceRecordsTeacher.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPeriodAttendanceByDatePeriodAttendanceRecordsTeacher otherTyped = other as GetPeriodAttendanceByDatePeriodAttendanceRecordsTeacher;
    return id == otherTyped.id && 
    name == otherTyped.name;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    return json;
  }

  GetPeriodAttendanceByDatePeriodAttendanceRecordsTeacher({
    required this.id,
    required this.name,
  });
}

@immutable
class GetPeriodAttendanceByDateData {
  final List<GetPeriodAttendanceByDatePeriodAttendanceRecords> periodAttendanceRecords;
  GetPeriodAttendanceByDateData.fromJson(dynamic json):
  
  periodAttendanceRecords = (json['periodAttendanceRecords'] as List<dynamic>)
        .map((e) => GetPeriodAttendanceByDatePeriodAttendanceRecords.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetPeriodAttendanceByDateData otherTyped = other as GetPeriodAttendanceByDateData;
    return periodAttendanceRecords == otherTyped.periodAttendanceRecords;
    
  }
  @override
  int get hashCode => periodAttendanceRecords.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['periodAttendanceRecords'] = periodAttendanceRecords.map((e) => e.toJson()).toList();
    return json;
  }

  GetPeriodAttendanceByDateData({
    required this.periodAttendanceRecords,
  });
}

@immutable
class GetPeriodAttendanceByDateVariables {
  final String classId;
  final DateTime date;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetPeriodAttendanceByDateVariables.fromJson(Map<String, dynamic> json):
  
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

    final GetPeriodAttendanceByDateVariables otherTyped = other as GetPeriodAttendanceByDateVariables;
    return classId == otherTyped.classId && 
    date == otherTyped.date;
    
  }
  @override
  int get hashCode => Object.hashAll([classId.hashCode, date.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['classId'] = nativeToJson<String>(classId);
    json['date'] = nativeToJson<DateTime>(date);
    return json;
  }

  GetPeriodAttendanceByDateVariables({
    required this.classId,
    required this.date,
  });
}

