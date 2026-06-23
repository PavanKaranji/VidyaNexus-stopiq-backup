part of 'schoolerp.dart';

class GetBranchErpContentVariablesBuilder {
  String branchId;
  Optional<int> _limit = Optional.optional(nativeFromJson, nativeToJson);
  Optional<int> _offset = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  GetBranchErpContentVariablesBuilder limit(int t) {
   _limit.value = t;
   return this;
  }
  GetBranchErpContentVariablesBuilder offset(int t) {
   _offset.value = t;
   return this;
  }

  GetBranchErpContentVariablesBuilder(this._dataConnect, {required  this.branchId,});
  Deserializer<GetBranchErpContentData> dataDeserializer = (dynamic json)  => GetBranchErpContentData.fromJson(jsonDecode(json));
  Serializer<GetBranchErpContentVariables> varsSerializer = (GetBranchErpContentVariables vars) => jsonEncode(vars.toJson());
  Future<QueryResult<GetBranchErpContentData, GetBranchErpContentVariables>> execute() {
    return ref().execute();
  }

  QueryRef<GetBranchErpContentData, GetBranchErpContentVariables> ref() {
    GetBranchErpContentVariables vars= GetBranchErpContentVariables(branchId: branchId,limit: _limit,offset: _offset,);
    return _dataConnect.query("GetBranchErpContent", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class GetBranchErpContentMemos {
  final String id;
  final String organizationId;
  final String branchId;
  final String? classId;
  final String title;
  final String message;
  final String createdBy;
  final Timestamp createdAt;
  final Timestamp updatedAt;
  final GetBranchErpContentMemosSchoolClass? schoolClass;
  final GetBranchErpContentMemosCreator creator;
  GetBranchErpContentMemos.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  classId = json['classId'] == null ? null : nativeFromJson<String>(json['classId']),
  title = nativeFromJson<String>(json['title']),
  message = nativeFromJson<String>(json['message']),
  createdBy = nativeFromJson<String>(json['createdBy']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  updatedAt = Timestamp.fromJson(json['updatedAt']),
  schoolClass = json['schoolClass'] == null ? null : GetBranchErpContentMemosSchoolClass.fromJson(json['schoolClass']),
  creator = GetBranchErpContentMemosCreator.fromJson(json['creator']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchErpContentMemos otherTyped = other as GetBranchErpContentMemos;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    title == otherTyped.title && 
    message == otherTyped.message && 
    createdBy == otherTyped.createdBy && 
    createdAt == otherTyped.createdAt && 
    updatedAt == otherTyped.updatedAt && 
    schoolClass == otherTyped.schoolClass && 
    creator == otherTyped.creator;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, classId.hashCode, title.hashCode, message.hashCode, createdBy.hashCode, createdAt.hashCode, updatedAt.hashCode, schoolClass.hashCode, creator.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    if (classId != null) {
      json['classId'] = nativeToJson<String?>(classId);
    }
    json['title'] = nativeToJson<String>(title);
    json['message'] = nativeToJson<String>(message);
    json['createdBy'] = nativeToJson<String>(createdBy);
    json['createdAt'] = createdAt.toJson();
    json['updatedAt'] = updatedAt.toJson();
    if (schoolClass != null) {
      json['schoolClass'] = schoolClass!.toJson();
    }
    json['creator'] = creator.toJson();
    return json;
  }

  GetBranchErpContentMemos({
    required this.id,
    required this.organizationId,
    required this.branchId,
    this.classId,
    required this.title,
    required this.message,
    required this.createdBy,
    required this.createdAt,
    required this.updatedAt,
    this.schoolClass,
    required this.creator,
  });
}

@immutable
class GetBranchErpContentMemosSchoolClass {
  final String id;
  final int grade;
  final String section;
  GetBranchErpContentMemosSchoolClass.fromJson(dynamic json):
  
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

    final GetBranchErpContentMemosSchoolClass otherTyped = other as GetBranchErpContentMemosSchoolClass;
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

  GetBranchErpContentMemosSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
  });
}

@immutable
class GetBranchErpContentMemosCreator {
  final String id;
  final String name;
  final String role;
  GetBranchErpContentMemosCreator.fromJson(dynamic json):
  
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

    final GetBranchErpContentMemosCreator otherTyped = other as GetBranchErpContentMemosCreator;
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

  GetBranchErpContentMemosCreator({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetBranchErpContentActivities {
  final String id;
  final String organizationId;
  final String branchId;
  final String? classId;
  final String title;
  final String message;
  final DateTime? activityDate;
  final String createdBy;
  final Timestamp createdAt;
  final Timestamp updatedAt;
  final GetBranchErpContentActivitiesSchoolClass? schoolClass;
  final GetBranchErpContentActivitiesCreator creator;
  GetBranchErpContentActivities.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  classId = json['classId'] == null ? null : nativeFromJson<String>(json['classId']),
  title = nativeFromJson<String>(json['title']),
  message = nativeFromJson<String>(json['message']),
  activityDate = json['activityDate'] == null ? null : nativeFromJson<DateTime>(json['activityDate']),
  createdBy = nativeFromJson<String>(json['createdBy']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  updatedAt = Timestamp.fromJson(json['updatedAt']),
  schoolClass = json['schoolClass'] == null ? null : GetBranchErpContentActivitiesSchoolClass.fromJson(json['schoolClass']),
  creator = GetBranchErpContentActivitiesCreator.fromJson(json['creator']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchErpContentActivities otherTyped = other as GetBranchErpContentActivities;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    title == otherTyped.title && 
    message == otherTyped.message && 
    activityDate == otherTyped.activityDate && 
    createdBy == otherTyped.createdBy && 
    createdAt == otherTyped.createdAt && 
    updatedAt == otherTyped.updatedAt && 
    schoolClass == otherTyped.schoolClass && 
    creator == otherTyped.creator;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, classId.hashCode, title.hashCode, message.hashCode, activityDate.hashCode, createdBy.hashCode, createdAt.hashCode, updatedAt.hashCode, schoolClass.hashCode, creator.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    if (classId != null) {
      json['classId'] = nativeToJson<String?>(classId);
    }
    json['title'] = nativeToJson<String>(title);
    json['message'] = nativeToJson<String>(message);
    if (activityDate != null) {
      json['activityDate'] = nativeToJson<DateTime?>(activityDate);
    }
    json['createdBy'] = nativeToJson<String>(createdBy);
    json['createdAt'] = createdAt.toJson();
    json['updatedAt'] = updatedAt.toJson();
    if (schoolClass != null) {
      json['schoolClass'] = schoolClass!.toJson();
    }
    json['creator'] = creator.toJson();
    return json;
  }

  GetBranchErpContentActivities({
    required this.id,
    required this.organizationId,
    required this.branchId,
    this.classId,
    required this.title,
    required this.message,
    this.activityDate,
    required this.createdBy,
    required this.createdAt,
    required this.updatedAt,
    this.schoolClass,
    required this.creator,
  });
}

@immutable
class GetBranchErpContentActivitiesSchoolClass {
  final String id;
  final int grade;
  final String section;
  GetBranchErpContentActivitiesSchoolClass.fromJson(dynamic json):
  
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

    final GetBranchErpContentActivitiesSchoolClass otherTyped = other as GetBranchErpContentActivitiesSchoolClass;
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

  GetBranchErpContentActivitiesSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
  });
}

@immutable
class GetBranchErpContentActivitiesCreator {
  final String id;
  final String name;
  final String role;
  GetBranchErpContentActivitiesCreator.fromJson(dynamic json):
  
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

    final GetBranchErpContentActivitiesCreator otherTyped = other as GetBranchErpContentActivitiesCreator;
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

  GetBranchErpContentActivitiesCreator({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetBranchErpContentFeeds {
  final String id;
  final String organizationId;
  final String branchId;
  final String? classId;
  final String title;
  final String message;
  final String? externalUrl;
  final String createdBy;
  final Timestamp createdAt;
  final Timestamp updatedAt;
  final GetBranchErpContentFeedsSchoolClass? schoolClass;
  final GetBranchErpContentFeedsCreator creator;
  GetBranchErpContentFeeds.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  classId = json['classId'] == null ? null : nativeFromJson<String>(json['classId']),
  title = nativeFromJson<String>(json['title']),
  message = nativeFromJson<String>(json['message']),
  externalUrl = json['externalUrl'] == null ? null : nativeFromJson<String>(json['externalUrl']),
  createdBy = nativeFromJson<String>(json['createdBy']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  updatedAt = Timestamp.fromJson(json['updatedAt']),
  schoolClass = json['schoolClass'] == null ? null : GetBranchErpContentFeedsSchoolClass.fromJson(json['schoolClass']),
  creator = GetBranchErpContentFeedsCreator.fromJson(json['creator']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchErpContentFeeds otherTyped = other as GetBranchErpContentFeeds;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    title == otherTyped.title && 
    message == otherTyped.message && 
    externalUrl == otherTyped.externalUrl && 
    createdBy == otherTyped.createdBy && 
    createdAt == otherTyped.createdAt && 
    updatedAt == otherTyped.updatedAt && 
    schoolClass == otherTyped.schoolClass && 
    creator == otherTyped.creator;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, classId.hashCode, title.hashCode, message.hashCode, externalUrl.hashCode, createdBy.hashCode, createdAt.hashCode, updatedAt.hashCode, schoolClass.hashCode, creator.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    if (classId != null) {
      json['classId'] = nativeToJson<String?>(classId);
    }
    json['title'] = nativeToJson<String>(title);
    json['message'] = nativeToJson<String>(message);
    if (externalUrl != null) {
      json['externalUrl'] = nativeToJson<String?>(externalUrl);
    }
    json['createdBy'] = nativeToJson<String>(createdBy);
    json['createdAt'] = createdAt.toJson();
    json['updatedAt'] = updatedAt.toJson();
    if (schoolClass != null) {
      json['schoolClass'] = schoolClass!.toJson();
    }
    json['creator'] = creator.toJson();
    return json;
  }

  GetBranchErpContentFeeds({
    required this.id,
    required this.organizationId,
    required this.branchId,
    this.classId,
    required this.title,
    required this.message,
    this.externalUrl,
    required this.createdBy,
    required this.createdAt,
    required this.updatedAt,
    this.schoolClass,
    required this.creator,
  });
}

@immutable
class GetBranchErpContentFeedsSchoolClass {
  final String id;
  final int grade;
  final String section;
  GetBranchErpContentFeedsSchoolClass.fromJson(dynamic json):
  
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

    final GetBranchErpContentFeedsSchoolClass otherTyped = other as GetBranchErpContentFeedsSchoolClass;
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

  GetBranchErpContentFeedsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
  });
}

@immutable
class GetBranchErpContentFeedsCreator {
  final String id;
  final String name;
  final String role;
  GetBranchErpContentFeedsCreator.fromJson(dynamic json):
  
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

    final GetBranchErpContentFeedsCreator otherTyped = other as GetBranchErpContentFeedsCreator;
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

  GetBranchErpContentFeedsCreator({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetBranchErpContentMaterials {
  final String id;
  final String organizationId;
  final String branchId;
  final String classId;
  final String? classSubjectId;
  final String? subjectId;
  final String title;
  final String? description;
  final String fileUrl;
  final String createdBy;
  final Timestamp createdAt;
  final Timestamp updatedAt;
  final GetBranchErpContentMaterialsSchoolClass schoolClass;
  final GetBranchErpContentMaterialsClassSubject? classSubject;
  final GetBranchErpContentMaterialsSubjectRef? subjectRef;
  final GetBranchErpContentMaterialsCreator creator;
  GetBranchErpContentMaterials.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  classId = nativeFromJson<String>(json['classId']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  subjectId = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']),
  title = nativeFromJson<String>(json['title']),
  description = json['description'] == null ? null : nativeFromJson<String>(json['description']),
  fileUrl = nativeFromJson<String>(json['fileUrl']),
  createdBy = nativeFromJson<String>(json['createdBy']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  updatedAt = Timestamp.fromJson(json['updatedAt']),
  schoolClass = GetBranchErpContentMaterialsSchoolClass.fromJson(json['schoolClass']),
  classSubject = json['classSubject'] == null ? null : GetBranchErpContentMaterialsClassSubject.fromJson(json['classSubject']),
  subjectRef = json['subjectRef'] == null ? null : GetBranchErpContentMaterialsSubjectRef.fromJson(json['subjectRef']),
  creator = GetBranchErpContentMaterialsCreator.fromJson(json['creator']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchErpContentMaterials otherTyped = other as GetBranchErpContentMaterials;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    title == otherTyped.title && 
    description == otherTyped.description && 
    fileUrl == otherTyped.fileUrl && 
    createdBy == otherTyped.createdBy && 
    createdAt == otherTyped.createdAt && 
    updatedAt == otherTyped.updatedAt && 
    schoolClass == otherTyped.schoolClass && 
    classSubject == otherTyped.classSubject && 
    subjectRef == otherTyped.subjectRef && 
    creator == otherTyped.creator;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, classId.hashCode, classSubjectId.hashCode, subjectId.hashCode, title.hashCode, description.hashCode, fileUrl.hashCode, createdBy.hashCode, createdAt.hashCode, updatedAt.hashCode, schoolClass.hashCode, classSubject.hashCode, subjectRef.hashCode, creator.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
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
    json['fileUrl'] = nativeToJson<String>(fileUrl);
    json['createdBy'] = nativeToJson<String>(createdBy);
    json['createdAt'] = createdAt.toJson();
    json['updatedAt'] = updatedAt.toJson();
    json['schoolClass'] = schoolClass.toJson();
    if (classSubject != null) {
      json['classSubject'] = classSubject!.toJson();
    }
    if (subjectRef != null) {
      json['subjectRef'] = subjectRef!.toJson();
    }
    json['creator'] = creator.toJson();
    return json;
  }

  GetBranchErpContentMaterials({
    required this.id,
    required this.organizationId,
    required this.branchId,
    required this.classId,
    this.classSubjectId,
    this.subjectId,
    required this.title,
    this.description,
    required this.fileUrl,
    required this.createdBy,
    required this.createdAt,
    required this.updatedAt,
    required this.schoolClass,
    this.classSubject,
    this.subjectRef,
    required this.creator,
  });
}

@immutable
class GetBranchErpContentMaterialsSchoolClass {
  final String id;
  final int grade;
  final String section;
  GetBranchErpContentMaterialsSchoolClass.fromJson(dynamic json):
  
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

    final GetBranchErpContentMaterialsSchoolClass otherTyped = other as GetBranchErpContentMaterialsSchoolClass;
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

  GetBranchErpContentMaterialsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
  });
}

@immutable
class GetBranchErpContentMaterialsClassSubject {
  final String id;
  final String subjectName;
  final String? teacherId;
  GetBranchErpContentMaterialsClassSubject.fromJson(dynamic json):
  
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

    final GetBranchErpContentMaterialsClassSubject otherTyped = other as GetBranchErpContentMaterialsClassSubject;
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

  GetBranchErpContentMaterialsClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetBranchErpContentMaterialsSubjectRef {
  final String id;
  final String name;
  GetBranchErpContentMaterialsSubjectRef.fromJson(dynamic json):
  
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

    final GetBranchErpContentMaterialsSubjectRef otherTyped = other as GetBranchErpContentMaterialsSubjectRef;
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

  GetBranchErpContentMaterialsSubjectRef({
    required this.id,
    required this.name,
  });
}

@immutable
class GetBranchErpContentMaterialsCreator {
  final String id;
  final String name;
  final String role;
  GetBranchErpContentMaterialsCreator.fromJson(dynamic json):
  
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

    final GetBranchErpContentMaterialsCreator otherTyped = other as GetBranchErpContentMaterialsCreator;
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

  GetBranchErpContentMaterialsCreator({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetBranchErpContentAssignments {
  final String id;
  final String organizationId;
  final String branchId;
  final String classId;
  final String? classSubjectId;
  final String? subjectId;
  final String title;
  final String? description;
  final String? fileUrl;
  final DateTime? dueDate;
  final String createdBy;
  final Timestamp createdAt;
  final Timestamp updatedAt;
  final GetBranchErpContentAssignmentsSchoolClass schoolClass;
  final GetBranchErpContentAssignmentsClassSubject? classSubject;
  final GetBranchErpContentAssignmentsSubjectRef? subjectRef;
  final GetBranchErpContentAssignmentsCreator creator;
  GetBranchErpContentAssignments.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  classId = nativeFromJson<String>(json['classId']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  subjectId = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']),
  title = nativeFromJson<String>(json['title']),
  description = json['description'] == null ? null : nativeFromJson<String>(json['description']),
  fileUrl = json['fileUrl'] == null ? null : nativeFromJson<String>(json['fileUrl']),
  dueDate = json['dueDate'] == null ? null : nativeFromJson<DateTime>(json['dueDate']),
  createdBy = nativeFromJson<String>(json['createdBy']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  updatedAt = Timestamp.fromJson(json['updatedAt']),
  schoolClass = GetBranchErpContentAssignmentsSchoolClass.fromJson(json['schoolClass']),
  classSubject = json['classSubject'] == null ? null : GetBranchErpContentAssignmentsClassSubject.fromJson(json['classSubject']),
  subjectRef = json['subjectRef'] == null ? null : GetBranchErpContentAssignmentsSubjectRef.fromJson(json['subjectRef']),
  creator = GetBranchErpContentAssignmentsCreator.fromJson(json['creator']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchErpContentAssignments otherTyped = other as GetBranchErpContentAssignments;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    title == otherTyped.title && 
    description == otherTyped.description && 
    fileUrl == otherTyped.fileUrl && 
    dueDate == otherTyped.dueDate && 
    createdBy == otherTyped.createdBy && 
    createdAt == otherTyped.createdAt && 
    updatedAt == otherTyped.updatedAt && 
    schoolClass == otherTyped.schoolClass && 
    classSubject == otherTyped.classSubject && 
    subjectRef == otherTyped.subjectRef && 
    creator == otherTyped.creator;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, classId.hashCode, classSubjectId.hashCode, subjectId.hashCode, title.hashCode, description.hashCode, fileUrl.hashCode, dueDate.hashCode, createdBy.hashCode, createdAt.hashCode, updatedAt.hashCode, schoolClass.hashCode, classSubject.hashCode, subjectRef.hashCode, creator.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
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
    json['createdBy'] = nativeToJson<String>(createdBy);
    json['createdAt'] = createdAt.toJson();
    json['updatedAt'] = updatedAt.toJson();
    json['schoolClass'] = schoolClass.toJson();
    if (classSubject != null) {
      json['classSubject'] = classSubject!.toJson();
    }
    if (subjectRef != null) {
      json['subjectRef'] = subjectRef!.toJson();
    }
    json['creator'] = creator.toJson();
    return json;
  }

  GetBranchErpContentAssignments({
    required this.id,
    required this.organizationId,
    required this.branchId,
    required this.classId,
    this.classSubjectId,
    this.subjectId,
    required this.title,
    this.description,
    this.fileUrl,
    this.dueDate,
    required this.createdBy,
    required this.createdAt,
    required this.updatedAt,
    required this.schoolClass,
    this.classSubject,
    this.subjectRef,
    required this.creator,
  });
}

@immutable
class GetBranchErpContentAssignmentsSchoolClass {
  final String id;
  final int grade;
  final String section;
  GetBranchErpContentAssignmentsSchoolClass.fromJson(dynamic json):
  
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

    final GetBranchErpContentAssignmentsSchoolClass otherTyped = other as GetBranchErpContentAssignmentsSchoolClass;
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

  GetBranchErpContentAssignmentsSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
  });
}

@immutable
class GetBranchErpContentAssignmentsClassSubject {
  final String id;
  final String subjectName;
  final String? teacherId;
  GetBranchErpContentAssignmentsClassSubject.fromJson(dynamic json):
  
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

    final GetBranchErpContentAssignmentsClassSubject otherTyped = other as GetBranchErpContentAssignmentsClassSubject;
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

  GetBranchErpContentAssignmentsClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetBranchErpContentAssignmentsSubjectRef {
  final String id;
  final String name;
  GetBranchErpContentAssignmentsSubjectRef.fromJson(dynamic json):
  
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

    final GetBranchErpContentAssignmentsSubjectRef otherTyped = other as GetBranchErpContentAssignmentsSubjectRef;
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

  GetBranchErpContentAssignmentsSubjectRef({
    required this.id,
    required this.name,
  });
}

@immutable
class GetBranchErpContentAssignmentsCreator {
  final String id;
  final String name;
  final String role;
  GetBranchErpContentAssignmentsCreator.fromJson(dynamic json):
  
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

    final GetBranchErpContentAssignmentsCreator otherTyped = other as GetBranchErpContentAssignmentsCreator;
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

  GetBranchErpContentAssignmentsCreator({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetBranchErpContentMarks {
  final String id;
  final String organizationId;
  final String branchId;
  final String classId;
  final String studentId;
  final String? classSubjectId;
  final String? subjectId;
  final String subject;
  final String examType;
  final double marks;
  final double? maxMarks;
  final String createdBy;
  final Timestamp createdAt;
  final Timestamp updatedAt;
  final GetBranchErpContentMarksStudent student;
  final GetBranchErpContentMarksSchoolClass schoolClass;
  final GetBranchErpContentMarksClassSubject? classSubject;
  final GetBranchErpContentMarksSubjectRef? subjectRef;
  final GetBranchErpContentMarksCreator creator;
  GetBranchErpContentMarks.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  classId = nativeFromJson<String>(json['classId']),
  studentId = nativeFromJson<String>(json['studentId']),
  classSubjectId = json['classSubjectId'] == null ? null : nativeFromJson<String>(json['classSubjectId']),
  subjectId = json['subjectId'] == null ? null : nativeFromJson<String>(json['subjectId']),
  subject = nativeFromJson<String>(json['subject']),
  examType = nativeFromJson<String>(json['examType']),
  marks = nativeFromJson<double>(json['marks']),
  maxMarks = json['maxMarks'] == null ? null : nativeFromJson<double>(json['maxMarks']),
  createdBy = nativeFromJson<String>(json['createdBy']),
  createdAt = Timestamp.fromJson(json['createdAt']),
  updatedAt = Timestamp.fromJson(json['updatedAt']),
  student = GetBranchErpContentMarksStudent.fromJson(json['student']),
  schoolClass = GetBranchErpContentMarksSchoolClass.fromJson(json['schoolClass']),
  classSubject = json['classSubject'] == null ? null : GetBranchErpContentMarksClassSubject.fromJson(json['classSubject']),
  subjectRef = json['subjectRef'] == null ? null : GetBranchErpContentMarksSubjectRef.fromJson(json['subjectRef']),
  creator = GetBranchErpContentMarksCreator.fromJson(json['creator']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchErpContentMarks otherTyped = other as GetBranchErpContentMarks;
    return id == otherTyped.id && 
    organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    classId == otherTyped.classId && 
    studentId == otherTyped.studentId && 
    classSubjectId == otherTyped.classSubjectId && 
    subjectId == otherTyped.subjectId && 
    subject == otherTyped.subject && 
    examType == otherTyped.examType && 
    marks == otherTyped.marks && 
    maxMarks == otherTyped.maxMarks && 
    createdBy == otherTyped.createdBy && 
    createdAt == otherTyped.createdAt && 
    updatedAt == otherTyped.updatedAt && 
    student == otherTyped.student && 
    schoolClass == otherTyped.schoolClass && 
    classSubject == otherTyped.classSubject && 
    subjectRef == otherTyped.subjectRef && 
    creator == otherTyped.creator;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, organizationId.hashCode, branchId.hashCode, classId.hashCode, studentId.hashCode, classSubjectId.hashCode, subjectId.hashCode, subject.hashCode, examType.hashCode, marks.hashCode, maxMarks.hashCode, createdBy.hashCode, createdAt.hashCode, updatedAt.hashCode, student.hashCode, schoolClass.hashCode, classSubject.hashCode, subjectRef.hashCode, creator.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['classId'] = nativeToJson<String>(classId);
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
    json['createdBy'] = nativeToJson<String>(createdBy);
    json['createdAt'] = createdAt.toJson();
    json['updatedAt'] = updatedAt.toJson();
    json['student'] = student.toJson();
    json['schoolClass'] = schoolClass.toJson();
    if (classSubject != null) {
      json['classSubject'] = classSubject!.toJson();
    }
    if (subjectRef != null) {
      json['subjectRef'] = subjectRef!.toJson();
    }
    json['creator'] = creator.toJson();
    return json;
  }

  GetBranchErpContentMarks({
    required this.id,
    required this.organizationId,
    required this.branchId,
    required this.classId,
    required this.studentId,
    this.classSubjectId,
    this.subjectId,
    required this.subject,
    required this.examType,
    required this.marks,
    this.maxMarks,
    required this.createdBy,
    required this.createdAt,
    required this.updatedAt,
    required this.student,
    required this.schoolClass,
    this.classSubject,
    this.subjectRef,
    required this.creator,
  });
}

@immutable
class GetBranchErpContentMarksStudent {
  final String id;
  final String name;
  final String? parentId;
  GetBranchErpContentMarksStudent.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  parentId = json['parentId'] == null ? null : nativeFromJson<String>(json['parentId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchErpContentMarksStudent otherTyped = other as GetBranchErpContentMarksStudent;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    parentId == otherTyped.parentId;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, parentId.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (parentId != null) {
      json['parentId'] = nativeToJson<String?>(parentId);
    }
    return json;
  }

  GetBranchErpContentMarksStudent({
    required this.id,
    required this.name,
    this.parentId,
  });
}

@immutable
class GetBranchErpContentMarksSchoolClass {
  final String id;
  final int grade;
  final String section;
  GetBranchErpContentMarksSchoolClass.fromJson(dynamic json):
  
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

    final GetBranchErpContentMarksSchoolClass otherTyped = other as GetBranchErpContentMarksSchoolClass;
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

  GetBranchErpContentMarksSchoolClass({
    required this.id,
    required this.grade,
    required this.section,
  });
}

@immutable
class GetBranchErpContentMarksClassSubject {
  final String id;
  final String subjectName;
  final String? teacherId;
  GetBranchErpContentMarksClassSubject.fromJson(dynamic json):
  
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

    final GetBranchErpContentMarksClassSubject otherTyped = other as GetBranchErpContentMarksClassSubject;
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

  GetBranchErpContentMarksClassSubject({
    required this.id,
    required this.subjectName,
    this.teacherId,
  });
}

@immutable
class GetBranchErpContentMarksSubjectRef {
  final String id;
  final String name;
  GetBranchErpContentMarksSubjectRef.fromJson(dynamic json):
  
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

    final GetBranchErpContentMarksSubjectRef otherTyped = other as GetBranchErpContentMarksSubjectRef;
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

  GetBranchErpContentMarksSubjectRef({
    required this.id,
    required this.name,
  });
}

@immutable
class GetBranchErpContentMarksCreator {
  final String id;
  final String name;
  final String role;
  GetBranchErpContentMarksCreator.fromJson(dynamic json):
  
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

    final GetBranchErpContentMarksCreator otherTyped = other as GetBranchErpContentMarksCreator;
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

  GetBranchErpContentMarksCreator({
    required this.id,
    required this.name,
    required this.role,
  });
}

@immutable
class GetBranchErpContentData {
  final List<GetBranchErpContentMemos> memos;
  final List<GetBranchErpContentActivities> activities;
  final List<GetBranchErpContentFeeds> feeds;
  final List<GetBranchErpContentMaterials> materials;
  final List<GetBranchErpContentAssignments> assignments;
  final List<GetBranchErpContentMarks> marks;
  GetBranchErpContentData.fromJson(dynamic json):
  
  memos = (json['memos'] as List<dynamic>)
        .map((e) => GetBranchErpContentMemos.fromJson(e))
        .toList(),
  activities = (json['activities'] as List<dynamic>)
        .map((e) => GetBranchErpContentActivities.fromJson(e))
        .toList(),
  feeds = (json['feeds'] as List<dynamic>)
        .map((e) => GetBranchErpContentFeeds.fromJson(e))
        .toList(),
  materials = (json['materials'] as List<dynamic>)
        .map((e) => GetBranchErpContentMaterials.fromJson(e))
        .toList(),
  assignments = (json['assignments'] as List<dynamic>)
        .map((e) => GetBranchErpContentAssignments.fromJson(e))
        .toList(),
  marks = (json['marks'] as List<dynamic>)
        .map((e) => GetBranchErpContentMarks.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetBranchErpContentData otherTyped = other as GetBranchErpContentData;
    return memos == otherTyped.memos && 
    activities == otherTyped.activities && 
    feeds == otherTyped.feeds && 
    materials == otherTyped.materials && 
    assignments == otherTyped.assignments && 
    marks == otherTyped.marks;
    
  }
  @override
  int get hashCode => Object.hashAll([memos.hashCode, activities.hashCode, feeds.hashCode, materials.hashCode, assignments.hashCode, marks.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['memos'] = memos.map((e) => e.toJson()).toList();
    json['activities'] = activities.map((e) => e.toJson()).toList();
    json['feeds'] = feeds.map((e) => e.toJson()).toList();
    json['materials'] = materials.map((e) => e.toJson()).toList();
    json['assignments'] = assignments.map((e) => e.toJson()).toList();
    json['marks'] = marks.map((e) => e.toJson()).toList();
    return json;
  }

  GetBranchErpContentData({
    required this.memos,
    required this.activities,
    required this.feeds,
    required this.materials,
    required this.assignments,
    required this.marks,
  });
}

@immutable
class GetBranchErpContentVariables {
  final String branchId;
  late final Optional<int>limit;
  late final Optional<int>offset;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  GetBranchErpContentVariables.fromJson(Map<String, dynamic> json):
  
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

    final GetBranchErpContentVariables otherTyped = other as GetBranchErpContentVariables;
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

  GetBranchErpContentVariables({
    required this.branchId,
    required this.limit,
    required this.offset,
  });
}

