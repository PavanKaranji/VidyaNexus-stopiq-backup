import 'package:flutter/material.dart';

import '../../models/user_role.dart';
import '../../widgets/auth_scope.dart';
import '../../teachers/attendance_screen.dart';
import 'role_unavailable_view.dart';

class RoleAwareAttendance extends StatelessWidget {
  const RoleAwareAttendance({super.key});

  @override
  Widget build(BuildContext context) {
    final role = AuthScope.of(context).state.user?.role;
    switch (role) {
      case UserRole.teacher:
        return const TeacherAttendanceScreen();
      case UserRole.admin:
        return const TeacherAttendanceScreen();
      default:
        return const RoleUnavailableView(message: 'Attendance is not available for your role.');
    }
  }
}
