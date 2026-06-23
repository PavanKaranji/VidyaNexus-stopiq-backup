part of 'schoolerp.dart';

class CreateLanguageOptionVariablesBuilder {
  String organizationId;
  String branchId;
  String name;
  Optional<String> _code = Optional.optional(nativeFromJson, nativeToJson);
  Optional<int> _displayOrder = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  CreateLanguageOptionVariablesBuilder code(String? t) {
   _code.value = t;
   return this;
  }
  CreateLanguageOptionVariablesBuilder displayOrder(int t) {
   _displayOrder.value = t;
   return this;
  }

  CreateLanguageOptionVariablesBuilder(this._dataConnect, {required  this.organizationId,required  this.branchId,required  this.name,});
  Deserializer<CreateLanguageOptionData> dataDeserializer = (dynamic json)  => CreateLanguageOptionData.fromJson(jsonDecode(json));
  Serializer<CreateLanguageOptionVariables> varsSerializer = (CreateLanguageOptionVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<CreateLanguageOptionData, CreateLanguageOptionVariables>> execute() {
    return ref().execute();
  }

  MutationRef<CreateLanguageOptionData, CreateLanguageOptionVariables> ref() {
    CreateLanguageOptionVariables vars= CreateLanguageOptionVariables(organizationId: organizationId,branchId: branchId,name: name,code: _code,displayOrder: _displayOrder,);
    return _dataConnect.mutation("CreateLanguageOption", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class CreateLanguageOptionLanguageOptionInsert {
  final String id;
  CreateLanguageOptionLanguageOptionInsert.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateLanguageOptionLanguageOptionInsert otherTyped = other as CreateLanguageOptionLanguageOptionInsert;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  CreateLanguageOptionLanguageOptionInsert({
    required this.id,
  });
}

@immutable
class CreateLanguageOptionData {
  final CreateLanguageOptionLanguageOptionInsert languageOption_insert;
  CreateLanguageOptionData.fromJson(dynamic json):
  
  languageOption_insert = CreateLanguageOptionLanguageOptionInsert.fromJson(json['languageOption_insert']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateLanguageOptionData otherTyped = other as CreateLanguageOptionData;
    return languageOption_insert == otherTyped.languageOption_insert;
    
  }
  @override
  int get hashCode => languageOption_insert.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['languageOption_insert'] = languageOption_insert.toJson();
    return json;
  }

  CreateLanguageOptionData({
    required this.languageOption_insert,
  });
}

@immutable
class CreateLanguageOptionVariables {
  final String organizationId;
  final String branchId;
  final String name;
  late final Optional<String>code;
  late final Optional<int>displayOrder;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  CreateLanguageOptionVariables.fromJson(Map<String, dynamic> json):
  
  organizationId = nativeFromJson<String>(json['organizationId']),
  branchId = nativeFromJson<String>(json['branchId']),
  name = nativeFromJson<String>(json['name']) {
  
  
  
  
  
    code = Optional.optional(nativeFromJson, nativeToJson);
    code.value = json['code'] == null ? null : nativeFromJson<String>(json['code']);
  
  
    displayOrder = Optional.optional(nativeFromJson, nativeToJson);
    displayOrder.value = json['displayOrder'] == null ? null : nativeFromJson<int>(json['displayOrder']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final CreateLanguageOptionVariables otherTyped = other as CreateLanguageOptionVariables;
    return organizationId == otherTyped.organizationId && 
    branchId == otherTyped.branchId && 
    name == otherTyped.name && 
    code == otherTyped.code && 
    displayOrder == otherTyped.displayOrder;
    
  }
  @override
  int get hashCode => Object.hashAll([organizationId.hashCode, branchId.hashCode, name.hashCode, code.hashCode, displayOrder.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['organizationId'] = nativeToJson<String>(organizationId);
    json['branchId'] = nativeToJson<String>(branchId);
    json['name'] = nativeToJson<String>(name);
    if(code.state == OptionalState.set) {
      json['code'] = code.toJson();
    }
    if(displayOrder.state == OptionalState.set) {
      json['displayOrder'] = displayOrder.toJson();
    }
    return json;
  }

  CreateLanguageOptionVariables({
    required this.organizationId,
    required this.branchId,
    required this.name,
    required this.code,
    required this.displayOrder,
  });
}

