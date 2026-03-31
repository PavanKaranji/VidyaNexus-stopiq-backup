import 'package:flutter/material.dart';

import 'user_profile.dart';
import 'user_role.dart';

class NavigationItem {
  const NavigationItem({
    required this.route,
    required this.label,
    required this.icon,
    required this.allowedRoles,
    this.requiredPermissions = const <String>{},
  });

  final String route;
  final String label;
  final IconData icon;
  final Set<UserRole> allowedRoles;
  final Set<String> requiredPermissions;

  bool isVisibleFor(UserProfile profile) {
    if (!allowedRoles.contains(profile.role)) {
      return false;
    }
    if (requiredPermissions.isEmpty) {
      return true;
    }
    return requiredPermissions.every(profile.permissions.contains);
  }

  bool canAccess(UserProfile profile) => isVisibleFor(profile);
}

class RouteAccessRule {
  const RouteAccessRule({
    required this.route,
    required this.allowedRoles,
    this.requiredPermissions = const <String>{},
  });

  final String route;
  final Set<UserRole> allowedRoles;
  final Set<String> requiredPermissions;

  bool canAccess(UserProfile profile) {
    if (!allowedRoles.contains(profile.role)) {
      return false;
    }
    if (requiredPermissions.isEmpty) {
      return true;
    }
    return requiredPermissions.every(profile.permissions.contains);
  }
}
