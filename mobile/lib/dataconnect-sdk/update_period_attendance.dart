part of 'schoolerp.dart';

class UpdatePeriodAttendanceVariablesBuilder {
  String id;
  String status;
  Optional<String> _teacherId = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  UpdatePeriodAttendanceVariablesBuilder teacherId(String? t) {
   _teacherId.value = t;
   return this;
  }

  UpdatePeriodAttendanceVariablesBuilder(this._dataConnect, {required  this.id,required  this.status,});
  Deserializer<UpdatePeriodAttendanceData> dataDeserializer = (dynamic json)  => UpdatePeriodAttendanceData.fromJson(jsonDecode(json));
  Serializer<UpdatePeriodAttendanceVariables> varsSerializer = (UpdatePeriodAttendanceVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdatePeriodAttendanceData, UpdatePeriodAttendanceVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdatePeriodAttendanceData, UpdatePeriodAttendanceVariables> ref() {
    UpdatePeriodAttendanceVariables vars= UpdatePeriodAttendanceVariables(id: id,status: status,teacherId: _teacherId,);
    return _dataConnect.mutation("UpdatePeriodAttendance", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdatePeriodAttendancePeriodAttendanceUpdate {
  final String id;
  UpdatePeriodAttendancePeriodAttendanceUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdatePeriodAttendancePeriodAttendanceUpdate otherTyped = other as UpdatePeriodAttendancePeriodAttendanceUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdatePeriodAttendancePeriodAttendanceUpdate({
    required this.id,
  });
}

@immutable
class UpdatePeriodAttendanceData {
  final UpdatePeriodAttendancePeriodAttendanceUpdate? periodAttendance_update;
  UpdatePeriodAttendanceData.fromJson(dynamic json):
  
  periodAttendance_update = json['periodAttendance_update'] == null ? null : UpdatePeriodAttendancePeriodAttendanceUpdate.fromJson(json['periodAttendance_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdatePeriodAttendanceData otherTyped = other as UpdatePeriodAttendanceData;
    return periodAttendance_update == otherTyped.periodAttendance_update;
    
  }
  @override
  int get hashCode => periodAttendance_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (periodAttendance_update != null) {
      json['periodAttendance_update'] = periodAttendance_update!.toJson();
    }
    return json;
  }

  UpdatePeriodAttendanceData({
    this.periodAttendance_update,
  });
}

@immutable
class UpdatePeriodAttendanceVariables {
  final String id;
  final String status;
  late final Optional<String>teacherId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdatePeriodAttendanceVariables.fromJson(Map<String, dynamic> json):
  
  id = nativeFromJson<String>(json['id']),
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

    final UpdatePeriodAttendanceVariables otherTyped = other as UpdatePeriodAttendanceVariables;
    return id == otherTyped.id && 
    status == otherTyped.status && 
    teacherId == otherTyped.teacherId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, status.hashCode, teacherId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['status'] = nativeToJson<String>(status);
    if(teacherId.state == OptionalState.set) {
      json['teacherId'] = teacherId.toJson();
    }
    return json;
  }

  UpdatePeriodAttendanceVariables({
    required this.id,
    required this.status,
    required this.teacherId,
  });
}

