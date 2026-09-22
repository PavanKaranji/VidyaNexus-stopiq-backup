import 'package:flutter/material.dart';

import '../models/user_role.dart';
import '../widgets/auth_scope.dart';

class ForbiddenScreen extends StatelessWidget {
  const ForbiddenScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final colorScheme = Theme.of(context).colorScheme;
    return Scaffold(
      backgroundColor: colorScheme.surface,
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(32),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(
                Icons.lock_outline_rounded,
                size: 64,
                color: colorScheme.error,
              ),
              const SizedBox(height: 16),
              Text(
                'You do not have permission to view this module.',
                style: Theme.of(context).textTheme.titleMedium,
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 12),
              Text(
                'Please choose another section from the navigation menu or contact your administrator if you believe this is a mistake.',
                style: Theme.of(context).textTheme.bodyMedium,
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 24),
              FilledButton(
                onPressed: () {
                  final controller = AuthScope.read(context);
                  final route = _resolveHomeRoute(controller.state.user?.role);
                  Navigator.of(context).pushReplacementNamed(route);
                },
                child: const Text('Back to home'),
              ),
            ],
          ),
        ),
      ),
    );
  }

  String _resolveHomeRoute(UserRole? role) {
    switch (role) {
      case UserRole.teacher:
        return '/teacherDashboard';
      case UserRole.parent:
        return '/parentDashboard';
      case UserRole.maintenance:
        return '/nonTeachingDashboard';
      case UserRole.principal:
        return '/principalDashboard';
      case UserRole.labInstructor:
        return '/labDashboard';
      case UserRole.librarian:
        return '/libraryDashboard';
      case UserRole.accountant:
        return '/dashboard';
      case UserRole.administrator:
      case null:
        return '/login';
    }
  }
}
