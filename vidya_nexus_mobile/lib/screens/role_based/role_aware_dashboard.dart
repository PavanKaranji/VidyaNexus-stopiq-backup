import 'package:flutter/material.dart';

import '../../models/user_role.dart';
import '../../widgets/auth_scope.dart';
import '../../teachers/dashboard_screen.dart';
import '../../parents/dashboard_screen.dart';
import '../maintenance/dashboard_screen.dart';
import '../admin/dashboard_screen.dart';

class RoleAwareDashboard extends StatelessWidget {
  const RoleAwareDashboard({super.key});

  @override
  Widget build(BuildContext context) {
    final role = AuthScope.of(context).state.user?.role;
    switch (role) {
      case UserRole.teacher:
        return const TeacherDashboardScreen();
      case UserRole.parent:
        return const ParentDashboardScreen();
      case UserRole.maintenance:
        return const MaintenanceDashboardScreen();
      case UserRole.admin:
        return const AdminDashboardScreen();
      default:
        return const _UnsupportedRole();
    }
  }
}

class _UnsupportedRole extends StatelessWidget {
  const _UnsupportedRole();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: Text(
          'Dashboard not available for your role yet.',
          style: Theme.of(context).textTheme.titleMedium,
        ),
      ),
    );
  }
}
