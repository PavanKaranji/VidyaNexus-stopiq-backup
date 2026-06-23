part of 'schoolerp.dart';

class GetSyllabusSubjectsVariablesBuilder {
  String syllabusId;

  final FirebaseDataConnect _dataConnect;
  GetSyllabusSubjectsVariablesBuilder(this._dataConnect, {required  this.syllabusId,});
  Deserializer<GetSyllabusSubjectsData> dataDeserializer = (dynamic json)  => GetSyllabusSubjectsData.fromJson(jsonDecode(json));
  Serializer<GetSyllabusSubjectsVariables> varsSerializer = (GetSyllabusSubjectsVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetSyllabusSubjectsData, GetSyllabusSubjectsVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetSyllabusSubjectsData, GetSyllabusSubjectsVariables> ref() {
    GetSyllabusSubjectsVariables vars= GetSyllabusSubjectsVariables(syllabusId: syllabusId,);
    return _dataConnect.query("GetSyllabusSubjects", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetSyllabusSubjectsSyllabusSubjects {
  final String id;
  final String syllabusId;
  final int grade;
  final String subjectName;
  GetSyllabusSubjectsSyllabusSubjects.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  syllabusId = nativeFromJson<String>(json['syllabusId']),
  grade = nativeFromJson<int>(json['grade']),
  subjectName = nativeFromJson<String>(json['subjectName']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSyllabusSubjectsSyllabusSubjects otherTyped = other as GetSyllabusSubjectsSyllabusSubjects;
    return id == otherTyped.id && 
    syllabusId == otherTyped.syllabusId && 
    grade == otherTyped.grade && 
    subjectName == otherTyped.subjectName;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, syllabusId.hashCode, grade.hashCode, subjectName.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['syllabusId'] = nativeToJson<String>(syllabusId);
    json['grade'] = nativeToJson<int>(grade);
    json['subjectName'] = nativeToJson<String>(subjectName);
    return json;
  }

  GetSyllabusSubjectsSyllabusSubjects({
    required this.id,
    required this.syllabusId,
    required this.grade,
    required this.subjectName,
  });
}

@immutable
class GetSyllabusSubjectsData {
  final List<GetSyllabusSubjectsSyllabusSubjects> syllabusSubjects;
  GetSyllabusSubjectsData.fromJson(dynamic json):
  
  syllabusSubjects = (json['syllabusSubjects'] as List<dynamic>)
        .map((e) => GetSyllabusSubjectsSyllabusSubjects.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSyllabusSubjectsData otherTyped = other as GetSyllabusSubjectsData;
    return syllabusSubjects == otherTyped.syllabusSubjects;
    
  }
  @override
  int get hashCode => syllabusSubjects.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['syllabusSubjects'] = syllabusSubjects.map((e) => e.toJson()).toList();
    return json;
  }

  GetSyllabusSubjectsData({
    required this.syllabusSubjects,
  });
}

@immutable
class GetSyllabusSubjectsVariables {
  final String syllabusId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetSyllabusSubjectsVariables.fromJson(Map<String, dynamic> json):
  
  syllabusId = nativeFromJson<String>(json['syllabusId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSyllabusSubjectsVariables otherTyped = other as GetSyllabusSubjectsVariables;
    return syllabusId == otherTyped.syllabusId;
    
  }
  @override
  int get hashCode => syllabusId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['syllabusId'] = nativeToJson<String>(syllabusId);
    return json;
  }

  GetSyllabusSubjectsVariables({
    required this.syllabusId,
  });
}

