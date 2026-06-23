part of 'mobileauth.dart';

class LinkStudentParentVariablesBuilder {
  String studentId;
  String parentId;

  final FirebaseDataConnect _dataConnect;
  LinkStudentParentVariablesBuilder(this._dataConnect, {required  this.studentId,required  this.parentId,});
  Deserializer<LinkStudentParentData> dataDeserializer = (dynamic json)  => LinkStudentParentData.fromJson(jsonDecode(json));
  Serializer<LinkStudentParentVariables> varsSerializer = (LinkStudentParentVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<LinkStudentParentData, LinkStudentParentVariables>> execute() {
    return ref().execute();
  }

  MutationRef<LinkStudentParentData, LinkStudentParentVariables> ref() {
    LinkStudentParentVariables vars= LinkStudentParentVariables(studentId: studentId,parentId: parentId,);
    return _dataConnect.mutation("LinkStudentParent", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class LinkStudentParentStudentUpdate {
  final String id;
  LinkStudentParentStudentUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final LinkStudentParentStudentUpdate otherTyped = other as LinkStudentParentStudentUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  LinkStudentParentStudentUpdate({
    required this.id,
  });
}

@immutable
class LinkStudentParentData {
  final LinkStudentParentStudentUpdate? student_update;
  LinkStudentParentData.fromJson(dynamic json):
  
  student_update = json['student_update'] == null ? null : LinkStudentParentStudentUpdate.fromJson(json['student_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final LinkStudentParentData otherTyped = other as LinkStudentParentData;
    return student_update == otherTyped.student_update;
    
  }
  @override
  int get hashCode => student_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (student_update != null) {
      json['student_update'] = student_update!.toJson();
    }
    return json;
  }

  LinkStudentParentData({
    this.student_update,
  });
}

@immutable
class LinkStudentParentVariables {
  final String studentId;
  final String parentId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  LinkStudentParentVariables.fromJson(Map<String, dynamic> json):
  
  studentId = nativeFromJson<String>(json['studentId']),
  parentId = nativeFromJson<String>(json['parentId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final LinkStudentParentVariables otherTyped = other as LinkStudentParentVariables;
    return studentId == otherTyped.studentId && 
    parentId == otherTyped.parentId;
    
  }
  @override
  int get hashCode => Object.hashAll([studentId.hashCode, parentId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['studentId'] = nativeToJson<String>(studentId);
    json['parentId'] = nativeToJson<String>(parentId);
    return json;
  }

  LinkStudentParentVariables({
    required this.studentId,
    required this.parentId,
  });
}

