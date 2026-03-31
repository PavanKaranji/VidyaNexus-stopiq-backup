import 'dart:convert';

import 'user_role.dart';

class UserProfile {
  const UserProfile({
    required this.id,
    required this.displayName,
    required this.email,
    required this.avatarUrl,
    required this.role,
    this.permissions = const <String>{},
    this.metadata = const <String, dynamic>{},
  });

  factory UserProfile.fromJson(Map<String, dynamic> json) {
    return UserProfile(
      id: json['id'] as String,
      displayName: json['displayName'] as String,
      email: json['email'] as String,
      avatarUrl: json['avatarUrl'] as String? ?? '',
      role: UserRoleX.fromApi(json['role'] as String),
      permissions: Set<String>.from(json['permissions'] as List? ?? const []),
      metadata: Map<String, dynamic>.from(json['metadata'] as Map? ?? const {}),
    );
  }

  factory UserProfile.fromEncodedJson(String encoded) {
    return UserProfile.fromJson(jsonDecode(encoded) as Map<String, dynamic>);
  }

  final String id;
  final String displayName;
  final String email;
  final String avatarUrl;
  final UserRole role;
  final Set<String> permissions;
  final Map<String, dynamic> metadata;

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'displayName': displayName,
      'email': email,
      'avatarUrl': avatarUrl,
      'role': role.apiValue,
      'permissions': permissions.toList(),
      'metadata': metadata,
    };
  }

  String toEncodedJson() => jsonEncode(toJson());

  UserProfile copyWith({
    String? displayName,
    String? email,
    String? avatarUrl,
    Set<String>? permissions,
    Map<String, dynamic>? metadata,
  }) {
    return UserProfile(
      id: id,
      displayName: displayName ?? this.displayName,
      email: email ?? this.email,
      avatarUrl: avatarUrl ?? this.avatarUrl,
      role: role,
      permissions: permissions ?? this.permissions,
      metadata: metadata ?? this.metadata,
    );
  }
}
