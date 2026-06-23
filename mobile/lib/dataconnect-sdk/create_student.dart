part of 'schoolerp.dart';

class CreateStudentVariablesBuilder {
  String organizationId;
  String branchId;
  String classId;
  Optional<String> _parentId = Optional.optional(nativeFromJson, nativeToJson);
  String name;
  Optional<DateTime> _dob = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _gender = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _category = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _admissionNumber = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _fatherName = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _motherName = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _parentPhone = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _parentEmail = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _aadhaarNumber = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _religion = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _transferCertificateId = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _previousSchool = Optional.optional(nativeFromJson, nativeToJson);
  Optional<String> _parentHighestQualification = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  CreateStudentVariablesBuilder parentId(String? t) {
   _parentId.value = t;
   return this;
  }
  CreateStudentVariablesBuilder dob(DateTime? t) {
   _dob.value = t;
   return this;
  }
  CreateStudentVariablesBuilder gender(String t) {
   _gender.value = t;
   return this;
  }
  CreateStudentVariablesBuilder category(String? t) {
   _category.value = t;
   return this;
  }
  CreateStudentVariablesBuilder admissionNumber(String t) {
   _admissionNumber.value = t;
   return this;
  }
  CreateStudentVariablesBuilder fatherName(String t) {
   _fatherName.value = t;
   return this;
  }
  CreateStudentVariablesBuilder motherName(String t) {
   _motherName.value = t;
   return this;
  }
  CreateStudentVariablesBuilder parentPhone(String t) {
   _parentPhone.value = t;
   return this;
  }
  CreateStudentVariablesBuilder parentEmail(String? t) {
   _parentEmail.value = t;
   return this;
  }
  CreateStudentVariablesBuilder aadhaarNumber(String? t) {
   _aadhaarNumber.value = t;
   return this;
  }
  CreateStudentVariablesBuilder religion(String? t) {
   _religion.value = t;
   return this;
  }
  CreateStudentVariablesBuilder transferCertificateId(String? t) {
   _transferCertificateId.value = t;
   return this;
  }
  CreateStudentVariablesBuilder previousSchool(String? t) {
   _previousSchool.value = t;
   return this;
  }
  CreateStudentVariablesBuilder parentHighestQualification(String t) {
   _parentHighestQualification.value = t;
   return this;
  }

  CreateStudentVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.classId,required  this.name,});
  Deserializer<CreateStudentData> dataDeserializer = (dynamic json)  => CreateStudentData.fromJson(jsonDecode(json));
  Serializer<CreateStudentVariables> varsSerializer = (CreateStudentVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateStudentData, CreateStudentVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateStudentData, CreateStudentVariables> ref() {
    CreateStudentVariables vars= CreateStudentVariables(organizationId: organizationId,branchId: branchId,classId: classId,parentId: _parentId,name: name,dob: _dob,gender: _gender,category: _category,admissionNumber: _admissionNumber,fatherName: _fatherName,motherName: _motherName,parentPhone: _parentPhone,parentEmail: _parentEmail,aadhaarNumber: _aadhaarNumber,religion: _religion,transferCertificateId: _transferCertificateId,previousSchool: _previousSchool,parentHighestQualification: _parentHighestQualification,);
    return _dataConnect.mutation("CreateStudent", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateStudentStudentInsert {
  final String id;
  CreateStudentStudentInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateStudentStudentInsert otherTyped = other as CreateStudentStudentInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateStudentStudentInsert({
    required this.id,
  });
}

@immutable
class CreateStudentData {
  final CreateStudentStudentInsert student_insert;
  CreateStudentData.fromJson(dynamic json):
  
  student_insert = CreateStudentStudentInsert.fromJson(json['student_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateStudentData otherTyped = other as CreateStudentData;
    return student_insert == otherTyped.student_insert;
    
  }
  @override
  int get hashCode => student_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['student_insert'] = student_insert.toJson();
    return json;
  }

  CreateStudentData({
    required this.student_insert,
  });
}

@immutable
class CreateStudentVariables {
  final String organizationId;
  final String branchId;
  final String classId;
  late final Optional<String>parentId;
  final String name;
  late final Optional<DateTime>dob;
  late final Optional<String>gender;
  late final Optional<String>category;
  late final Optional<String>admissionNumber;
  late final Optional<String>fatherName;
  late final Optional<String>motherName;
  late final Optional<String>parentPhone;
  late final Optional<String>parentEmail;
  late final Optional<String>aadhaarNumber;
  late final Optional<String>religion;
  late final Optional<String>transferCertificateId;
  late final Optional<String>previousSchool;
  late final Optional<String>parentHighestQualification;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateStudentVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  classId = nativeFromJson<String>(json['classId']),
  name = nativeFromJson<String>(json['name']) {
  
  
  
  
  
    parentId = Optional.optional(nativeFromJson, nativeToJson);
    parentId.value = json['parentId'] == null ? null : nativeFromJson<String>(json['parentId']);
  
  
  
    dob = Optional.optional(nativeFromJson, nativeToJson);
    dob.value = json['dob'] == null ? null : nativeFromJson<DateTime>(json['dob']);
  
  
    gender = Optional.optional(nativeFromJson, nativeToJson);
    gender.value = json['gender'] == null ? null : nativeFromJson<String>(json['gender']);
  
  
    category = Optional.optional(nativeFromJson, nativeToJson);
    category.value = json['category'] == null ? null : nativeFromJson<String>(json['category']);
  
  
    admissionNumber = Optional.optional(nativeFromJson, nativeToJson);
    admissionNumber.value = json['admissionNumber'] == null ? null : nativeFromJson<String>(json['admissionNumber']);
  
  
    fatherName = Optional.optional(nativeFromJson, nativeToJson);
    fatherName.value = json['fatherName'] == null ? null : nativeFromJson<String>(json['fatherName']);
  
  
    motherName = Optional.optional(nativeFromJson, nativeToJson);
    motherName.value = json['motherName'] == null ? null : nativeFromJson<String>(json['motherName']);
  
  
    parentPhone = Optional.optional(nativeFromJson, nativeToJson);
    parentPhone.value = json['parentPhone'] == null ? null : nativeFromJson<String>(json['parentPhone']);
  
  
    parentEmail = Optional.optional(nativeFromJson, nativeToJson);
    parentEmail.value = json['parentEmail'] == null ? null : nativeFromJson<String>(json['parentEmail']);
  
  
    aadhaarNumber = Optional.optional(nativeFromJson, nativeToJson);
    aadhaarNumber.value = json['aadhaarNumber'] == null ? null : nativeFromJson<String>(json['aadhaarNumber']);
  
  
    religion = Optional.optional(nativeFromJson, nativeToJson);
    religion.value = json['religion'] == null ? null : nativeFromJson<String>(json['religion']);
  
  
    transferCertificateId = Optional.optional(nativeFromJson, nativeToJson);
    transferCertificateId.value = json['transferCertificateId'] == null ? null : nativeFromJson<String>(json['transferCertificateId']);
  
  
    previousSchool = Optional.optional(nativeFromJson, nativeToJson);
    previousSchool.value = json['previousSchool'] == null ? null : nativeFromJson<String>(json['previousSchool']);
  
  
    parentHighestQualification = Optional.optional(nativeFromJson, nativeToJson);
    parentHighestQualification.value = json['parentHighestQualification'] == null ? null : nativeFromJson<String>(json['parentHighestQualification']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateStudentVariables otherTyped = other as CreateStudentVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    parentId == otherTyped.parentId && 
    name == otherTyped.name && 
    dob == otherTyped.dob && 
    gender == otherTyped.gender && 
    category == otherTyped.category && 
    admissionNumber == otherTyped.admissionNumber && 
    fatherName == otherTyped.fatherName && 
    motherName == otherTyped.motherName && 
    parentPhone == otherTyped.parentPhone && 
    parentEmail == otherTyped.parentEmail && 
    aadhaarNumber == otherTyped.aadhaarNumber && 
    religion == otherTyped.religion && 
    transferCertificateId == otherTyped.transferCertificateId && 
    previousSchool == otherTyped.previousSchool && 
    parentHighestQualification == otherTyped.parentHighestQualification;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, classId.hashCode, parentId.hashCode, name.hashCode, dob.hashCode, gender.hashCode, category.hashCode, admissionNumber.hashCode, fatherName.hashCode, motherName.hashCode, parentPhone.hashCode, parentEmail.hashCode, aadhaarNumber.hashCode, religion.hashCode, transferCertificateId.hashCode, previousSchool.hashCode, parentHighestQualification.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['classId'] = nativeToJson<String>(classId);
    if(parentId.state == OptionalState.set) {
      json['parentId'] = parentId.toJson();
    }
    json['name'] = nativeToJson<String>(name);
    if(dob.state == OptionalState.set) {
      json['dob'] = dob.toJson();
    }
    if(gender.state == OptionalState.set) {
      json['gender'] = gender.toJson();
    }
    if(category.state == OptionalState.set) {
      json['category'] = category.toJson();
    }
    if(admissionNumber.state == OptionalState.set) {
      json['admissionNumber'] = admissionNumber.toJson();
    }
    if(fatherName.state == OptionalState.set) {
      json['fatherName'] = fatherName.toJson();
    }
    if(motherName.state == OptionalState.set) {
      json['motherName'] = motherName.toJson();
    }
    if(parentPhone.state == OptionalState.set) {
      json['parentPhone'] = parentPhone.toJson();
    }
    if(parentEmail.state == OptionalState.set) {
      json['parentEmail'] = parentEmail.toJson();
    }
    if(aadhaarNumber.state == OptionalState.set) {
      json['aadhaarNumber'] = aadhaarNumber.toJson();
    }
    if(religion.state == OptionalState.set) {
      json['religion'] = religion.toJson();
    }
    if(transferCertificateId.state == OptionalState.set) {
      json['transferCertificateId'] = transferCertificateId.toJson();
    }
    if(previousSchool.state == OptionalState.set) {
      json['previousSchool'] = previousSchool.toJson();
    }
    if(parentHighestQualification.state == OptionalState.set) {
      json['parentHighestQualification'] = parentHighestQualification.toJson();
    }
    return json;
  }

  CreateStudentVariables({
    required this.organizationId,
    required this.branchId,
    required this.classId,
    required this.parentId,
    required this.name,
    required this.dob,
    required this.gender,
    required this.category,
    required this.admissionNumber,
    required this.fatherName,
    required this.motherName,
    required this.parentPhone,
    required this.parentEmail,
    required this.aadhaarNumber,
    required this.religion,
    required this.transferCertificateId,
    required this.previousSchool,
    required this.parentHighestQualification,
  });
}

