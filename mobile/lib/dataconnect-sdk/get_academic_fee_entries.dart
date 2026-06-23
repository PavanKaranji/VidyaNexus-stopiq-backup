part of 'schoolerp.dart';

class GetAcademicFeeEntriesVariablesBuilder {
  String branchId;
  String academicYearId;
  Optional<int> _limit = Optional.optional(nativeFromJson, nativeToJson);
  Optional<int> _offset = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  GetAcademicFeeEntriesVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetAcademicFeeEntriesVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  GetAcademicFeeEntriesVariablesBuilder(this._dataConnect, {required  this.branchId,required  this.academicYearId,});
  Deserializer<GetAcademicFeeEntriesData> dataDeserializer = (dynamic json)  => GetAcademicFeeEntriesData.fromJson(jsonDecode(json));
  Serializer<GetAcademicFeeEntriesVariables> varsSerializer = (GetAcademicFeeEntriesVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetAcademicFeeEntriesData, GetAcademicFeeEntriesVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetAcademicFeeEntriesData, GetAcademicFeeEntriesVariables> ref() {
    GetAcademicFeeEntriesVariables vars= GetAcademicFeeEntriesVariables(branchId: branchId,academicYearId: academicYearId,limit: _limit,offset: _offset,);
    return _dataConnect.query("GetAcademicFeeEntries", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetAcademicFeeEntriesAcademicFeeEntries {
  final String id;
  final String organizationId;
  final String branchId;
  final String academicYearId;
  final String studentId;
  final String? classId;
  final String name;
  final double amount;
  final DateTime dueDate;
  final String status;
  final DateTime? paidDate;
  final Timestamp? closedAt;
  final String? statusNote;
  final String createdBy;
  final Timestamp createdAt;
  final Timestamp updatedAt;
  final GetAcademicFeeEntriesAcademicFeeEntriesAcademicYear academicYear;
  final GetAcademicFeeEntriesAcademicFeeEntriesStudent student;
  final GetAcademicFeeEntriesAcademicFeeEntriesCreator creator;
  GetAcademicFeeEntriesAcademicFeeEntries.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  studentId = nativeFromJson<String>(json['studentId']),
  classId = json['classId'] == null ? null : nativeFromJson<String>(json['classId']),
  name = nativeFromJson<String>(json['name']),
  amount = nativeFromJson<double>(json['amount']),
  dueDate = nativeFromJson<DateTime>(json['dueDate']),
  status = nativeFromJson<String>(json['status']),
  paidDate = json['paidDate'] == null ? null : nativeFromJson<DateTime>(json['paidDate']),
  closedAt = json['closedAt'] == null ? null : Timestamp.fromJson(json['closedAt']),
  statusNote = json['statusNote'] == null ? null : nativeFromJson<String>(json['statusNote']),
  createdBy = nativeFromJson<String>(json['createdBy']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  updatedAt = Timestamp.fromJson(json['updatedAt']),
  academicYear = GetAcademicFeeEntriesAcademicFeeEntriesAcademicYear.fromJson(json['academicYear']),
  student = GetAcademicFeeEntriesAcademicFeeEntriesStudent.fromJson(json['student']),
  creator = GetAcademicFeeEntriesAcademicFeeEntriesCreator.fromJson(json['creator']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetAcademicFeeEntriesAcademicFeeEntries otherTyped = other as GetAcademicFeeEntriesAcademicFeeEntries;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    academicYearId == otherTyped.academicYearId && 
    studentId == otherTyped.studentId && 
    classId == otherTyped.classId && 
    name == otherTyped.name && 
    amount == otherTyped.amount && 
    dueDate == otherTyped.dueDate && 
    status == otherTyped.status && 
    paidDate == otherTyped.paidDate && 
    closedAt == otherTyped.closedAt && 
    statusNote == otherTyped.statusNote && 
    createdBy == otherTyped.createdBy && 
    createdAt == otherTyped.createdAt && 
    updatedAt == otherTyped.updatedAt && 
    academicYear == otherTyped.academicYear && 
    student == otherTyped.student && 
    creator == otherTyped.creator;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, academicYearId.hashCode, studentId.hashCode, classId.hashCode, name.hashCode, amount.hashCode, dueDate.hashCode, status.hashCode, paidDate.hashCode, closedAt.hashCode, statusNote.hashCode, createdBy.hashCode, createdAt.hashCode, updatedAt.hashCode, academicYear.hashCode, student.hashCode, creator.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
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
    json['createdBy'] = nativeToJson<String>(createdBy);
    json['createdAt'] = createdAt.toJson();
    json['updatedAt'] = updatedAt.toJson();
    json['academicYear'] = academicYear.toJson();
    json['student'] = student.toJson();
    json['creator'] = creator.toJson();
    return json;
  }

  GetAcademicFeeEntriesAcademicFeeEntries({
    required this.id,
    required this.organizationId,
    required this.branchId,
    required this.academicYearId,
    required this.studentId,
    this.classId,
    required this.name,
    required this.amount,
    required this.dueDate,
    required this.status,
    this.paidDate,
    this.closedAt,
    this.statusNote,
    required this.createdBy,
    required this.createdAt,
    required this.updatedAt,
    required this.academicYear,
    required this.student,
    required this.creator,
  });
}

@immutable
class GetAcademicFeeEntriesAcademicFeeEntriesAcademicYear {
  final String id;
  final String name;
  GetAcademicFeeEntriesAcademicFeeEntriesAcademicYear.fromJson(dynamic json):
  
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

    final GetAcademicFeeEntriesAcademicFeeEntriesAcademicYear otherTyped = other as GetAcademicFeeEntriesAcademicFeeEntriesAcademicYear;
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

  GetAcademicFeeEntriesAcademicFeeEntriesAcademicYear({
    required this.id,
    required this.name,
  });
}

@immutable
class GetAcademicFeeEntriesAcademicFeeEntriesStudent {
  final String id;
  final String name;
  final String? admissionNumber;
  final String? parentPhone;
  final GetAcademicFeeEntriesAcademicFeeEntriesStudentSchoolClass schoolClass;
  GetAcademicFeeEntriesAcademicFeeEntriesStudent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  admissionNumber = json['admissionNumber'] == null ? null : nativeFromJson<String>(json['admissionNumber']),
  parentPhone = json['parentPhone'] == null ? null : nativeFromJson<String>(json['parentPhone']),
  schoolClass = GetAcademicFeeEntriesAcademicFeeEntriesStudentSchoolClass.fromJson(json['schoolClass']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetAcademicFeeEntriesAcademicFeeEntriesStudent otherTyped = other as GetAcademicFeeEntriesAcademicFeeEntriesStudent;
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

  GetAcademicFeeEntriesAcademicFeeEntriesStudent({
    required this.id,
    required this.name,
    this.admissionNumber,
    this.parentPhone,
    required this.schoolClass,
  });
}

@immutable
class GetAcademicFeeEntriesAcademicFeeEntriesStudentSchoolClass {
  final String id;
  final int grade;
  final String section;
  GetAcademicFeeEntriesAcademicFeeEntriesStudentSchoolClass.fromJson(dynamic json):
  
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

    final GetAcademicFeeEntriesAcademicFeeEntriesStudentSchoolClass otherTyped = other as GetAcademicFeeEntriesAcademicFeeEntriesStudentSchoolClass;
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

  GetAcademicFeeEntriesAcademicFeeEntriesStudentSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
  });
}

@immutable
class GetAcademicFeeEntriesAcademicFeeEntriesCreator {
  final String id;
  final String name;
  GetAcademicFeeEntriesAcademicFeeEntriesCreator.fromJson(dynamic json):
  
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

    final GetAcademicFeeEntriesAcademicFeeEntriesCreator otherTyped = other as GetAcademicFeeEntriesAcademicFeeEntriesCreator;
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

  GetAcademicFeeEntriesAcademicFeeEntriesCreator({
    required this.id,
    required this.name,
  });
}

@immutable
class GetAcademicFeeEntriesData {
  final List<GetAcademicFeeEntriesAcademicFeeEntries> academicFeeEntries;
  GetAcademicFeeEntriesData.fromJson(dynamic json):
  
  academicFeeEntries = (json['academicFeeEntries'] as List<dynamic>)
        .map((e) => GetAcademicFeeEntriesAcademicFeeEntries.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetAcademicFeeEntriesData otherTyped = other as GetAcademicFeeEntriesData;
    return academicFeeEntries == otherTyped.academicFeeEntries;
    
  }
  @override
  int get hashCode => academicFeeEntries.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['academicFeeEntries'] = academicFeeEntries.map((e) => e.toJson()).toList();
    return json;
  }

  GetAcademicFeeEntriesData({
    required this.academicFeeEntries,
  });
}

@immutable
class GetAcademicFeeEntriesVariables {
  final String branchId;
  final String academicYearId;
  late final Optional<int>limit;
  late final Optional<int>offset;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetAcademicFeeEntriesVariables.fromJson(Map<String, dynamic> json):
  
  branchId = nativeFromJson<String>(json['branchId']),
  academicYearId = nativeFromJson<String>(json['academicYearId']) {
  
  
  
  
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

    final GetAcademicFeeEntriesVariables otherTyped = other as GetAcademicFeeEntriesVariables;
    return branchId == otherTyped.branchId && 
    academicYearId == otherTyped.academicYearId && 
    limit == otherTyped.limit && 
    offset == otherTyped.offset;
    
  }
  @override
  int get hashCode => Object.hashAll([branchId.hashCode, academicYearId.hashCode, limit.hashCode, offset.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['branchId'] = nativeToJson<String>(branchId);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    if(limit.state == OptionalState.set) {
      json['limit'] = limit.toJson();
    }
    if(offset.state == OptionalState.set) {
      json['offset'] = offset.toJson();
    }
    return json;
  }

  GetAcademicFeeEntriesVariables({
    required this.branchId,
    required this.academicYearId,
    required this.limit,
    required this.offset,
  });
}

