part of 'schoolerp.dart';

class CreateClassWindowEntryVariablesBuilder {
  String organizationId;
  String branchId;
  String classId;
  DateTime date;
  int periodNumber;
  Optional<String> _classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _subjectId = Optional.optional(nativeFromJson, nativeToJson);
  String subject;
  String description;
  String createdBy;

  final FirebaseDataConnect _dataConnect;  CreateClassWindowEntryVariablesBuilder classSubjectId(String? t) {
   _classSubjectId.value = t;
   return this;
  }
  CreateClassWindowEntryVariablesBuilder subjectId(String? t) {
   _subjectId.value = t;
   return this;
  }

  CreateClassWindowEntryVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.classId,required  this.date,required  this.periodNumber,required  this.subject,required  this.description,required  this.createdBy,});
  Deserializer<CreateClassWindowEntryData> dataDeserializer = (dynamic json)  => CreateClassWindowEntryData.fromJson(jsonDecode(json));
  Serializer<CreateClassWindowEntryVariables> varsSerializer = (CreateClassWindowEntryVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateClassWindowEntryData, CreateClassWindowEntryVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateClassWindowEntryData, CreateClassWindowEntryVariables> ref() {
    CreateClassWindowEntryVariables vars= CreateClassWindowEntryVariables(organizationId: organizationId,branchId: branchId,classId: classId,date: date,periodNumber: periodNumber,classSubjectId: _classSubjectId,subjectId: _subjectId,subject: subject,description: description,createdBy: createdBy,);
    return _dataConnect.mutation("CreateClassWindowEntry", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateClassWindowEntryClassWindowEntryInsert {
  final String id;
  CreateClassWindowEntryClassWindowEntryInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateClassWindowEntryClassWindowEntryInsert otherTyped = other as CreateClassWindowEntryClassWindowEntryInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateClassWindowEntryClassWindowEntryInsert({
    required this.id,
  });
}

@immutable
class CreateClassWindowEntryData {
  final CreateClassWindowEntryClassWindowEntryInsert classWindowEntry_insert;
  CreateClassWindowEntryData.fromJson(dynamic json):
  
  classWindowEntry_insert = CreateClassWindowEntryClassWindowEntryInsert.fromJson(json['classWindowEntry_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateClassWindowEntryData otherTyped = other as CreateClassWindowEntryData;
    return classWindowEntry_insert == otherTyped.classWindowEntry_insert;
    
  }
  @override
  int get hashCode => classWindowEntry_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['classWindowEntry_insert'] = classWindowEntry_insert.toJson();
    return json;
  }

  CreateClassWindowEntryData({
    required this.classWindowEntry_insert,
  });
}

@immutable
class CreateClassWindowEntryVariables {
  final String organizationId;
  final String branchId;
  final String classId;
  final DateTime date;
  final int periodNumber;
  late final Optional<String>classSubjectId;
  late final Optional<String>subjectId;
  final String subject;
  final String description;
  final String createdBy;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateClassWindowEntryVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  classId = nativeFromJson<String>(json['classId']),
  date = nativeFromJson<DateTime>(json['date']),
  periodNumber = nativeFromJson<int>(json['periodNumber']),
  subject = nativeFromJson<String>(json['subject']),
  description = nativeFromJson<String>(json['description']),
  createdBy = nativeFromJson<String>(json['createdBy']) {
  
  
  
  
  
  
  
    classSubjectId = Optional.optional(nativeFromJson, nativeToJson);
    classSubjectId.value = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']);
  
  
    subjectId = Optional.optional(nativeFromJson, nativeToJson);
    subjectId.value = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']);
  
  
  
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateClassWindowEntryVariables otherTyped = other as CreateClassWindowEntryVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    date == otherTyped.date && 
    periodNumber == otherTyped.periodNumber && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    subject == otherTyped.subject && 
    description == otherTyped.description && 
    createdBy == otherTyped.createdBy;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, classId.hashCode, date.hashCode, periodNumber.hashCode, classSubjectId.hashCode, subjectId.hashCode, subject.hashCode, description.hashCode, createdBy.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['classId'] = nativeToJson<String>(classId);
    json['date'] = nativeToJson<DateTime>(date);
    json['periodNumber'] = nativeToJson<int>(periodNumber);
    if(classSubjectId.state == OptionalState.set) {
      json['classSubjectId'] = classSubjectId.toJson();
    }
    if(subjectId.state == OptionalState.set) {
      json['subjectId'] = subjectId.toJson();
    }
    json['subject'] = nativeToJson<String>(subject);
    json['description'] = nativeToJson<String>(description);
    json['createdBy'] = nativeToJson<String>(createdBy);
    return json;
  }

  CreateClassWindowEntryVariables({
    required this.organizationId,
    required this.branchId,
    required this.classId,
    required this.date,
    required this.periodNumber,
    required this.classSubjectId,
    required this.subjectId,
    required this.subject,
    required this.description,
    required this.createdBy,
  });
}

