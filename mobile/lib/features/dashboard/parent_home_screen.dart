import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../../providers/auth_controller.dart';
import '../../providers/parent_workspace_controller.dart';
import '../../core/theme/app_theme.dart';
import '../../parents/academics/academics_tab.dart';
import '../../parents/attendance/attendance_tab.dart';
import '../../parents/class_window/class_window_tab.dart';
import '../../parents/dashboard/dashboard_tab.dart';
import '../../widgets/app_toast.dart';
import '../../widgets/mobile_workspace_widgets.dart';
import '../calendar/calendar_tabs.dart';
import '../leave/leave_requests_screen.dart';

class ParentHomeScreen extends StatefulWidget {
  const ParentHomeScreen({super.key});

  @override
  State<ParentHomeScreen> createState() => _ParentHomeScreenState();
}

class _ParentHomeScreenState extends State<ParentHomeScreen> {
  int _currentIndex = 0;
  ParentWorkspaceController? _workspaceController;
  String? _lastShownError;

  List<Widget> get _tabs => [
    ParentDashboardTab(onOpenClassWindow: () => _openTab(4)),
    const ParentCalendarTab(),
    const ParentAttendanceTab(),
    const ParentAcademicsTab(),
    const ParentClassWindowTab(),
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

  void _openTab(int index) {
    if (!mounted || _currentIndex == index) return;
    setState(() => _currentIndex = index);
  }

  @override
  Widget build(BuildContext context) {
    final workspaceController = _workspaceController;
    if (workspaceController == null) {
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }

    return ChangeNotifierProvider<ParentWorkspaceController>.value(
      value: workspaceController,
      child: Consumer2<AuthController, ParentWorkspaceController>(
        builder: (context, auth, workspace, _) {
          _showWorkspaceError(
            workspace.errorMessage,
            hasData: workspace.hasData,
          );
          return Scaffold(
            backgroundColor: AppTheme.background,
            appBar: AppBar(
              title: Text(_appBarTitle(_currentIndex)),
              backgroundColor: AppTheme.primary,
              foregroundColor: Colors.white,
              iconTheme: const IconThemeData(color: Colors.white),
              actionsIconTheme: const IconThemeData(color: Colors.white),
              elevation: 0,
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
                  tooltip: 'Leave requests',
                  color: Colors.white,
                  icon: const Icon(Icons.event_note_rounded),
                  onPressed:
                      () => Navigator.of(context).push(
                        MaterialPageRoute<void>(
                          builder:
                              (_) => ChangeNotifierProvider<
                                ParentWorkspaceController
                              >.value(
                                value: workspace,
                                child: const LeaveRequestsScreen(),
                              ),
                        ),
                      ),
                ),
                IconButton(
                  tooltip: 'Refresh dashboard',
                  color: Colors.white,
                  icon: const Icon(Icons.refresh_rounded),
                  onPressed: () => workspace.refresh(),
                ),
                IconButton(
                  tooltip: 'Logout',
                  color: Colors.white,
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
              child: _ParentWorkspaceBody(
                workspace: workspace,
                currentIndex: _currentIndex,
                tabs: _tabs,
              ),
            ),
            bottomNavigationBar: BottomNavigationBar(
              currentIndex: _currentIndex,
              onTap: (index) => setState(() => _currentIndex = index),
              type: BottomNavigationBarType.fixed,
              backgroundColor: Colors.white,
              selectedItemColor: AppTheme.primary,
              unselectedItemColor: AppTheme.mutedText,
              selectedLabelStyle: const TextStyle(
                fontWeight: FontWeight.w600,
                fontSize: 12,
              ),
              unselectedLabelStyle: const TextStyle(
                fontWeight: FontWeight.w500,
                fontSize: 12,
              ),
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
                  icon: Icon(Icons.calendar_today_rounded),
                  label: 'Attendance',
                ),
                BottomNavigationBarItem(
                  icon: Icon(Icons.school_rounded),
                  label: 'Academics',
                ),
                BottomNavigationBarItem(
                  icon: Icon(Icons.auto_stories_rounded),
                  label: 'Class Window',
                ),
              ],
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
        return 'Calendar';
      case 2:
        return 'Attendance';
      case 3:
        return 'Academics';
      case 4:
        return 'Class Window';
      default:
        return 'Vidya Nexus';
    }
  }

  void _showWorkspaceError(String? message, {required bool hasData}) {
    final clean = message?.trim();
    if (clean == null || clean.isEmpty || clean == _lastShownError) {
      if (clean == null || clean.isEmpty) _lastShownError = null;
      return;
    }
    if (hasData && _isTransientNetworkMessage(clean)) {
      return;
    }
    _lastShownError = clean;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      AppToast.error(_friendlyNetworkMessage(clean));
    });
  }

  bool _isTransientNetworkMessage(String message) {
    final lower = message.toLowerCase();
    return lower.contains('network') ||
        lower.contains('socket') ||
        lower.contains('deadline') ||
        lower.contains('timeout') ||
        lower.contains('connection') ||
        lower.contains('temporarily unavailable');
  }

  String _friendlyNetworkMessage(String message) {
    final lower = message.toLowerCase();
    if (lower.contains('network') ||
        lower.contains('socket') ||
        lower.contains('timeout') ||
        lower.contains('connection')) {
      return 'No internet connection. Please check your network and try again.';
    }
    return message;
  }
}

class _ParentWorkspaceBody extends StatelessWidget {
  const _ParentWorkspaceBody({
    required this.workspace,
    required this.currentIndex,
    required this.tabs,
  });

  final ParentWorkspaceController workspace;
  final int currentIndex;
  final List<Widget> tabs;

  @override
  Widget build(BuildContext context) {
    if (workspace.isLoading) {
      return const WorkspaceShimmer();
    }

    if (!workspace.hasData) {
      return _ParentRefreshState(
        onRefresh: workspace.refresh,
        child: _ParentStateMessage(
          title: 'No parent data available yet',
          message:
              (workspace.errorMessage ?? '').isNotEmpty
                  ? workspace.errorMessage!
                  : 'Your login is active, but no child record is linked to this parent account yet.',
          icon:
              (workspace.errorMessage ?? '').isNotEmpty
                  ? Icons.cloud_off_rounded
                  : Icons.family_restroom_rounded,
        ),
      );
    }

    if (workspace.children.isEmpty) {
      return _ParentRefreshState(
        onRefresh: workspace.refresh,
        child: const _ParentStateMessage(
          title: 'No linked child found',
          message:
              'Ask the school admin to link this parent account with a student record.',
          icon: Icons.family_restroom_rounded,
        ),
      );
    }

    final safeIndex = currentIndex.clamp(0, tabs.length - 1).toInt();
    return Stack(
      fit: StackFit.expand,
      children: [
        Positioned.fill(
          child: KeyedSubtree(
            key: ValueKey<int>(safeIndex),
            child: tabs[safeIndex],
          ),
        ),
        if (workspace.isBusy)
          const Positioned(
            left: 0,
            right: 0,
            top: 0,
            child: LinearProgressIndicator(minHeight: 2),
          ),
      ],
    );
  }
}

class _ParentRefreshState extends StatelessWidget {
  const _ParentRefreshState({required this.onRefresh, required this.child});

  final Future<void> Function() onRefresh;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return RefreshIndicator(
      onRefresh: onRefresh,
      child: ListView(
        physics: const AlwaysScrollableScrollPhysics(),
        padding: const EdgeInsets.all(16),
        children: [child],
      ),
    );
  }
}

class _ParentStateMessage extends StatelessWidget {
  const _ParentStateMessage({
    required this.title,
    required this.message,
    required this.icon,
  });

  final String title;
  final String message;
  final IconData icon;

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        const SizedBox(height: 80),
        WorkspaceEmptyCard(title: title, message: message, icon: icon),
      ],
    );
  }
}
