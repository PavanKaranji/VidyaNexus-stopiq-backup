part of 'schoolerp.dart';

class GetSyllabusBoardsVariablesBuilder {
  
  final FirebaseDataConnect _dataConnect;
  GetSyllabusBoardsVariablesBuilder(this._dataConnect, );
  Deserializer<GetSyllabusBoardsData> dataDeserializer = (dynamic json)  => GetSyllabusBoardsData.fromJson(jsonDecode(json));
  
  Future<QueryResult<GetSyllabusBoardsData, void>> execute() {
    return ref().execute();
  }

  QueryRef<GetSyllabusBoardsData, void> ref() {
    
    return _dataConnect.query("GetSyllabusBoards", dataDeserializer, emptySerializer, null);
  }
}

@immutable
class GetSyllabusBoardsSyllabusBoards {
  final String id;
  final String name;
  final String? description;
  final bool isActive;
  GetSyllabusBoardsSyllabusBoards.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']),
  name = nativeFromJson<String>(json['name']),
  description = json['description'] == null ? null : nativeFromJson<String>(json['description']),
  isActive = nativeFromJson<bool>(json['isActive']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSyllabusBoardsSyllabusBoards otherTyped = other as GetSyllabusBoardsSyllabusBoards;
    return id == otherTyped.id && 
    name == otherTyped.name && 
    description == otherTyped.description && 
    isActive == otherTyped.isActive;
    
  }
  @override
  int get hashCode => Object.hashAll([id.hashCode, name.hashCode, description.hashCode, isActive.hashCode]);
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    json['name'] = nativeToJson<String>(name);
    if (description != null) {
      json['description'] = nativeToJson<String?>(description);
    }
    json['isActive'] = nativeToJson<bool>(isActive);
    return json;
  }

  GetSyllabusBoardsSyllabusBoards({
    required this.id,
    required this.name,
    this.description,
    required this.isActive,
  });
}

@immutable
class GetSyllabusBoardsData {
  final List<GetSyllabusBoardsSyllabusBoards> syllabusBoards;
  GetSyllabusBoardsData.fromJson(dynamic json):
  
  syllabusBoards = (json['syllabusBoards'] as List<dynamic>)
        .map((e) => GetSyllabusBoardsSyllabusBoards.fromJson(e))
        .toList();
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final GetSyllabusBoardsData otherTyped = other as GetSyllabusBoardsData;
    return syllabusBoards == otherTyped.syllabusBoards;
    
  }
  @override
  int get hashCode => syllabusBoards.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['syllabusBoards'] = syllabusBoards.map((e) => e.toJson()).toList();
    return json;
  }

  GetSyllabusBoardsData({
    required this.syllabusBoards,
  });
}

