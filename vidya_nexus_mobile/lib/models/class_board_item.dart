import 'package:flutter/foundation.dart';

@immutable
class ClassBoardItem {
  const ClassBoardItem({
    required this.id,
    required this.title,
    required this.summary,
    required this.content,
    required this.createdAt,
    required this.date,
    required this.tags,
    required this.audience,
    required this.createdBy,
    this.imageUrls = const <String>[],
  });

  final String id;
  final String title;
  final String summary;
  final String content;
  final DateTime createdAt;
  final DateTime date;
  final List<String> tags;
  final String audience; // class / grade / all
  final String createdBy;
  final List<String> imageUrls;

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'summary': summary,
      'content': content,
      'createdAt': createdAt.toIso8601String(),
      'date': date.toIso8601String(),
      'tags': tags,
      'audience': audience,
      'createdBy': createdBy,
      'imageUrls': imageUrls,
    };
  }

  factory ClassBoardItem.fromJson(Map<String, dynamic> json) {
    return ClassBoardItem(
      id: json['id'] as String,
      title: json['title'] as String,
      summary: json['summary'] as String,
      content: json['content'] as String,
      createdAt: DateTime.parse(json['createdAt'] as String),
      date: DateTime.parse(json['date'] as String),
      tags: List<String>.from(json['tags'] as List? ?? const []),
      audience: json['audience'] as String,
      createdBy: json['createdBy'] as String,
      imageUrls: List<String>.from(json['imageUrls'] as List? ?? const []),
    );
  }
}
