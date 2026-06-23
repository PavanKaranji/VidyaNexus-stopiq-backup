part of 'schoolerp.dart';

class GetAllBranchClassSubjectsVariablesBuilder {
  String branchId;

  final FirebaseDataConnect _dataConnect;
  GetAllBranchClassSubjectsVariablesBuilder(this._dataConnect, {required  this.branchId,});
  Deserializer<GetAllBranchClassSubjectsData> dataDeserializer = (dynamic json)  => GetAllBranchClassSubjectsData.fromJson(jsonDecode(json));
  Serializer<GetAllBranchClassSubjectsVariables> varsSerializer = (GetAllBranchClassSubjectsVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetAllBranchClassSubjectsData, GetAllBranchClassSubjectsVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetAllBranchClassSubjectsData, GetAllBranchClassSubjectsVariables> ref() {
    GetAllBranchClassSubjectsVariables vars= GetAllBranchClassSubjectsVariables(branchId: branchId,);
    return _dataConnect.query("GetAllBranchClassSubjects", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetAllBranchClassSubjectsClassSubjects {
  final String id;
  final String classId;
  final String subjectName;
  final String? teacherId;
  final bool isActive;
  GetAllBranchClassSubjectsClassSubjects.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  classId = nativeFromJson<String>(json['classId']),
  subjectName = nativeFromJson<String>(json['subjectName']),
  teacherId = json['teacherId'] == null ? null : nativeFromJson<String>(json['teacherId']),
  isActive = nativeFromJson<bool>(json['isActive']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetAllBranchClassSubjectsClassSubjects otherTyped = other as GetAllBranchClassSubjectsClassSubjects;
    return id == otherTyped.id && 
    classId == otherTyped.classId && 
    subjectName == otherTyped.subjectName && 
    teacherId == otherTyped.teacherId && 
    isActive == otherTyped.isActive;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, classId.hashCode, subjectName.hashCode, teacherId.hashCode, isActive.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['classId'] = nativeToJson<String>(classId);
    json['subjectName'] = nativeToJson<String>(subjectName);
    if (teacherId != null) {
      json['teacherId'] = nativeToJson<String?>(teacherId);
    }
    json['isActive'] = nativeToJson<bool>(isActive);
    return json;
  }

  GetAllBranchClassSubjectsClassSubjects({
    required this.id,
    required this.classId,
    required this.subjectName,
    this.teacherId,
    required this.isActive,
  });
}

@immutable
class GetAllBranchClassSubjectsData {
  final List<GetAllBranchClassSubjectsClassSubjects> classSubjects;
  GetAllBranchClassSubjectsData.fromJson(dynamic json):
  
  classSubjects = (json['classSubjects'] as List<dynamic>)
        .map((e) => GetAllBranchClassSubjectsClassSubjects.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetAllBranchClassSubjectsData otherTyped = other as GetAllBranchClassSubjectsData;
    return classSubjects == otherTyped.classSubjects;
    
  }
  @override
  int get hashCode => classSubjects.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['classSubjects'] = classSubjects.map((e) => e.toJson()).toList();
    return json;
  }

  GetAllBranchClassSubjectsData({
    required this.classSubjects,
  });
}

@immutable
class GetAllBranchClassSubjectsVariables {
  final String branchId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetAllBranchClassSubjectsVariables.fromJson(Map<String, dynamic> json):
  
  branchId = nativeFromJson<String>(json['branchId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetAllBranchClassSubjectsVariables otherTyped = other as GetAllBranchClassSubjectsVariables;
    return branchId == otherTyped.branchId;
    
  }
  @override
  int get hashCode => branchId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branchId'] = nativeToJson<String>(branchId);
    return json;
  }

  GetAllBranchClassSubjectsVariables({
    required this.branchId,
  });
}

