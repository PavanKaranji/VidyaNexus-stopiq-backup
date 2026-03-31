import 'package:flutter/material.dart';

import '../../models/user_role.dart';
import '../../parents/profile_screen.dart';
import '../../teachers/profile_screen.dart';
import '../../widgets/auth_scope.dart';
import 'role_unavailable_view.dart';

class RoleAwareProfile extends StatelessWidget {
  const RoleAwareProfile({super.key});

  @override
  Widget build(BuildContext context) {
    final role = AuthScope.of(context).state.user?.role;
    switch (role) {
      case UserRole.teacher:
        return const TeacherProfileScreen();
      case UserRole.parent:
        return const ParentProfileScreen();
      default:
        return const RoleUnavailableView(message: 'Profile management will be available soon for this role.');
    }
  }
}
