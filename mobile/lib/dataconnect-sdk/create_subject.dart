part of 'schoolerp.dart';

class CreateSubjectVariablesBuilder {
  String organizationId;
  String branchId;
  String name;

  final FirebaseDataConnect _dataConnect;
  CreateSubjectVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.name,});
  Deserializer<CreateSubjectData> dataDeserializer = (dynamic json)  => CreateSubjectData.fromJson(jsonDecode(json));
  Serializer<CreateSubjectVariables> varsSerializer = (CreateSubjectVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateSubjectData, CreateSubjectVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateSubjectData, CreateSubjectVariables> ref() {
    CreateSubjectVariables vars= CreateSubjectVariables(organizationId: organizationId,branchId: branchId,name: name,);
    return _dataConnect.mutation("CreateSubject", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateSubjectSubjectInsert {
  final String id;
  CreateSubjectSubjectInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateSubjectSubjectInsert otherTyped = other as CreateSubjectSubjectInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateSubjectSubjectInsert({
    required this.id,
  });
}

@immutable
class CreateSubjectData {
  final CreateSubjectSubjectInsert subject_insert;
  CreateSubjectData.fromJson(dynamic json):
  
  subject_insert = CreateSubjectSubjectInsert.fromJson(json['subject_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateSubjectData otherTyped = other as CreateSubjectData;
    return subject_insert == otherTyped.subject_insert;
    
  }
  @override
  int get hashCode => subject_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['subject_insert'] = subject_insert.toJson();
    return json;
  }

  CreateSubjectData({
    required this.subject_insert,
  });
}

@immutable
class CreateSubjectVariables {
  final String organizationId;
  final String branchId;
  final String name;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateSubjectVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  name = nativeFromJson<String>(json['name']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateSubjectVariables otherTyped = other as CreateSubjectVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    name == otherTyped.name;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, name.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['name'] = nativeToJson<String>(name);
    return json;
  }

  CreateSubjectVariables({
    required this.organizationId,
    required this.branchId,
    required this.name,
  });
}

