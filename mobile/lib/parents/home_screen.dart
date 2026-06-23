import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../providers/auth_controller.dart';
import '../controllers/parent_workspace_controller.dart';
import '../core/theme/app_theme.dart';
import '../core/theme/saas_tokens.dart';
import '../widgets/app_toast.dart';
import 'academics/academics_tab.dart';
import 'attendance/attendance_tab.dart';
import 'class_window/class_window_tab.dart';
import 'dashboard/dashboard_tab.dart';
import 'profile/profile_tab.dart';

class ParentHomeScreen extends StatefulWidget {
  const ParentHomeScreen({super.key});

  @override
  State<ParentHomeScreen> createState() => _ParentHomeScreenState();
}

class _ParentHomeScreenState extends State<ParentHomeScreen> {
  int _currentIndex = 0;
  ParentWorkspaceController? _workspaceController;
  String? _lastWorkspaceError;

  final List<Widget> _tabs = const [
    ParentDashboardTab(),
    ParentAttendanceTab(),
    ParentAcademicsTab(),
    ParentClassWindowTab(),
    ParentProfileTab(),
  ];

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_workspaceController != null) {
      return;
    }
    final auth = Provider.of<AuthController>(context, listen: false);
    _workspaceController = ParentWorkspaceController(authController: auth)
      ..initialize();
  }

  @override
  void dispose() {
    _workspaceController?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final workspaceController = _workspaceController;
    if (workspaceController == null) {
      return Scaffold(
        backgroundColor: AppTheme.background,
        body: Center(
          child: CircularProgressIndicator(
            color: SaaSColors.primary,
            strokeWidth: 3,
          ),
        ),
      );
    }

    return ChangeNotifierProvider<ParentWorkspaceController>.value(
      value: workspaceController,
      child: Consumer2<AuthController, ParentWorkspaceController>(
        builder: (context, auth, workspace, _) {
          final workspaceError = workspace.errorMessage;
          if (workspaceError != null &&
              workspaceError.isNotEmpty &&
              workspaceError != _lastWorkspaceError) {
            _lastWorkspaceError = workspaceError;
            WidgetsBinding.instance.addPostFrameCallback((_) {
              AppToast.error(workspaceError);
            });
          } else if (workspaceError == null || workspaceError.isEmpty) {
            _lastWorkspaceError = null;
          }
          return Scaffold(
            backgroundColor: AppTheme.background,
            appBar: AppBar(
              title: Text(
                _appBarTitle(_currentIndex),
                style: const TextStyle(
                  fontWeight: FontWeight.w700,
                  fontSize: 18,
                  letterSpacing: -0.3,
                ),
              ),
              backgroundColor: SaaSColors.primary,
              foregroundColor: Colors.white,
              elevation: 0,
              flexibleSpace: Container(
                decoration: const BoxDecoration(
                  gradient: LinearGradient(
                    colors: [SaaSColors.gradientStart, SaaSColors.primaryLight],
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                  ),
                ),
              ),
              actions: [
                if (workspace.isBusy)
                  const Padding(
                    padding: EdgeInsets.only(right: 8),
                    child: Center(
                      child: SizedBox(
                        width: 18,
                        height: 18,
                        child: CircularProgressIndicator(
                          strokeWidth: 2,
                          color: Colors.white,
                        ),
                      ),
                    ),
                  ),
                IconButton(
                  tooltip: 'Refresh dashboard',
                  icon: const Icon(Icons.refresh_rounded),
                  onPressed: () => workspace.refresh(),
                ),
                IconButton(
                  tooltip: 'Logout',
                  icon: const Icon(Icons.logout_rounded),
                  onPressed: () async {
                    final navigator = Navigator.of(context);
                    await auth.logout();
                    if (mounted) {
                      navigator.pushReplacementNamed('/login');
                    }
                  },
                ),
              ],
            ),
            body: SafeArea(
              child: IndexedStack(index: _currentIndex, children: _tabs),
            ),
            bottomNavigationBar: Container(
              decoration: BoxDecoration(
                color: Colors.white,
                border: Border(
                  top: BorderSide(color: SaaSColors.borderLight, width: 1),
                ),
                boxShadow: [
                  BoxShadow(
                    color: const Color(0x0A1E3A8A),
                    blurRadius: 8,
                    offset: const Offset(0, -2),
                  ),
                ],
              ),
              child: BottomNavigationBar(
                currentIndex: _currentIndex,
                onTap: (index) => setState(() => _currentIndex = index),
                type: BottomNavigationBarType.fixed,
                backgroundColor: Colors.white,
                selectedItemColor: SaaSColors.primary,
                unselectedItemColor: SaaSColors.textMuted,
                selectedLabelStyle: const TextStyle(
                  fontWeight: FontWeight.w700,
                  fontSize: 11,
                ),
                unselectedLabelStyle: const TextStyle(
                  fontWeight: FontWeight.w500,
                  fontSize: 11,
                ),
                elevation: 0,
                items: [
                  const BottomNavigationBarItem(
                    icon: Icon(Icons.dashboard_rounded),
                    activeIcon: Icon(Icons.dashboard_rounded),
                    label: 'Dashboard',
                  ),
                  const BottomNavigationBarItem(
                    icon: Icon(Icons.calendar_today_rounded),
                    activeIcon: Icon(Icons.calendar_today_rounded),
                    label: 'Attendance',
                  ),
                  const BottomNavigationBarItem(
                    icon: Icon(Icons.school_rounded),
                    activeIcon: Icon(Icons.school_rounded),
                    label: 'Academics',
                  ),
                  BottomNavigationBarItem(
                    icon: _NotificationBadge(
                      count: workspace.unreadNotificationCount,
                      child: const Icon(Icons.auto_stories_rounded),
                    ),
                    activeIcon: _NotificationBadge(
                      count: workspace.unreadNotificationCount,
                      child: const Icon(Icons.auto_stories_rounded),
                    ),
                    label: 'Class',
                  ),
                  const BottomNavigationBarItem(
                    icon: Icon(Icons.person_rounded),
                    activeIcon: Icon(Icons.person_rounded),
                    label: 'Profile',
                  ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }

  String _appBarTitle(int index) {
    switch (index) {
      case 0:
        return 'Smart Dashboard';
      case 1:
        return 'Attendance';
      case 2:
        return 'Academics';
      case 3:
        return 'Class Window';
      case 4:
        return 'My Profile';
      default:
        return 'Vidya Nexus';
    }
  }
}

class _NotificationBadge extends StatelessWidget {
  const _NotificationBadge({required this.count, required this.child});

  final int count;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    if (count <= 0) return child;
    final label = count > 99 ? '99+' : '$count';
    return Stack(
      clipBehavior: Clip.none,
      children: [
        child,
        Positioned(
          right: -10,
          top: -8,
          child: Container(
            constraints: const BoxConstraints(minWidth: 18, minHeight: 18),
            padding: const EdgeInsets.symmetric(horizontal: 5),
            alignment: Alignment.center,
            decoration: BoxDecoration(
              color: const Color(0xFFDC2626),
              borderRadius: BorderRadius.circular(999),
              border: Border.all(color: Colors.white, width: 1.5),
            ),
            child: Text(
              label,
              style: const TextStyle(
                color: Colors.white,
                fontSize: 10,
                fontWeight: FontWeight.w800,
              ),
            ),
          ),
        ),
      ],
    );
  }
}
