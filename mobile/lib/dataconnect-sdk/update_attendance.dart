part of 'schoolerp.dart';

class UpdateAttendanceVariablesBuilder {
  String id;
  String status;

  final FirebaseDataConnect _dataConnect;
  UpdateAttendanceVariablesBuilder(this._dataConnect, {required  this.id,required  this.status,});
  Deserializer<UpdateAttendanceData> dataDeserializer = (dynamic json)  => UpdateAttendanceData.fromJson(jsonDecode(json));
  Serializer<UpdateAttendanceVariables> varsSerializer = (UpdateAttendanceVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateAttendanceData, UpdateAttendanceVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateAttendanceData, UpdateAttendanceVariables> ref() {
    UpdateAttendanceVariables vars= UpdateAttendanceVariables(id: id,status: status,);
    return _dataConnect.mutation("UpdateAttendance", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateAttendanceAttendanceRecordUpdate {
  final String id;
  UpdateAttendanceAttendanceRecordUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateAttendanceAttendanceRecordUpdate otherTyped = other as UpdateAttendanceAttendanceRecordUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateAttendanceAttendanceRecordUpdate({
    required this.id,
  });
}

@immutable
class UpdateAttendanceData {
  final UpdateAttendanceAttendanceRecordUpdate? attendanceRecord_update;
  UpdateAttendanceData.fromJson(dynamic json):
  
  attendanceRecord_update = json['attendanceRecord_update'] == null ? null : UpdateAttendanceAttendanceRecordUpdate.fromJson(json['attendanceRecord_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateAttendanceData otherTyped = other as UpdateAttendanceData;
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

  UpdateAttendanceData({
    this.attendanceRecord_update,
  });
}

@immutable
class UpdateAttendanceVariables {
  final String id;
  final String status;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateAttendanceVariables.fromJson(Map<String, dynamic> json):
  
  id = nativeFromJson<String>(json['id']),
  status = nativeFromJson<String>(json['status']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateAttendanceVariables otherTyped = other as UpdateAttendanceVariables;
    return id == otherTyped.id && 
    status == otherTyped.status;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, status.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['status'] = nativeToJson<String>(status);
    return json;
  }

  UpdateAttendanceVariables({
    required this.id,
    required this.status,
  });
}

