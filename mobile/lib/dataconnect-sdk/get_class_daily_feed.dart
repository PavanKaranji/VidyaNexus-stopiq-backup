part of 'schoolerp.dart';

class GetClassDailyFeedVariablesBuilder {
  String classId;
  DateTime date;
  int dayOfWeek;
  Optional<int> _studentLimit = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  GetClassDailyFeedVariablesBuilder studentLimit(int t) {
   _studentLimit.value = t;
   return this;
  }

  GetClassDailyFeedVariablesBuilder(this._dataConnect, {required  this.classId,required  this.date,required  this.dayOfWeek,});
  Deserializer<GetClassDailyFeedData> dataDeserializer = (dynamic json)  => GetClassDailyFeedData.fromJson(jsonDecode(json));
  Serializer<GetClassDailyFeedVariables> varsSerializer = (GetClassDailyFeedVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetClassDailyFeedData, GetClassDailyFeedVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetClassDailyFeedData, GetClassDailyFeedVariables> ref() {
    GetClassDailyFeedVariables vars= GetClassDailyFeedVariables(classId: classId,date: date,dayOfWeek: dayOfWeek,studentLimit: _studentLimit,);
    return _dataConnect.query("GetClassDailyFeed", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetClassDailyFeedClasses {
  final String id;
  final int grade;
  final String section;
  final String branchId;
  final String academicYearId;
  final String? classTeacherId;
  final GetClassDailyFeedClassesClassTeacher? classTeacher;
  GetClassDailyFeedClasses.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  branchId = nativeFromJson<String>(json['branchId']),
  academicYearId = nativeFromJson<String>(json['academicYearId']),
  classTeacherId = json['classTeacherId'] == null ? null : nativeFromJson<String>(json['classTeacherId']),
  classTeacher = json['classTeacher'] == null ? null : GetClassDailyFeedClassesClassTeacher.fromJson(json['classTeacher']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassDailyFeedClasses otherTyped = other as GetClassDailyFeedClasses;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    branchId == otherTyped.branchId && 
    academicYearId == otherTyped.academicYearId && 
    classTeacherId == otherTyped.classTeacherId && 
    classTeacher == otherTyped.classTeacher;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode, branchId.hashCode, academicYearId.hashCode, classTeacherId.hashCode, classTeacher.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    json['branchId'] = nativeToJson<String>(branchId);
    json['academicYearId'] = nativeToJson<String>(academicYearId);
    if (classTeacherId != null) {
      json['classTeacherId'] = nativeToJson<String?>(classTeacherId);
    }
    if (classTeacher != null) {
      json['classTeacher'] = classTeacher!.toJson();
    }
    return json;
  }

  GetClassDailyFeedClasses({
    required this.id,
    required this.grade,
    required this.section,
    required this.branchId,
    required this.academicYearId,
    this.classTeacherId,
    this.classTeacher,
  });
}

@immutable
class GetClassDailyFeedClassesClassTeacher {
  final String id;
  final String name;
  final String role;
  GetClassDailyFeedClassesClassTeacher.fromJson(dynamic json):
  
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

    final GetClassDailyFeedClassesClassTeacher otherTyped = other as GetClassDailyFeedClassesClassTeacher;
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

  GetClassDailyFeedClassesClassTeacher({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetClassDailyFeedStudents {
  final String id;
  final String name;
  final DateTime? dob;
  final String? admissionNumber;
  final String? parentId;
  final GetClassDailyFeedStudentsParent? parent;
  GetClassDailyFeedStudents.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  dob = json['dob'] == null ? null : nativeFromJson<DateTime>(json['dob']),
  admissionNumber = json['admissionNumber'] == null ? null : nativeFromJson<String>(json['admissionNumber']),
  parentId = json['parentId'] == null ? null : nativeFromJson<String>(json['parentId']),
  parent = json['parent'] == null ? null : GetClassDailyFeedStudentsParent.fromJson(json['parent']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassDailyFeedStudents otherTyped = other as GetClassDailyFeedStudents;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    dob == otherTyped.dob && 
    admissionNumber == otherTyped.admissionNumber && 
    parentId == otherTyped.parentId && 
    parent == otherTyped.parent;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, dob.hashCode, admissionNumber.hashCode, parentId.hashCode, parent.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (dob != null) {
      json['dob'] = nativeToJson<DateTime?>(dob);
    }
    if (admissionNumber != null) {
      json['admissionNumber'] = nativeToJson<String?>(admissionNumber);
    }
    if (parentId != null) {
      json['parentId'] = nativeToJson<String?>(parentId);
    }
    if (parent != null) {
      json['parent'] = parent!.toJson();
    }
    return json;
  }

  GetClassDailyFeedStudents({
    required this.id,
    required this.name,
    this.dob,
    this.admissionNumber,
    this.parentId,
    this.parent,
  });
}

@immutable
class GetClassDailyFeedStudentsParent {
  final String id;
  final String name;
  final String? phone;
  final String email;
  GetClassDailyFeedStudentsParent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  phone = json['phone'] == null ? null : nativeFromJson<String>(json['phone']),
  email = nativeFromJson<String>(json['email']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassDailyFeedStudentsParent otherTyped = other as GetClassDailyFeedStudentsParent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    phone == otherTyped.phone && 
    email == otherTyped.email;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, phone.hashCode, email.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (phone != null) {
      json['phone'] = nativeToJson<String?>(phone);
    }
    json['email'] = nativeToJson<String>(email);
    return json;
  }

  GetClassDailyFeedStudentsParent({
    required this.id,
    required this.name,
    this.phone,
    required this.email,
  });
}

@immutable
class GetClassDailyFeedStudentLanguageSelections {
  final String id;
  final String studentId;
  final String languageOptionId;
  final String? classSubjectId;
  final String languageSlot;
  final GetClassDailyFeedStudentLanguageSelectionsStudent student;
  final GetClassDailyFeedStudentLanguageSelectionsLanguageOption languageOption;
  final GetClassDailyFeedStudentLanguageSelectionsClassSubject? classSubject;
  GetClassDailyFeedStudentLanguageSelections.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  studentId = nativeFromJson<String>(json['studentId']),
  languageOptionId = nativeFromJson<String>(json['languageOptionId']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  languageSlot = nativeFromJson<String>(json['languageSlot']),
  student = GetClassDailyFeedStudentLanguageSelectionsStudent.fromJson(json['student']),
  languageOption = GetClassDailyFeedStudentLanguageSelectionsLanguageOption.fromJson(json['languageOption']),
  classSubject = json['classSubject'] == null ? null : GetClassDailyFeedStudentLanguageSelectionsClassSubject.fromJson(json['classSubject']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassDailyFeedStudentLanguageSelections otherTyped = other as GetClassDailyFeedStudentLanguageSelections;
    return id == otherTyped.id && 
    studentId == otherTyped.studentId && 
    languageOptionId == otherTyped.languageOptionId && 
    classSubjectId == otherTyped.classSubjectId && 
    languageSlot == otherTyped.languageSlot && 
    student == otherTyped.student && 
    languageOption == otherTyped.languageOption && 
    classSubject == otherTyped.classSubject;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, studentId.hashCode, languageOptionId.hashCode, classSubjectId.hashCode, languageSlot.hashCode, student.hashCode, languageOption.hashCode, classSubject.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['studentId'] = nativeToJson<String>(studentId);
    json['languageOptionId'] = nativeToJson<String>(languageOptionId);
    if (classSubjectId != null) {
      json['classSubjectId'] = nativeToJson<String?>(classSubjectId);
    }
    json['languageSlot'] = nativeToJson<String>(languageSlot);
    json['student'] = student.toJson();
    json['languageOption'] = languageOption.toJson();
    if (classSubject != null) {
      json['classSubject'] = classSubject!.toJson();
    }
    return json;
  }

  GetClassDailyFeedStudentLanguageSelections({
    required this.id,
    required this.studentId,
    required this.languageOptionId,
    this.classSubjectId,
    required this.languageSlot,
    required this.student,
    required this.languageOption,
    this.classSubject,
  });
}

@immutable
class GetClassDailyFeedStudentLanguageSelectionsStudent {
  final String id;
  final String name;
  final String classId;
  GetClassDailyFeedStudentLanguageSelectionsStudent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  classId = nativeFromJson<String>(json['classId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassDailyFeedStudentLanguageSelectionsStudent otherTyped = other as GetClassDailyFeedStudentLanguageSelectionsStudent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    classId == otherTyped.classId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, classId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    json['classId'] = nativeToJson<String>(classId);
    return json;
  }

  GetClassDailyFeedStudentLanguageSelectionsStudent({
    required this.id,
    required this.name,
    required this.classId,
  });
}

@immutable
class GetClassDailyFeedStudentLanguageSelectionsLanguageOption {
  final String id;
  final String name;
  final String? code;
  GetClassDailyFeedStudentLanguageSelectionsLanguageOption.fromJson(dynamic json):
  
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

    final GetClassDailyFeedStudentLanguageSelectionsLanguageOption otherTyped = other as GetClassDailyFeedStudentLanguageSelectionsLanguageOption;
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

  GetClassDailyFeedStudentLanguageSelectionsLanguageOption({
    required this.id,
    required this.name,
    this.code,
  });
}

@immutable
class GetClassDailyFeedStudentLanguageSelectionsClassSubject {
  final String id;
  final String subjectName;
  final String? teacherId;
  GetClassDailyFeedStudentLanguageSelectionsClassSubject.fromJson(dynamic json):
  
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

    final GetClassDailyFeedStudentLanguageSelectionsClassSubject otherTyped = other as GetClassDailyFeedStudentLanguageSelectionsClassSubject;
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

  GetClassDailyFeedStudentLanguageSelectionsClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetClassDailyFeedClassSubjects {
  final String id;
  final String classId;
  final String subjectName;
  final String? teacherId;
  final GetClassDailyFeedClassSubjectsTeacher? teacher;
  GetClassDailyFeedClassSubjects.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  classId = nativeFromJson<String>(json['classId']),
  subjectName = nativeFromJson<String>(json['subjectName']),
  teacherId = json['teacherId'] == null ? null : nativeFromJson<String>(json['teacherId']),
  teacher = json['teacher'] == null ? null : GetClassDailyFeedClassSubjectsTeacher.fromJson(json['teacher']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassDailyFeedClassSubjects otherTyped = other as GetClassDailyFeedClassSubjects;
    return id == otherTyped.id && 
    classId == otherTyped.classId && 
    subjectName == otherTyped.subjectName && 
    teacherId == otherTyped.teacherId && 
    teacher == otherTyped.teacher;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, classId.hashCode, subjectName.hashCode, teacherId.hashCode, teacher.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['classId'] = nativeToJson<String>(classId);
    json['subjectName'] = nativeToJson<String>(subjectName);
    if (teacherId != null) {
      json['teacherId'] = nativeToJson<String?>(teacherId);
    }
    if (teacher != null) {
      json['teacher'] = teacher!.toJson();
    }
    return json;
  }

  GetClassDailyFeedClassSubjects({
    required this.id,
    required this.classId,
    required this.subjectName,
    this.teacherId,
    this.teacher,
  });
}

@immutable
class GetClassDailyFeedClassSubjectsTeacher {
  final String id;
  final String name;
  final String role;
  GetClassDailyFeedClassSubjectsTeacher.fromJson(dynamic json):
  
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

    final GetClassDailyFeedClassSubjectsTeacher otherTyped = other as GetClassDailyFeedClassSubjectsTeacher;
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

  GetClassDailyFeedClassSubjectsTeacher({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetClassDailyFeedTimetable {
  final String id;
  final String classId;
  final int dayOfWeek;
  final int periodNumber;
  final String? classSubjectId;
  final String? subjectId;
  final String subject;
  final String? topic;
  final GetClassDailyFeedTimetableClassSubject? classSubject;
  final GetClassDailyFeedTimetableSubjectRef? subjectRef;
  final GetClassDailyFeedTimetableSchoolClass schoolClass;
  final GetClassDailyFeedTimetableTeacher teacher;
  GetClassDailyFeedTimetable.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  classId = nativeFromJson<String>(json['classId']),
  dayOfWeek = nativeFromJson<int>(json['dayOfWeek']),
  periodNumber = nativeFromJson<int>(json['periodNumber']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  subjectId = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']),
  subject = nativeFromJson<String>(json['subject']),
  topic = json['topic'] == null ? null : nativeFromJson<String>(json['topic']),
  classSubject = json['classSubject'] == null ? null : GetClassDailyFeedTimetableClassSubject.fromJson(json['classSubject']),
  subjectRef = json['subjectRef'] == null ? null : GetClassDailyFeedTimetableSubjectRef.fromJson(json['subjectRef']),
  schoolClass = GetClassDailyFeedTimetableSchoolClass.fromJson(json['schoolClass']),
  teacher = GetClassDailyFeedTimetableTeacher.fromJson(json['teacher']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassDailyFeedTimetable otherTyped = other as GetClassDailyFeedTimetable;
    return id == otherTyped.id && 
    classId == otherTyped.classId && 
    dayOfWeek == otherTyped.dayOfWeek && 
    periodNumber == otherTyped.periodNumber && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    subject == otherTyped.subject && 
    topic == otherTyped.topic && 
    classSubject == otherTyped.classSubject && 
    subjectRef == otherTyped.subjectRef && 
    schoolClass == otherTyped.schoolClass && 
    teacher == otherTyped.teacher;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, classId.hashCode, dayOfWeek.hashCode, periodNumber.hashCode, classSubjectId.hashCode, subjectId.hashCode, subject.hashCode, topic.hashCode, classSubject.hashCode, subjectRef.hashCode, schoolClass.hashCode, teacher.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['classId'] = nativeToJson<String>(classId);
    json['dayOfWeek'] = nativeToJson<int>(dayOfWeek);
    json['periodNumber'] = nativeToJson<int>(periodNumber);
    if (classSubjectId != null) {
      json['classSubjectId'] = nativeToJson<String?>(classSubjectId);
    }
    if (subjectId != null) {
      json['subjectId'] = nativeToJson<String?>(subjectId);
    }
    json['subject'] = nativeToJson<String>(subject);
    if (topic != null) {
      json['topic'] = nativeToJson<String?>(topic);
    }
    if (classSubject != null) {
      json['classSubject'] = classSubject!.toJson();
    }
    if (subjectRef != null) {
      json['subjectRef'] = subjectRef!.toJson();
    }
    json['schoolClass'] = schoolClass.toJson();
    json['teacher'] = teacher.toJson();
    return json;
  }

  GetClassDailyFeedTimetable({
    required this.id,
    required this.classId,
    required this.dayOfWeek,
    required this.periodNumber,
    this.classSubjectId,
    this.subjectId,
    required this.subject,
    this.topic,
    this.classSubject,
    this.subjectRef,
    required this.schoolClass,
    required this.teacher,
  });
}

@immutable
class GetClassDailyFeedTimetableClassSubject {
  final String id;
  final String subjectName;
  final String? teacherId;
  GetClassDailyFeedTimetableClassSubject.fromJson(dynamic json):
  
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

    final GetClassDailyFeedTimetableClassSubject otherTyped = other as GetClassDailyFeedTimetableClassSubject;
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

  GetClassDailyFeedTimetableClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetClassDailyFeedTimetableSubjectRef {
  final String id;
  final String name;
  GetClassDailyFeedTimetableSubjectRef.fromJson(dynamic json):
  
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

    final GetClassDailyFeedTimetableSubjectRef otherTyped = other as GetClassDailyFeedTimetableSubjectRef;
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

  GetClassDailyFeedTimetableSubjectRef({
    required this.id,
    required this.name,
  });
}

@immutable
class GetClassDailyFeedTimetableSchoolClass {
  final String id;
  final int grade;
  final String section;
  final String branchId;
  final String? classTeacherId;
  GetClassDailyFeedTimetableSchoolClass.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  grade = nativeFromJson<int>(json['grade']),
  section = nativeFromJson<String>(json['section']),
  branchId = nativeFromJson<String>(json['branchId']),
  classTeacherId = json['classTeacherId'] == null ? null : nativeFromJson<String>(json['classTeacherId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassDailyFeedTimetableSchoolClass otherTyped = other as GetClassDailyFeedTimetableSchoolClass;
    return id == otherTyped.id && 
    grade == otherTyped.grade && 
    section == otherTyped.section && 
    branchId == otherTyped.branchId && 
    classTeacherId == otherTyped.classTeacherId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, grade.hashCode, section.hashCode, branchId.hashCode, classTeacherId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['grade'] = nativeToJson<int>(grade);
    json['section'] = nativeToJson<String>(section);
    json['branchId'] = nativeToJson<String>(branchId);
    if (classTeacherId != null) {
      json['classTeacherId'] = nativeToJson<String?>(classTeacherId);
    }
    return json;
  }

  GetClassDailyFeedTimetableSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
    required this.branchId,
    this.classTeacherId,
  });
}

@immutable
class GetClassDailyFeedTimetableTeacher {
  final String id;
  final String name;
  final String role;
  GetClassDailyFeedTimetableTeacher.fromJson(dynamic json):
  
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

    final GetClassDailyFeedTimetableTeacher otherTyped = other as GetClassDailyFeedTimetableTeacher;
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

  GetClassDailyFeedTimetableTeacher({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetClassDailyFeedClassWindowEntries {
  final String id;
  final String classId;
  final DateTime date;
  final int periodNumber;
  final String? classSubjectId;
  final String? subjectId;
  final String subject;
  final String description;
  final String createdBy;
  final GetClassDailyFeedClassWindowEntriesClassSubject? classSubject;
  final GetClassDailyFeedClassWindowEntriesCreator creator;
  GetClassDailyFeedClassWindowEntries.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  classId = nativeFromJson<String>(json['classId']),
  date = nativeFromJson<DateTime>(json['date']),
  periodNumber = nativeFromJson<int>(json['periodNumber']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  subjectId = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']),
  subject = nativeFromJson<String>(json['subject']),
  description = nativeFromJson<String>(json['description']),
  createdBy = nativeFromJson<String>(json['createdBy']),
  classSubject = json['classSubject'] == null ? null : GetClassDailyFeedClassWindowEntriesClassSubject.fromJson(json['classSubject']),
  creator = GetClassDailyFeedClassWindowEntriesCreator.fromJson(json['creator']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassDailyFeedClassWindowEntries otherTyped = other as GetClassDailyFeedClassWindowEntries;
    return id == otherTyped.id && 
    classId == otherTyped.classId && 
    date == otherTyped.date && 
    periodNumber == otherTyped.periodNumber && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    subject == otherTyped.subject && 
    description == otherTyped.description && 
    createdBy == otherTyped.createdBy && 
    classSubject == otherTyped.classSubject && 
    creator == otherTyped.creator;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, classId.hashCode, date.hashCode, periodNumber.hashCode, classSubjectId.hashCode, subjectId.hashCode, subject.hashCode, description.hashCode, createdBy.hashCode, classSubject.hashCode, creator.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['classId'] = nativeToJson<String>(classId);
    json['date'] = nativeToJson<DateTime>(date);
    json['periodNumber'] = nativeToJson<int>(periodNumber);
    if (classSubjectId != null) {
      json['classSubjectId'] = nativeToJson<String?>(classSubjectId);
    }
    if (subjectId != null) {
      json['subjectId'] = nativeToJson<String?>(subjectId);
    }
    json['subject'] = nativeToJson<String>(subject);
    json['description'] = nativeToJson<String>(description);
    json['createdBy'] = nativeToJson<String>(createdBy);
    if (classSubject != null) {
      json['classSubject'] = classSubject!.toJson();
    }
    json['creator'] = creator.toJson();
    return json;
  }

  GetClassDailyFeedClassWindowEntries({
    required this.id,
    required this.classId,
    required this.date,
    required this.periodNumber,
    this.classSubjectId,
    this.subjectId,
    required this.subject,
    required this.description,
    required this.createdBy,
    this.classSubject,
    required this.creator,
  });
}

@immutable
class GetClassDailyFeedClassWindowEntriesClassSubject {
  final String id;
  final String subjectName;
  final String? teacherId;
  GetClassDailyFeedClassWindowEntriesClassSubject.fromJson(dynamic json):
  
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

    final GetClassDailyFeedClassWindowEntriesClassSubject otherTyped = other as GetClassDailyFeedClassWindowEntriesClassSubject;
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

  GetClassDailyFeedClassWindowEntriesClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetClassDailyFeedClassWindowEntriesCreator {
  final String id;
  final String name;
  final String role;
  GetClassDailyFeedClassWindowEntriesCreator.fromJson(dynamic json):
  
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

    final GetClassDailyFeedClassWindowEntriesCreator otherTyped = other as GetClassDailyFeedClassWindowEntriesCreator;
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

  GetClassDailyFeedClassWindowEntriesCreator({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetClassDailyFeedAssignments {
  final String id;
  final String classId;
  final String? classSubjectId;
  final String? subjectId;
  final String title;
  final String? description;
  final String? fileUrl;
  final DateTime? dueDate;
  final GetClassDailyFeedAssignmentsClassSubject? classSubject;
  final GetClassDailyFeedAssignmentsSubjectRef? subjectRef;
  GetClassDailyFeedAssignments.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  classId = nativeFromJson<String>(json['classId']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  subjectId = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']),
  title = nativeFromJson<String>(json['title']),
  description = json['description'] == null ? null : nativeFromJson<String>(json['description']),
  fileUrl = json['fileUrl'] == null ? null : nativeFromJson<String>(json['fileUrl']),
  dueDate = json['dueDate'] == null ? null : nativeFromJson<DateTime>(json['dueDate']),
  classSubject = json['classSubject'] == null ? null : GetClassDailyFeedAssignmentsClassSubject.fromJson(json['classSubject']),
  subjectRef = json['subjectRef'] == null ? null : GetClassDailyFeedAssignmentsSubjectRef.fromJson(json['subjectRef']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassDailyFeedAssignments otherTyped = other as GetClassDailyFeedAssignments;
    return id == otherTyped.id && 
    classId == otherTyped.classId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    title == otherTyped.title && 
    description == otherTyped.description && 
    fileUrl == otherTyped.fileUrl && 
    dueDate == otherTyped.dueDate && 
    classSubject == otherTyped.classSubject && 
    subjectRef == otherTyped.subjectRef;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, classId.hashCode, classSubjectId.hashCode, subjectId.hashCode, title.hashCode, description.hashCode, fileUrl.hashCode, dueDate.hashCode, classSubject.hashCode, subjectRef.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['classId'] = nativeToJson<String>(classId);
    if (classSubjectId != null) {
      json['classSubjectId'] = nativeToJson<String?>(classSubjectId);
    }
    if (subjectId != null) {
      json['subjectId'] = nativeToJson<String?>(subjectId);
    }
    json['title'] = nativeToJson<String>(title);
    if (description != null) {
      json['description'] = nativeToJson<String?>(description);
    }
    if (fileUrl != null) {
      json['fileUrl'] = nativeToJson<String?>(fileUrl);
    }
    if (dueDate != null) {
      json['dueDate'] = nativeToJson<DateTime?>(dueDate);
    }
    if (classSubject != null) {
      json['classSubject'] = classSubject!.toJson();
    }
    if (subjectRef != null) {
      json['subjectRef'] = subjectRef!.toJson();
    }
    return json;
  }

  GetClassDailyFeedAssignments({
    required this.id,
    required this.classId,
    this.classSubjectId,
    this.subjectId,
    required this.title,
    this.description,
    this.fileUrl,
    this.dueDate,
    this.classSubject,
    this.subjectRef,
  });
}

@immutable
class GetClassDailyFeedAssignmentsClassSubject {
  final String id;
  final String subjectName;
  final String? teacherId;
  GetClassDailyFeedAssignmentsClassSubject.fromJson(dynamic json):
  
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

    final GetClassDailyFeedAssignmentsClassSubject otherTyped = other as GetClassDailyFeedAssignmentsClassSubject;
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

  GetClassDailyFeedAssignmentsClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetClassDailyFeedAssignmentsSubjectRef {
  final String id;
  final String name;
  GetClassDailyFeedAssignmentsSubjectRef.fromJson(dynamic json):
  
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

    final GetClassDailyFeedAssignmentsSubjectRef otherTyped = other as GetClassDailyFeedAssignmentsSubjectRef;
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

  GetClassDailyFeedAssignmentsSubjectRef({
    required this.id,
    required this.name,
  });
}

@immutable
class GetClassDailyFeedData {
  final List<GetClassDailyFeedClasses> classes;
  final List<GetClassDailyFeedStudents> students;
  final List<GetClassDailyFeedStudentLanguageSelections> studentLanguageSelections;
  final List<GetClassDailyFeedClassSubjects> classSubjects;
  final List<GetClassDailyFeedTimetable> timetable;
  final List<GetClassDailyFeedClassWindowEntries> classWindowEntries;
  final List<GetClassDailyFeedAssignments> assignments;
  GetClassDailyFeedData.fromJson(dynamic json):
  
  classes = (json['classes'] as List<dynamic>)
        .map((e) => GetClassDailyFeedClasses.fromJson(e))
        .toList(),
  students = (json['students'] as List<dynamic>)
        .map((e) => GetClassDailyFeedStudents.fromJson(e))
        .toList(),
  studentLanguageSelections = (json['studentLanguageSelections'] as List<dynamic>)
        .map((e) => GetClassDailyFeedStudentLanguageSelections.fromJson(e))
        .toList(),
  classSubjects = (json['classSubjects'] as List<dynamic>)
        .map((e) => GetClassDailyFeedClassSubjects.fromJson(e))
        .toList(),
  timetable = (json['timetable'] as List<dynamic>)
        .map((e) => GetClassDailyFeedTimetable.fromJson(e))
        .toList(),
  classWindowEntries = (json['classWindowEntries'] as List<dynamic>)
        .map((e) => GetClassDailyFeedClassWindowEntries.fromJson(e))
        .toList(),
  assignments = (json['assignments'] as List<dynamic>)
        .map((e) => GetClassDailyFeedAssignments.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassDailyFeedData otherTyped = other as GetClassDailyFeedData;
    return classes == otherTyped.classes && 
    students == otherTyped.students && 
    studentLanguageSelections == otherTyped.studentLanguageSelections && 
    classSubjects == otherTyped.classSubjects && 
    timetable == otherTyped.timetable && 
    classWindowEntries == otherTyped.classWindowEntries && 
    assignments == otherTyped.assignments;
    
  }
  @override
  int get hashCode => Object.hashAll([classes.hashCode, students.hashCode, studentLanguageSelections.hashCode, classSubjects.hashCode, timetable.hashCode, classWindowEntries.hashCode, assignments.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['classes'] = classes.map((e) => e.toJson()).toList();
    json['students'] = students.map((e) => e.toJson()).toList();
    json['studentLanguageSelections'] = studentLanguageSelections.map((e) => e.toJson()).toList();
    json['classSubjects'] = classSubjects.map((e) => e.toJson()).toList();
    json['timetable'] = timetable.map((e) => e.toJson()).toList();
    json['classWindowEntries'] = classWindowEntries.map((e) => e.toJson()).toList();
    json['assignments'] = assignments.map((e) => e.toJson()).toList();
    return json;
  }

  GetClassDailyFeedData({
    required this.classes,
    required this.students,
    required this.studentLanguageSelections,
    required this.classSubjects,
    required this.timetable,
    required this.classWindowEntries,
    required this.assignments,
  });
}

@immutable
class GetClassDailyFeedVariables {
  final String classId;
  final DateTime date;
  final int dayOfWeek;
  late final Optional<int>studentLimit;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetClassDailyFeedVariables.fromJson(Map<String, dynamic> json):
  
  classId = nativeFromJson<String>(json['classId']),
  date = nativeFromJson<DateTime>(json['date']),
  dayOfWeek = nativeFromJson<int>(json['dayOfWeek']) {
  
  
  
  
  
    studentLimit = Optional.optional(nativeFromJson, nativeToJson);
    studentLimit.value = json['studentLimit'] == null ? null : nativeFromJson<int>(json['studentLimit']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetClassDailyFeedVariables otherTyped = other as GetClassDailyFeedVariables;
    return classId == otherTyped.classId && 
    date == otherTyped.date && 
    dayOfWeek == otherTyped.dayOfWeek && 
    studentLimit == otherTyped.studentLimit;
    
  }
  @override
  int get hashCode => Object.hashAll([classId.hashCode, date.hashCode, dayOfWeek.hashCode, studentLimit.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['classId'] = nativeToJson<String>(classId);
    json['date'] = nativeToJson<DateTime>(date);
    json['dayOfWeek'] = nativeToJson<int>(dayOfWeek);
    if(studentLimit.state == OptionalState.set) {
      json['studentLimit'] = studentLimit.toJson();
    }
    return json;
  }

  GetClassDailyFeedVariables({
    required this.classId,
    required this.date,
    required this.dayOfWeek,
    required this.studentLimit,
  });
}

