import 'package:flutter/material.dart';

import '../../models/user_role.dart';
import '../../parents/child_details_screen.dart';
import '../../teachers/students_screen.dart';
import '../../widgets/auth_scope.dart';
import 'role_unavailable_view.dart';

class RoleAwareStudents extends StatelessWidget {
  const RoleAwareStudents({super.key});

  @override
  Widget build(BuildContext context) {
    final role = AuthScope.of(context).state.user?.role;
    switch (role) {
      case UserRole.teacher:
        return const TeacherStudentsScreen();
      case UserRole.admin:
        return const TeacherStudentsScreen();
      case UserRole.parent:
        return const ParentChildDetailsScreen();
      default:
        return const RoleUnavailableView(message: 'Students module is not enabled for your role.');
    }
  }
}
