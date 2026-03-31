import 'package:flutter/material.dart';

import '../../models/user_role.dart';
import '../../parents/fees_screen.dart';
import '../../widgets/auth_scope.dart';
import 'role_unavailable_view.dart';

class RoleAwareFees extends StatelessWidget {
  const RoleAwareFees({super.key});

  @override
  Widget build(BuildContext context) {
    final role = AuthScope.of(context).state.user?.role;
    switch (role) {
      case UserRole.parent:
        return const ParentFeesScreen();
      case UserRole.admin:
        return const ParentFeesScreen();
      default:
        return const RoleUnavailableView(message: 'Fee management is only available for parents and admins.');
    }
  }
}
