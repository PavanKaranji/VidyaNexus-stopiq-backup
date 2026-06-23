part of 'schoolerp.dart';

class GetClassStudentsVariablesBuilder {
  String classId;

  final FirebaseDataConnect _dataConnect;
  GetClassStudentsVariablesBuilder(this._dataConnect, {required  this.classId,});
  Deserializer<GetClassStudentsData> dataDeserializer = (dynamic json)  => GetClassStudentsData.fromJson(jsonDecode(json));
  Serializer<GetClassStudentsVariables> varsSerializer = (GetClassStudentsVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetClassStudentsData, GetClassStudentsVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetClassStudentsData, GetClassStudentsVariables> ref() {
    GetClassStudentsVariables vars= GetClassStudentsVariables(classId: classId,);
    return _dataConnect.query("GetClassStudents", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetClassStudentsStudents {
  final String id;
  final String name;
  final DateTime? dob;
  final String? parentId;
  GetClassStudentsStudents.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  dob = json['dob'] == null ? null : nativeFromJson<DateTime>(json['dob']),
  parentId = json['parentId'] == null ? null : nativeFromJson<String>(json['parentId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassStudentsStudents otherTyped = other as GetClassStudentsStudents;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    dob == otherTyped.dob && 
    parentId == otherTyped.parentId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, dob.hashCode, parentId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (dob != null) {
      json['dob'] = nativeToJson<DateTime?>(dob);
    }
    if (parentId != null) {
      json['parentId'] = nativeToJson<String?>(parentId);
    }
    return json;
  }

  GetClassStudentsStudents({
    required this.id,
    required this.name,
    this.dob,
    this.parentId,
  });
}

@immutable
class GetClassStudentsData {
  final List<GetClassStudentsStudents> students;
  GetClassStudentsData.fromJson(dynamic json):
  
  students = (json['students'] as List<dynamic>)
        .map((e) => GetClassStudentsStudents.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassStudentsData otherTyped = other as GetClassStudentsData;
    return students == otherTyped.students;
    
  }
  @override
  int get hashCode => students.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['students'] = students.map((e) => e.toJson()).toList();
    return json;
  }

  GetClassStudentsData({
    required this.students,
  });
}

@immutable
class GetClassStudentsVariables {
  final String classId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetClassStudentsVariables.fromJson(Map<String, dynamic> json):
  
  classId = nativeFromJson<String>(json['classId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassStudentsVariables otherTyped = other as GetClassStudentsVariables;
    return classId == otherTyped.classId;
    
  }
  @override
  int get hashCode => classId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['classId'] = nativeToJson<String>(classId);
    return json;
  }

  GetClassStudentsVariables({
    required this.classId,
  });
}

