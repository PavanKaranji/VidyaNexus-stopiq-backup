import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../controllers/auth_controller.dart';
import '../widgets/auth_scope.dart';
import '../widgets/main_scaffold.dart';
import '../login_screen.dart';
import '../screens/forbidden_screen.dart';
import '../screens/loading_screen.dart';
import '../screens/onboarding_screen.dart';
import '../screens/role_based/role_aware_dashboard.dart';
import '../screens/role_based/role_aware_profile.dart';
import '../screens/role_based/role_aware_memos.dart';
import '../screens/role_based/role_aware_attendance.dart';
import '../screens/role_based/role_aware_students.dart';
import '../screens/role_based/role_aware_child_details.dart';
import '../screens/role_based/role_aware_fees.dart';
import '../screens/role_based/role_aware_notices.dart';
import '../screens/role_based/role_aware_homework.dart';
import '../screens/role_based/role_aware_daily_work_log.dart';
import '../screens/maintenance/assets_screen.dart';
import '../screens/maintenance/inventory_screen.dart';
import '../screens/maintenance/service_requests_screen.dart';
import '../screens/maintenance/scan_screen.dart';
import '../screens/admin/users_screen.dart';
import '../screens/admin/reports_screen.dart';
import '../screens/admin/settings_screen.dart';

GoRouter createRouter(AuthController controller) {
  return GoRouter(
    initialLocation: '/loading',
    refreshListenable: controller,
    redirect: (context, state) {
      final auth = controller.state;
      final location = state.matchedLocation;

      if (!auth.isInitialized) {
        return location == '/loading' ? null : '/loading';
      }

      final isLoggingIn = location == '/login';
      if (!auth.isAuthenticated) {
        if (location == '/onboarding' || location == '/loading') {
          return null;
        }
        return isLoggingIn ? null : '/login';
      }

      if (isLoggingIn || location == '/loading') {
        return '/app/dashboard';
      }

      if (location.startsWith('/app')) {
        final canAccess = controller.canAccess(location);
        if (!canAccess) {
          return '/forbidden';
        }
      }

      return null;
    },
    routes: [
      GoRoute(
        path: '/loading',
        name: 'loading',
        builder: (context, state) => const LoadingScreen(),
      ),
      GoRoute(
        path: '/login',
        name: 'login',
        builder: (context, state) => const LoginScreen(),
      ),
      GoRoute(
        path: '/onboarding',
        name: 'onboarding',
        builder: (context, state) => const OnboardingScreen(),
      ),
      GoRoute(
        path: '/forbidden',
        name: 'forbidden',
        builder: (context, state) => const ForbiddenScreen(),
      ),
      ShellRoute(
        builder: (context, state, child) {
          final auth = AuthScope.of(context);
          final navItems = auth.navigationItems;
          return MainScaffold(
            navigationItems: navItems,
            currentLocation: state.matchedLocation,
            child: child,
          );
        },
        routes: [
          GoRoute(
            path: '/app/dashboard',
            name: 'dashboard',
            builder: (context, state) => const RoleAwareDashboard(),
          ),
          GoRoute(
            path: '/app/attendance',
            name: 'attendance',
            builder: (context, state) => const RoleAwareAttendance(),
          ),
          GoRoute(
            path: '/app/students',
            name: 'students',
            builder: (context, state) => const RoleAwareStudents(),
          ),
          GoRoute(
            path: '/app/memos',
            name: 'memos',
            builder: (context, state) => const RoleAwareMemos(),
          ),
          GoRoute(
            path: '/app/profile',
            name: 'profile',
            builder: (context, state) => const RoleAwareProfile(),
          ),
          GoRoute(
            path: '/app/child-details',
            name: 'child-details',
            builder: (context, state) => const RoleAwareChildDetails(),
          ),
          GoRoute(
            path: '/app/fees',
            name: 'fees',
            builder: (context, state) => const RoleAwareFees(),
          ),
          GoRoute(
            path: '/app/notices',
            name: 'notices',
            builder: (context, state) => const RoleAwareNotices(),
          ),
          GoRoute(
            path: '/app/homework',
            name: 'homework',
            builder: (context, state) => const RoleAwareHomework(),
          ),
          GoRoute(
            path: '/app/daily-work-log',
            name: 'daily-work-log',
            builder: (context, state) => const RoleAwareDailyWorkLog(),
          ),
          GoRoute(
            path: '/app/assets',
            name: 'assets',
            builder: (context, state) => const AssetsScreen(),
          ),
          GoRoute(
            path: '/app/service-requests',
            name: 'service-requests',
            builder: (context, state) => const ServiceRequestsScreen(),
          ),
          GoRoute(
            path: '/app/inventory',
            name: 'inventory',
            builder: (context, state) => const InventoryScreen(),
          ),
          GoRoute(
            path: '/app/scan',
            name: 'scan',
            builder: (context, state) => const ScanScreen(),
          ),
          GoRoute(
            path: '/app/users',
            name: 'users',
            builder: (context, state) => const UsersScreen(),
          ),
          GoRoute(
            path: '/app/reports',
            name: 'reports',
            builder: (context, state) => const ReportsScreen(),
          ),
          GoRoute(
            path: '/app/settings',
            name: 'settings',
            builder: (context, state) => const SettingsScreen(),
          ),
        ],
      ),
    ],
  );
}
