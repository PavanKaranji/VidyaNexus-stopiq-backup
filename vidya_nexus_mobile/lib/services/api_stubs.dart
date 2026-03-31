import 'dart:async';

import '../models/sample_data.dart';
import '../models/user_profile.dart';
import '../models/user_role.dart';

class ApiStubs {
  Future<Map<String, dynamic>> login({
    required String identifier,
    required String secret,
    required UserRole role,
  }) async {
    await Future<void>.delayed(const Duration(milliseconds: 700));
    return {
      'token': 'token-${role.apiValue}',
      'profile': SampleData.sampleUserJson(role),
    };
  }

  Future<UserProfile> fetchProfile(String token) async {
    await Future<void>.delayed(const Duration(milliseconds: 400));
    final role = SampleData.roleFromToken(token);
    return SampleData.userForRole(role);
  }

  Future<Map<String, dynamic>> fetchDesignTokens() async {
    await Future<void>.delayed(const Duration(milliseconds: 200));
    return const {
      'colors': {
        'primary': '#007BFF',
        'secondary': '#4DABF7',
        'background': '#F5F7FB',
        'backgroundDark': '#101418',
      },
      'fonts': {
        'heading': 'Poppins',
        'body': 'Inter',
      },
      'radii': {'card': 16, 'chip': 24},
      'spacing': {'xs': 4, 'sm': 8, 'md': 16, 'lg': 24, 'xl': 32},
    };
  }

  Future<Map<String, dynamic>> fetchNavigationSpec(UserRole role) async {
    await Future<void>.delayed(const Duration(milliseconds: 300));
    return {
      'role': role.apiValue,
      'items': SampleNavigationSpecs.byRole(role),
    };
  }
}

class SampleNavigationSpecs {
  static List<Map<String, dynamic>> byRole(UserRole role) {
    switch (role) {
      case UserRole.teacher:
        return const [
          {'label': 'Dashboard', 'route': '/app/dashboard'},
          {'label': 'Attendance', 'route': '/app/attendance'},
          {'label': 'Students', 'route': '/app/students'},
          {'label': 'Memos', 'route': '/app/memos'},
          {'label': 'Profile', 'route': '/app/profile'},
        ];
      case UserRole.parent:
        return const [
          {'label': 'Dashboard', 'route': '/app/dashboard'},
          {'label': 'Child Details', 'route': '/app/child-details'},
          {'label': 'Fees', 'route': '/app/fees'},
          {'label': 'Notices', 'route': '/app/notices'},
          {'label': 'Profile', 'route': '/app/profile'},
        ];
      case UserRole.maintenance:
        return const [
          {'label': 'Dashboard', 'route': '/app/dashboard'},
          {'label': 'Assets', 'route': '/app/assets'},
          {'label': 'Service Requests', 'route': '/app/service-requests'},
          {'label': 'Inventory', 'route': '/app/inventory'},
          {'label': 'Scan', 'route': '/app/scan'},
        ];
      case UserRole.principal:
        return const [
          {'label': 'Dashboard', 'route': '/app/dashboard'},
          {'label': 'Holidays', 'route': '/app/holidays'},
          {'label': 'Profile', 'route': '/app/profile'},
        ];
      case UserRole.labInstructor:
        return const [
          {'label': 'Inventory', 'route': '/app/inventory'},
          {'label': 'Circulation', 'route': '/app/circulation'},
          {'label': 'Profile', 'route': '/app/profile'},
        ];
      case UserRole.librarian:
        return const [
          {'label': 'Catalog', 'route': '/app/catalog'},
          {'label': 'Lending', 'route': '/app/lending'},
          {'label': 'Profile', 'route': '/app/profile'},
        ];
      case UserRole.admin:
        return const [
          {'label': 'Dashboard', 'route': '/app/dashboard'},
          {'label': 'Attendance', 'route': '/app/attendance'},
          {'label': 'Assets', 'route': '/app/assets'},
          {'label': 'Service Requests', 'route': '/app/service-requests'},
          {'label': 'Inventory', 'route': '/app/inventory'},
          {'label': 'Users', 'route': '/app/users'},
          {'label': 'Reports', 'route': '/app/reports'},
          {'label': 'Settings', 'route': '/app/settings'},
        ];
    }
  }
}
