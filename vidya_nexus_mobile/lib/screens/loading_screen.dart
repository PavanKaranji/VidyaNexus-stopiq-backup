import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';

import '../models/user_role.dart';
import '../services/auth_session_service.dart';
import '../widgets/auth_scope.dart';

class LoadingScreen extends StatefulWidget {
  const LoadingScreen({super.key});

  @override
  State<LoadingScreen> createState() => _LoadingScreenState();
}

class _LoadingScreenState extends State<LoadingScreen> {
  bool _hasError = false;
  bool _isChecking = true;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _checkAuthState();
    });
  }

  @override
  Widget build(BuildContext context) {
    final colorScheme = Theme.of(context).colorScheme;
    return Scaffold(
      backgroundColor: Colors.white,
      body: Center(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 32),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              CircularProgressIndicator(color: colorScheme.primary),
              const SizedBox(height: 16),
              Text(
                'Preparing your experience…',
                style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                      color: Colors.grey.shade600,
                    ),
                textAlign: TextAlign.center,
              ),
              if (_hasError) ...[
                const SizedBox(height: 24),
                Text(
                  'We ran into a hiccup while getting things ready. Please retry.',
                  style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                        color: Colors.grey.shade700,
                      ),
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 12),
                ElevatedButton(
                  onPressed: _isChecking ? null : _checkAuthState,
                  child: const Text('Retry'),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }

  Future<void> _checkAuthState() async {
    setState(() {
      _hasError = false;
      _isChecking = true;
    });
    try {
      final controller = AuthScope.read(context);
      final session = await controller.readPersistedSession();
      await Future.delayed(const Duration(seconds: 2));
      if (!mounted) {
        return;
      }
      final route = _resolveRoute(session);
      final navigator = Navigator.of(context);
      if (!navigator.mounted) {
        return;
      }
      navigator.pushReplacementNamed(route);
    } catch (error, stackTrace) {
      debugPrint('Auth check failed: $error\n$stackTrace');
      if (!mounted) {
        return;
      }
      setState(() {
        _hasError = true;
        _isChecking = false;
      });
    }
  }

  String _resolveRoute(AuthSession session) {
    if (!session.isLoggedIn || session.role == null) {
      return '/login';
    }
    switch (session.role!) {
      case UserRole.teacher:
        return '/teacherDashboard';
      case UserRole.maintenance:
        return '/nonTeachingDashboard';
      case UserRole.parent:
        return '/parentDashboard';
      case UserRole.principal:
        return '/principalDashboard';
      case UserRole.labInstructor:
        return '/labDashboard';
      case UserRole.librarian:
        return '/libraryDashboard';
      case UserRole.admin:
      case UserRole.accountant:
        // Accountant doesn't have dedicated mobile screens
        return '/login';
    }
  }
}
