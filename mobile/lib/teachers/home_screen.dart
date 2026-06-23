import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../providers/auth_controller.dart';
import '../controllers/teacher_workspace_controller.dart';
import '../models/user_role.dart';
import '../core/theme/saas_tokens.dart';
import '../widgets/app_toast.dart';
import 'academics/academics_tab.dart';
import 'attendance/attendance_tab.dart';
import 'class_window/class_window_tab.dart';
import 'dashboard/dashboard_tab.dart';
import 'profile/profile_tab.dart';

class TeacherHomeScreen extends StatefulWidget {
  const TeacherHomeScreen({super.key});

  @override
  State<TeacherHomeScreen> createState() => _TeacherHomeScreenState();
}

class _TeacherHomeScreenState extends State<TeacherHomeScreen> {
  int _currentIndex = 0;
  TeacherWorkspaceController? _workspaceController;
  final GlobalKey<ScaffoldState> _scaffoldKey = GlobalKey<ScaffoldState>();
  String? _lastWorkspaceError;

  final List<Widget> _tabs = const [
    TeacherDashboardTab(),
    TeacherAttendanceTab(),
    TeacherAcademicsTab(),
    TeacherClassWindowTab(),
    TeacherProfileTab(),
  ];

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_workspaceController != null) {
      return;
    }
    final auth = Provider.of<AuthController>(context, listen: false);
    _workspaceController =
        TeacherWorkspaceController(authController: auth)..initialize();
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
        backgroundColor: const Color(0xFFF6F8FC),
        body: Center(
          child: CircularProgressIndicator(
            color: SaaSColors.primary,
            strokeWidth: 3,
          ),
        ),
      );
    }

    return ChangeNotifierProvider<TeacherWorkspaceController>.value(
      value: workspaceController,
      child: Consumer2<AuthController, TeacherWorkspaceController>(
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
          final role = auth.currentUser?.role ?? UserRole.teacher;
          final heading = _appBarTitle(role, _currentIndex);
          return Scaffold(
            key: _scaffoldKey,
            backgroundColor: const Color(0xFFF6F8FC),
            appBar: AppBar(
              title: Text(
                heading,
                style: const TextStyle(
                  fontWeight: FontWeight.w700,
                  fontSize: 18,
                  letterSpacing: -0.3,
                  color: Color(0xFF111827),
                ),
              ),
              backgroundColor: Colors.white,
              foregroundColor: const Color(0xFF111827),
              elevation: 0.5,
              shadowColor: const Color(0x1A000000),
              surfaceTintColor: Colors.transparent,
              leading: IconButton(
                icon: const Icon(Icons.menu_rounded, color: Color(0xFF111827)),
                onPressed: () => _scaffoldKey.currentState?.openDrawer(),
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
                          color: SaaSColors.primary,
                        ),
                      ),
                    ),
                  ),
                IconButton(
                  tooltip: 'Refresh workspace',
                  icon: const Icon(Icons.refresh_rounded),
                  onPressed: () => workspace.refresh(),
                ),
              ],
            ),
            drawer: _buildDrawer(context, auth, role),
            body: SafeArea(
              child: IndexedStack(index: _currentIndex, children: _tabs),
            ),
            bottomNavigationBar: Container(
              decoration: BoxDecoration(
                color: Colors.white,
                border: const Border(
                  top: BorderSide(color: Color(0xFFE5E7EB), width: 1),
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
                items: const [
                  BottomNavigationBarItem(
                    icon: Icon(Icons.dashboard_rounded),
                    activeIcon: Icon(Icons.dashboard_rounded),
                    label: 'Dashboard',
                  ),
                  BottomNavigationBarItem(
                    icon: Icon(Icons.fact_check_rounded),
                    activeIcon: Icon(Icons.fact_check_rounded),
                    label: 'Attendance',
                  ),
                  BottomNavigationBarItem(
                    icon: Icon(Icons.menu_book_rounded),
                    activeIcon: Icon(Icons.menu_book_rounded),
                    label: 'Academics',
                  ),
                  BottomNavigationBarItem(
                    icon: Icon(Icons.auto_stories_rounded),
                    activeIcon: Icon(Icons.auto_stories_rounded),
                    label: 'Class',
                  ),
                  BottomNavigationBarItem(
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

  Widget _buildDrawer(BuildContext context, AuthController auth, UserRole role) {
    final user = auth.currentUser;
    return Drawer(
      backgroundColor: Colors.white,
      child: SafeArea(
        child: Column(
          children: [
            // Header
            Container(
              width: double.infinity,
              padding: const EdgeInsets.fromLTRB(20, 24, 20, 20),
              decoration: const BoxDecoration(
                color: Color(0xFFF6F8FC),
                border: Border(bottom: BorderSide(color: Color(0xFFE5E7EB))),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  CircleAvatar(
                    radius: 28,
                    backgroundColor: SaaSColors.primary,
                    child: Text(
                      (user?.displayName ?? 'T').substring(0, 1).toUpperCase(),
                      style: const TextStyle(color: Colors.white, fontSize: 22, fontWeight: FontWeight.w700),
                    ),
                  ),
                  const SizedBox(height: 12),
                  Text(
                    user?.displayName ?? 'Teacher',
                    style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: Color(0xFF111827)),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    role == UserRole.principal ? 'Principal' : 'Teacher',
                    style: const TextStyle(fontSize: 13, color: Color(0xFF6B7280)),
                  ),
                ],
              ),
            ),
            // Menu items
            Expanded(
              child: ListView(
                padding: const EdgeInsets.symmetric(vertical: 8),
                children: [
                  _DrawerItem(icon: Icons.dashboard_rounded, label: 'Dashboard', onTap: () { Navigator.pop(context); setState(() => _currentIndex = 0); }),
                  _DrawerItem(icon: Icons.fact_check_rounded, label: 'Attendance', onTap: () { Navigator.pop(context); setState(() => _currentIndex = 1); }),
                  _DrawerItem(icon: Icons.menu_book_rounded, label: 'Academics', onTap: () { Navigator.pop(context); setState(() => _currentIndex = 2); }),
                  _DrawerItem(icon: Icons.auto_stories_rounded, label: 'Class Window', onTap: () { Navigator.pop(context); setState(() => _currentIndex = 3); }),
                  _DrawerItem(icon: Icons.person_rounded, label: 'Profile', onTap: () { Navigator.pop(context); setState(() => _currentIndex = 4); }),
                  const Divider(height: 24, indent: 16, endIndent: 16),
                  _DrawerItem(icon: Icons.settings_rounded, label: 'Settings', onTap: () => Navigator.pop(context)),
                  _DrawerItem(icon: Icons.help_outline_rounded, label: 'Help & Support', onTap: () => Navigator.pop(context)),
                ],
              ),
            ),
            // Logout
            Container(
              decoration: const BoxDecoration(border: Border(top: BorderSide(color: Color(0xFFE5E7EB)))),
              child: _DrawerItem(
                icon: Icons.logout_rounded,
                label: 'Logout',
                color: const Color(0xFFEF4444),
                onTap: () async {
                  Navigator.pop(context);
                  final navigator = Navigator.of(context);
                  await auth.logout();
                  if (mounted) {
                    navigator.pushReplacementNamed('/login');
                  }
                },
              ),
            ),
          ],
        ),
      ),
    );
  }

  String _appBarTitle(UserRole role, int index) {
    switch (index) {
      case 0:
        return role == UserRole.principal
            ? 'Principal Workspace'
            : 'Teacher Workspace';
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

class _DrawerItem extends StatelessWidget {
  const _DrawerItem({required this.icon, required this.label, required this.onTap, this.color});
  final IconData icon;
  final String label;
  final VoidCallback onTap;
  final Color? color;

  @override
  Widget build(BuildContext context) {
    final c = color ?? const Color(0xFF374151);
    return ListTile(
      leading: Icon(icon, color: c, size: 22),
      title: Text(label, style: TextStyle(color: c, fontWeight: FontWeight.w500, fontSize: 15)),
      onTap: onTap,
      dense: true,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
      contentPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 2),
    );
  }
}
