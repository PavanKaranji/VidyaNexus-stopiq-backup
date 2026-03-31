import 'package:flutter/material.dart';

import '../../models/user_role.dart';
import '../../parents/child_details_screen.dart';
import '../../teachers/students_screen.dart';
import '../../widgets/auth_scope.dart';
import 'role_unavailable_view.dart';

class RoleAwareChildDetails extends StatelessWidget {
  const RoleAwareChildDetails({super.key});

  @override
  Widget build(BuildContext context) {
    final role = AuthScope.of(context).state.user?.role;
    switch (role) {
      case UserRole.parent:
        return const ParentChildDetailsScreen();
      case UserRole.teacher:
        return const TeacherStudentsScreen();
      default:
        return const RoleUnavailableView(message: 'Child details are only visible to parents and assigned teachers.');
    }
  }
}
