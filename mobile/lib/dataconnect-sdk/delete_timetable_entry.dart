part of 'schoolerp.dart';

class DeleteTimetableEntryVariablesBuilder {
  String timetableEntryId;

  final FirebaseDataConnect _dataConnect;
  DeleteTimetableEntryVariablesBuilder(this._dataConnect, {required  this.timetableEntryId,});
  Deserializer<DeleteTimetableEntryData> dataDeserializer = (dynamic json)  => DeleteTimetableEntryData.fromJson(jsonDecode(json));
  Serializer<DeleteTimetableEntryVariables> varsSerializer = (DeleteTimetableEntryVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<DeleteTimetableEntryData, DeleteTimetableEntryVariables>> execute() {
    return ref().execute();
  }

  MutationRef<DeleteTimetableEntryData, DeleteTimetableEntryVariables> ref() {
    DeleteTimetableEntryVariables vars= DeleteTimetableEntryVariables(timetableEntryId: timetableEntryId,);
    return _dataConnect.mutation("DeleteTimetableEntry", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class DeleteTimetableEntryTimetableEntryDelete {
  final String id;
  DeleteTimetableEntryTimetableEntryDelete.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteTimetableEntryTimetableEntryDelete otherTyped = other as DeleteTimetableEntryTimetableEntryDelete;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  DeleteTimetableEntryTimetableEntryDelete({
    required this.id,
  });
}

@immutable
class DeleteTimetableEntryData {
  final DeleteTimetableEntryTimetableEntryDelete? timetableEntry_delete;
  DeleteTimetableEntryData.fromJson(dynamic json):
  
  timetableEntry_delete = json['timetableEntry_delete'] == null ? null : DeleteTimetableEntryTimetableEntryDelete.fromJson(json['timetableEntry_delete']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteTimetableEntryData otherTyped = other as DeleteTimetableEntryData;
    return timetableEntry_delete == otherTyped.timetableEntry_delete;
    
  }
  @override
  int get hashCode => timetableEntry_delete.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (timetableEntry_delete != null) {
      json['timetableEntry_delete'] = timetableEntry_delete!.toJson();
    }
    return json;
  }

  DeleteTimetableEntryData({
    this.timetableEntry_delete,
  });
}

@immutable
class DeleteTimetableEntryVariables {
  final String timetableEntryId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  DeleteTimetableEntryVariables.fromJson(Map<String, dynamic> json):
  
  timetableEntryId = nativeFromJson<String>(json['timetableEntryId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteTimetableEntryVariables otherTyped = other as DeleteTimetableEntryVariables;
    return timetableEntryId == otherTyped.timetableEntryId;
    
  }
  @override
  int get hashCode => timetableEntryId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['timetableEntryId'] = nativeToJson<String>(timetableEntryId);
    return json;
  }

  DeleteTimetableEntryVariables({
    required this.timetableEntryId,
  });
}

