part of 'schoolerp.dart';

class GetBranchSubjectsVariablesBuilder {
  String branchId;

  final FirebaseDataConnect _dataConnect;
  GetBranchSubjectsVariablesBuilder(this._dataConnect, {required  this.branchId,});
  Deserializer<GetBranchSubjectsData> dataDeserializer = (dynamic json)  => GetBranchSubjectsData.fromJson(jsonDecode(json));
  Serializer<GetBranchSubjectsVariables> varsSerializer = (GetBranchSubjectsVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetBranchSubjectsData, GetBranchSubjectsVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetBranchSubjectsData, GetBranchSubjectsVariables> ref() {
    GetBranchSubjectsVariables vars= GetBranchSubjectsVariables(branchId: branchId,);
    return _dataConnect.query("GetBranchSubjects", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetBranchSubjectsSubjects {
  final String id;
  final String name;
  GetBranchSubjectsSubjects.fromJson(dynamic json):
  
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

    final GetBranchSubjectsSubjects otherTyped = other as GetBranchSubjectsSubjects;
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

  GetBranchSubjectsSubjects({
    required this.id,
    required this.name,
  });
}

@immutable
class GetBranchSubjectsData {
  final List<GetBranchSubjectsSubjects> subjects;
  GetBranchSubjectsData.fromJson(dynamic json):
  
  subjects = (json['subjects'] as List<dynamic>)
        .map((e) => GetBranchSubjectsSubjects.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchSubjectsData otherTyped = other as GetBranchSubjectsData;
    return subjects == otherTyped.subjects;
    
  }
  @override
  int get hashCode => subjects.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['subjects'] = subjects.map((e) => e.toJson()).toList();
    return json;
  }

  GetBranchSubjectsData({
    required this.subjects,
  });
}

@immutable
class GetBranchSubjectsVariables {
  final String branchId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetBranchSubjectsVariables.fromJson(Map<String, dynamic> json):
  
  branchId = nativeFromJson<String>(json['branchId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchSubjectsVariables otherTyped = other as GetBranchSubjectsVariables;
    return branchId == otherTyped.branchId;
    
  }
  @override
  int get hashCode => branchId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branchId'] = nativeToJson<String>(branchId);
    return json;
  }

  GetBranchSubjectsVariables({
    required this.branchId,
  });
}

