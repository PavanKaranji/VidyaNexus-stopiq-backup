part of 'schoolerp.dart';

class CreateStudentLanguageSelectionVariablesBuilder {
  String organizationId;
  String branchId;
  String studentId;
  String languageOptionId;
  String languageSlot;
  Optional<String> _classSubjectId = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  CreateStudentLanguageSelectionVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }

  CreateStudentLanguageSelectionVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.studentId,required  this.languageOptionId,required  this.languageSlot,});
  Deserializer<CreateStudentLanguageSelectionData> dataDeserializer = (dynamic json)  => CreateStudentLanguageSelectionData.fromJson(jsonDecode(json));
  Serializer<CreateStudentLanguageSelectionVariables> varsSerializer = (CreateStudentLanguageSelectionVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateStudentLanguageSelectionData, CreateStudentLanguageSelectionVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateStudentLanguageSelectionData, CreateStudentLanguageSelectionVariables> ref() {
    CreateStudentLanguageSelectionVariables vars= CreateStudentLanguageSelectionVariables(organizationId: organizationId,branchId: branchId,studentId: studentId,languageOptionId: languageOptionId,languageSlot: languageSlot,classSubjectId: _classSubjectId,);
    return _dataConnect.mutation("CreateStudentLanguageSelection", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateStudentLanguageSelectionStudentLanguageSelectionInsert {
  final String id;
  CreateStudentLanguageSelectionStudentLanguageSelectionInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateStudentLanguageSelectionStudentLanguageSelectionInsert otherTyped = other as CreateStudentLanguageSelectionStudentLanguageSelectionInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateStudentLanguageSelectionStudentLanguageSelectionInsert({
    required this.id,
  });
}

@immutable
class CreateStudentLanguageSelectionData {
  final CreateStudentLanguageSelectionStudentLanguageSelectionInsert studentLanguageSelection_insert;
  CreateStudentLanguageSelectionData.fromJson(dynamic json):
  
  studentLanguageSelection_insert = CreateStudentLanguageSelectionStudentLanguageSelectionInsert.fromJson(json['studentLanguageSelection_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateStudentLanguageSelectionData otherTyped = other as CreateStudentLanguageSelectionData;
    return studentLanguageSelection_insert == otherTyped.studentLanguageSelection_insert;
    
  }
  @override
  int get hashCode => studentLanguageSelection_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['studentLanguageSelection_insert'] = studentLanguageSelection_insert.toJson();
    return json;
  }

  CreateStudentLanguageSelectionData({
    required this.studentLanguageSelection_insert,
  });
}

@immutable
class CreateStudentLanguageSelectionVariables {
  final String organizationId;
  final String branchId;
  final String studentId;
  final String languageOptionId;
  final String languageSlot;
  late final Optional<String>classSubjectId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateStudentLanguageSelectionVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  studentId = nativeFromJson<String>(json['studentId']),
  languageOptionId = nativeFromJson<String>(json['languageOptionId']),
  languageSlot = nativeFromJson<String>(json['languageSlot']) {
  
  
  
  
  
  
  
    classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
    classSubjectId.value = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateStudentLanguageSelectionVariables otherTyped = other as CreateStudentLanguageSelectionVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    studentId == otherTyped.studentId && 
    languageOptionId == otherTyped.languageOptionId && 
    languageSlot == otherTyped.languageSlot && 
    classSubjectId == otherTyped.classSubjectId;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, studentId.hashCode, languageOptionId.hashCode, languageSlot.hashCode, classSubjectId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['studentId'] = nativeToJson<String>(studentId);
    json['languageOptionId'] = nativeToJson<String>(languageOptionId);
    json['languageSlot'] = nativeToJson<String>(languageSlot);
    if(classSubjectId.state == OptionalState.set) {
      json['classSubjectId'] = classSubjectId.toJson();
    }
    return json;
  }

  CreateStudentLanguageSelectionVariables({
    required this.organizationId,
    required this.branchId,
    required this.studentId,
    required this.languageOptionId,
    required this.languageSlot,
    required this.classSubjectId,
  });
}

