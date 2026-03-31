import 'package:flutter/material.dart';

import '../../models/user_role.dart';
import '../../parents/memos_screen.dart';
import '../../widgets/auth_scope.dart';
import 'role_unavailable_view.dart';

class RoleAwareNotices extends StatelessWidget {
  const RoleAwareNotices({super.key});

  @override
  Widget build(BuildContext context) {
    final role = AuthScope.of(context).state.user?.role;
    switch (role) {
      case UserRole.parent:
        return const ParentMemosScreen();
      default:
        return const RoleUnavailableView(message: 'Notices are reserved for parent accounts.');
    }
  }
}
