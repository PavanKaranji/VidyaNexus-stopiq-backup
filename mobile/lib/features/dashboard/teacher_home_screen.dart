import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../../providers/auth_controller.dart';
import '../../providers/teacher_workspace_controller.dart';
import '../../models/user_role.dart';
import '../../core/theme/saas_tokens.dart';
import '../../teachers/academics/academics_tab.dart';
import '../../teachers/attendance/attendance_tab.dart';
import '../../teachers/class_window/class_window_tab.dart';
import '../../teachers/dashboard/dashboard_tab.dart';
import '../../teachers/dashboard/notice_board_screen.dart';
import '../../widgets/app_toast.dart';
import '../../widgets/mobile_workspace_widgets.dart';
import '../calendar/calendar_tabs.dart';
import '../leave/leave_requests_screen.dart';

class TeacherHomeScreen extends StatefulWidget {
  const TeacherHomeScreen({super.key});

  @override
  State<TeacherHomeScreen> createState() => _TeacherHomeScreenState();
}

class _TeacherHomeScreenState extends State<TeacherHomeScreen> {
  int _currentIndex = 0;
  TeacherWorkspaceController? _workspaceController;
  String? _lastShownError;

  final List<Widget> _tabs = const [
    TeacherDashboardTab(),
    TeacherCalendarTab(),
    TeacherAttendanceTab(),
    TeacherAcademicsTab(),
    TeacherClassWindowTab(),
    TeacherNoticeBoardTab(),
  ];

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_workspaceController != null) return;
    final auth = Provider.of<AuthController>(context, listen: false);
    _workspaceController = TeacherWorkspaceController(authController: auth)
      ..initialize();
  }

  @override
  void dispose() {
    _workspaceController?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final wc = _workspaceController;
    if (wc == null) {
      return const Scaffold(body: WorkspaceShimmer());
    }

    return ChangeNotifierProvider<TeacherWorkspaceController>.value(
      value: wc,
      child: Builder(
        builder: (context) {
          final isDashboard = _currentIndex == 0;
          final ws = context.watch<TeacherWorkspaceController>();
          _showWorkspaceError(ws.errorMessage);
          return Scaffold(
            backgroundColor: const Color(0xFFF6F8FC),
            appBar: isDashboard ? _dashboardAppBar(context) : null,
            body: SafeArea(
              child: IndexedStack(index: _currentIndex, children: _tabs),
            ),
            bottomNavigationBar: _buildBottomNav(),
          );
        },
      ),
    );
  }

  PreferredSizeWidget _dashboardAppBar(BuildContext context) {
    final auth = Provider.of<AuthController>(context, listen: false);
    final role = auth.currentUser?.role ?? UserRole.teacher;

    return AppBar(
      title: Text(
        role == UserRole.principal
            ? 'Principal Workspace'
            : 'Teacher Workspace',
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
      automaticallyImplyLeading: false,
      actions: [
        Consumer<TeacherWorkspaceController>(
          builder: (context, ws, _) {
            if (!ws.isBusy) return const SizedBox.shrink();
            return const Padding(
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
            );
          },
        ),
        Consumer<TeacherWorkspaceController>(
          builder:
              (context, ws, _) => IconButton(
                tooltip: 'Leave requests',
                icon: const Icon(Icons.event_note_rounded),
                onPressed:
                    () => Navigator.of(context).push(
                      MaterialPageRoute<void>(
                        builder:
                            (_) => ChangeNotifierProvider<
                              TeacherWorkspaceController
                            >.value(
                              value: ws,
                              child: const LeaveRequestsScreen(),
                            ),
                      ),
                    ),
              ),
        ),
        Consumer<TeacherWorkspaceController>(
          builder:
              (context, ws, _) => IconButton(
                tooltip: 'Refresh',
                icon: const Icon(Icons.refresh_rounded),
                onPressed: () => ws.refresh(),
              ),
        ),
        IconButton(
          tooltip: 'Logout',
          icon: const Icon(Icons.logout_rounded, color: Color(0xFFEF4444)),
          onPressed: () async {
            final nav = Navigator.of(context);
            await auth.logout();
            if (mounted) nav.pushReplacementNamed('/login');
          },
        ),
        const SizedBox(width: 8),
      ],
    );
  }

  Widget _buildBottomNav() {
    return Container(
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
        onTap: (i) => setState(() => _currentIndex = i),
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
            label: 'Dashboard',
          ),
          BottomNavigationBarItem(
            icon: Icon(Icons.event_rounded),
            label: 'Calendar',
          ),
          BottomNavigationBarItem(
            icon: Icon(Icons.fact_check_rounded),
            label: 'Attendance',
          ),
          BottomNavigationBarItem(
            icon: Icon(Icons.menu_book_rounded),
            label: 'Academics',
          ),
          BottomNavigationBarItem(
            icon: Icon(Icons.auto_stories_rounded),
            label: 'Class Window',
          ),
          BottomNavigationBarItem(
            icon: Icon(Icons.campaign_rounded),
            label: 'Notices',
          ),
        ],
      ),
    );
  }

  void _showWorkspaceError(String? message) {
    final clean = message?.trim();
    if (clean == null || clean.isEmpty || clean == _lastShownError) {
      if (clean == null || clean.isEmpty) _lastShownError = null;
      return;
    }
    _lastShownError = clean;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      AppToast.error(_friendlyNetworkMessage(clean));
    });
  }

  String _friendlyNetworkMessage(String message) {
    final lower = message.toLowerCase();
    if (lower.contains('network') ||
        lower.contains('socket') ||
        lower.contains('unavailable') ||
        lower.contains('deadline') ||
        lower.contains('timeout') ||
        lower.contains('connection')) {
      return 'No internet connection. Please check your network and try again.';
    }
    return message;
  }
}
