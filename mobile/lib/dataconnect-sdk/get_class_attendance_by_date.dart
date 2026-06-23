part of 'schoolerp.dart';

class GetClassAttendanceByDateVariablesBuilder {
  String classId;
  DateTime date;

  final FirebaseDataConnect _dataConnect;
  GetClassAttendanceByDateVariablesBuilder(this._dataConnect, {required  this.classId,required  this.date,});
  Deserializer<GetClassAttendanceByDateData> dataDeserializer = (dynamic json)  => GetClassAttendanceByDateData.fromJson(jsonDecode(json));
  Serializer<GetClassAttendanceByDateVariables> varsSerializer = (GetClassAttendanceByDateVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetClassAttendanceByDateData, GetClassAttendanceByDateVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetClassAttendanceByDateData, GetClassAttendanceByDateVariables> ref() {
    GetClassAttendanceByDateVariables vars= GetClassAttendanceByDateVariables(classId: classId,date: date,);
    return _dataConnect.query("GetClassAttendanceByDate", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetClassAttendanceByDateAttendance {
  final String id;
  final String studentId;
  final DateTime date;
  final String status;
  final GetClassAttendanceByDateAttendanceStudent student;
  GetClassAttendanceByDateAttendance.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  date = nativeFromJson<DateTime>(json['date']),
  status = nativeFromJson<String>(json['status']),
  student = GetClassAttendanceByDateAttendanceStudent.fromJson(json['student']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassAttendanceByDateAttendance otherTyped = other as GetClassAttendanceByDateAttendance;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    date == otherTyped.date && 
    status == otherTyped.status && 
    student == otherTyped.student;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, date.hashCode, status.hashCode, student.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['studentId'] = nativeToJson<String>(studentId);
    json['date'] = nativeToJson<DateTime>(date);
    json['status'] = nativeToJson<String>(status);
    json['student'] = student.toJson();
    return json;
  }

  GetClassAttendanceByDateAttendance({
    required this.id,
    required this.studentId,
    required this.date,
    required this.status,
    required this.student,
  });
}

@immutable
class GetClassAttendanceByDateAttendanceStudent {
  final String id;
  final String name;
  GetClassAttendanceByDateAttendanceStudent.fromJson(dynamic json):
  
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

    final GetClassAttendanceByDateAttendanceStudent otherTyped = other as GetClassAttendanceByDateAttendanceStudent;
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

  GetClassAttendanceByDateAttendanceStudent({
    required this.id,
    required this.name,
  });
}

@immutable
class GetClassAttendanceByDateData {
  final List<GetClassAttendanceByDateAttendance> attendance;
  GetClassAttendanceByDateData.fromJson(dynamic json):
  
  attendance = (json['attendance'] as List<dynamic>)
        .map((e) => GetClassAttendanceByDateAttendance.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassAttendanceByDateData otherTyped = other as GetClassAttendanceByDateData;
    return attendance == otherTyped.attendance;
    
  }
  @override
  int get hashCode => attendance.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['attendance'] = attendance.map((e) => e.toJson()).toList();
    return json;
  }

  GetClassAttendanceByDateData({
    required this.attendance,
  });
}

@immutable
class GetClassAttendanceByDateVariables {
  final String classId;
  final DateTime date;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetClassAttendanceByDateVariables.fromJson(Map<String, dynamic> json):
  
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

    final GetClassAttendanceByDateVariables otherTyped = other as GetClassAttendanceByDateVariables;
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

  GetClassAttendanceByDateVariables({
    required this.classId,
    required this.date,
  });
}

