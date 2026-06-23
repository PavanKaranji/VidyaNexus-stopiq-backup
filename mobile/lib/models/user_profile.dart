import 'dart:convert';

import 'user_role.dart';

class UserProfile {
  const UserProfile({
    required this.id,
    String? name,
    String? displayName,
    required this.email,
    this.phone,
    required this.role,
    this.avatarUrl = '',
    this.branchId,
    this.branchName,
    this.organizationId,
    this.tenantId,
    this.organizationName,
    this.permissions = const <String>{},
    this.metadata = const <String, dynamic>{},
  }) : name = name ?? displayName ?? '';

  factory UserProfile.fromJson(Map<String, dynamic> json) {
    return UserProfile(
      id: json['id'] as String? ?? '',
      name: json['name'] as String? ?? json['displayName'] as String? ?? '',
      email: json['email'] as String? ?? '',
      phone: json['phone'] as String?,
      role: UserRoleX.fromApi((json['role'] as String?) ?? 'PARENT'),
      avatarUrl: json['avatarUrl'] as String? ?? '',
      branchId: json['branchId'] as String?,
      branchName: json['branchName'] as String?,
      organizationId: json['organizationId'] as String?,
      tenantId: json['tenantId'] as String?,
      organizationName: json['organizationName'] as String?,
      permissions: Set<String>.from(json['permissions'] as List? ?? const []),
      metadata: Map<String, dynamic>.from(json['metadata'] as Map? ?? const {}),
    );
  }

  factory UserProfile.fromEncodedJson(String encoded) {
    return UserProfile.fromJson(jsonDecode(encoded) as Map<String, dynamic>);
  }

  final String id;
  final String name;
  final String email;
  final String? phone;
  final String avatarUrl;
  final UserRole role;
  final String? branchId;
  final String? branchName;
  final String? organizationId;
  final String? tenantId;
  final String? organizationName;
  final Set<String> permissions;
  final Map<String, dynamic> metadata;

  String get displayName => name;

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'name': name,
      'email': email,
      'phone': phone,
      'avatarUrl': avatarUrl,
      'role': role.apiValue,
      'branchId': branchId,
      'branchName': branchName,
      'organizationId': organizationId,
      'tenantId': tenantId,
      'organizationName': organizationName,
      'permissions': permissions.toList(),
      'metadata': metadata,
    };
  }

  String toEncodedJson() => jsonEncode(toJson());

  UserProfile copyWith({
    String? name,
    String? email,
    String? phone,
    String? avatarUrl,
    UserRole? role,
    String? branchId,
    String? branchName,
    String? organizationId,
    String? tenantId,
    String? organizationName,
    Set<String>? permissions,
    Map<String, dynamic>? metadata,
  }) {
    return UserProfile(
      id: id,
      name: name ?? this.name,
      email: email ?? this.email,
      phone: phone ?? this.phone,
      avatarUrl: avatarUrl ?? this.avatarUrl,
      role: role ?? this.role,
      branchId: branchId ?? this.branchId,
      branchName: branchName ?? this.branchName,
      organizationId: organizationId ?? this.organizationId,
      tenantId: tenantId ?? this.tenantId,
      organizationName: organizationName ?? this.organizationName,
      permissions: permissions ?? this.permissions,
      metadata: metadata ?? this.metadata,
    );
  }
}
