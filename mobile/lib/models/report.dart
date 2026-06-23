import 'package:flutter/foundation.dart';

@immutable
class Report {
  const Report({
    required this.id,
    required this.studentId,
    required this.teacherId,
    required this.classId,
    required this.type,
    required this.title,
    required this.message,
    required this.createdAt,
    required this.expiresAt,
  });

  final String id;
  final String studentId;
  final String teacherId;
  final String classId;
  final String type; // complaint | appreciation
  final String title;
  final String message;
  final DateTime createdAt;
  final DateTime expiresAt;

  bool get isExpired => DateTime.now().isAfter(expiresAt);

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'studentId': studentId,
      'teacherId': teacherId,
      'classId': classId,
      'type': type,
      'title': title,
      'message': message,
      'createdAt': createdAt.toIso8601String(),
      'expiresAt': expiresAt.toIso8601String(),
    };
  }

  factory Report.fromJson(Map<String, dynamic> json) {
    return Report(
      id: json['id'] as String,
      studentId: json['studentId'] as String,
      teacherId: json['teacherId'] as String,
      classId: json['classId'] as String,
      type: json['type'] as String,
      title: json['title'] as String,
      message: json['message'] as String,
      createdAt: DateTime.parse(json['createdAt'] as String),
      expiresAt: DateTime.parse(json['expiresAt'] as String),
    );
  }

  Report copyWith({
    String? id,
    String? studentId,
    String? teacherId,
    String? classId,
    String? type,
    String? title,
    String? message,
    DateTime? createdAt,
    DateTime? expiresAt,
  }) {
    return Report(
      id: id ?? this.id,
      studentId: studentId ?? this.studentId,
      teacherId: teacherId ?? this.teacherId,
      classId: classId ?? this.classId,
      type: type ?? this.type,
      title: title ?? this.title,
      message: message ?? this.message,
      createdAt: createdAt ?? this.createdAt,
      expiresAt: expiresAt ?? this.expiresAt,
    );
  }
}
