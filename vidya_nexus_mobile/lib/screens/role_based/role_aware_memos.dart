import 'package:flutter/material.dart';

import '../../models/user_role.dart';
import '../../parents/memos_screen.dart';
import '../../teachers/memos_screen.dart';
import '../../widgets/auth_scope.dart';
import 'role_unavailable_view.dart';

class RoleAwareMemos extends StatelessWidget {
  const RoleAwareMemos({super.key});

  @override
  Widget build(BuildContext context) {
    final role = AuthScope.of(context).state.user?.role;
    switch (role) {
      case UserRole.teacher:
        return const TeacherMemosScreen();
      case UserRole.parent:
        return const ParentMemosScreen();
      case UserRole.admin:
        return const TeacherMemosScreen();
      default:
        return const RoleUnavailableView(message: 'Memos are not available for this role.');
    }
  }
}
