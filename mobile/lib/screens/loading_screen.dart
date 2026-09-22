import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import '../core/theme/saas_tokens.dart';
import '../models/user_role.dart';
import '../services/firebase_service/auth_session_service.dart';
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
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            colors: [
              SaaSColors.gradientStart,
              SaaSColors.primaryLight,
              SaaSColors.gradientEnd,
            ],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
        ),
        child: Center(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 32),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                // Logo
                Container(
                  width: 72,
                  height: 72,
                  decoration: BoxDecoration(
                    color: Colors.white.withValues(alpha: 0.15),
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(
                      color: Colors.white.withValues(alpha: 0.2),
                    ),
                  ),
                  child: Center(
                    child: Text(
                      'VN',
                      style: GoogleFonts.inter(
                        fontSize: 28,
                        fontWeight: FontWeight.w800,
                        color: Colors.white,
                      ),
                    ),
                  ),
                ),
                const SizedBox(height: 24),
                const CircularProgressIndicator(
                  color: Colors.white,
                  strokeWidth: 3,
                ),
                const SizedBox(height: 20),
                Text(
                  'Preparing your experience…',
                  style: GoogleFonts.inter(
                    fontSize: 15,
                    fontWeight: FontWeight.w500,
                    color: Colors.white.withValues(alpha: 0.8),
                  ),
                  textAlign: TextAlign.center,
                ),
                if (_hasError) ...[
                  const SizedBox(height: 28),
                  Container(
                    padding: const EdgeInsets.all(20),
                    decoration: BoxDecoration(
                      color: Colors.white,
                      borderRadius: BorderRadius.circular(SaaSRadii.lg),
                      boxShadow: [
                        BoxShadow(
                          color: SaaSColors.primary.withValues(alpha: 0.3),
                          blurRadius: 20,
                          offset: const Offset(0, 8),
                        ),
                      ],
                    ),
                    child: Column(
                      children: [
                        Text(
                          'We ran into a hiccup while getting things ready.',
                          style: GoogleFonts.inter(
                            fontSize: 14,
                            color: SaaSColors.textStrong,
                            fontWeight: FontWeight.w500,
                          ),
                          textAlign: TextAlign.center,
                        ),
                        const SizedBox(height: 16),
                        SizedBox(
                          width: double.infinity,
                          child: ElevatedButton(
                            onPressed: _isChecking ? null : _checkAuthState,
                            style: ElevatedButton.styleFrom(
                              backgroundColor: SaaSColors.primary,
                              foregroundColor: Colors.white,
                              padding: const EdgeInsets.symmetric(vertical: 14),
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(
                                  SaaSRadii.md,
                                ),
                              ),
                            ),
                            child: Text(
                              'Retry',
                              style: GoogleFonts.inter(
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ],
            ),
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
      final session =
          controller.state.isAuthenticated && controller.currentUser != null
              ? AuthSession(
                isLoggedIn: true,
                role: controller.currentUser!.role,
                isClassTeacher:
                    controller.currentUser!.role == UserRole.teacher ||
                    controller.currentUser!.role == UserRole.principal,
              )
              : const AuthSession(isLoggedIn: false);
      await Future.delayed(const Duration(milliseconds: 300));
      if (!mounted) {
        return;
      }
      final route = _resolveRoute(session);
      debugPrint(
        'Loading route resolved to $route '
        '(loggedIn: ${session.isLoggedIn}, role: ${session.role?.name})',
      );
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
    final controller = AuthScope.read(context);
    if (controller.state.needsPasswordSetup) {
      return '/setupPassword';
    }
    if (!session.isLoggedIn || session.role == null) {
      return '/login';
    }
    switch (session.role!) {
      case UserRole.teacher:
      case UserRole.principal:
        return '/teacherDashboard';
      case UserRole.maintenance:
        return '/nonTeachingDashboard';
      case UserRole.parent:
        return '/parentDashboard';
      case UserRole.labInstructor:
        return '/labDashboard';
      case UserRole.librarian:
        return '/libraryDashboard';
      case UserRole.administrator:
      case UserRole.accountant:
        // Accountant doesn't have dedicated mobile screens
        return '/login';
    }
  }
}
