part of 'schoolerp.dart';

class UpdateLanguageOptionVariablesBuilder {
  String languageOptionId;
  String name;
  Optional<String> _code = Optional.optional(nativeFromJson, nativeToJson);
  Optional<int> _displayOrder = Optional.optional(nativeFromJson, nativeToJson);
  Optional<bool> _isActive = Optional.optional(nativeFromJson, nativeToJson);

  final FirebaseDataConnect _dataConnect;  UpdateLanguageOptionVariablesBuilder code(String? t) {
   _code.value = t;
   return this;
  }
  UpdateLanguageOptionVariablesBuilder displayOrder(int t) {
   _displayOrder.value = t;
   return this;
  }
  UpdateLanguageOptionVariablesBuilder isActive(bool t) {
   _isActive.value = t;
   return this;
  }

  UpdateLanguageOptionVariablesBuilder(this._dataConnect, {required  this.languageOptionId,required  this.name,});
  Deserializer<UpdateLanguageOptionData> dataDeserializer = (dynamic json)  => UpdateLanguageOptionData.fromJson(jsonDecode(json));
  Serializer<UpdateLanguageOptionVariables> varsSerializer = (UpdateLanguageOptionVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<UpdateLanguageOptionData, UpdateLanguageOptionVariables>> execute() {
    return ref().execute();
  }

  MutationRef<UpdateLanguageOptionData, UpdateLanguageOptionVariables> ref() {
    UpdateLanguageOptionVariables vars= UpdateLanguageOptionVariables(languageOptionId: languageOptionId,name: name,code: _code,displayOrder: _displayOrder,isActive: _isActive,);
    return _dataConnect.mutation("UpdateLanguageOption", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class UpdateLanguageOptionLanguageOptionUpdate {
  final String id;
  UpdateLanguageOptionLanguageOptionUpdate.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateLanguageOptionLanguageOptionUpdate otherTyped = other as UpdateLanguageOptionLanguageOptionUpdate;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  UpdateLanguageOptionLanguageOptionUpdate({
    required this.id,
  });
}

@immutable
class UpdateLanguageOptionData {
  final UpdateLanguageOptionLanguageOptionUpdate? languageOption_update;
  UpdateLanguageOptionData.fromJson(dynamic json):
  
  languageOption_update = json['languageOption_update'] == null ? null : UpdateLanguageOptionLanguageOptionUpdate.fromJson(json['languageOption_update']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateLanguageOptionData otherTyped = other as UpdateLanguageOptionData;
    return languageOption_update == otherTyped.languageOption_update;
    
  }
  @override
  int get hashCode => languageOption_update.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (languageOption_update != null) {
      json['languageOption_update'] = languageOption_update!.toJson();
    }
    return json;
  }

  UpdateLanguageOptionData({
    this.languageOption_update,
  });
}

@immutable
class UpdateLanguageOptionVariables {
  final String languageOptionId;
  final String name;
  late final Optional<String>code;
  late final Optional<int>displayOrder;
  late final Optional<bool>isActive;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  UpdateLanguageOptionVariables.fromJson(Map<String, dynamic> json):
  
  languageOptionId = nativeFromJson<String>(json['languageOptionId']),
  name = nativeFromJson<String>(json['name']) {
  
  
  
  
    code = Optional.optional(nativeFromJson, nativeToJson);
    code.value = json['code'] == null ? null : nativeFromJson<String>(json['code']);
  
  
    displayOrder = Optional.optional(nativeFromJson, nativeToJson);
    displayOrder.value = json['displayOrder'] == null ? null : nativeFromJson<int>(json['displayOrder']);
  
  
    isActive = Optional.optional(nativeFromJson, nativeToJson);
    isActive.value = json['isActive'] == null ? null : nativeFromJson<bool>(json['isActive']);
  
  }
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final UpdateLanguageOptionVariables otherTyped = other as UpdateLanguageOptionVariables;
    return languageOptionId == otherTyped.languageOptionId && 
    name == otherTyped.name && 
    code == otherTyped.code && 
    displayOrder == otherTyped.displayOrder && 
    isActive == otherTyped.isActive;
    
  }
  @override
  int get hashCode => Object.hashAll([languageOptionId.hashCode, name.hashCode, code.hashCode, displayOrder.hashCode, isActive.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['languageOptionId'] = nativeToJson<String>(languageOptionId);
    json['name'] = nativeToJson<String>(name);
    if(code.state == OptionalState.set) {
      json['code'] = code.toJson();
    }
    if(displayOrder.state == OptionalState.set) {
      json['displayOrder'] = displayOrder.toJson();
    }
    if(isActive.state == OptionalState.set) {
      json['isActive'] = isActive.toJson();
    }
    return json;
  }

  UpdateLanguageOptionVariables({
    required this.languageOptionId,
    required this.name,
    required this.code,
    required this.displayOrder,
    required this.isActive,
  });
}

