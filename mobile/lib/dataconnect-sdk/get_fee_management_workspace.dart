part of 'schoolerp.dart';

class GetFeeManagementWorkspaceVariablesBuilder {
  String branchId;
  Optional<int> _limit = Optional.optional(nativeFromJson, nativeToJson);
  Optional<int> _offset = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  GetFeeManagementWorkspaceVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetFeeManagementWorkspaceVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  GetFeeManagementWorkspaceVariablesBuilder(this._dataConnect, {required  this.branchId,});
  Deserializer<GetFeeManagementWorkspaceData> dataDeserializer = (dynamic json)  => GetFeeManagementWorkspaceData.fromJson(jsonDecode(json));
  Serializer<GetFeeManagementWorkspaceVariables> varsSerializer = (GetFeeManagementWorkspaceVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetFeeManagementWorkspaceData, GetFeeManagementWorkspaceVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetFeeManagementWorkspaceData, GetFeeManagementWorkspaceVariables> ref() {
    GetFeeManagementWorkspaceVariables vars= GetFeeManagementWorkspaceVariables(branchId: branchId,limit: _limit,offset: _offset,);
    return _dataConnect.query("GetFeeManagementWorkspace", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetFeeManagementWorkspaceAcademicYears {
  final String id;
  final String name;
  final DateTime startDate;
  final DateTime endDate;
  final bool isActive;
  GetFeeManagementWorkspaceAcademicYears.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  startDate = nativeFromJson<DateTime>(json['startDate']),
  endDate = nativeFromJson<DateTime>(json['endDate']),
  isActive = nativeFromJson<bool>(json['isActive']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceAcademicYears otherTyped = other as GetFeeManagementWorkspaceAcademicYears;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    startDate == otherTyped.startDate && 
    endDate == otherTyped.endDate && 
    isActive == otherTyped.isActive;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, startDate.hashCode, endDate.hashCode, isActive.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['startDate'] = nativeToJson<DateTime>(startDate);
    json['endDate'] = nativeToJson<DateTime>(endDate);
    json['isActive'] = nativeToJson<bool>(isActive);
    return json;
  }

  GetFeeManagementWorkspaceAcademicYears({
    required this.id,
    required this.name,
    required this.startDate,
    required this.endDate,
    required this.isActive,
  });
}

@immutable
class GetFeeManagementWorkspaceClasses {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetFeeManagementWorkspaceClasses.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  academicYearId = nativeFromJson<String>(json['academicYearId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceClasses otherTyped = other as GetFeeManagementWorkspaceClasses;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    academicYearId == otherTyped.academicYearId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode, academicYearId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    return json;
  }

  GetFeeManagementWorkspaceClasses({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetFeeManagementWorkspaceStudents {
  final String id;
  final String name;
  final String? admissionNumber;
  final String? parentPhone;
  final String? parentEmail;
  final String classId;
  final GetFeeManagementWorkspaceStudentsSchoolClass schoolClass;
  final GetFeeManagementWorkspaceStudentsParent? parent;
  GetFeeManagementWorkspaceStudents.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  admissionNumber = json['admissionNumber'] == null ? null : nativeFromJson<String>(json['admissionNumber']),
  parentPhone = json['parentPhone'] == null ? null : nativeFromJson<String>(json['parentPhone']),
  parentEmail = json['parentEmail'] == null ? null : nativeFromJson<String>(json['parentEmail']),
  classId = nativeFromJson<String>(json['classId']),
  schoolClass = GetFeeManagementWorkspaceStudentsSchoolClass.fromJson(json['schoolClass']),
  parent = json['parent'] == null ? null : GetFeeManagementWorkspaceStudentsParent.fromJson(json['parent']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceStudents otherTyped = other as GetFeeManagementWorkspaceStudents;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    admissionNumber == otherTyped.admissionNumber && 
    parentPhone == otherTyped.parentPhone && 
    parentEmail == otherTyped.parentEmail && 
    classId == otherTyped.classId && 
    schoolClass == otherTyped.schoolClass && 
    parent == otherTyped.parent;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, admissionNumber.hashCode, parentPhone.hashCode, parentEmail.hashCode, classId.hashCode, schoolClass.hashCode, parent.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (admissionNumber != null) {
      json['admissionNumber'] = nativeToJson<String?>(admissionNumber);
    }
    if (parentPhone != null) {
      json['parentPhone'] = nativeToJson<String?>(parentPhone);
    }
    if (parentEmail != null) {
      json['parentEmail'] = nativeToJson<String?>(parentEmail);
    }
    json['classId'] = nativeToJson<String>(classId);
    json['schoolClass'] = schoolClass.toJson();
    if (parent != null) {
      json['parent'] = parent!.toJson();
    }
    return json;
  }

  GetFeeManagementWorkspaceStudents({
    required this.id,
    required this.name,
    this.admissionNumber,
    this.parentPhone,
    this.parentEmail,
    required this.classId,
    required this.schoolClass,
    this.parent,
  });
}

@immutable
class GetFeeManagementWorkspaceStudentsSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetFeeManagementWorkspaceStudentsSchoolClass.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  academicYearId = nativeFromJson<String>(json['academicYearId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceStudentsSchoolClass otherTyped = other as GetFeeManagementWorkspaceStudentsSchoolClass;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    academicYearId == otherTyped.academicYearId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode, academicYearId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    return json;
  }

  GetFeeManagementWorkspaceStudentsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetFeeManagementWorkspaceStudentsParent {
  final String id;
  final String name;
  final String email;
  final String? phone;
  GetFeeManagementWorkspaceStudentsParent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  email = nativeFromJson<String>(json['email']),
  phone = json['phone'] == null ? null : nativeFromJson<String>(json['phone']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceStudentsParent otherTyped = other as GetFeeManagementWorkspaceStudentsParent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    email == otherTyped.email && 
    phone == otherTyped.phone;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, email.hashCode, phone.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['email'] = nativeToJson<String>(email);
    if (phone != null) {
      json['phone'] = nativeToJson<String?>(phone);
    }
    return json;
  }

  GetFeeManagementWorkspaceStudentsParent({
    required this.id,
    required this.name,
    required this.email,
    this.phone,
  });
}

@immutable
class GetFeeManagementWorkspaceBranchFeeSettings {
  final String id;
  final String organizationId;
  final String branchId;
  final bool reminderOnlyMode;
  final bool closeRequiresPaid;
  final Timestamp createdAt;
  final Timestamp updatedAt;
  GetFeeManagementWorkspaceBranchFeeSettings.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  reminderOnlyMode = nativeFromJson<bool>(json['reminderOnlyMode']),
  closeRequiresPaid = nativeFromJson<bool>(json['closeRequiresPaid']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  updatedAt = Timestamp.fromJson(json['updatedAt']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceBranchFeeSettings otherTyped = other as GetFeeManagementWorkspaceBranchFeeSettings;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    reminderOnlyMode == otherTyped.reminderOnlyMode && 
    closeRequiresPaid == otherTyped.closeRequiresPaid && 
    createdAt == otherTyped.createdAt && 
    updatedAt == otherTyped.updatedAt;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, reminderOnlyMode.hashCode, closeRequiresPaid.hashCode, createdAt.hashCode, updatedAt.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['reminderOnlyMode'] = nativeToJson<bool>(reminderOnlyMode);
    json['closeRequiresPaid'] = nativeToJson<bool>(closeRequiresPaid);
    json['createdAt'] = createdAt.toJson();
    json['updatedAt'] = updatedAt.toJson();
    return json;
  }

  GetFeeManagementWorkspaceBranchFeeSettings({
    required this.id,
    required this.organizationId,
    required this.branchId,
    required this.reminderOnlyMode,
    required this.closeRequiresPaid,
    required this.createdAt,
    required this.updatedAt,
  });
}

@immutable
class GetFeeManagementWorkspaceFeeStructures {
  final String id;
  final String organizationId;
  final String branchId;
  final String name;
  final String? academicYearId;
  final bool isActive;
  final Timestamp createdAt;
  final GetFeeManagementWorkspaceFeeStructuresAcademicYear? academicYear;
  GetFeeManagementWorkspaceFeeStructures.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  name = nativeFromJson<String>(json['name']),
  academicYearId = json['academicYearId'] == null ? null : nativeFromJson<String>(json['academicYearId']),
  isActive = nativeFromJson<bool>(json['isActive']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  academicYear = json['academicYear'] == null ? null : GetFeeManagementWorkspaceFeeStructuresAcademicYear.fromJson(json['academicYear']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceFeeStructures otherTyped = other as GetFeeManagementWorkspaceFeeStructures;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    name == otherTyped.name && 
    academicYearId == otherTyped.academicYearId && 
    isActive == otherTyped.isActive && 
    createdAt == otherTyped.createdAt && 
    academicYear == otherTyped.academicYear;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, name.hashCode, academicYearId.hashCode, isActive.hashCode, createdAt.hashCode, academicYear.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['name'] = nativeToJson<String>(name);
    if (academicYearId != null) {
      json['academicYearId'] = nativeToJson<String?>(academicYearId);
    }
    json['isActive'] = nativeToJson<bool>(isActive);
    json['createdAt'] = createdAt.toJson();
    if (academicYear != null) {
      json['academicYear'] = academicYear!.toJson();
    }
    return json;
  }

  GetFeeManagementWorkspaceFeeStructures({
    required this.id,
    required this.organizationId,
    required this.branchId,
    required this.name,
    this.academicYearId,
    required this.isActive,
    required this.createdAt,
    this.academicYear,
  });
}

@immutable
class GetFeeManagementWorkspaceFeeStructuresAcademicYear {
  final String id;
  final String name;
  GetFeeManagementWorkspaceFeeStructuresAcademicYear.fromJson(dynamic json):
  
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

    final GetFeeManagementWorkspaceFeeStructuresAcademicYear otherTyped = other as GetFeeManagementWorkspaceFeeStructuresAcademicYear;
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

  GetFeeManagementWorkspaceFeeStructuresAcademicYear({
    required this.id,
    required this.name,
  });
}

@immutable
class GetFeeManagementWorkspaceFeeComponents {
  final String id;
  final String feeStructureId;
  final String name;
  final String type;
  final String frequency;
  GetFeeManagementWorkspaceFeeComponents.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  feeStructureId = nativeFromJson<String>(json['feeStructureId']),
  name = nativeFromJson<String>(json['name']),
  type = nativeFromJson<String>(json['type']),
  frequency = nativeFromJson<String>(json['frequency']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceFeeComponents otherTyped = other as GetFeeManagementWorkspaceFeeComponents;
    return id == otherTyped.id && 
    feeStructureId == otherTyped.feeStructureId && 
    name == otherTyped.name && 
    type == otherTyped.type && 
    frequency == otherTyped.frequency;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, feeStructureId.hashCode, name.hashCode, type.hashCode, frequency.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['feeStructureId'] = nativeToJson<String>(feeStructureId);
    json['name'] = nativeToJson<String>(name);
    json['type'] = nativeToJson<String>(type);
    json['frequency'] = nativeToJson<String>(frequency);
    return json;
  }

  GetFeeManagementWorkspaceFeeComponents({
    required this.id,
    required this.feeStructureId,
    required this.name,
    required this.type,
    required this.frequency,
  });
}

@immutable
class GetFeeManagementWorkspaceFeeGradeMappings {
  final String id;
  final String feeStructureId;
  final int gradeFrom;
  final int gradeTo;
  final double totalAmount;
  GetFeeManagementWorkspaceFeeGradeMappings.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  feeStructureId = nativeFromJson<String>(json['feeStructureId']),
  gradeFrom = nativeFromJson<int>(json['gradeFrom']),
  gradeTo = nativeFromJson<int>(json['gradeTo']),
  totalAmount = nativeFromJson<double>(json['totalAmount']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceFeeGradeMappings otherTyped = other as GetFeeManagementWorkspaceFeeGradeMappings;
    return id == otherTyped.id && 
    feeStructureId == otherTyped.feeStructureId && 
    gradeFrom == otherTyped.gradeFrom && 
    gradeTo == otherTyped.gradeTo && 
    totalAmount == otherTyped.totalAmount;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, feeStructureId.hashCode, gradeFrom.hashCode, gradeTo.hashCode, totalAmount.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['feeStructureId'] = nativeToJson<String>(feeStructureId);
    json['gradeFrom'] = nativeToJson<int>(gradeFrom);
    json['gradeTo'] = nativeToJson<int>(gradeTo);
    json['totalAmount'] = nativeToJson<double>(totalAmount);
    return json;
  }

  GetFeeManagementWorkspaceFeeGradeMappings({
    required this.id,
    required this.feeStructureId,
    required this.gradeFrom,
    required this.gradeTo,
    required this.totalAmount,
  });
}

@immutable
class GetFeeManagementWorkspaceFeeInstallments {
  final String id;
  final String feeStructureId;
  final String name;
  final double amount;
  final DateTime dueDate;
  GetFeeManagementWorkspaceFeeInstallments.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  feeStructureId = nativeFromJson<String>(json['feeStructureId']),
  name = nativeFromJson<String>(json['name']),
  amount = nativeFromJson<double>(json['amount']),
  dueDate = nativeFromJson<DateTime>(json['dueDate']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceFeeInstallments otherTyped = other as GetFeeManagementWorkspaceFeeInstallments;
    return id == otherTyped.id && 
    feeStructureId == otherTyped.feeStructureId && 
    name == otherTyped.name && 
    amount == otherTyped.amount && 
    dueDate == otherTyped.dueDate;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, feeStructureId.hashCode, name.hashCode, amount.hashCode, dueDate.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['feeStructureId'] = nativeToJson<String>(feeStructureId);
    json['name'] = nativeToJson<String>(name);
    json['amount'] = nativeToJson<double>(amount);
    json['dueDate'] = nativeToJson<DateTime>(dueDate);
    return json;
  }

  GetFeeManagementWorkspaceFeeInstallments({
    required this.id,
    required this.feeStructureId,
    required this.name,
    required this.amount,
    required this.dueDate,
  });
}

@immutable
class GetFeeManagementWorkspaceFeeDiscounts {
  final String id;
  final String studentId;
  final String feeStructureId;
  final String? feeComponentId;
  final String discountType;
  final double value;
  final String reason;
  final String appliesTo;
  final String status;
  final Timestamp createdAt;
  final GetFeeManagementWorkspaceFeeDiscountsStudent student;
  final GetFeeManagementWorkspaceFeeDiscountsFeeStructure feeStructure;
  final GetFeeManagementWorkspaceFeeDiscountsFeeComponent? feeComponent;
  GetFeeManagementWorkspaceFeeDiscounts.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  feeStructureId = nativeFromJson<String>(json['feeStructureId']),
  feeComponentId = json['feeComponentId'] == null ? null : nativeFromJson<String>(json['feeComponentId']),
  discountType = nativeFromJson<String>(json['discountType']),
  value = nativeFromJson<double>(json['value']),
  reason = nativeFromJson<String>(json['reason']),
  appliesTo = nativeFromJson<String>(json['appliesTo']),
  status = nativeFromJson<String>(json['status']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  student = GetFeeManagementWorkspaceFeeDiscountsStudent.fromJson(json['student']),
  feeStructure = GetFeeManagementWorkspaceFeeDiscountsFeeStructure.fromJson(json['feeStructure']),
  feeComponent = json['feeComponent'] == null ? null : GetFeeManagementWorkspaceFeeDiscountsFeeComponent.fromJson(json['feeComponent']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceFeeDiscounts otherTyped = other as GetFeeManagementWorkspaceFeeDiscounts;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    feeStructureId == otherTyped.feeStructureId && 
    feeComponentId == otherTyped.feeComponentId && 
    discountType == otherTyped.discountType && 
    value == otherTyped.value && 
    reason == otherTyped.reason && 
    appliesTo == otherTyped.appliesTo && 
    status == otherTyped.status && 
    createdAt == otherTyped.createdAt && 
    student == otherTyped.student && 
    feeStructure == otherTyped.feeStructure && 
    feeComponent == otherTyped.feeComponent;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, feeStructureId.hashCode, feeComponentId.hashCode, discountType.hashCode, value.hashCode, reason.hashCode, appliesTo.hashCode, status.hashCode, createdAt.hashCode, student.hashCode, feeStructure.hashCode, feeComponent.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['studentId'] = nativeToJson<String>(studentId);
    json['feeStructureId'] = nativeToJson<String>(feeStructureId);
    if (feeComponentId != null) {
      json['feeComponentId'] = nativeToJson<String?>(feeComponentId);
    }
    json['discountType'] = nativeToJson<String>(discountType);
    json['value'] = nativeToJson<double>(value);
    json['reason'] = nativeToJson<String>(reason);
    json['appliesTo'] = nativeToJson<String>(appliesTo);
    json['status'] = nativeToJson<String>(status);
    json['createdAt'] = createdAt.toJson();
    json['student'] = student.toJson();
    json['feeStructure'] = feeStructure.toJson();
    if (feeComponent != null) {
      json['feeComponent'] = feeComponent!.toJson();
    }
    return json;
  }

  GetFeeManagementWorkspaceFeeDiscounts({
    required this.id,
    required this.studentId,
    required this.feeStructureId,
    this.feeComponentId,
    required this.discountType,
    required this.value,
    required this.reason,
    required this.appliesTo,
    required this.status,
    required this.createdAt,
    required this.student,
    required this.feeStructure,
    this.feeComponent,
  });
}

@immutable
class GetFeeManagementWorkspaceFeeDiscountsStudent {
  final String id;
  final String name;
  final String? admissionNumber;
  GetFeeManagementWorkspaceFeeDiscountsStudent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  admissionNumber = json['admissionNumber'] == null ? null : nativeFromJson<String>(json['admissionNumber']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceFeeDiscountsStudent otherTyped = other as GetFeeManagementWorkspaceFeeDiscountsStudent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    admissionNumber == otherTyped.admissionNumber;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, admissionNumber.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (admissionNumber != null) {
      json['admissionNumber'] = nativeToJson<String?>(admissionNumber);
    }
    return json;
  }

  GetFeeManagementWorkspaceFeeDiscountsStudent({
    required this.id,
    required this.name,
    this.admissionNumber,
  });
}

@immutable
class GetFeeManagementWorkspaceFeeDiscountsFeeStructure {
  final String id;
  final String name;
  GetFeeManagementWorkspaceFeeDiscountsFeeStructure.fromJson(dynamic json):
  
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

    final GetFeeManagementWorkspaceFeeDiscountsFeeStructure otherTyped = other as GetFeeManagementWorkspaceFeeDiscountsFeeStructure;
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

  GetFeeManagementWorkspaceFeeDiscountsFeeStructure({
    required this.id,
    required this.name,
  });
}

@immutable
class GetFeeManagementWorkspaceFeeDiscountsFeeComponent {
  final String id;
  final String name;
  GetFeeManagementWorkspaceFeeDiscountsFeeComponent.fromJson(dynamic json):
  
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

    final GetFeeManagementWorkspaceFeeDiscountsFeeComponent otherTyped = other as GetFeeManagementWorkspaceFeeDiscountsFeeComponent;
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

  GetFeeManagementWorkspaceFeeDiscountsFeeComponent({
    required this.id,
    required this.name,
  });
}

@immutable
class GetFeeManagementWorkspaceStudentFeeAssignments {
  final String id;
  final String studentId;
  final String feeStructureId;
  final double totalAmount;
  final DateTime assignedDate;
  final GetFeeManagementWorkspaceStudentFeeAssignmentsStudent student;
  final GetFeeManagementWorkspaceStudentFeeAssignmentsFeeStructure feeStructure;
  GetFeeManagementWorkspaceStudentFeeAssignments.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  feeStructureId = nativeFromJson<String>(json['feeStructureId']),
  totalAmount = nativeFromJson<double>(json['totalAmount']),
  assignedDate = nativeFromJson<DateTime>(json['assignedDate']),
  student = GetFeeManagementWorkspaceStudentFeeAssignmentsStudent.fromJson(json['student']),
  feeStructure = GetFeeManagementWorkspaceStudentFeeAssignmentsFeeStructure.fromJson(json['feeStructure']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceStudentFeeAssignments otherTyped = other as GetFeeManagementWorkspaceStudentFeeAssignments;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    feeStructureId == otherTyped.feeStructureId && 
    totalAmount == otherTyped.totalAmount && 
    assignedDate == otherTyped.assignedDate && 
    student == otherTyped.student && 
    feeStructure == otherTyped.feeStructure;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, feeStructureId.hashCode, totalAmount.hashCode, assignedDate.hashCode, student.hashCode, feeStructure.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['studentId'] = nativeToJson<String>(studentId);
    json['feeStructureId'] = nativeToJson<String>(feeStructureId);
    json['totalAmount'] = nativeToJson<double>(totalAmount);
    json['assignedDate'] = nativeToJson<DateTime>(assignedDate);
    json['student'] = student.toJson();
    json['feeStructure'] = feeStructure.toJson();
    return json;
  }

  GetFeeManagementWorkspaceStudentFeeAssignments({
    required this.id,
    required this.studentId,
    required this.feeStructureId,
    required this.totalAmount,
    required this.assignedDate,
    required this.student,
    required this.feeStructure,
  });
}

@immutable
class GetFeeManagementWorkspaceStudentFeeAssignmentsStudent {
  final String id;
  final String name;
  final String? admissionNumber;
  final String? parentPhone;
  final GetFeeManagementWorkspaceStudentFeeAssignmentsStudentSchoolClass schoolClass;
  GetFeeManagementWorkspaceStudentFeeAssignmentsStudent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  admissionNumber = json['admissionNumber'] == null ? null : nativeFromJson<String>(json['admissionNumber']),
  parentPhone = json['parentPhone'] == null ? null : nativeFromJson<String>(json['parentPhone']),
  schoolClass = GetFeeManagementWorkspaceStudentFeeAssignmentsStudentSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceStudentFeeAssignmentsStudent otherTyped = other as GetFeeManagementWorkspaceStudentFeeAssignmentsStudent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    admissionNumber == otherTyped.admissionNumber && 
    parentPhone == otherTyped.parentPhone && 
    schoolClass == otherTyped.schoolClass;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, admissionNumber.hashCode, parentPhone.hashCode, schoolClass.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (admissionNumber != null) {
      json['admissionNumber'] = nativeToJson<String?>(admissionNumber);
    }
    if (parentPhone != null) {
      json['parentPhone'] = nativeToJson<String?>(parentPhone);
    }
    json['schoolClass'] = schoolClass.toJson();
    return json;
  }

  GetFeeManagementWorkspaceStudentFeeAssignmentsStudent({
    required this.id,
    required this.name,
    this.admissionNumber,
    this.parentPhone,
    required this.schoolClass,
  });
}

@immutable
class GetFeeManagementWorkspaceStudentFeeAssignmentsStudentSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetFeeManagementWorkspaceStudentFeeAssignmentsStudentSchoolClass.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  academicYearId = nativeFromJson<String>(json['academicYearId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceStudentFeeAssignmentsStudentSchoolClass otherTyped = other as GetFeeManagementWorkspaceStudentFeeAssignmentsStudentSchoolClass;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    academicYearId == otherTyped.academicYearId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode, academicYearId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    return json;
  }

  GetFeeManagementWorkspaceStudentFeeAssignmentsStudentSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetFeeManagementWorkspaceStudentFeeAssignmentsFeeStructure {
  final String id;
  final String name;
  GetFeeManagementWorkspaceStudentFeeAssignmentsFeeStructure.fromJson(dynamic json):
  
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

    final GetFeeManagementWorkspaceStudentFeeAssignmentsFeeStructure otherTyped = other as GetFeeManagementWorkspaceStudentFeeAssignmentsFeeStructure;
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

  GetFeeManagementWorkspaceStudentFeeAssignmentsFeeStructure({
    required this.id,
    required this.name,
  });
}

@immutable
class GetFeeManagementWorkspaceNonAcademicFeeItems {
  final String id;
  final String organizationId;
  final String branchId;
  final String title;
  final double amount;
  final DateTime dueDate;
  final String category;
  final String? description;
  final bool isActive;
  final Timestamp createdAt;
  GetFeeManagementWorkspaceNonAcademicFeeItems.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  title = nativeFromJson<String>(json['title']),
  amount = nativeFromJson<double>(json['amount']),
  dueDate = nativeFromJson<DateTime>(json['dueDate']),
  category = nativeFromJson<String>(json['category']),
  description = json['description'] == null ? null : nativeFromJson<String>(json['description']),
  isActive = nativeFromJson<bool>(json['isActive']),
  createdAt = Timestamp.fromJson(json['createdAt']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceNonAcademicFeeItems otherTyped = other as GetFeeManagementWorkspaceNonAcademicFeeItems;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    title == otherTyped.title && 
    amount == otherTyped.amount && 
    dueDate == otherTyped.dueDate && 
    category == otherTyped.category && 
    description == otherTyped.description && 
    isActive == otherTyped.isActive && 
    createdAt == otherTyped.createdAt;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, title.hashCode, amount.hashCode, dueDate.hashCode, category.hashCode, description.hashCode, isActive.hashCode, createdAt.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['title'] = nativeToJson<String>(title);
    json['amount'] = nativeToJson<double>(amount);
    json['dueDate'] = nativeToJson<DateTime>(dueDate);
    json['category'] = nativeToJson<String>(category);
    if (description != null) {
      json['description'] = nativeToJson<String?>(description);
    }
    json['isActive'] = nativeToJson<bool>(isActive);
    json['createdAt'] = createdAt.toJson();
    return json;
  }

  GetFeeManagementWorkspaceNonAcademicFeeItems({
    required this.id,
    required this.organizationId,
    required this.branchId,
    required this.title,
    required this.amount,
    required this.dueDate,
    required this.category,
    this.description,
    required this.isActive,
    required this.createdAt,
  });
}

@immutable
class GetFeeManagementWorkspaceNonAcademicFeeAssignments {
  final String id;
  final String studentId;
  final String nonAcademicFeeItemId;
  final double totalAmount;
  final DateTime assignedDate;
  final String status;
  final DateTime? paidDate;
  final Timestamp? closedAt;
  final String? statusNote;
  final Timestamp updatedAt;
  final GetFeeManagementWorkspaceNonAcademicFeeAssignmentsStudent student;
  final GetFeeManagementWorkspaceNonAcademicFeeAssignmentsNonAcademicFeeItem nonAcademicFeeItem;
  GetFeeManagementWorkspaceNonAcademicFeeAssignments.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  nonAcademicFeeItemId = nativeFromJson<String>(json['nonAcademicFeeItemId']),
  totalAmount = nativeFromJson<double>(json['totalAmount']),
  assignedDate = nativeFromJson<DateTime>(json['assignedDate']),
  status = nativeFromJson<String>(json['status']),
  paidDate = json['paidDate'] == null ? null : nativeFromJson<DateTime>(json['paidDate']),
  closedAt = json['closedAt'] == null ? null : Timestamp.fromJson(json['closedAt']),
  statusNote = json['statusNote'] == null ? null : nativeFromJson<String>(json['statusNote']),
  updatedAt = Timestamp.fromJson(json['updatedAt']),
  student = GetFeeManagementWorkspaceNonAcademicFeeAssignmentsStudent.fromJson(json['student']),
  nonAcademicFeeItem = GetFeeManagementWorkspaceNonAcademicFeeAssignmentsNonAcademicFeeItem.fromJson(json['nonAcademicFeeItem']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceNonAcademicFeeAssignments otherTyped = other as GetFeeManagementWorkspaceNonAcademicFeeAssignments;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    nonAcademicFeeItemId == otherTyped.nonAcademicFeeItemId && 
    totalAmount == otherTyped.totalAmount && 
    assignedDate == otherTyped.assignedDate && 
    status == otherTyped.status && 
    paidDate == otherTyped.paidDate && 
    closedAt == otherTyped.closedAt && 
    statusNote == otherTyped.statusNote && 
    updatedAt == otherTyped.updatedAt && 
    student == otherTyped.student && 
    nonAcademicFeeItem == otherTyped.nonAcademicFeeItem;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, nonAcademicFeeItemId.hashCode, totalAmount.hashCode, assignedDate.hashCode, status.hashCode, paidDate.hashCode, closedAt.hashCode, statusNote.hashCode, updatedAt.hashCode, student.hashCode, nonAcademicFeeItem.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['studentId'] = nativeToJson<String>(studentId);
    json['nonAcademicFeeItemId'] = nativeToJson<String>(nonAcademicFeeItemId);
    json['totalAmount'] = nativeToJson<double>(totalAmount);
    json['assignedDate'] = nativeToJson<DateTime>(assignedDate);
    json['status'] = nativeToJson<String>(status);
    if (paidDate != null) {
      json['paidDate'] = nativeToJson<DateTime?>(paidDate);
    }
    if (closedAt != null) {
      json['closedAt'] = closedAt!.toJson();
    }
    if (statusNote != null) {
      json['statusNote'] = nativeToJson<String?>(statusNote);
    }
    json['updatedAt'] = updatedAt.toJson();
    json['student'] = student.toJson();
    json['nonAcademicFeeItem'] = nonAcademicFeeItem.toJson();
    return json;
  }

  GetFeeManagementWorkspaceNonAcademicFeeAssignments({
    required this.id,
    required this.studentId,
    required this.nonAcademicFeeItemId,
    required this.totalAmount,
    required this.assignedDate,
    required this.status,
    this.paidDate,
    this.closedAt,
    this.statusNote,
    required this.updatedAt,
    required this.student,
    required this.nonAcademicFeeItem,
  });
}

@immutable
class GetFeeManagementWorkspaceNonAcademicFeeAssignmentsStudent {
  final String id;
  final String name;
  final String? admissionNumber;
  final String? parentPhone;
  final GetFeeManagementWorkspaceNonAcademicFeeAssignmentsStudentSchoolClass schoolClass;
  GetFeeManagementWorkspaceNonAcademicFeeAssignmentsStudent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  admissionNumber = json['admissionNumber'] == null ? null : nativeFromJson<String>(json['admissionNumber']),
  parentPhone = json['parentPhone'] == null ? null : nativeFromJson<String>(json['parentPhone']),
  schoolClass = GetFeeManagementWorkspaceNonAcademicFeeAssignmentsStudentSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceNonAcademicFeeAssignmentsStudent otherTyped = other as GetFeeManagementWorkspaceNonAcademicFeeAssignmentsStudent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    admissionNumber == otherTyped.admissionNumber && 
    parentPhone == otherTyped.parentPhone && 
    schoolClass == otherTyped.schoolClass;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, admissionNumber.hashCode, parentPhone.hashCode, schoolClass.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (admissionNumber != null) {
      json['admissionNumber'] = nativeToJson<String?>(admissionNumber);
    }
    if (parentPhone != null) {
      json['parentPhone'] = nativeToJson<String?>(parentPhone);
    }
    json['schoolClass'] = schoolClass.toJson();
    return json;
  }

  GetFeeManagementWorkspaceNonAcademicFeeAssignmentsStudent({
    required this.id,
    required this.name,
    this.admissionNumber,
    this.parentPhone,
    required this.schoolClass,
  });
}

@immutable
class GetFeeManagementWorkspaceNonAcademicFeeAssignmentsStudentSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetFeeManagementWorkspaceNonAcademicFeeAssignmentsStudentSchoolClass.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  academicYearId = nativeFromJson<String>(json['academicYearId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceNonAcademicFeeAssignmentsStudentSchoolClass otherTyped = other as GetFeeManagementWorkspaceNonAcademicFeeAssignmentsStudentSchoolClass;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    academicYearId == otherTyped.academicYearId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode, academicYearId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    return json;
  }

  GetFeeManagementWorkspaceNonAcademicFeeAssignmentsStudentSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetFeeManagementWorkspaceNonAcademicFeeAssignmentsNonAcademicFeeItem {
  final String id;
  final String title;
  final double amount;
  final DateTime dueDate;
  final String category;
  GetFeeManagementWorkspaceNonAcademicFeeAssignmentsNonAcademicFeeItem.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  title = nativeFromJson<String>(json['title']),
  amount = nativeFromJson<double>(json['amount']),
  dueDate = nativeFromJson<DateTime>(json['dueDate']),
  category = nativeFromJson<String>(json['category']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceNonAcademicFeeAssignmentsNonAcademicFeeItem otherTyped = other as GetFeeManagementWorkspaceNonAcademicFeeAssignmentsNonAcademicFeeItem;
    return id == otherTyped.id && 
    title == otherTyped.title && 
    amount == otherTyped.amount && 
    dueDate == otherTyped.dueDate && 
    category == otherTyped.category;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, title.hashCode, amount.hashCode, dueDate.hashCode, category.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['title'] = nativeToJson<String>(title);
    json['amount'] = nativeToJson<double>(amount);
    json['dueDate'] = nativeToJson<DateTime>(dueDate);
    json['category'] = nativeToJson<String>(category);
    return json;
  }

  GetFeeManagementWorkspaceNonAcademicFeeAssignmentsNonAcademicFeeItem({
    required this.id,
    required this.title,
    required this.amount,
    required this.dueDate,
    required this.category,
  });
}

@immutable
class GetFeeManagementWorkspaceFeePayments {
  final String id;
  final String studentId;
  final double amountPaid;
  final DateTime paymentDate;
  final String paymentMode;
  final String? reference;
  final GetFeeManagementWorkspaceFeePaymentsStudent student;
  GetFeeManagementWorkspaceFeePayments.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  amountPaid = nativeFromJson<double>(json['amountPaid']),
  paymentDate = nativeFromJson<DateTime>(json['paymentDate']),
  paymentMode = nativeFromJson<String>(json['paymentMode']),
  reference = json['reference'] == null ? null : nativeFromJson<String>(json['reference']),
  student = GetFeeManagementWorkspaceFeePaymentsStudent.fromJson(json['student']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceFeePayments otherTyped = other as GetFeeManagementWorkspaceFeePayments;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    amountPaid == otherTyped.amountPaid && 
    paymentDate == otherTyped.paymentDate && 
    paymentMode == otherTyped.paymentMode && 
    reference == otherTyped.reference && 
    student == otherTyped.student;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, amountPaid.hashCode, paymentDate.hashCode, paymentMode.hashCode, reference.hashCode, student.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['studentId'] = nativeToJson<String>(studentId);
    json['amountPaid'] = nativeToJson<double>(amountPaid);
    json['paymentDate'] = nativeToJson<DateTime>(paymentDate);
    json['paymentMode'] = nativeToJson<String>(paymentMode);
    if (reference != null) {
      json['reference'] = nativeToJson<String?>(reference);
    }
    json['student'] = student.toJson();
    return json;
  }

  GetFeeManagementWorkspaceFeePayments({
    required this.id,
    required this.studentId,
    required this.amountPaid,
    required this.paymentDate,
    required this.paymentMode,
    this.reference,
    required this.student,
  });
}

@immutable
class GetFeeManagementWorkspaceFeePaymentsStudent {
  final String id;
  final String name;
  GetFeeManagementWorkspaceFeePaymentsStudent.fromJson(dynamic json):
  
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

    final GetFeeManagementWorkspaceFeePaymentsStudent otherTyped = other as GetFeeManagementWorkspaceFeePaymentsStudent;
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

  GetFeeManagementWorkspaceFeePaymentsStudent({
    required this.id,
    required this.name,
  });
}

@immutable
class GetFeeManagementWorkspaceFeeReceipts {
  final String id;
  final String organizationId;
  final String branchId;
  final String studentId;
  final String feePaymentId;
  final String receiptNumber;
  final String status;
  final String feeTitle;
  final String feeCategory;
  final double subtotalAmount;
  final double discountAmount;
  final double paidAmount;
  final double balanceAfterPayment;
  final String paymentMode;
  final String? paymentReference;
  final String? receiptMetadata;
  final String issuedBy;
  final Timestamp issuedAt;
  final Timestamp? downloadedAt;
  final GetFeeManagementWorkspaceFeeReceiptsStudent student;
  final GetFeeManagementWorkspaceFeeReceiptsFeePayment feePayment;
  final GetFeeManagementWorkspaceFeeReceiptsIssuer issuer;
  GetFeeManagementWorkspaceFeeReceipts.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  studentId = nativeFromJson<String>(json['studentId']),
  feePaymentId = nativeFromJson<String>(json['feePaymentId']),
  receiptNumber = nativeFromJson<String>(json['receiptNumber']),
  status = nativeFromJson<String>(json['status']),
  feeTitle = nativeFromJson<String>(json['feeTitle']),
  feeCategory = nativeFromJson<String>(json['feeCategory']),
  subtotalAmount = nativeFromJson<double>(json['subtotalAmount']),
  discountAmount = nativeFromJson<double>(json['discountAmount']),
  paidAmount = nativeFromJson<double>(json['paidAmount']),
  balanceAfterPayment = nativeFromJson<double>(json['balanceAfterPayment']),
  paymentMode = nativeFromJson<String>(json['paymentMode']),
  paymentReference = json['paymentReference'] == null ? null : nativeFromJson<String>(json['paymentReference']),
  receiptMetadata = json['receiptMetadata'] == null ? null : nativeFromJson<String>(json['receiptMetadata']),
  issuedBy = nativeFromJson<String>(json['issuedBy']),
  issuedAt = Timestamp.fromJson(json['issuedAt']),
  downloadedAt = json['downloadedAt'] == null ? null : Timestamp.fromJson(json['downloadedAt']),
  student = GetFeeManagementWorkspaceFeeReceiptsStudent.fromJson(json['student']),
  feePayment = GetFeeManagementWorkspaceFeeReceiptsFeePayment.fromJson(json['feePayment']),
  issuer = GetFeeManagementWorkspaceFeeReceiptsIssuer.fromJson(json['issuer']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceFeeReceipts otherTyped = other as GetFeeManagementWorkspaceFeeReceipts;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    studentId == otherTyped.studentId && 
    feePaymentId == otherTyped.feePaymentId && 
    receiptNumber == otherTyped.receiptNumber && 
    status == otherTyped.status && 
    feeTitle == otherTyped.feeTitle && 
    feeCategory == otherTyped.feeCategory && 
    subtotalAmount == otherTyped.subtotalAmount && 
    discountAmount == otherTyped.discountAmount && 
    paidAmount == otherTyped.paidAmount && 
    balanceAfterPayment == otherTyped.balanceAfterPayment && 
    paymentMode == otherTyped.paymentMode && 
    paymentReference == otherTyped.paymentReference && 
    receiptMetadata == otherTyped.receiptMetadata && 
    issuedBy == otherTyped.issuedBy && 
    issuedAt == otherTyped.issuedAt && 
    downloadedAt == otherTyped.downloadedAt && 
    student == otherTyped.student && 
    feePayment == otherTyped.feePayment && 
    issuer == otherTyped.issuer;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, studentId.hashCode, feePaymentId.hashCode, receiptNumber.hashCode, status.hashCode, feeTitle.hashCode, feeCategory.hashCode, subtotalAmount.hashCode, discountAmount.hashCode, paidAmount.hashCode, balanceAfterPayment.hashCode, paymentMode.hashCode, paymentReference.hashCode, receiptMetadata.hashCode, issuedBy.hashCode, issuedAt.hashCode, downloadedAt.hashCode, student.hashCode, feePayment.hashCode, issuer.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['studentId'] = nativeToJson<String>(studentId);
    json['feePaymentId'] = nativeToJson<String>(feePaymentId);
    json['receiptNumber'] = nativeToJson<String>(receiptNumber);
    json['status'] = nativeToJson<String>(status);
    json['feeTitle'] = nativeToJson<String>(feeTitle);
    json['feeCategory'] = nativeToJson<String>(feeCategory);
    json['subtotalAmount'] = nativeToJson<double>(subtotalAmount);
    json['discountAmount'] = nativeToJson<double>(discountAmount);
    json['paidAmount'] = nativeToJson<double>(paidAmount);
    json['balanceAfterPayment'] = nativeToJson<double>(balanceAfterPayment);
    json['paymentMode'] = nativeToJson<String>(paymentMode);
    if (paymentReference != null) {
      json['paymentReference'] = nativeToJson<String?>(paymentReference);
    }
    if (receiptMetadata != null) {
      json['receiptMetadata'] = nativeToJson<String?>(receiptMetadata);
    }
    json['issuedBy'] = nativeToJson<String>(issuedBy);
    json['issuedAt'] = issuedAt.toJson();
    if (downloadedAt != null) {
      json['downloadedAt'] = downloadedAt!.toJson();
    }
    json['student'] = student.toJson();
    json['feePayment'] = feePayment.toJson();
    json['issuer'] = issuer.toJson();
    return json;
  }

  GetFeeManagementWorkspaceFeeReceipts({
    required this.id,
    required this.organizationId,
    required this.branchId,
    required this.studentId,
    required this.feePaymentId,
    required this.receiptNumber,
    required this.status,
    required this.feeTitle,
    required this.feeCategory,
    required this.subtotalAmount,
    required this.discountAmount,
    required this.paidAmount,
    required this.balanceAfterPayment,
    required this.paymentMode,
    this.paymentReference,
    this.receiptMetadata,
    required this.issuedBy,
    required this.issuedAt,
    this.downloadedAt,
    required this.student,
    required this.feePayment,
    required this.issuer,
  });
}

@immutable
class GetFeeManagementWorkspaceFeeReceiptsStudent {
  final String id;
  final String name;
  final String? admissionNumber;
  final String? parentPhone;
  final GetFeeManagementWorkspaceFeeReceiptsStudentSchoolClass schoolClass;
  GetFeeManagementWorkspaceFeeReceiptsStudent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  admissionNumber = json['admissionNumber'] == null ? null : nativeFromJson<String>(json['admissionNumber']),
  parentPhone = json['parentPhone'] == null ? null : nativeFromJson<String>(json['parentPhone']),
  schoolClass = GetFeeManagementWorkspaceFeeReceiptsStudentSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceFeeReceiptsStudent otherTyped = other as GetFeeManagementWorkspaceFeeReceiptsStudent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    admissionNumber == otherTyped.admissionNumber && 
    parentPhone == otherTyped.parentPhone && 
    schoolClass == otherTyped.schoolClass;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, admissionNumber.hashCode, parentPhone.hashCode, schoolClass.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (admissionNumber != null) {
      json['admissionNumber'] = nativeToJson<String?>(admissionNumber);
    }
    if (parentPhone != null) {
      json['parentPhone'] = nativeToJson<String?>(parentPhone);
    }
    json['schoolClass'] = schoolClass.toJson();
    return json;
  }

  GetFeeManagementWorkspaceFeeReceiptsStudent({
    required this.id,
    required this.name,
    this.admissionNumber,
    this.parentPhone,
    required this.schoolClass,
  });
}

@immutable
class GetFeeManagementWorkspaceFeeReceiptsStudentSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetFeeManagementWorkspaceFeeReceiptsStudentSchoolClass.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  academicYearId = nativeFromJson<String>(json['academicYearId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceFeeReceiptsStudentSchoolClass otherTyped = other as GetFeeManagementWorkspaceFeeReceiptsStudentSchoolClass;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    academicYearId == otherTyped.academicYearId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode, academicYearId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    return json;
  }

  GetFeeManagementWorkspaceFeeReceiptsStudentSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetFeeManagementWorkspaceFeeReceiptsFeePayment {
  final String id;
  final double amountPaid;
  final DateTime paymentDate;
  final String paymentMode;
  final String? reference;
  GetFeeManagementWorkspaceFeeReceiptsFeePayment.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  amountPaid = nativeFromJson<double>(json['amountPaid']),
  paymentDate = nativeFromJson<DateTime>(json['paymentDate']),
  paymentMode = nativeFromJson<String>(json['paymentMode']),
  reference = json['reference'] == null ? null : nativeFromJson<String>(json['reference']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceFeeReceiptsFeePayment otherTyped = other as GetFeeManagementWorkspaceFeeReceiptsFeePayment;
    return id == otherTyped.id && 
    amountPaid == otherTyped.amountPaid && 
    paymentDate == otherTyped.paymentDate && 
    paymentMode == otherTyped.paymentMode && 
    reference == otherTyped.reference;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, amountPaid.hashCode, paymentDate.hashCode, paymentMode.hashCode, reference.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['amountPaid'] = nativeToJson<double>(amountPaid);
    json['paymentDate'] = nativeToJson<DateTime>(paymentDate);
    json['paymentMode'] = nativeToJson<String>(paymentMode);
    if (reference != null) {
      json['reference'] = nativeToJson<String?>(reference);
    }
    return json;
  }

  GetFeeManagementWorkspaceFeeReceiptsFeePayment({
    required this.id,
    required this.amountPaid,
    required this.paymentDate,
    required this.paymentMode,
    this.reference,
  });
}

@immutable
class GetFeeManagementWorkspaceFeeReceiptsIssuer {
  final String id;
  final String name;
  GetFeeManagementWorkspaceFeeReceiptsIssuer.fromJson(dynamic json):
  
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

    final GetFeeManagementWorkspaceFeeReceiptsIssuer otherTyped = other as GetFeeManagementWorkspaceFeeReceiptsIssuer;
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

  GetFeeManagementWorkspaceFeeReceiptsIssuer({
    required this.id,
    required this.name,
  });
}

@immutable
class GetFeeManagementWorkspacePaymentGatewayReconciliations {
  final String id;
  final String organizationId;
  final String branchId;
  final String feePaymentId;
  final String provider;
  final String? providerOrderId;
  final String? providerPaymentId;
  final String? externalReference;
  final double expectedAmount;
  final double? receivedAmount;
  final String currency;
  final String status;
  final String? reconciledBy;
  final Timestamp? reconciledAt;
  final Timestamp createdAt;
  final Timestamp updatedAt;
  GetFeeManagementWorkspacePaymentGatewayReconciliations.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  feePaymentId = nativeFromJson<String>(json['feePaymentId']),
  provider = nativeFromJson<String>(json['provider']),
  providerOrderId = json['providerOrderId'] == null ? null : nativeFromJson<String>(json['providerOrderId']),
  providerPaymentId = json['providerPaymentId'] == null ? null : nativeFromJson<String>(json['providerPaymentId']),
  externalReference = json['externalReference'] == null ? null : nativeFromJson<String>(json['externalReference']),
  expectedAmount = nativeFromJson<double>(json['expectedAmount']),
  receivedAmount = json['receivedAmount'] == null ? null : nativeFromJson<double>(json['receivedAmount']),
  currency = nativeFromJson<String>(json['currency']),
  status = nativeFromJson<String>(json['status']),
  reconciledBy = json['reconciledBy'] == null ? null : nativeFromJson<String>(json['reconciledBy']),
  reconciledAt = json['reconciledAt'] == null ? null : Timestamp.fromJson(json['reconciledAt']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  updatedAt = Timestamp.fromJson(json['updatedAt']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspacePaymentGatewayReconciliations otherTyped = other as GetFeeManagementWorkspacePaymentGatewayReconciliations;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    feePaymentId == otherTyped.feePaymentId && 
    provider == otherTyped.provider && 
    providerOrderId == otherTyped.providerOrderId && 
    providerPaymentId == otherTyped.providerPaymentId && 
    externalReference == otherTyped.externalReference && 
    expectedAmount == otherTyped.expectedAmount && 
    receivedAmount == otherTyped.receivedAmount && 
    currency == otherTyped.currency && 
    status == otherTyped.status && 
    reconciledBy == otherTyped.reconciledBy && 
    reconciledAt == otherTyped.reconciledAt && 
    createdAt == otherTyped.createdAt && 
    updatedAt == otherTyped.updatedAt;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, feePaymentId.hashCode, provider.hashCode, providerOrderId.hashCode, providerPaymentId.hashCode, externalReference.hashCode, expectedAmount.hashCode, receivedAmount.hashCode, currency.hashCode, status.hashCode, reconciledBy.hashCode, reconciledAt.hashCode, createdAt.hashCode, updatedAt.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['feePaymentId'] = nativeToJson<String>(feePaymentId);
    json['provider'] = nativeToJson<String>(provider);
    if (providerOrderId != null) {
      json['providerOrderId'] = nativeToJson<String?>(providerOrderId);
    }
    if (providerPaymentId != null) {
      json['providerPaymentId'] = nativeToJson<String?>(providerPaymentId);
    }
    if (externalReference != null) {
      json['externalReference'] = nativeToJson<String?>(externalReference);
    }
    json['expectedAmount'] = nativeToJson<double>(expectedAmount);
    if (receivedAmount != null) {
      json['receivedAmount'] = nativeToJson<double?>(receivedAmount);
    }
    json['currency'] = nativeToJson<String>(currency);
    json['status'] = nativeToJson<String>(status);
    if (reconciledBy != null) {
      json['reconciledBy'] = nativeToJson<String?>(reconciledBy);
    }
    if (reconciledAt != null) {
      json['reconciledAt'] = reconciledAt!.toJson();
    }
    json['createdAt'] = createdAt.toJson();
    json['updatedAt'] = updatedAt.toJson();
    return json;
  }

  GetFeeManagementWorkspacePaymentGatewayReconciliations({
    required this.id,
    required this.organizationId,
    required this.branchId,
    required this.feePaymentId,
    required this.provider,
    this.providerOrderId,
    this.providerPaymentId,
    this.externalReference,
    required this.expectedAmount,
    this.receivedAmount,
    required this.currency,
    required this.status,
    this.reconciledBy,
    this.reconciledAt,
    required this.createdAt,
    required this.updatedAt,
  });
}

@immutable
class GetFeeManagementWorkspaceFeeReminders {
  final String id;
  final String studentId;
  final String message;
  final Timestamp sentAt;
  final String category;
  final String status;
  final GetFeeManagementWorkspaceFeeRemindersStudent student;
  GetFeeManagementWorkspaceFeeReminders.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  message = nativeFromJson<String>(json['message']),
  sentAt = Timestamp.fromJson(json['sentAt']),
  category = nativeFromJson<String>(json['category']),
  status = nativeFromJson<String>(json['status']),
  student = GetFeeManagementWorkspaceFeeRemindersStudent.fromJson(json['student']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceFeeReminders otherTyped = other as GetFeeManagementWorkspaceFeeReminders;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    message == otherTyped.message && 
    sentAt == otherTyped.sentAt && 
    category == otherTyped.category && 
    status == otherTyped.status && 
    student == otherTyped.student;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, message.hashCode, sentAt.hashCode, category.hashCode, status.hashCode, student.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['studentId'] = nativeToJson<String>(studentId);
    json['message'] = nativeToJson<String>(message);
    json['sentAt'] = sentAt.toJson();
    json['category'] = nativeToJson<String>(category);
    json['status'] = nativeToJson<String>(status);
    json['student'] = student.toJson();
    return json;
  }

  GetFeeManagementWorkspaceFeeReminders({
    required this.id,
    required this.studentId,
    required this.message,
    required this.sentAt,
    required this.category,
    required this.status,
    required this.student,
  });
}

@immutable
class GetFeeManagementWorkspaceFeeRemindersStudent {
  final String id;
  final String name;
  final String? parentPhone;
  GetFeeManagementWorkspaceFeeRemindersStudent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  parentPhone = json['parentPhone'] == null ? null : nativeFromJson<String>(json['parentPhone']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceFeeRemindersStudent otherTyped = other as GetFeeManagementWorkspaceFeeRemindersStudent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    parentPhone == otherTyped.parentPhone;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, parentPhone.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (parentPhone != null) {
      json['parentPhone'] = nativeToJson<String?>(parentPhone);
    }
    return json;
  }

  GetFeeManagementWorkspaceFeeRemindersStudent({
    required this.id,
    required this.name,
    this.parentPhone,
  });
}

@immutable
class GetFeeManagementWorkspaceData {
  final List<GetFeeManagementWorkspaceAcademicYears> academicYears;
  final List<GetFeeManagementWorkspaceClasses> classes;
  final List<GetFeeManagementWorkspaceStudents> students;
  final List<GetFeeManagementWorkspaceBranchFeeSettings> branchFeeSettings;
  final List<GetFeeManagementWorkspaceFeeStructures> feeStructures;
  final List<GetFeeManagementWorkspaceFeeComponents> feeComponents;
  final List<GetFeeManagementWorkspaceFeeGradeMappings> feeGradeMappings;
  final List<GetFeeManagementWorkspaceFeeInstallments> feeInstallments;
  final List<GetFeeManagementWorkspaceFeeDiscounts> feeDiscounts;
  final List<GetFeeManagementWorkspaceStudentFeeAssignments> studentFeeAssignments;
  final List<GetFeeManagementWorkspaceNonAcademicFeeItems> nonAcademicFeeItems;
  final List<GetFeeManagementWorkspaceNonAcademicFeeAssignments> nonAcademicFeeAssignments;
  final List<GetFeeManagementWorkspaceFeePayments> feePayments;
  final List<GetFeeManagementWorkspaceFeeReceipts> feeReceipts;
  final List<GetFeeManagementWorkspacePaymentGatewayReconciliations> paymentGatewayReconciliations;
  final List<GetFeeManagementWorkspaceFeeReminders> feeReminders;
  GetFeeManagementWorkspaceData.fromJson(dynamic json):
  
  academicYears = (json['academicYears'] as List<dynamic>)
        .map((e) => GetFeeManagementWorkspaceAcademicYears.fromJson(e))
        .toList(),
  classes = (json['classes'] as List<dynamic>)
        .map((e) => GetFeeManagementWorkspaceClasses.fromJson(e))
        .toList(),
  students = (json['students'] as List<dynamic>)
        .map((e) => GetFeeManagementWorkspaceStudents.fromJson(e))
        .toList(),
  branchFeeSettings = (json['branchFeeSettings'] as List<dynamic>)
        .map((e) => GetFeeManagementWorkspaceBranchFeeSettings.fromJson(e))
        .toList(),
  feeStructures = (json['feeStructures'] as List<dynamic>)
        .map((e) => GetFeeManagementWorkspaceFeeStructures.fromJson(e))
        .toList(),
  feeComponents = (json['feeComponents'] as List<dynamic>)
        .map((e) => GetFeeManagementWorkspaceFeeComponents.fromJson(e))
        .toList(),
  feeGradeMappings = (json['feeGradeMappings'] as List<dynamic>)
        .map((e) => GetFeeManagementWorkspaceFeeGradeMappings.fromJson(e))
        .toList(),
  feeInstallments = (json['feeInstallments'] as List<dynamic>)
        .map((e) => GetFeeManagementWorkspaceFeeInstallments.fromJson(e))
        .toList(),
  feeDiscounts = (json['feeDiscounts'] as List<dynamic>)
        .map((e) => GetFeeManagementWorkspaceFeeDiscounts.fromJson(e))
        .toList(),
  studentFeeAssignments = (json['studentFeeAssignments'] as List<dynamic>)
        .map((e) => GetFeeManagementWorkspaceStudentFeeAssignments.fromJson(e))
        .toList(),
  nonAcademicFeeItems = (json['nonAcademicFeeItems'] as List<dynamic>)
        .map((e) => GetFeeManagementWorkspaceNonAcademicFeeItems.fromJson(e))
        .toList(),
  nonAcademicFeeAssignments = (json['nonAcademicFeeAssignments'] as List<dynamic>)
        .map((e) => GetFeeManagementWorkspaceNonAcademicFeeAssignments.fromJson(e))
        .toList(),
  feePayments = (json['feePayments'] as List<dynamic>)
        .map((e) => GetFeeManagementWorkspaceFeePayments.fromJson(e))
        .toList(),
  feeReceipts = (json['feeReceipts'] as List<dynamic>)
        .map((e) => GetFeeManagementWorkspaceFeeReceipts.fromJson(e))
        .toList(),
  paymentGatewayReconciliations = (json['paymentGatewayReconciliations'] as List<dynamic>)
        .map((e) => GetFeeManagementWorkspacePaymentGatewayReconciliations.fromJson(e))
        .toList(),
  feeReminders = (json['feeReminders'] as List<dynamic>)
        .map((e) => GetFeeManagementWorkspaceFeeReminders.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceData otherTyped = other as GetFeeManagementWorkspaceData;
    return academicYears == otherTyped.academicYears && 
    classes == otherTyped.classes && 
    students == otherTyped.students && 
    branchFeeSettings == otherTyped.branchFeeSettings && 
    feeStructures == otherTyped.feeStructures && 
    feeComponents == otherTyped.feeComponents && 
    feeGradeMappings == otherTyped.feeGradeMappings && 
    feeInstallments == otherTyped.feeInstallments && 
    feeDiscounts == otherTyped.feeDiscounts && 
    studentFeeAssignments == otherTyped.studentFeeAssignments && 
    nonAcademicFeeItems == otherTyped.nonAcademicFeeItems && 
    nonAcademicFeeAssignments == otherTyped.nonAcademicFeeAssignments && 
    feePayments == otherTyped.feePayments && 
    feeReceipts == otherTyped.feeReceipts && 
    paymentGatewayReconciliations == otherTyped.paymentGatewayReconciliations && 
    feeReminders == otherTyped.feeReminders;
    
  }
  @override
  int get hashCode => Object.hashAll([academicYears.hashCode, classes.hashCode, students.hashCode, branchFeeSettings.hashCode, feeStructures.hashCode, feeComponents.hashCode, feeGradeMappings.hashCode, feeInstallments.hashCode, feeDiscounts.hashCode, studentFeeAssignments.hashCode, nonAcademicFeeItems.hashCode, nonAcademicFeeAssignments.hashCode, feePayments.hashCode, feeReceipts.hashCode, paymentGatewayReconciliations.hashCode, feeReminders.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['academicYears'] = academicYears.map((e) => e.toJson()).toList();
    json['classes'] = classes.map((e) => e.toJson()).toList();
    json['students'] = students.map((e) => e.toJson()).toList();
    json['branchFeeSettings'] = branchFeeSettings.map((e) => e.toJson()).toList();
    json['feeStructures'] = feeStructures.map((e) => e.toJson()).toList();
    json['feeComponents'] = feeComponents.map((e) => e.toJson()).toList();
    json['feeGradeMappings'] = feeGradeMappings.map((e) => e.toJson()).toList();
    json['feeInstallments'] = feeInstallments.map((e) => e.toJson()).toList();
    json['feeDiscounts'] = feeDiscounts.map((e) => e.toJson()).toList();
    json['studentFeeAssignments'] = studentFeeAssignments.map((e) => e.toJson()).toList();
    json['nonAcademicFeeItems'] = nonAcademicFeeItems.map((e) => e.toJson()).toList();
    json['nonAcademicFeeAssignments'] = nonAcademicFeeAssignments.map((e) => e.toJson()).toList();
    json['feePayments'] = feePayments.map((e) => e.toJson()).toList();
    json['feeReceipts'] = feeReceipts.map((e) => e.toJson()).toList();
    json['paymentGatewayReconciliations'] = paymentGatewayReconciliations.map((e) => e.toJson()).toList();
    json['feeReminders'] = feeReminders.map((e) => e.toJson()).toList();
    return json;
  }

  GetFeeManagementWorkspaceData({
    required this.academicYears,
    required this.classes,
    required this.students,
    required this.branchFeeSettings,
    required this.feeStructures,
    required this.feeComponents,
    required this.feeGradeMappings,
    required this.feeInstallments,
    required this.feeDiscounts,
    required this.studentFeeAssignments,
    required this.nonAcademicFeeItems,
    required this.nonAcademicFeeAssignments,
    required this.feePayments,
    required this.feeReceipts,
    required this.paymentGatewayReconciliations,
    required this.feeReminders,
  });
}

@immutable
class GetFeeManagementWorkspaceVariables {
  final String branchId;
  late final Optional<int>limit;
  late final Optional<int>offset;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetFeeManagementWorkspaceVariables.fromJson(Map<String, dynamic> json):
  
  branchId = nativeFromJson<String>(json['branchId']) {
  
  
  
    limit = Optional.optional(nativeFromJson, nativeToJson);
    limit.value = json['limit'] == null ? null : nativeFromJson<int>(json['limit']);
  
  
    offset = Optional.optional(nativeFromJson, nativeToJson);
    offset.value = json['offset'] == null ? null : nativeFromJson<int>(json['offset']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetFeeManagementWorkspaceVariables otherTyped = other as GetFeeManagementWorkspaceVariables;
    return branchId == otherTyped.branchId && 
    limit == otherTyped.limit && 
    offset == otherTyped.offset;
    
  }
  @override
  int get hashCode => Object.hashAll([branchId.hashCode, limit.hashCode, offset.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branchId'] = nativeToJson<String>(branchId);
    if(limit.state == OptionalState.set) {
      json['limit'] = limit.toJson();
    }
    if(offset.state == OptionalState.set) {
      json['offset'] = offset.toJson();
    }
    return json;
  }

  GetFeeManagementWorkspaceVariables({
    required this.branchId,
    required this.limit,
    required this.offset,
  });
}

