part of 'schoolerp.dart';

class CreateFeeReminderVariablesBuilder {
  String studentId;
  String message;
  String status;
  Optional<String> _category = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  CreateFeeReminderVariablesBuilder category(String t) {
   _category.value = t;
   return this;
  }

  CreateFeeReminderVariablesBuilder(this._dataConnect, {required  this.studentId,required  this.message,required  this.status,});
  Deserializer<CreateFeeReminderData> dataDeserializer = (dynamic json)  => CreateFeeReminderData.fromJson(jsonDecode(json));
  Serializer<CreateFeeReminderVariables> varsSerializer = (CreateFeeReminderVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateFeeReminderData, CreateFeeReminderVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateFeeReminderData, CreateFeeReminderVariables> ref() {
    CreateFeeReminderVariables vars= CreateFeeReminderVariables(studentId: studentId,message: message,status: status,category: _category,);
    return _dataConnect.mutation("CreateFeeReminder", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateFeeReminderFeeReminderInsert {
  final String id;
  CreateFeeReminderFeeReminderInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeReminderFeeReminderInsert otherTyped = other as CreateFeeReminderFeeReminderInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateFeeReminderFeeReminderInsert({
    required this.id,
  });
}

@immutable
class CreateFeeReminderData {
  final CreateFeeReminderFeeReminderInsert feeReminder_insert;
  CreateFeeReminderData.fromJson(dynamic json):
  
  feeReminder_insert = CreateFeeReminderFeeReminderInsert.fromJson(json['feeReminder_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeReminderData otherTyped = other as CreateFeeReminderData;
    return feeReminder_insert == otherTyped.feeReminder_insert;
    
  }
  @override
  int get hashCode => feeReminder_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['feeReminder_insert'] = feeReminder_insert.toJson();
    return json;
  }

  CreateFeeReminderData({
    required this.feeReminder_insert,
  });
}

@immutable
class CreateFeeReminderVariables {
  final String studentId;
  final String message;
  final String status;
  late final Optional<String>category;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateFeeReminderVariables.fromJson(Map<String, dynamic> json):
  
  studentId = nativeFromJson<String>(json['studentId']),
  message = nativeFromJson<String>(json['message']),
  status = nativeFromJson<String>(json['status']) {
  
  
  
  
  
    category = Optional.optional(nativeFromJson, nativeToJson);
    category.value = json['category'] == null ? null : nativeFromJson<String>(json['category']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateFeeReminderVariables otherTyped = other as CreateFeeReminderVariables;
    return studentId == otherTyped.studentId && 
    message == otherTyped.message && 
    status == otherTyped.status && 
    category == otherTyped.category;
    
  }
  @override
  int get hashCode => Object.hashAll([studentId.hashCode, message.hashCode, status.hashCode, category.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['studentId'] = nativeToJson<String>(studentId);
    json['message'] = nativeToJson<String>(message);
    json['status'] = nativeToJson<String>(status);
    if(category.state == OptionalState.set) {
      json['category'] = category.toJson();
    }
    return json;
  }

  CreateFeeReminderVariables({
    required this.studentId,
    required this.message,
    required this.status,
    required this.category,
  });
}

