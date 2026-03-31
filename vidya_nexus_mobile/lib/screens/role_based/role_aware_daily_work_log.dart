import 'package:flutter/material.dart';

import '../../models/user_role.dart';
import '../../widgets/auth_scope.dart';
import '../../teachers/daily_work_log_screen.dart';
import '../../principal/daily_log_overview_screen.dart';
import '../../parents/daily_diary_screen.dart';

/// Role-aware wrapper that routes to the appropriate daily work log screen
/// based on the user's role.
class RoleAwareDailyWorkLog extends StatelessWidget {
  const RoleAwareDailyWorkLog({super.key});

  @override
  Widget build(BuildContext context) {
    final auth = AuthScope.of(context);
    final role = auth.state.user?.role ?? UserRole.parent;

    switch (role) {
      case UserRole.teacher:
        return const TeacherDailyWorkLogScreen();
      case UserRole.principal:
        return const PrincipalDailyLogOverviewScreen();
      case UserRole.parent:
        return const ParentDailyDiaryScreen();
      case UserRole.admin:
        // Admin sees same view as Principal
        return const PrincipalDailyLogOverviewScreen();
      default:
        // Other roles (librarian, lab instructor, maintenance) 
        // get a placeholder or redirect
        return Scaffold(
          body: Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(
                  Icons.lock_outline,
                  size: 64,
                  color: Colors.grey[400],
                ),
                const SizedBox(height: 16),
                Text(
                  'Daily Work Log not available for your role',
                  style: TextStyle(
                    color: Colors.grey[600],
                    fontSize: 16,
                  ),
                ),
              ],
            ),
          ),
        );
    }
  }
}
