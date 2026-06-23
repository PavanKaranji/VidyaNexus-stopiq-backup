part of 'schoolerp.dart';

class GetParentWorkspaceVariablesBuilder {
  DateTime date;
  Optional<int> _limit = Optional.optional(nativeFromJson, nativeToJson);
  Optional<int> _offset = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  GetParentWorkspaceVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetParentWorkspaceVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  GetParentWorkspaceVariablesBuilder(this._dataConnect, {required  this.date,});
  Deserializer<GetParentWorkspaceData> dataDeserializer = (dynamic json)  => GetParentWorkspaceData.fromJson(jsonDecode(json));
  Serializer<GetParentWorkspaceVariables> varsSerializer = (GetParentWorkspaceVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetParentWorkspaceData, GetParentWorkspaceVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetParentWorkspaceData, GetParentWorkspaceVariables> ref() {
    GetParentWorkspaceVariables vars= GetParentWorkspaceVariables(date: date,limit: _limit,offset: _offset,);
    return _dataConnect.query("GetParentWorkspace", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetParentWorkspaceStudents {
  final String id;
  final String name;
  final DateTime? dob;
  final String classId;
  final GetParentWorkspaceStudentsSchoolClass schoolClass;
  GetParentWorkspaceStudents.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  dob = json['dob'] == null ? null : nativeFromJson<DateTime>(json['dob']),
  classId = nativeFromJson<String>(json['classId']),
  schoolClass = GetParentWorkspaceStudentsSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceStudents otherTyped = other as GetParentWorkspaceStudents;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    dob == otherTyped.dob && 
    classId == otherTyped.classId && 
    schoolClass == otherTyped.schoolClass;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, dob.hashCode, classId.hashCode, schoolClass.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (dob != null) {
      json['dob'] = nativeToJson<DateTime?>(dob);
    }
    json['classId'] = nativeToJson<String>(classId);
    json['schoolClass'] = schoolClass.toJson();
    return json;
  }

  GetParentWorkspaceStudents({
    required this.id,
    required this.name,
    this.dob,
    required this.classId,
    required this.schoolClass,
  });
}

@immutable
class GetParentWorkspaceStudentsSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String branchId;
  GetParentWorkspaceStudentsSchoolClass.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  branchId = nativeFromJson<String>(json['branchId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceStudentsSchoolClass otherTyped = other as GetParentWorkspaceStudentsSchoolClass;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    branchId == otherTyped.branchId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode, branchId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    json['branchId'] = nativeToJson<String>(branchId);
    return json;
  }

  GetParentWorkspaceStudentsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.branchId,
  });
}

@immutable
class GetParentWorkspaceStudentLanguageSelections {
  final String id;
  final String studentId;
  final String languageOptionId;
  final String? classSubjectId;
  final String languageSlot;
  final GetParentWorkspaceStudentLanguageSelectionsLanguageOption languageOption;
  final GetParentWorkspaceStudentLanguageSelectionsClassSubject? classSubject;
  GetParentWorkspaceStudentLanguageSelections.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  languageOptionId = nativeFromJson<String>(json['languageOptionId']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  languageSlot = nativeFromJson<String>(json['languageSlot']),
  languageOption = GetParentWorkspaceStudentLanguageSelectionsLanguageOption.fromJson(json['languageOption']),
  classSubject = json['classSubject'] == null ? null : GetParentWorkspaceStudentLanguageSelectionsClassSubject.fromJson(json['classSubject']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceStudentLanguageSelections otherTyped = other as GetParentWorkspaceStudentLanguageSelections;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    languageOptionId == otherTyped.languageOptionId && 
    classSubjectId == otherTyped.classSubjectId && 
    languageSlot == otherTyped.languageSlot && 
    languageOption == otherTyped.languageOption && 
    classSubject == otherTyped.classSubject;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, languageOptionId.hashCode, classSubjectId.hashCode, languageSlot.hashCode, languageOption.hashCode, classSubject.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['studentId'] = nativeToJson<String>(studentId);
    json['languageOptionId'] = nativeToJson<String>(languageOptionId);
    if (classSubjectId != null) {
      json['classSubjectId'] = nativeToJson<String?>(classSubjectId);
    }
    json['languageSlot'] = nativeToJson<String>(languageSlot);
    json['languageOption'] = languageOption.toJson();
    if (classSubject != null) {
      json['classSubject'] = classSubject!.toJson();
    }
    return json;
  }

  GetParentWorkspaceStudentLanguageSelections({
    required this.id,
    required this.studentId,
    required this.languageOptionId,
    this.classSubjectId,
    required this.languageSlot,
    required this.languageOption,
    this.classSubject,
  });
}

@immutable
class GetParentWorkspaceStudentLanguageSelectionsLanguageOption {
  final String id;
  final String name;
  final String? code;
  GetParentWorkspaceStudentLanguageSelectionsLanguageOption.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  code = json['code'] == null ? null : nativeFromJson<String>(json['code']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceStudentLanguageSelectionsLanguageOption otherTyped = other as GetParentWorkspaceStudentLanguageSelectionsLanguageOption;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    code == otherTyped.code;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, code.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (code != null) {
      json['code'] = nativeToJson<String?>(code);
    }
    return json;
  }

  GetParentWorkspaceStudentLanguageSelectionsLanguageOption({
    required this.id,
    required this.name,
    this.code,
  });
}

@immutable
class GetParentWorkspaceStudentLanguageSelectionsClassSubject {
  final String id;
  final String subjectName;
  final String? teacherId;
  GetParentWorkspaceStudentLanguageSelectionsClassSubject.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  subjectName = nativeFromJson<String>(json['subjectName']),
  teacherId = json['teacherId'] == null ? null : nativeFromJson<String>(json['teacherId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceStudentLanguageSelectionsClassSubject otherTyped = other as GetParentWorkspaceStudentLanguageSelectionsClassSubject;
    return id == otherTyped.id && 
    subjectName == otherTyped.subjectName && 
    teacherId == otherTyped.teacherId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, subjectName.hashCode, teacherId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['subjectName'] = nativeToJson<String>(subjectName);
    if (teacherId != null) {
      json['teacherId'] = nativeToJson<String?>(teacherId);
    }
    return json;
  }

  GetParentWorkspaceStudentLanguageSelectionsClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetParentWorkspaceAttendance {
  final String id;
  final String studentId;
  final String classId;
  final DateTime date;
  final String status;
  GetParentWorkspaceAttendance.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  classId = nativeFromJson<String>(json['classId']),
  date = nativeFromJson<DateTime>(json['date']),
  status = nativeFromJson<String>(json['status']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceAttendance otherTyped = other as GetParentWorkspaceAttendance;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    classId == otherTyped.classId && 
    date == otherTyped.date && 
    status == otherTyped.status;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, classId.hashCode, date.hashCode, status.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['studentId'] = nativeToJson<String>(studentId);
    json['classId'] = nativeToJson<String>(classId);
    json['date'] = nativeToJson<DateTime>(date);
    json['status'] = nativeToJson<String>(status);
    return json;
  }

  GetParentWorkspaceAttendance({
    required this.id,
    required this.studentId,
    required this.classId,
    required this.date,
    required this.status,
  });
}

@immutable
class GetParentWorkspaceMarks {
  final String id;
  final String studentId;
  final String? classSubjectId;
  final String? subjectId;
  final String subject;
  final String examType;
  final double marks;
  final double? maxMarks;
  final GetParentWorkspaceMarksClassSubject? classSubject;
  GetParentWorkspaceMarks.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  subjectId = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']),
  subject = nativeFromJson<String>(json['subject']),
  examType = nativeFromJson<String>(json['examType']),
  marks = nativeFromJson<double>(json['marks']),
  maxMarks = json['maxMarks'] == null ? null : nativeFromJson<double>(json['maxMarks']),
  classSubject = json['classSubject'] == null ? null : GetParentWorkspaceMarksClassSubject.fromJson(json['classSubject']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceMarks otherTyped = other as GetParentWorkspaceMarks;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    subject == otherTyped.subject && 
    examType == otherTyped.examType && 
    marks == otherTyped.marks && 
    maxMarks == otherTyped.maxMarks && 
    classSubject == otherTyped.classSubject;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, classSubjectId.hashCode, subjectId.hashCode, subject.hashCode, examType.hashCode, marks.hashCode, maxMarks.hashCode, classSubject.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['studentId'] = nativeToJson<String>(studentId);
    if (classSubjectId != null) {
      json['classSubjectId'] = nativeToJson<String?>(classSubjectId);
    }
    if (subjectId != null) {
      json['subjectId'] = nativeToJson<String?>(subjectId);
    }
    json['subject'] = nativeToJson<String>(subject);
    json['examType'] = nativeToJson<String>(examType);
    json['marks'] = nativeToJson<double>(marks);
    if (maxMarks != null) {
      json['maxMarks'] = nativeToJson<double?>(maxMarks);
    }
    if (classSubject != null) {
      json['classSubject'] = classSubject!.toJson();
    }
    return json;
  }

  GetParentWorkspaceMarks({
    required this.id,
    required this.studentId,
    this.classSubjectId,
    this.subjectId,
    required this.subject,
    required this.examType,
    required this.marks,
    this.maxMarks,
    this.classSubject,
  });
}

@immutable
class GetParentWorkspaceMarksClassSubject {
  final String id;
  final String subjectName;
  GetParentWorkspaceMarksClassSubject.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  subjectName = nativeFromJson<String>(json['subjectName']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceMarksClassSubject otherTyped = other as GetParentWorkspaceMarksClassSubject;
    return id == otherTyped.id && 
    subjectName == otherTyped.subjectName;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, subjectName.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['subjectName'] = nativeToJson<String>(subjectName);
    return json;
  }

  GetParentWorkspaceMarksClassSubject({
    required this.id,
    required this.subjectName,
  });
}

@immutable
class GetParentWorkspaceStudentFeeAssignments {
  final String id;
  final String studentId;
  final String feeStructureId;
  final double totalAmount;
  final DateTime assignedDate;
  final GetParentWorkspaceStudentFeeAssignmentsFeeStructure feeStructure;
  GetParentWorkspaceStudentFeeAssignments.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  feeStructureId = nativeFromJson<String>(json['feeStructureId']),
  totalAmount = nativeFromJson<double>(json['totalAmount']),
  assignedDate = nativeFromJson<DateTime>(json['assignedDate']),
  feeStructure = GetParentWorkspaceStudentFeeAssignmentsFeeStructure.fromJson(json['feeStructure']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceStudentFeeAssignments otherTyped = other as GetParentWorkspaceStudentFeeAssignments;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    feeStructureId == otherTyped.feeStructureId && 
    totalAmount == otherTyped.totalAmount && 
    assignedDate == otherTyped.assignedDate && 
    feeStructure == otherTyped.feeStructure;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, feeStructureId.hashCode, totalAmount.hashCode, assignedDate.hashCode, feeStructure.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['studentId'] = nativeToJson<String>(studentId);
    json['feeStructureId'] = nativeToJson<String>(feeStructureId);
    json['totalAmount'] = nativeToJson<double>(totalAmount);
    json['assignedDate'] = nativeToJson<DateTime>(assignedDate);
    json['feeStructure'] = feeStructure.toJson();
    return json;
  }

  GetParentWorkspaceStudentFeeAssignments({
    required this.id,
    required this.studentId,
    required this.feeStructureId,
    required this.totalAmount,
    required this.assignedDate,
    required this.feeStructure,
  });
}

@immutable
class GetParentWorkspaceStudentFeeAssignmentsFeeStructure {
  final String id;
  final String name;
  GetParentWorkspaceStudentFeeAssignmentsFeeStructure.fromJson(dynamic json):
  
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

    final GetParentWorkspaceStudentFeeAssignmentsFeeStructure otherTyped = other as GetParentWorkspaceStudentFeeAssignmentsFeeStructure;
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

  GetParentWorkspaceStudentFeeAssignmentsFeeStructure({
    required this.id,
    required this.name,
  });
}

@immutable
class GetParentWorkspaceFeeDiscounts {
  final String id;
  final String studentId;
  final String feeStructureId;
  final String? feeComponentId;
  final String discountType;
  final double value;
  final String reason;
  final String appliesTo;
  final String status;
  final GetParentWorkspaceFeeDiscountsFeeStructure feeStructure;
  final GetParentWorkspaceFeeDiscountsFeeComponent? feeComponent;
  GetParentWorkspaceFeeDiscounts.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  feeStructureId = nativeFromJson<String>(json['feeStructureId']),
  feeComponentId = json['feeComponentId'] == null ? null : nativeFromJson<String>(json['feeComponentId']),
  discountType = nativeFromJson<String>(json['discountType']),
  value = nativeFromJson<double>(json['value']),
  reason = nativeFromJson<String>(json['reason']),
  appliesTo = nativeFromJson<String>(json['appliesTo']),
  status = nativeFromJson<String>(json['status']),
  feeStructure = GetParentWorkspaceFeeDiscountsFeeStructure.fromJson(json['feeStructure']),
  feeComponent = json['feeComponent'] == null ? null : GetParentWorkspaceFeeDiscountsFeeComponent.fromJson(json['feeComponent']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceFeeDiscounts otherTyped = other as GetParentWorkspaceFeeDiscounts;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    feeStructureId == otherTyped.feeStructureId && 
    feeComponentId == otherTyped.feeComponentId && 
    discountType == otherTyped.discountType && 
    value == otherTyped.value && 
    reason == otherTyped.reason && 
    appliesTo == otherTyped.appliesTo && 
    status == otherTyped.status && 
    feeStructure == otherTyped.feeStructure && 
    feeComponent == otherTyped.feeComponent;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, feeStructureId.hashCode, feeComponentId.hashCode, discountType.hashCode, value.hashCode, reason.hashCode, appliesTo.hashCode, status.hashCode, feeStructure.hashCode, feeComponent.hashCode]);
  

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
    json['feeStructure'] = feeStructure.toJson();
    if (feeComponent != null) {
      json['feeComponent'] = feeComponent!.toJson();
    }
    return json;
  }

  GetParentWorkspaceFeeDiscounts({
    required this.id,
    required this.studentId,
    required this.feeStructureId,
    this.feeComponentId,
    required this.discountType,
    required this.value,
    required this.reason,
    required this.appliesTo,
    required this.status,
    required this.feeStructure,
    this.feeComponent,
  });
}

@immutable
class GetParentWorkspaceFeeDiscountsFeeStructure {
  final String id;
  final String name;
  GetParentWorkspaceFeeDiscountsFeeStructure.fromJson(dynamic json):
  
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

    final GetParentWorkspaceFeeDiscountsFeeStructure otherTyped = other as GetParentWorkspaceFeeDiscountsFeeStructure;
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

  GetParentWorkspaceFeeDiscountsFeeStructure({
    required this.id,
    required this.name,
  });
}

@immutable
class GetParentWorkspaceFeeDiscountsFeeComponent {
  final String id;
  final String name;
  GetParentWorkspaceFeeDiscountsFeeComponent.fromJson(dynamic json):
  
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

    final GetParentWorkspaceFeeDiscountsFeeComponent otherTyped = other as GetParentWorkspaceFeeDiscountsFeeComponent;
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

  GetParentWorkspaceFeeDiscountsFeeComponent({
    required this.id,
    required this.name,
  });
}

@immutable
class GetParentWorkspaceNonAcademicFeeAssignments {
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
  final GetParentWorkspaceNonAcademicFeeAssignmentsNonAcademicFeeItem nonAcademicFeeItem;
  GetParentWorkspaceNonAcademicFeeAssignments.fromJson(dynamic json):
  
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
  nonAcademicFeeItem = GetParentWorkspaceNonAcademicFeeAssignmentsNonAcademicFeeItem.fromJson(json['nonAcademicFeeItem']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceNonAcademicFeeAssignments otherTyped = other as GetParentWorkspaceNonAcademicFeeAssignments;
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
    nonAcademicFeeItem == otherTyped.nonAcademicFeeItem;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, nonAcademicFeeItemId.hashCode, totalAmount.hashCode, assignedDate.hashCode, status.hashCode, paidDate.hashCode, closedAt.hashCode, statusNote.hashCode, updatedAt.hashCode, nonAcademicFeeItem.hashCode]);
  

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
    json['nonAcademicFeeItem'] = nonAcademicFeeItem.toJson();
    return json;
  }

  GetParentWorkspaceNonAcademicFeeAssignments({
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
    required this.nonAcademicFeeItem,
  });
}

@immutable
class GetParentWorkspaceNonAcademicFeeAssignmentsNonAcademicFeeItem {
  final String id;
  final String title;
  final double amount;
  final DateTime dueDate;
  final String category;
  final String? description;
  GetParentWorkspaceNonAcademicFeeAssignmentsNonAcademicFeeItem.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  title = nativeFromJson<String>(json['title']),
  amount = nativeFromJson<double>(json['amount']),
  dueDate = nativeFromJson<DateTime>(json['dueDate']),
  category = nativeFromJson<String>(json['category']),
  description = json['description'] == null ? null : nativeFromJson<String>(json['description']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceNonAcademicFeeAssignmentsNonAcademicFeeItem otherTyped = other as GetParentWorkspaceNonAcademicFeeAssignmentsNonAcademicFeeItem;
    return id == otherTyped.id && 
    title == otherTyped.title && 
    amount == otherTyped.amount && 
    dueDate == otherTyped.dueDate && 
    category == otherTyped.category && 
    description == otherTyped.description;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, title.hashCode, amount.hashCode, dueDate.hashCode, category.hashCode, description.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['title'] = nativeToJson<String>(title);
    json['amount'] = nativeToJson<double>(amount);
    json['dueDate'] = nativeToJson<DateTime>(dueDate);
    json['category'] = nativeToJson<String>(category);
    if (description != null) {
      json['description'] = nativeToJson<String?>(description);
    }
    return json;
  }

  GetParentWorkspaceNonAcademicFeeAssignmentsNonAcademicFeeItem({
    required this.id,
    required this.title,
    required this.amount,
    required this.dueDate,
    required this.category,
    this.description,
  });
}

@immutable
class GetParentWorkspaceFeePayments {
  final String id;
  final String studentId;
  final double amountPaid;
  final DateTime paymentDate;
  final String paymentMode;
  final String? reference;
  GetParentWorkspaceFeePayments.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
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

    final GetParentWorkspaceFeePayments otherTyped = other as GetParentWorkspaceFeePayments;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    amountPaid == otherTyped.amountPaid && 
    paymentDate == otherTyped.paymentDate && 
    paymentMode == otherTyped.paymentMode && 
    reference == otherTyped.reference;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, amountPaid.hashCode, paymentDate.hashCode, paymentMode.hashCode, reference.hashCode]);
  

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
    return json;
  }

  GetParentWorkspaceFeePayments({
    required this.id,
    required this.studentId,
    required this.amountPaid,
    required this.paymentDate,
    required this.paymentMode,
    this.reference,
  });
}

@immutable
class GetParentWorkspaceFeeReceipts {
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
  final GetParentWorkspaceFeeReceiptsStudent student;
  final GetParentWorkspaceFeeReceiptsFeePayment feePayment;
  final GetParentWorkspaceFeeReceiptsIssuer issuer;
  GetParentWorkspaceFeeReceipts.fromJson(dynamic json):
  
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
  student = GetParentWorkspaceFeeReceiptsStudent.fromJson(json['student']),
  feePayment = GetParentWorkspaceFeeReceiptsFeePayment.fromJson(json['feePayment']),
  issuer = GetParentWorkspaceFeeReceiptsIssuer.fromJson(json['issuer']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceFeeReceipts otherTyped = other as GetParentWorkspaceFeeReceipts;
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

  GetParentWorkspaceFeeReceipts({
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
class GetParentWorkspaceFeeReceiptsStudent {
  final String id;
  final String name;
  final String? admissionNumber;
  final GetParentWorkspaceFeeReceiptsStudentSchoolClass schoolClass;
  GetParentWorkspaceFeeReceiptsStudent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  admissionNumber = json['admissionNumber'] == null ? null : nativeFromJson<String>(json['admissionNumber']),
  schoolClass = GetParentWorkspaceFeeReceiptsStudentSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceFeeReceiptsStudent otherTyped = other as GetParentWorkspaceFeeReceiptsStudent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    admissionNumber == otherTyped.admissionNumber && 
    schoolClass == otherTyped.schoolClass;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, admissionNumber.hashCode, schoolClass.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (admissionNumber != null) {
      json['admissionNumber'] = nativeToJson<String?>(admissionNumber);
    }
    json['schoolClass'] = schoolClass.toJson();
    return json;
  }

  GetParentWorkspaceFeeReceiptsStudent({
    required this.id,
    required this.name,
    this.admissionNumber,
    required this.schoolClass,
  });
}

@immutable
class GetParentWorkspaceFeeReceiptsStudentSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String academicYearId;
  GetParentWorkspaceFeeReceiptsStudentSchoolClass.fromJson(dynamic json):
  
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

    final GetParentWorkspaceFeeReceiptsStudentSchoolClass otherTyped = other as GetParentWorkspaceFeeReceiptsStudentSchoolClass;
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

  GetParentWorkspaceFeeReceiptsStudentSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.academicYearId,
  });
}

@immutable
class GetParentWorkspaceFeeReceiptsFeePayment {
  final String id;
  final double amountPaid;
  final DateTime paymentDate;
  final String paymentMode;
  final String? reference;
  GetParentWorkspaceFeeReceiptsFeePayment.fromJson(dynamic json):
  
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

    final GetParentWorkspaceFeeReceiptsFeePayment otherTyped = other as GetParentWorkspaceFeeReceiptsFeePayment;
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

  GetParentWorkspaceFeeReceiptsFeePayment({
    required this.id,
    required this.amountPaid,
    required this.paymentDate,
    required this.paymentMode,
    this.reference,
  });
}

@immutable
class GetParentWorkspaceFeeReceiptsIssuer {
  final String id;
  final String name;
  GetParentWorkspaceFeeReceiptsIssuer.fromJson(dynamic json):
  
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

    final GetParentWorkspaceFeeReceiptsIssuer otherTyped = other as GetParentWorkspaceFeeReceiptsIssuer;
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

  GetParentWorkspaceFeeReceiptsIssuer({
    required this.id,
    required this.name,
  });
}

@immutable
class GetParentWorkspaceFeeReminders {
  final String id;
  final String studentId;
  final String message;
  final Timestamp sentAt;
  final String category;
  final String status;
  GetParentWorkspaceFeeReminders.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  message = nativeFromJson<String>(json['message']),
  sentAt = Timestamp.fromJson(json['sentAt']),
  category = nativeFromJson<String>(json['category']),
  status = nativeFromJson<String>(json['status']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceFeeReminders otherTyped = other as GetParentWorkspaceFeeReminders;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    message == otherTyped.message && 
    sentAt == otherTyped.sentAt && 
    category == otherTyped.category && 
    status == otherTyped.status;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, message.hashCode, sentAt.hashCode, category.hashCode, status.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['studentId'] = nativeToJson<String>(studentId);
    json['message'] = nativeToJson<String>(message);
    json['sentAt'] = sentAt.toJson();
    json['category'] = nativeToJson<String>(category);
    json['status'] = nativeToJson<String>(status);
    return json;
  }

  GetParentWorkspaceFeeReminders({
    required this.id,
    required this.studentId,
    required this.message,
    required this.sentAt,
    required this.category,
    required this.status,
  });
}

@immutable
class GetParentWorkspaceNotifications {
  final String id;
  final String title;
  final String message;
  final String type;
  final String? classId;
  final String? studentId;
  final String? clickAction;
  final String? metadata;
  final bool isRead;
  final Timestamp createdAt;
  GetParentWorkspaceNotifications.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  title = nativeFromJson<String>(json['title']),
  message = nativeFromJson<String>(json['message']),
  type = nativeFromJson<String>(json['type']),
  classId = json['classId'] == null ? null : nativeFromJson<String>(json['classId']),
  studentId = json['studentId'] == null ? null : nativeFromJson<String>(json['studentId']),
  clickAction = json['clickAction'] == null ? null : nativeFromJson<String>(json['clickAction']),
  metadata = json['metadata'] == null ? null : nativeFromJson<String>(json['metadata']),
  isRead = nativeFromJson<bool>(json['isRead']),
  createdAt = Timestamp.fromJson(json['createdAt']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceNotifications otherTyped = other as GetParentWorkspaceNotifications;
    return id == otherTyped.id && 
    title == otherTyped.title && 
    message == otherTyped.message && 
    type == otherTyped.type && 
    classId == otherTyped.classId && 
    studentId == otherTyped.studentId && 
    clickAction == otherTyped.clickAction && 
    metadata == otherTyped.metadata && 
    isRead == otherTyped.isRead && 
    createdAt == otherTyped.createdAt;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, title.hashCode, message.hashCode, type.hashCode, classId.hashCode, studentId.hashCode, clickAction.hashCode, metadata.hashCode, isRead.hashCode, createdAt.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['title'] = nativeToJson<String>(title);
    json['message'] = nativeToJson<String>(message);
    json['type'] = nativeToJson<String>(type);
    if (classId != null) {
      json['classId'] = nativeToJson<String?>(classId);
    }
    if (studentId != null) {
      json['studentId'] = nativeToJson<String?>(studentId);
    }
    if (clickAction != null) {
      json['clickAction'] = nativeToJson<String?>(clickAction);
    }
    if (metadata != null) {
      json['metadata'] = nativeToJson<String?>(metadata);
    }
    json['isRead'] = nativeToJson<bool>(isRead);
    json['createdAt'] = createdAt.toJson();
    return json;
  }

  GetParentWorkspaceNotifications({
    required this.id,
    required this.title,
    required this.message,
    required this.type,
    this.classId,
    this.studentId,
    this.clickAction,
    this.metadata,
    required this.isRead,
    required this.createdAt,
  });
}

@immutable
class GetParentWorkspaceLeaveRequests {
  final String id;
  final String organizationId;
  final String branchId;
  final String? studentId;
  final String? classId;
  final String requesterId;
  final String? approverId;
  final String leaveType;
  final DateTime fromDate;
  final DateTime toDate;
  final String reason;
  final String status;
  final String? approverComment;
  final Timestamp createdAt;
  final GetParentWorkspaceLeaveRequestsStudent? student;
  final GetParentWorkspaceLeaveRequestsApprover? approver;
  GetParentWorkspaceLeaveRequests.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  studentId = json['studentId'] == null ? null : nativeFromJson<String>(json['studentId']),
  classId = json['classId'] == null ? null : nativeFromJson<String>(json['classId']),
  requesterId = nativeFromJson<String>(json['requesterId']),
  approverId = json['approverId'] == null ? null : nativeFromJson<String>(json['approverId']),
  leaveType = nativeFromJson<String>(json['leaveType']),
  fromDate = nativeFromJson<DateTime>(json['fromDate']),
  toDate = nativeFromJson<DateTime>(json['toDate']),
  reason = nativeFromJson<String>(json['reason']),
  status = nativeFromJson<String>(json['status']),
  approverComment = json['approverComment'] == null ? null : nativeFromJson<String>(json['approverComment']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  student = json['student'] == null ? null : GetParentWorkspaceLeaveRequestsStudent.fromJson(json['student']),
  approver = json['approver'] == null ? null : GetParentWorkspaceLeaveRequestsApprover.fromJson(json['approver']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceLeaveRequests otherTyped = other as GetParentWorkspaceLeaveRequests;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    studentId == otherTyped.studentId && 
    classId == otherTyped.classId && 
    requesterId == otherTyped.requesterId && 
    approverId == otherTyped.approverId && 
    leaveType == otherTyped.leaveType && 
    fromDate == otherTyped.fromDate && 
    toDate == otherTyped.toDate && 
    reason == otherTyped.reason && 
    status == otherTyped.status && 
    approverComment == otherTyped.approverComment && 
    createdAt == otherTyped.createdAt && 
    student == otherTyped.student && 
    approver == otherTyped.approver;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, studentId.hashCode, classId.hashCode, requesterId.hashCode, approverId.hashCode, leaveType.hashCode, fromDate.hashCode, toDate.hashCode, reason.hashCode, status.hashCode, approverComment.hashCode, createdAt.hashCode, student.hashCode, approver.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    if (studentId != null) {
      json['studentId'] = nativeToJson<String?>(studentId);
    }
    if (classId != null) {
      json['classId'] = nativeToJson<String?>(classId);
    }
    json['requesterId'] = nativeToJson<String>(requesterId);
    if (approverId != null) {
      json['approverId'] = nativeToJson<String?>(approverId);
    }
    json['leaveType'] = nativeToJson<String>(leaveType);
    json['fromDate'] = nativeToJson<DateTime>(fromDate);
    json['toDate'] = nativeToJson<DateTime>(toDate);
    json['reason'] = nativeToJson<String>(reason);
    json['status'] = nativeToJson<String>(status);
    if (approverComment != null) {
      json['approverComment'] = nativeToJson<String?>(approverComment);
    }
    json['createdAt'] = createdAt.toJson();
    if (student != null) {
      json['student'] = student!.toJson();
    }
    if (approver != null) {
      json['approver'] = approver!.toJson();
    }
    return json;
  }

  GetParentWorkspaceLeaveRequests({
    required this.id,
    required this.organizationId,
    required this.branchId,
    this.studentId,
    this.classId,
    required this.requesterId,
    this.approverId,
    required this.leaveType,
    required this.fromDate,
    required this.toDate,
    required this.reason,
    required this.status,
    this.approverComment,
    required this.createdAt,
    this.student,
    this.approver,
  });
}

@immutable
class GetParentWorkspaceLeaveRequestsStudent {
  final String id;
  final String name;
  final GetParentWorkspaceLeaveRequestsStudentSchoolClass schoolClass;
  GetParentWorkspaceLeaveRequestsStudent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  schoolClass = GetParentWorkspaceLeaveRequestsStudentSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceLeaveRequestsStudent otherTyped = other as GetParentWorkspaceLeaveRequestsStudent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    schoolClass == otherTyped.schoolClass;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, schoolClass.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['schoolClass'] = schoolClass.toJson();
    return json;
  }

  GetParentWorkspaceLeaveRequestsStudent({
    required this.id,
    required this.name,
    required this.schoolClass,
  });
}

@immutable
class GetParentWorkspaceLeaveRequestsStudentSchoolClass {
  final String id;
  final int grade;
  final String section;
  GetParentWorkspaceLeaveRequestsStudentSchoolClass.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceLeaveRequestsStudentSchoolClass otherTyped = other as GetParentWorkspaceLeaveRequestsStudentSchoolClass;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    return json;
  }

  GetParentWorkspaceLeaveRequestsStudentSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
  });
}

@immutable
class GetParentWorkspaceLeaveRequestsApprover {
  final String id;
  final String name;
  final String role;
  GetParentWorkspaceLeaveRequestsApprover.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  role = nativeFromJson<String>(json['role']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceLeaveRequestsApprover otherTyped = other as GetParentWorkspaceLeaveRequestsApprover;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    role == otherTyped.role;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, role.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['role'] = nativeToJson<String>(role);
    return json;
  }

  GetParentWorkspaceLeaveRequestsApprover({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetParentWorkspaceAcademicFeeEntries {
  final String id;
  final String studentId;
  final String? classId;
  final String name;
  final double amount;
  final DateTime dueDate;
  final String status;
  final DateTime? paidDate;
  final Timestamp? closedAt;
  final String? statusNote;
  final Timestamp createdAt;
  final Timestamp updatedAt;
  final GetParentWorkspaceAcademicFeeEntriesAcademicYear academicYear;
  final GetParentWorkspaceAcademicFeeEntriesStudent student;
  GetParentWorkspaceAcademicFeeEntries.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  classId = json['classId'] == null ? null : nativeFromJson<String>(json['classId']),
  name = nativeFromJson<String>(json['name']),
  amount = nativeFromJson<double>(json['amount']),
  dueDate = nativeFromJson<DateTime>(json['dueDate']),
  status = nativeFromJson<String>(json['status']),
  paidDate = json['paidDate'] == null ? null : nativeFromJson<DateTime>(json['paidDate']),
  closedAt = json['closedAt'] == null ? null : Timestamp.fromJson(json['closedAt']),
  statusNote = json['statusNote'] == null ? null : nativeFromJson<String>(json['statusNote']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  updatedAt = Timestamp.fromJson(json['updatedAt']),
  academicYear = GetParentWorkspaceAcademicFeeEntriesAcademicYear.fromJson(json['academicYear']),
  student = GetParentWorkspaceAcademicFeeEntriesStudent.fromJson(json['student']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceAcademicFeeEntries otherTyped = other as GetParentWorkspaceAcademicFeeEntries;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    classId == otherTyped.classId && 
    name == otherTyped.name && 
    amount == otherTyped.amount && 
    dueDate == otherTyped.dueDate && 
    status == otherTyped.status && 
    paidDate == otherTyped.paidDate && 
    closedAt == otherTyped.closedAt && 
    statusNote == otherTyped.statusNote && 
    createdAt == otherTyped.createdAt && 
    updatedAt == otherTyped.updatedAt && 
    academicYear == otherTyped.academicYear && 
    student == otherTyped.student;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, classId.hashCode, name.hashCode, amount.hashCode, dueDate.hashCode, status.hashCode, paidDate.hashCode, closedAt.hashCode, statusNote.hashCode, createdAt.hashCode, updatedAt.hashCode, academicYear.hashCode, student.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['studentId'] = nativeToJson<String>(studentId);
    if (classId != null) {
      json['classId'] = nativeToJson<String?>(classId);
    }
    json['name'] = nativeToJson<String>(name);
    json['amount'] = nativeToJson<double>(amount);
    json['dueDate'] = nativeToJson<DateTime>(dueDate);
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
    json['createdAt'] = createdAt.toJson();
    json['updatedAt'] = updatedAt.toJson();
    json['academicYear'] = academicYear.toJson();
    json['student'] = student.toJson();
    return json;
  }

  GetParentWorkspaceAcademicFeeEntries({
    required this.id,
    required this.studentId,
    this.classId,
    required this.name,
    required this.amount,
    required this.dueDate,
    required this.status,
    this.paidDate,
    this.closedAt,
    this.statusNote,
    required this.createdAt,
    required this.updatedAt,
    required this.academicYear,
    required this.student,
  });
}

@immutable
class GetParentWorkspaceAcademicFeeEntriesAcademicYear {
  final String id;
  final String name;
  GetParentWorkspaceAcademicFeeEntriesAcademicYear.fromJson(dynamic json):
  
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

    final GetParentWorkspaceAcademicFeeEntriesAcademicYear otherTyped = other as GetParentWorkspaceAcademicFeeEntriesAcademicYear;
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

  GetParentWorkspaceAcademicFeeEntriesAcademicYear({
    required this.id,
    required this.name,
  });
}

@immutable
class GetParentWorkspaceAcademicFeeEntriesStudent {
  final String id;
  final String name;
  final GetParentWorkspaceAcademicFeeEntriesStudentSchoolClass schoolClass;
  GetParentWorkspaceAcademicFeeEntriesStudent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  schoolClass = GetParentWorkspaceAcademicFeeEntriesStudentSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceAcademicFeeEntriesStudent otherTyped = other as GetParentWorkspaceAcademicFeeEntriesStudent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    schoolClass == otherTyped.schoolClass;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, schoolClass.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['schoolClass'] = schoolClass.toJson();
    return json;
  }

  GetParentWorkspaceAcademicFeeEntriesStudent({
    required this.id,
    required this.name,
    required this.schoolClass,
  });
}

@immutable
class GetParentWorkspaceAcademicFeeEntriesStudentSchoolClass {
  final String id;
  final int grade;
  final String section;
  GetParentWorkspaceAcademicFeeEntriesStudentSchoolClass.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceAcademicFeeEntriesStudentSchoolClass otherTyped = other as GetParentWorkspaceAcademicFeeEntriesStudentSchoolClass;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    return json;
  }

  GetParentWorkspaceAcademicFeeEntriesStudentSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
  });
}

@immutable
class GetParentWorkspaceData {
  final List<GetParentWorkspaceStudents> students;
  final List<GetParentWorkspaceStudentLanguageSelections> studentLanguageSelections;
  final List<GetParentWorkspaceAttendance> attendance;
  final List<GetParentWorkspaceMarks> marks;
  final List<GetParentWorkspaceStudentFeeAssignments> studentFeeAssignments;
  final List<GetParentWorkspaceFeeDiscounts> feeDiscounts;
  final List<GetParentWorkspaceNonAcademicFeeAssignments> nonAcademicFeeAssignments;
  final List<GetParentWorkspaceFeePayments> feePayments;
  final List<GetParentWorkspaceFeeReceipts> feeReceipts;
  final List<GetParentWorkspaceFeeReminders> feeReminders;
  final List<GetParentWorkspaceNotifications> notifications;
  final List<GetParentWorkspaceLeaveRequests> leaveRequests;
  final List<GetParentWorkspaceAcademicFeeEntries> academicFeeEntries;
  GetParentWorkspaceData.fromJson(dynamic json):
  
  students = (json['students'] as List<dynamic>)
        .map((e) => GetParentWorkspaceStudents.fromJson(e))
        .toList(),
  studentLanguageSelections = (json['studentLanguageSelections'] as List<dynamic>)
        .map((e) => GetParentWorkspaceStudentLanguageSelections.fromJson(e))
        .toList(),
  attendance = (json['attendance'] as List<dynamic>)
        .map((e) => GetParentWorkspaceAttendance.fromJson(e))
        .toList(),
  marks = (json['marks'] as List<dynamic>)
        .map((e) => GetParentWorkspaceMarks.fromJson(e))
        .toList(),
  studentFeeAssignments = (json['studentFeeAssignments'] as List<dynamic>)
        .map((e) => GetParentWorkspaceStudentFeeAssignments.fromJson(e))
        .toList(),
  feeDiscounts = (json['feeDiscounts'] as List<dynamic>)
        .map((e) => GetParentWorkspaceFeeDiscounts.fromJson(e))
        .toList(),
  nonAcademicFeeAssignments = (json['nonAcademicFeeAssignments'] as List<dynamic>)
        .map((e) => GetParentWorkspaceNonAcademicFeeAssignments.fromJson(e))
        .toList(),
  feePayments = (json['feePayments'] as List<dynamic>)
        .map((e) => GetParentWorkspaceFeePayments.fromJson(e))
        .toList(),
  feeReceipts = (json['feeReceipts'] as List<dynamic>)
        .map((e) => GetParentWorkspaceFeeReceipts.fromJson(e))
        .toList(),
  feeReminders = (json['feeReminders'] as List<dynamic>)
        .map((e) => GetParentWorkspaceFeeReminders.fromJson(e))
        .toList(),
  notifications = (json['notifications'] as List<dynamic>)
        .map((e) => GetParentWorkspaceNotifications.fromJson(e))
        .toList(),
  leaveRequests = (json['leaveRequests'] as List<dynamic>)
        .map((e) => GetParentWorkspaceLeaveRequests.fromJson(e))
        .toList(),
  academicFeeEntries = (json['academicFeeEntries'] as List<dynamic>)
        .map((e) => GetParentWorkspaceAcademicFeeEntries.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetParentWorkspaceData otherTyped = other as GetParentWorkspaceData;
    return students == otherTyped.students && 
    studentLanguageSelections == otherTyped.studentLanguageSelections && 
    attendance == otherTyped.attendance && 
    marks == otherTyped.marks && 
    studentFeeAssignments == otherTyped.studentFeeAssignments && 
    feeDiscounts == otherTyped.feeDiscounts && 
    nonAcademicFeeAssignments == otherTyped.nonAcademicFeeAssignments && 
    feePayments == otherTyped.feePayments && 
    feeReceipts == otherTyped.feeReceipts && 
    feeReminders == otherTyped.feeReminders && 
    notifications == otherTyped.notifications && 
    leaveRequests == otherTyped.leaveRequests && 
    academicFeeEntries == otherTyped.academicFeeEntries;
    
  }
  @override
  int get hashCode => Object.hashAll([students.hashCode, studentLanguageSelections.hashCode, attendance.hashCode, marks.hashCode, studentFeeAssignments.hashCode, feeDiscounts.hashCode, nonAcademicFeeAssignments.hashCode, feePayments.hashCode, feeReceipts.hashCode, feeReminders.hashCode, notifications.hashCode, leaveRequests.hashCode, academicFeeEntries.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['students'] = students.map((e) => e.toJson()).toList();
    json['studentLanguageSelections'] = studentLanguageSelections.map((e) => e.toJson()).toList();
    json['attendance'] = attendance.map((e) => e.toJson()).toList();
    json['marks'] = marks.map((e) => e.toJson()).toList();
    json['studentFeeAssignments'] = studentFeeAssignments.map((e) => e.toJson()).toList();
    json['feeDiscounts'] = feeDiscounts.map((e) => e.toJson()).toList();
    json['nonAcademicFeeAssignments'] = nonAcademicFeeAssignments.map((e) => e.toJson()).toList();
    json['feePayments'] = feePayments.map((e) => e.toJson()).toList();
    json['feeReceipts'] = feeReceipts.map((e) => e.toJson()).toList();
    json['feeReminders'] = feeReminders.map((e) => e.toJson()).toList();
    json['notifications'] = notifications.map((e) => e.toJson()).toList();
    json['leaveRequests'] = leaveRequests.map((e) => e.toJson()).toList();
    json['academicFeeEntries'] = academicFeeEntries.map((e) => e.toJson()).toList();
    return json;
  }

  GetParentWorkspaceData({
    required this.students,
    required this.studentLanguageSelections,
    required this.attendance,
    required this.marks,
    required this.studentFeeAssignments,
    required this.feeDiscounts,
    required this.nonAcademicFeeAssignments,
    required this.feePayments,
    required this.feeReceipts,
    required this.feeReminders,
    required this.notifications,
    required this.leaveRequests,
    required this.academicFeeEntries,
  });
}

@immutable
class GetParentWorkspaceVariables {
  final DateTime date;
  late final Optional<int>limit;
  late final Optional<int>offset;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetParentWorkspaceVariables.fromJson(Map<String, dynamic> json):
  
  date = nativeFromJson<DateTime>(json['date']) {
  
  
  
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

    final GetParentWorkspaceVariables otherTyped = other as GetParentWorkspaceVariables;
    return date == otherTyped.date && 
    limit == otherTyped.limit && 
    offset == otherTyped.offset;
    
  }
  @override
  int get hashCode => Object.hashAll([date.hashCode, limit.hashCode, offset.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['date'] = nativeToJson<DateTime>(date);
    if(limit.state == OptionalState.set) {
      json['limit'] = limit.toJson();
    }
    if(offset.state == OptionalState.set) {
      json['offset'] = offset.toJson();
    }
    return json;
  }

  GetParentWorkspaceVariables({
    required this.date,
    required this.limit,
    required this.offset,
  });
}

