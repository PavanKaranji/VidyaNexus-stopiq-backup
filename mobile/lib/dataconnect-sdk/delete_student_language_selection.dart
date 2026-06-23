part of 'schoolerp.dart';

class DeleteStudentLanguageSelectionVariablesBuilder {
  String studentLanguageSelectionId;

  final FirebaseDataConnect _dataConnect;
  DeleteStudentLanguageSelectionVariablesBuilder(this._dataConnect, {required  this.studentLanguageSelectionId,});
  Deserializer<DeleteStudentLanguageSelectionData> dataDeserializer = (dynamic json)  => DeleteStudentLanguageSelectionData.fromJson(jsonDecode(json));
  Serializer<DeleteStudentLanguageSelectionVariables> varsSerializer = (DeleteStudentLanguageSelectionVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<DeleteStudentLanguageSelectionData, DeleteStudentLanguageSelectionVariables>> execute() {
    return ref().execute();
  }

  MutationRef<DeleteStudentLanguageSelectionData, DeleteStudentLanguageSelectionVariables> ref() {
    DeleteStudentLanguageSelectionVariables vars= DeleteStudentLanguageSelectionVariables(studentLanguageSelectionId: studentLanguageSelectionId,);
    return _dataConnect.mutation("DeleteStudentLanguageSelection", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class DeleteStudentLanguageSelectionStudentLanguageSelectionDelete {
  final String id;
  DeleteStudentLanguageSelectionStudentLanguageSelectionDelete.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteStudentLanguageSelectionStudentLanguageSelectionDelete otherTyped = other as DeleteStudentLanguageSelectionStudentLanguageSelectionDelete;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  DeleteStudentLanguageSelectionStudentLanguageSelectionDelete({
    required this.id,
  });
}

@immutable
class DeleteStudentLanguageSelectionData {
  final DeleteStudentLanguageSelectionStudentLanguageSelectionDelete? studentLanguageSelection_delete;
  DeleteStudentLanguageSelectionData.fromJson(dynamic json):
  
  studentLanguageSelection_delete = json['studentLanguageSelection_delete'] == null ? null : DeleteStudentLanguageSelectionStudentLanguageSelectionDelete.fromJson(json['studentLanguageSelection_delete']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteStudentLanguageSelectionData otherTyped = other as DeleteStudentLanguageSelectionData;
    return studentLanguageSelection_delete == otherTyped.studentLanguageSelection_delete;
    
  }
  @override
  int get hashCode => studentLanguageSelection_delete.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (studentLanguageSelection_delete != null) {
      json['studentLanguageSelection_delete'] = studentLanguageSelection_delete!.toJson();
    }
    return json;
  }

  DeleteStudentLanguageSelectionData({
    this.studentLanguageSelection_delete,
  });
}

@immutable
class DeleteStudentLanguageSelectionVariables {
  final String studentLanguageSelectionId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  DeleteStudentLanguageSelectionVariables.fromJson(Map<String, dynamic> json):
  
  studentLanguageSelectionId = nativeFromJson<String>(json['studentLanguageSelectionId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteStudentLanguageSelectionVariables otherTyped = other as DeleteStudentLanguageSelectionVariables;
    return studentLanguageSelectionId == otherTyped.studentLanguageSelectionId;
    
  }
  @override
  int get hashCode => studentLanguageSelectionId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['studentLanguageSelectionId'] = nativeToJson<String>(studentLanguageSelectionId);
    return json;
  }

  DeleteStudentLanguageSelectionVariables({
    required this.studentLanguageSelectionId,
  });
}

