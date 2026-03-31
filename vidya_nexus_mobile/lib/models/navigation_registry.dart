import 'package:flutter/material.dart';

import 'navigation_item.dart';
import 'user_profile.dart';
import 'user_role.dart';

class NavigationRegistry {
  static final List<NavigationItem> _items = [
    NavigationItem(
      route: '/app/dashboard',
      label: 'Dashboard',
      icon: Icons.dashboard_rounded,
      allowedRoles: UserRole.values.toSet(),
    ),
    NavigationItem(
      route: '/app/attendance',
      label: 'Attendance',
      icon: Icons.fact_check_rounded,
      allowedRoles: const {UserRole.teacher, UserRole.admin},
    ),
    NavigationItem(
      route: '/app/students',
      label: 'Students',
      icon: Icons.school_rounded,
      allowedRoles: const {UserRole.teacher, UserRole.admin},
    ),
    NavigationItem(
      route: '/app/memos',
      label: 'Memos',
      icon: Icons.campaign_rounded,
      allowedRoles: const {UserRole.teacher, UserRole.parent, UserRole.admin},
    ),
    NavigationItem(
      route: '/app/profile',
      label: 'Profile',
      icon: Icons.person_rounded,
      allowedRoles: UserRole.values.toSet(),
    ),
    NavigationItem(
      route: '/app/child-details',
      label: 'Child',
      icon: Icons.child_care_rounded,
      allowedRoles: const {UserRole.parent},
    ),
    NavigationItem(
      route: '/app/fees',
      label: 'Fees',
      icon: Icons.receipt_long_rounded,
      allowedRoles: const {UserRole.parent},
    ),
    NavigationItem(
      route: '/app/notices',
      label: 'Notices',
      icon: Icons.notifications_active_rounded,
      allowedRoles: const {UserRole.parent},
    ),
    NavigationItem(
      route: '/app/homework',
      label: 'Homework',
      icon: Icons.assignment_rounded,
      allowedRoles: const {UserRole.parent},
    ),
    NavigationItem(
      route: '/app/daily-work-log',
      label: 'Daily Log',
      icon: Icons.edit_calendar_rounded,
      allowedRoles: const {UserRole.teacher, UserRole.principal, UserRole.parent, UserRole.admin},
    ),
    NavigationItem(
      route: '/app/assets',
      label: 'Assets',
      icon: Icons.inventory_2_rounded,
      allowedRoles: const {UserRole.maintenance, UserRole.admin},
      requiredPermissions: const {'assets.manage'},
    ),
    NavigationItem(
      route: '/app/service-requests',
      label: 'Service',
      icon: Icons.build_rounded,
      allowedRoles: const {UserRole.maintenance, UserRole.admin},
      requiredPermissions: const {'requests.manage'},
    ),
    NavigationItem(
      route: '/app/inventory',
      label: 'Inventory',
      icon: Icons.local_shipping_rounded,
      allowedRoles: const {UserRole.maintenance, UserRole.admin},
      requiredPermissions: const {'inventory.view'},
    ),
    NavigationItem(
      route: '/app/scan',
      label: 'Scan',
      icon: Icons.qr_code_scanner_rounded,
      allowedRoles: const {UserRole.maintenance},
      requiredPermissions: const {'assets.scan'},
    ),
    NavigationItem(
      route: '/app/users',
      label: 'Users',
      icon: Icons.people_alt_rounded,
      allowedRoles: const {UserRole.admin},
    ),
    NavigationItem(
      route: '/app/reports',
      label: 'Reports',
      icon: Icons.bar_chart_rounded,
      allowedRoles: const {UserRole.admin, UserRole.maintenance},
    ),
    NavigationItem(
      route: '/app/settings',
      label: 'Settings',
      icon: Icons.settings_rounded,
      allowedRoles: const {UserRole.admin},
    ),
  ];

  static final Map<String, RouteAccessRule> _routeRules = {
    for (final item in _items)
      item.route: RouteAccessRule(
        route: item.route,
        allowedRoles: item.allowedRoles,
        requiredPermissions: item.requiredPermissions,
      ),
  };

  static List<NavigationItem> itemsFor(UserProfile? profile) {
    if (profile == null) {
      return const [];
    }
    return _items.where((item) => item.isVisibleFor(profile)).toList();
  }

  static bool canAccess(UserProfile? profile, String location) {
    if (profile == null) {
      return false;
    }
    final normalized = _normalize(location);
    final rule = _routeRules[normalized];
    if (rule == null) {
      return true;
    }
    return rule.canAccess(profile);
  }

  static String _normalize(String location) {
    final uri = Uri.parse(location);
    final path = uri.path;
    if (path.endsWith('/') && path.length > 1) {
      return path.substring(0, path.length - 1);
    }
    return path;
  }
}

extension on List<UserRole> {
  Set<UserRole> toSet() => Set<UserRole>.from(this);
}
