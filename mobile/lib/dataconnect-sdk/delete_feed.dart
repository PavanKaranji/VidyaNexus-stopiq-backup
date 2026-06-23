part of 'schoolerp.dart';

class DeleteFeedVariablesBuilder {
  String feedId;

  final FirebaseDataConnect _dataConnect;
  DeleteFeedVariablesBuilder(this._dataConnect, {required  this.feedId,});
  Deserializer<DeleteFeedData> dataDeserializer = (dynamic json)  => DeleteFeedData.fromJson(jsonDecode(json));
  Serializer<DeleteFeedVariables> varsSerializer = (DeleteFeedVariables vars) => jsonEncode(vars.toJson());
  Future<OperationResult<DeleteFeedData, DeleteFeedVariables>> execute() {
    return ref().execute();
  }

  MutationRef<DeleteFeedData, DeleteFeedVariables> ref() {
    DeleteFeedVariables vars= DeleteFeedVariables(feedId: feedId,);
    return _dataConnect.mutation("DeleteFeed", dataDeserializer, varsSerializer, vars);
  }
}

@immutable
class DeleteFeedFeedDelete {
  final String id;
  DeleteFeedFeedDelete.fromJson(dynamic json):
  
  id = nativeFromJson<String>(json['id']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteFeedFeedDelete otherTyped = other as DeleteFeedFeedDelete;
    return id == otherTyped.id;
    
  }
  @override
  int get hashCode => id.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['id'] = nativeToJson<String>(id);
    return json;
  }

  DeleteFeedFeedDelete({
    required this.id,
  });
}

@immutable
class DeleteFeedData {
  final DeleteFeedFeedDelete? feed_delete;
  DeleteFeedData.fromJson(dynamic json):
  
  feed_delete = json['feed_delete'] == null ? null : DeleteFeedFeedDelete.fromJson(json['feed_delete']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteFeedData otherTyped = other as DeleteFeedData;
    return feed_delete == otherTyped.feed_delete;
    
  }
  @override
  int get hashCode => feed_delete.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    if (feed_delete != null) {
      json['feed_delete'] = feed_delete!.toJson();
    }
    return json;
  }

  DeleteFeedData({
    this.feed_delete,
  });
}

@immutable
class DeleteFeedVariables {
  final String feedId;
  @Deprecated('fromJson is deprecated for Variable classes as they are no longer required for deserialization.')
  DeleteFeedVariables.fromJson(Map<String, dynamic> json):
  
  feedId = nativeFromJson<String>(json['feedId']);
  @override
  bool operator ==(Object other) {
    if(identical(this, other)) {
      return true;
    }
    if(other.runtimeType != runtimeType) {
      return false;
    }

    final DeleteFeedVariables otherTyped = other as DeleteFeedVariables;
    return feedId == otherTyped.feedId;
    
  }
  @override
  int get hashCode => feedId.hashCode;
  

  Map<String, dynamic> toJson() {
    Map<String, dynamic> json = {};
    json['feedId'] = nativeToJson<String>(feedId);
    return json;
  }

  DeleteFeedVariables({
    required this.feedId,
  });
}

