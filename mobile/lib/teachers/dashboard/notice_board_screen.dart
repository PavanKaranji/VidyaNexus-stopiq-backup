import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../../providers/teacher_workspace_controller.dart';
import '../../core/theme/saas_tokens.dart';
import 'notice_compose_dialog.dart';
import '../../widgets/mobile_workspace_widgets.dart';
import '../../widgets/app_state_view.dart';

class TeacherNoticeBoardTab extends StatefulWidget {
  const TeacherNoticeBoardTab({super.key});

  @override
  State<TeacherNoticeBoardTab> createState() => _TeacherNoticeBoardTabState();
}

class _TeacherNoticeBoardTabState extends State<TeacherNoticeBoardTab>
    with SingleTickerProviderStateMixin {
  late final TabController _tabController;
  int _activeIndex = 0;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 3, vsync: this);
    _tabController.addListener(_syncActiveTab);
  }

  @override
  void dispose() {
    _tabController.removeListener(_syncActiveTab);
    _tabController.dispose();
    super.dispose();
  }

  void _syncActiveTab() {
    final index = _tabController.index;
    if (_activeIndex != index && mounted) {
      setState(() => _activeIndex = index);
    }
  }

  String get _activeKind => _noticeKindForIndex(_activeIndex);

  void _showComposer(
    BuildContext context,
    TeacherWorkspaceController controller,
  ) {
    showTeacherNoticeComposer(
      context,
      controller: controller,
      initialKind: _activeKind,
    );
  }

  @override
  Widget build(BuildContext context) {
    final controller = context.watch<TeacherWorkspaceController>();

    return Stack(
      children: [
        Column(
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
              child: Column(
                children: [
                  const WorkspaceSection(title: 'Notice Board'),
                  const SizedBox(height: 12),
                  TabBar(
                    controller: _tabController,
                    labelColor: SaaSColors.primary,
                    unselectedLabelColor: SaaSColors.textMuted,
                    indicatorColor: SaaSColors.primary,
                    labelStyle: const TextStyle(fontWeight: FontWeight.w700),
                    unselectedLabelStyle: const TextStyle(
                      fontWeight: FontWeight.w600,
                    ),
                    onTap: (index) => setState(() => _activeIndex = index),
                    tabs: const [
                      Tab(text: 'Memo'),
                      Tab(text: 'Activities'),
                      Tab(text: 'School Feed'),
                    ],
                  ),
                ],
              ),
            ),
            Expanded(
              child: TabBarView(
                controller: _tabController,
                children: const [
                  _NoticeListTab(kind: 'memo'),
                  _NoticeListTab(kind: 'activity'),
                  _NoticeListTab(kind: 'school_feed'),
                ],
              ),
            ),
          ],
        ),
        Positioned(
          right: 16,
          bottom: 16,
          child: FloatingActionButton.extended(
            onPressed: () => _showComposer(context, controller),
            icon: const Icon(Icons.add_rounded),
            label: Text(_noticeActionLabel(_activeKind)),
            backgroundColor: SaaSColors.primary,
            foregroundColor: Colors.white,
          ),
        ),
      ],
    );
  }
}

String _noticeKindForIndex(int index) {
  if (index == 1) return 'activity';
  if (index == 2) return 'school_feed';
  return 'memo';
}

String _noticeActionLabel(String kind) {
  if (kind == 'activity') return 'Add Activity';
  if (kind == 'school_feed') return 'Add School Feed';
  return 'Add Memo';
}

class _NoticeListTab extends StatelessWidget {
  const _NoticeListTab({required this.kind});

  final String kind;

  @override
  Widget build(BuildContext context) {
    // Currently there is no backend API to fetch sent notices by a teacher
    // We show an empty state placeholder for the UI
    return AppStateView(type: kind, state: ViewState.empty, radius: 80);
  }
}
