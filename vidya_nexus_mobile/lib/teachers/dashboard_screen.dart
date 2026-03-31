import 'package:flutter/material.dart';

import '../theme/colors.dart';
import '../theme/layout.dart';
import '../widgets/auth_scope.dart';
import '../services/memo_api_service.dart';
import '../services/api_client.dart';
import '../services/auth_storage.dart';
import 'class_roster_screen.dart';
import 'widgets/teacher_card.dart';

class TeacherDashboardScreen extends StatefulWidget {
  const TeacherDashboardScreen({super.key});

  @override
  State<TeacherDashboardScreen> createState() => _TeacherDashboardScreenState();
}

class _TeacherDashboardScreenState extends State<TeacherDashboardScreen> {
  int _studentCount = 0;
  int _memoCount = 0;
  bool _isLoading = true;
  List<Map<String, dynamic>> _recentMemos = [];

  @override
  void initState() {
    super.initState();
    _loadDashboardData();
  }

  Future<void> _loadDashboardData() async {
    try {
      // Create AuthStorage for API client
      final authStorage = AuthStorage();
      await authStorage.init();
      final apiClient = ApiClient(authStorage: authStorage);
      final memoService = MemoApiService(apiClient: apiClient);
      final memos = await memoService.fetchMemos();

      if (mounted) {
        setState(() {
          _memoCount = memos.length;
          _recentMemos = memos.take(3).toList();
          _isLoading = false;
        });
      }
    } catch (e) {
      if (mounted) {
        setState(() => _isLoading = false);
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final controller = AuthScope.of(context);
    final userName = controller.state.user?.displayName ?? 'Teacher';
    final greeting = _greetingMessage(userName);
    final isClassTeacher = controller.state.session?.isClassTeacher ??
        (controller.state.user?.metadata['isClassTeacher'] as bool? ?? true);

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SafeArea(
        child: _isLoading
            ? const Center(child: CircularProgressIndicator())
            : RefreshIndicator(
                onRefresh: _loadDashboardData,
                child: ListView(
                  padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
                  children: [
                    // Header
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                greeting,
                                style: Theme.of(context).textTheme.titleLarge?.copyWith(
                                      color: AppColors.text,
                                      fontWeight: FontWeight.w700,
                                    ),
                              ),
                              const SizedBox(height: 4),
                              Text(
                                "Here is what's coming up today.",
                                style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                                      color: AppColors.mutedText,
                                    ),
                              ),
                            ],
                          ),
                        ),
                        _buildNotificationBell(),
                      ],
                    ),
                    
                    const SizedBox(height: 24),
                    
                    // Quick Stats
                    Text(
                      'Quick Stats',
                      style: Theme.of(context).textTheme.titleMedium?.copyWith(
                            color: AppColors.text,
                            fontWeight: FontWeight.w700,
                          ),
                    ),
                    const SizedBox(height: 12),
                    Row(
                      children: [
                        Expanded(
                          child: _StatCard(
                            label: 'Total Students',
                            value: '$_studentCount',
                            icon: Icons.people_outline_rounded,
                            color: AppColors.primary,
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: _StatCard(
                            label: 'Notices',
                            value: '$_memoCount',
                            icon: Icons.mail_outline_rounded,
                            color: AppColors.secondary,
                          ),
                        ),
                      ],
                    ),
                    
                    const SizedBox(height: 20),
                    
                    // Quick Actions
                    Row(
                      children: [
                        Expanded(
                          child: ElevatedButton.icon(
                            onPressed: () => Navigator.pushNamed(context, '/attendance'),
                            icon: const Icon(Icons.fact_check_rounded),
                            label: const Text('Attendance'),
                            style: ElevatedButton.styleFrom(
                              backgroundColor: AppColors.primary,
                              foregroundColor: Colors.white,
                              padding: const EdgeInsets.symmetric(vertical: 16),
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(18),
                              ),
                            ),
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: ElevatedButton.icon(
                            onPressed: () => Navigator.pushNamed(context, '/students'),
                            icon: const Icon(Icons.people_outline_rounded),
                            label: const Text('Students'),
                            style: ElevatedButton.styleFrom(
                              backgroundColor: AppColors.secondary,
                              foregroundColor: AppColors.text,
                              padding: const EdgeInsets.symmetric(vertical: 16),
                              shape: RoundedRectangleBorder(
                                borderRadius: BorderRadius.circular(18),
                              ),
                            ),
                          ),
                        ),
                      ],
                    ),
                    
                    if (isClassTeacher) ...[
                      const SizedBox(height: 16),
                      _ClassRosterQuickAction(
                        onTap: () {
                          Navigator.of(context).push(
                            MaterialPageRoute(builder: (_) => const ClassRosterScreen()),
                          );
                        },
                      ),
                    ],
                    
                    const SizedBox(height: 24),
                    
                    // Recent Memos
                    Text(
                      'Recent Notices',
                      style: Theme.of(context).textTheme.titleMedium?.copyWith(
                            color: AppColors.text,
                            fontWeight: FontWeight.w700,
                          ),
                    ),
                    const SizedBox(height: 12),
                    if (_recentMemos.isEmpty)
                      Container(
                        padding: const EdgeInsets.all(24),
                        decoration: BoxDecoration(
                          color: AppColors.surface,
                          borderRadius: BorderRadius.circular(16),
                        ),
                        child: const Center(
                          child: Text('No recent notices'),
                        ),
                      )
                    else
                      ..._recentMemos.map((memo) => Padding(
                            padding: const EdgeInsets.only(bottom: 8),
                            child: _MemoCard(
                              title: memo['title'] ?? 'Notice',
                              content: memo['content'] ?? '',
                              priority: memo['priority'] ?? 'NORMAL',
                            ),
                          )),
                  ],
                ),
              ),
      ),
    );
  }

  Widget _buildNotificationBell() {
    return Container(
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(16),
        boxShadow: const [
          BoxShadow(
            color: Color(0x140B1A3C),
            blurRadius: 10,
            offset: Offset(0, 6),
          ),
        ],
      ),
      child: IconButton(
        icon: const Icon(Icons.notifications_none_rounded),
        onPressed: () {},
        color: AppColors.primary,
      ),
    );
  }

  String _greetingMessage(String userName) {
    final hour = DateTime.now().hour;
    final greeting = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
    return '$greeting, $userName';
  }
}

class _StatCard extends StatelessWidget {
  final String label;
  final String value;
  final IconData icon;
  final Color color;

  const _StatCard({
    required this.label,
    required this.value,
    required this.icon,
    required this.color,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(16),
        boxShadow: const [
          BoxShadow(color: Color(0x0A000000), blurRadius: 12, offset: Offset(0, 4)),
        ],
      ),
      child: Row(
        children: [
          Container(
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(
              color: color.withAlpha(30),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Icon(icon, color: color, size: 24),
          ),
          const SizedBox(width: 12),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                value,
                style: Theme.of(context).textTheme.titleLarge?.copyWith(
                      fontWeight: FontWeight.bold,
                      color: AppColors.text,
                    ),
              ),
              Text(
                label,
                style: Theme.of(context).textTheme.bodySmall?.copyWith(
                      color: AppColors.mutedText,
                    ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _MemoCard extends StatelessWidget {
  final String title;
  final String content;
  final String priority;

  const _MemoCard({
    required this.title,
    required this.content,
    required this.priority,
  });

  @override
  Widget build(BuildContext context) {
    final isHigh = priority.toUpperCase() == 'HIGH';
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(
          color: isHigh ? AppColors.error.withAlpha(100) : Colors.transparent,
        ),
      ),
      child: Row(
        children: [
          Container(
            width: 8,
            height: 40,
            decoration: BoxDecoration(
              color: isHigh ? AppColors.error : AppColors.primary,
              borderRadius: BorderRadius.circular(4),
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: Theme.of(context).textTheme.titleSmall?.copyWith(
                        fontWeight: FontWeight.w600,
                      ),
                ),
                if (content.isNotEmpty)
                  Text(
                    content,
                    style: Theme.of(context).textTheme.bodySmall?.copyWith(
                          color: AppColors.mutedText,
                        ),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _ClassRosterQuickAction extends StatelessWidget {
  const _ClassRosterQuickAction({required this.onTap});

  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.all(AppSpacing.base),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(18),
          border: Border.all(color: AppColors.primary.withAlpha(46)),
          boxShadow: const [
            BoxShadow(color: Color(0x12000000), blurRadius: 18, offset: Offset(0, 12)),
          ],
        ),
        child: Row(
          children: [
            Container(
              width: 52,
              height: 52,
              decoration: BoxDecoration(
                gradient: const LinearGradient(
                  colors: [AppColors.primary, AppColors.button],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
                borderRadius: BorderRadius.circular(16),
              ),
              alignment: Alignment.center,
              child: const Icon(Icons.group_rounded, color: Colors.white),
            ),
            const SizedBox(width: AppSpacing.base),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('Class roster & reports', style: theme.textTheme.titleMedium?.copyWith(color: AppColors.text)),
                  const SizedBox(height: 4),
                  Text(
                    'Select a student to log an appreciation or complaint.',
                    style: theme.textTheme.bodySmall?.copyWith(color: AppColors.mutedText),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
                ],
              ),
            ),
            const Icon(Icons.chevron_right_rounded, color: AppColors.primary),
          ],
        ),
      ),
    );
  }
}
