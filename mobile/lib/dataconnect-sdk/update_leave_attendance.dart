part of 'schoolerp.dart';

class UpdateLeaveAttendanceVariablesBuilder {
  String id;

  final FirebaseDataConnect _dataConnect;
  UpdateLeaveAttendanceVariablesBuilder(this._dataConnect, {required  this.id,});
  Deserializer<UpdateLeaveAttendanceData> dataDeserializer = (dynamic json)  => UpdateLeaveAttendanceData.fromJson(jsonDecode(json));
  Serializer<UpdateLeaveAttendanceVariables> varsSerializer = (UpdateLeaveAttendanceVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateLeaveAttendanceData, UpdateLeaveAttendanceVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateLeaveAttendanceData, UpdateLeaveAttendanceVariables> ref() {
    UpdateLeaveAttendanceVariables vars= UpdateLeaveAttendanceVariables(id: id,);
    return _dataConnect.mutation("UpdateLeaveAttendance", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateLeaveAttendanceAttendanceRecordUpdate {
  final String id;
  UpdateLeaveAttendanceAttendanceRecordUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateLeaveAttendanceAttendanceRecordUpdate otherTyped = other as UpdateLeaveAttendanceAttendanceRecordUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateLeaveAttendanceAttendanceRecordUpdate({
    required this.id,
  });
}

@immutable
class UpdateLeaveAttendanceData {
  final UpdateLeaveAttendanceAttendanceRecordUpdate? attendanceRecord_update;
  UpdateLeaveAttendanceData.fromJson(dynamic json):
  
  attendanceRecord_update = json['attendanceRecord_update'] == null ? null : UpdateLeaveAttendanceAttendanceRecordUpdate.fromJson(json['attendanceRecord_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateLeaveAttendanceData otherTyped = other as UpdateLeaveAttendanceData;
    return attendanceRecord_update == otherTyped.attendanceRecord_update;
    
  }
  @override
  int get hashCode => attendanceRecord_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (attendanceRecord_update != null) {
      json['attendanceRecord_update'] = attendanceRecord_update!.toJson();
    }
    return json;
  }

  UpdateLeaveAttendanceData({
    this.attendanceRecord_update,
  });
}

@immutable
class UpdateLeaveAttendanceVariables {
  final String id;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateLeaveAttendanceVariables.fromJson(Map<String, dynamic> json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateLeaveAttendanceVariables otherTyped = other as UpdateLeaveAttendanceVariables;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateLeaveAttendanceVariables({
    required this.id,
  });
}

