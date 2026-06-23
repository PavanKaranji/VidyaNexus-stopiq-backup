part of 'schoolerp.dart';

class CreateNonAcademicFeeItemVariablesBuilder {
  String organizationId;
  String branchId;
  String title;
  double amount;
  DateTime dueDate;
  String category;
  Optional<String> _description = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  CreateNonAcademicFeeItemVariablesBuilder description(String? t) {
   _description.value = t;
   return this;
  }

  CreateNonAcademicFeeItemVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.title,required  this.amount,required  this.dueDate,required  this.category,});
  Deserializer<CreateNonAcademicFeeItemData> dataDeserializer = (dynamic json)  => CreateNonAcademicFeeItemData.fromJson(jsonDecode(json));
  Serializer<CreateNonAcademicFeeItemVariables> varsSerializer = (CreateNonAcademicFeeItemVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateNonAcademicFeeItemData, CreateNonAcademicFeeItemVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateNonAcademicFeeItemData, CreateNonAcademicFeeItemVariables> ref() {
    CreateNonAcademicFeeItemVariables vars= CreateNonAcademicFeeItemVariables(organizationId: organizationId,branchId: branchId,title: title,amount: amount,dueDate: dueDate,category: category,description: _description,);
    return _dataConnect.mutation("CreateNonAcademicFeeItem", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateNonAcademicFeeItemNonAcademicFeeItemInsert {
  final String id;
  CreateNonAcademicFeeItemNonAcademicFeeItemInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateNonAcademicFeeItemNonAcademicFeeItemInsert otherTyped = other as CreateNonAcademicFeeItemNonAcademicFeeItemInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateNonAcademicFeeItemNonAcademicFeeItemInsert({
    required this.id,
  });
}

@immutable
class CreateNonAcademicFeeItemData {
  final CreateNonAcademicFeeItemNonAcademicFeeItemInsert nonAcademicFeeItem_insert;
  CreateNonAcademicFeeItemData.fromJson(dynamic json):
  
  nonAcademicFeeItem_insert = CreateNonAcademicFeeItemNonAcademicFeeItemInsert.fromJson(json['nonAcademicFeeItem_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateNonAcademicFeeItemData otherTyped = other as CreateNonAcademicFeeItemData;
    return nonAcademicFeeItem_insert == otherTyped.nonAcademicFeeItem_insert;
    
  }
  @override
  int get hashCode => nonAcademicFeeItem_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['nonAcademicFeeItem_insert'] = nonAcademicFeeItem_insert.toJson();
    return json;
  }

  CreateNonAcademicFeeItemData({
    required this.nonAcademicFeeItem_insert,
  });
}

@immutable
class CreateNonAcademicFeeItemVariables {
  final String organizationId;
  final String branchId;
  final String title;
  final double amount;
  final DateTime dueDate;
  final String category;
  late final Optional<String>description;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateNonAcademicFeeItemVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  title = nativeFromJson<String>(json['title']),
  amount = nativeFromJson<double>(json['amount']),
  dueDate = nativeFromJson<DateTime>(json['dueDate']),
  category = nativeFromJson<String>(json['category']) {
  
  
  
  
  
  
  
  
    description = Optional.optional(nativeFromJson, nativeToJson);
    description.value = json['description'] == null ? null : nativeFromJson<String>(json['description']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateNonAcademicFeeItemVariables otherTyped = other as CreateNonAcademicFeeItemVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    title == otherTyped.title && 
    amount == otherTyped.amount && 
    dueDate == otherTyped.dueDate && 
    category == otherTyped.category && 
    description == otherTyped.description;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, title.hashCode, amount.hashCode, dueDate.hashCode, category.hashCode, description.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['title'] = nativeToJson<String>(title);
    json['amount'] = nativeToJson<double>(amount);
    json['dueDate'] = nativeToJson<DateTime>(dueDate);
    json['category'] = nativeToJson<String>(category);
    if(description.state == OptionalState.set) {
      json['description'] = description.toJson();
    }
    return json;
  }

  CreateNonAcademicFeeItemVariables({
    required this.organizationId,
    required this.branchId,
    required this.title,
    required this.amount,
    required this.dueDate,
    required this.category,
    required this.description,
  });
}

