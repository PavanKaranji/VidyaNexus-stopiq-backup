part of 'schoolerp.dart';

class CreateClassSubjectVariablesBuilder {
  String organizationId;
  String branchId;
  String classId;
  String subjectName;
  Optional<String> _teacherId = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  CreateClassSubjectVariablesBuilder teacherId(String? t) {
   _teacherId.value = t;
   return this;
  }

  CreateClassSubjectVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.classId,required  this.subjectName,});
  Deserializer<CreateClassSubjectData> dataDeserializer = (dynamic json)  => CreateClassSubjectData.fromJson(jsonDecode(json));
  Serializer<CreateClassSubjectVariables> varsSerializer = (CreateClassSubjectVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateClassSubjectData, CreateClassSubjectVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateClassSubjectData, CreateClassSubjectVariables> ref() {
    CreateClassSubjectVariables vars= CreateClassSubjectVariables(organizationId: organizationId,branchId: branchId,classId: classId,subjectName: subjectName,teacherId: _teacherId,);
    return _dataConnect.mutation("CreateClassSubject", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateClassSubjectClassSubjectInsert {
  final String id;
  CreateClassSubjectClassSubjectInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateClassSubjectClassSubjectInsert otherTyped = other as CreateClassSubjectClassSubjectInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateClassSubjectClassSubjectInsert({
    required this.id,
  });
}

@immutable
class CreateClassSubjectData {
  final CreateClassSubjectClassSubjectInsert classSubject_insert;
  CreateClassSubjectData.fromJson(dynamic json):
  
  classSubject_insert = CreateClassSubjectClassSubjectInsert.fromJson(json['classSubject_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateClassSubjectData otherTyped = other as CreateClassSubjectData;
    return classSubject_insert == otherTyped.classSubject_insert;
    
  }
  @override
  int get hashCode => classSubject_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['classSubject_insert'] = classSubject_insert.toJson();
    return json;
  }

  CreateClassSubjectData({
    required this.classSubject_insert,
  });
}

@immutable
class CreateClassSubjectVariables {
  final String organizationId;
  final String branchId;
  final String classId;
  final String subjectName;
  late final Optional<String>teacherId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateClassSubjectVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  classId = nativeFromJson<String>(json['classId']),
  subjectName = nativeFromJson<String>(json['subjectName']) {
  
  
  
  
  
  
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

    final CreateClassSubjectVariables otherTyped = other as CreateClassSubjectVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    subjectName == otherTyped.subjectName && 
    teacherId == otherTyped.teacherId;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, classId.hashCode, subjectName.hashCode, teacherId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['classId'] = nativeToJson<String>(classId);
    json['subjectName'] = nativeToJson<String>(subjectName);
    if(teacherId.state == OptionalState.set) {
      json['teacherId'] = teacherId.toJson();
    }
    return json;
  }

  CreateClassSubjectVariables({
    required this.organizationId,
    required this.branchId,
    required this.classId,
    required this.subjectName,
    required this.teacherId,
  });
}

