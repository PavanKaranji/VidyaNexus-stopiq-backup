part of 'schoolerp.dart';

class DeleteGradeLanguageRuleOptionVariablesBuilder {
  String gradeLanguageRuleOptionId;

  final FirebaseDataConnect _dataConnect;
  DeleteGradeLanguageRuleOptionVariablesBuilder(this._dataConnect, {required  this.gradeLanguageRuleOptionId,});
  Deserializer<DeleteGradeLanguageRuleOptionData> dataDeserializer = (dynamic json)  => DeleteGradeLanguageRuleOptionData.fromJson(jsonDecode(json));
  Serializer<DeleteGradeLanguageRuleOptionVariables> varsSerializer = (DeleteGradeLanguageRuleOptionVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<DeleteGradeLanguageRuleOptionData, DeleteGradeLanguageRuleOptionVariables>> execute() {
    return ref().execute();
  }

  MutationRef<DeleteGradeLanguageRuleOptionData, DeleteGradeLanguageRuleOptionVariables> ref() {
    DeleteGradeLanguageRuleOptionVariables vars= DeleteGradeLanguageRuleOptionVariables(gradeLanguageRuleOptionId: gradeLanguageRuleOptionId,);
    return _dataConnect.mutation("DeleteGradeLanguageRuleOption", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class DeleteGradeLanguageRuleOptionGradeLanguageRuleOptionDelete {
  final String id;
  DeleteGradeLanguageRuleOptionGradeLanguageRuleOptionDelete.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteGradeLanguageRuleOptionGradeLanguageRuleOptionDelete otherTyped = other as DeleteGradeLanguageRuleOptionGradeLanguageRuleOptionDelete;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  DeleteGradeLanguageRuleOptionGradeLanguageRuleOptionDelete({
    required this.id,
  });
}

@immutable
class DeleteGradeLanguageRuleOptionData {
  final DeleteGradeLanguageRuleOptionGradeLanguageRuleOptionDelete? gradeLanguageRuleOption_delete;
  DeleteGradeLanguageRuleOptionData.fromJson(dynamic json):
  
  gradeLanguageRuleOption_delete = json['gradeLanguageRuleOption_delete'] == null ? null : DeleteGradeLanguageRuleOptionGradeLanguageRuleOptionDelete.fromJson(json['gradeLanguageRuleOption_delete']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteGradeLanguageRuleOptionData otherTyped = other as DeleteGradeLanguageRuleOptionData;
    return gradeLanguageRuleOption_delete == otherTyped.gradeLanguageRuleOption_delete;
    
  }
  @override
  int get hashCode => gradeLanguageRuleOption_delete.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (gradeLanguageRuleOption_delete != null) {
      json['gradeLanguageRuleOption_delete'] = gradeLanguageRuleOption_delete!.toJson();
    }
    return json;
  }

  DeleteGradeLanguageRuleOptionData({
    this.gradeLanguageRuleOption_delete,
  });
}

@immutable
class DeleteGradeLanguageRuleOptionVariables {
  final String gradeLanguageRuleOptionId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  DeleteGradeLanguageRuleOptionVariables.fromJson(Map<String, dynamic> json):
  
  gradeLanguageRuleOptionId = nativeFromJson<String>(json['gradeLanguageRuleOptionId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteGradeLanguageRuleOptionVariables otherTyped = other as DeleteGradeLanguageRuleOptionVariables;
    return gradeLanguageRuleOptionId == otherTyped.gradeLanguageRuleOptionId;
    
  }
  @override
  int get hashCode => gradeLanguageRuleOptionId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['gradeLanguageRuleOptionId'] = nativeToJson<String>(gradeLanguageRuleOptionId);
    return json;
  }

  DeleteGradeLanguageRuleOptionVariables({
    required this.gradeLanguageRuleOptionId,
  });
}

