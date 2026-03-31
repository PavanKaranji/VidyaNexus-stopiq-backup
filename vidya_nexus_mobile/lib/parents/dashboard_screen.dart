import 'dart:math' as math;
import 'dart:ui';

import 'package:flutter/material.dart';

import '../theme/colors.dart';
import '../theme/layout.dart';
import '../widgets/auth_scope.dart';
import '../services/class_board_service.dart';
import '../services/report_service.dart';
import '../models/class_board_item.dart';
import '../models/report.dart';

class ParentDashboardScreen extends StatefulWidget {
  const ParentDashboardScreen({super.key});

  @override
  State<ParentDashboardScreen> createState() => _ParentDashboardScreenState();
}

class _ParentDashboardScreenState extends State<ParentDashboardScreen> {
  final ReportService _reportService = ReportService.instance;
  final ClassBoardService _classBoardService = ClassBoardService.instance;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final auth = AuthScope.of(context);
    final profile = auth.state.user;
    final parentId = profile?.id ?? 'parent-temp';
    final children = (profile?.metadata['children'] as List?)?.cast<Map>() ??
        [
          {'id': 'student-001', 'name': profile?.metadata['child'] ?? 'Learner'},
        ];
    final childIds = children.map((child) => child['id'] as String).toList();
    final greeting = _buildGreeting();

    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            colors: [AppColors.background, AppColors.backgroundAlt],
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
          ),
        ),
        child: SafeArea(
          child: LayoutBuilder(
            builder: (context, constraints) {
              final padding = AppSpacing.responsiveScreenPadding(context);
              final fontScale = AppSpacing.responsiveFontScale(context);
              final textTheme = theme.textTheme.apply(fontSizeFactor: fontScale);
              return SingleChildScrollView(
                padding: padding.copyWith(bottom: AppSpacing.large + 48),
                child: FocusTraversalGroup(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                    Text(greeting, style: textTheme.headlineSmall?.copyWith(color: AppColors.text)),
                    const SizedBox(height: AppSpacing.small),
                    Text(
                      'Welcome back, ${profile?.displayName.split(' ').first ?? 'Guardian'}',
                      style: textTheme.titleMedium?.copyWith(color: AppColors.mutedText),
                    ),
                    const SizedBox(height: AppSpacing.large),
                    _buildReportsSection(parentId, childIds, textTheme),
                    const SizedBox(height: AppSpacing.large),
                    _buildClassBoardHighlights(parentId, childIds, textTheme),
                  ],
                ),
                ),
              );
            },
          ),
        ),
      ),
    );
  }

  Widget _buildReportsSection(String parentId, List<String> childIds, TextTheme textTheme) {
    return StreamBuilder<List<Report>>(
      stream: _reportService.watchReports(),
      initialData: _reportService.getAllReports(),
      builder: (context, snapshot) {
        final reports = (snapshot.data ?? [])
            .where((report) => childIds.contains(report.studentId))
            .where((report) => !report.isExpired)
            .toList();
        final unread = reports.where((report) => !_reportService.isReportRead(parentId, report.id)).toList();
        return Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Semantics(
              label: 'Unread reports, ${unread.length} items',
              child: SectionHeader(
                title: 'Alerts & Reports',
                subtitle: 'Compliments and concerns shared by teachers',
                action: InfoBadge(label: '${unread.length} new'),
              ),
            ),
            const SizedBox(height: AppSpacing.small),
            if (reports.isEmpty)
              SurfaceCard(
                padding: const EdgeInsets.all(AppSpacing.base),
                child: Text(
                  'No recent reports for your children in the last three days.',
                  style: textTheme.bodyMedium?.copyWith(color: AppColors.mutedText),
                ),
              )
            else
              Column(
                children: [
                  for (final report in reports.take(3))
                    Padding(
                      padding: const EdgeInsets.only(bottom: AppSpacing.small),
                      child: _ReportTile(
                        report: report,
                        parentId: parentId,
                        isRead: _reportService.isReportRead(parentId, report.id),
                        onMarkRead: () => _onMarkReportRead(parentId, report.id),
                      ),
                    ),
                ],
              ),
          ],
        );
      },
    );
  }

  Widget _buildClassBoardHighlights(String parentId, List<String> childIds, TextTheme textTheme) {
    return StreamBuilder<List<ClassBoardItem>>(
      stream: _classBoardService.watchItems(),
      initialData: _classBoardService.getItems(),
      builder: (context, snapshot) {
        final items = snapshot.data ?? _classBoardService.getItems();
        final filtered = items.where((item) {
          if (item.audience.startsWith('class:')) {
            return true;
          }
          if (item.audience.startsWith('grade:')) {
            return true;
          }
          return true;
        }).take(4);
        return Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            SectionHeader(
              title: 'ClassBoard Highlights',
              subtitle: 'Activities and achievements from the last 15 days',
            ),
            const SizedBox(height: AppSpacing.small),
            for (final item in filtered)
              Padding(
                padding: const EdgeInsets.only(bottom: AppSpacing.small),
                child: _ClassBoardHighlight(
                  item: item,
                  parentId: parentId,
                  acknowledged: _classBoardService.isAcknowledged(parentId, item.id),
                ),
              ),
          ],
        );
      },
    );
  }

  String _buildGreeting() {
    final hour = DateTime.now().hour;
    if (hour < 12) return 'Good morning 👋';
    if (hour < 17) return 'Good afternoon 👋';
    return 'Good evening 👋';
  }

  Future<void> _onMarkReportRead(String parentId, String reportId) async {
    await _reportService.markAsRead(parentId, reportId);
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Report marked as read'), duration: Duration(seconds: 2)),
    );
  }
}

class _ReportTile extends StatelessWidget {
  const _ReportTile({
    required this.report,
    required this.parentId,
    required this.isRead,
    required this.onMarkRead,
  });

  final Report report;
  final String parentId;
  final bool isRead;
  final VoidCallback onMarkRead;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;
    final background = isRead ? Colors.white.withOpacity(0.5) : Colors.white;
    final borderColor = isRead ? AppColors.border : colorScheme.primary.withOpacity(0.4);
    final statusColor = report.type == 'complaint' ? AppColors.negative : AppColors.positive;
    final statusLabel = report.type == 'complaint' ? 'Complaint' : 'Appreciation';

    return Semantics(
      label: '${isRead ? 'Read' : 'Unread'} report ${report.title}',
      button: true,
      child: SurfaceCard(
        background: background,
        borderColor: borderColor,
        padding: const EdgeInsets.all(AppSpacing.base),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(report.title, maxLines: 2, overflow: TextOverflow.ellipsis, style: theme.textTheme.titleMedium?.copyWith(color: AppColors.text)),
                      const SizedBox(height: AppSpacing.small / 2),
                      Text(
                        report.message,
                        style: theme.textTheme.bodyMedium?.copyWith(color: AppColors.mutedText),
                        maxLines: 3,
                        overflow: TextOverflow.ellipsis,
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: AppSpacing.small),
                TextChip(
                  label: statusLabel,
                  background: statusColor.withOpacity(0.12),
                  color: statusColor,
                ),
              ],
            ),
            const SizedBox(height: AppSpacing.small),
            Row(
              children: [
                Icon(Icons.schedule_rounded, size: 18, color: AppColors.mutedText.withOpacity(0.8)),
                const SizedBox(width: 6),
                Expanded(
                  child: Text(
                    'Expires ${_formatRelative(report.expiresAt)}',
                    style: theme.textTheme.bodySmall?.copyWith(color: AppColors.mutedText),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                ),
                const SizedBox(width: AppSpacing.small),
                if (!isRead)
                  ElevatedButton(
                    onPressed: onMarkRead,
                    child: const Text('Mark read'),
                  )
                else
                  Text(
                    'Acknowledged',
                    style: theme.textTheme.bodySmall?.copyWith(color: AppColors.mutedText),
                  ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  String _formatRelative(DateTime expiresAt) {
    final remaining = expiresAt.difference(DateTime.now());
    if (remaining.inHours < 24) {
      return 'in ${remaining.inHours.clamp(1, 23)}h';
    }
    return 'in ${remaining.inDays}d';
  }
}

class _ClassBoardHighlight extends StatefulWidget {
  const _ClassBoardHighlight({required this.item, required this.parentId, required this.acknowledged});

  final ClassBoardItem item;
  final String parentId;
  final bool acknowledged;

  @override
  State<_ClassBoardHighlight> createState() => _ClassBoardHighlightState();
}

class _ClassBoardHighlightState extends State<_ClassBoardHighlight> {
  bool _expanded = false;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return SurfaceCard(
      padding: const EdgeInsets.all(AppSpacing.base),
      borderColor: AppColors.border,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(widget.item.title, style: theme.textTheme.titleMedium?.copyWith(color: AppColors.text), maxLines: 2, overflow: TextOverflow.ellipsis),
                    const SizedBox(height: AppSpacing.small / 2),
                    Text(
                      widget.item.summary,
                      style: theme.textTheme.bodyMedium?.copyWith(color: AppColors.mutedText),
                      maxLines: _expanded ? 4 : 2,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ],
                ),
              ),
              const SizedBox(width: AppSpacing.small),
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Text(
                    _formatDate(widget.item.date),
                    style: theme.textTheme.bodySmall?.copyWith(color: AppColors.mutedText),
                  ),
                  const SizedBox(height: 6),
                  Wrap(
                    spacing: 6,
                    runSpacing: 4,
                    children: widget.item.tags
                        .map(
                          (tag) => TextChip(
                            label: tag,
                            background: AppColors.primary.withOpacity(0.08),
                            color: AppColors.primary,
                          ),
                        )
                        .toList(),
                  ),
                ],
              ),
            ],
          ),
          if (_expanded) ...[
            const SizedBox(height: AppSpacing.small),
            Text(
              widget.item.content,
              style: theme.textTheme.bodyMedium?.copyWith(color: AppColors.text),
              softWrap: true,
            ),
          ],
          const SizedBox(height: AppSpacing.small),
          Row(
            children: [
              TextButton(
                onPressed: () => setState(() => _expanded = !_expanded),
                child: Text(_expanded ? 'Show less' : 'View details'),
              ),
              const SizedBox(width: AppSpacing.small),
              _AcknowledgeButton(
                parentId: widget.parentId,
                itemId: widget.item.id,
                initialValue: widget.acknowledged,
              ),
            ],
          ),
        ],
      ),
    );
  }

  String _formatDate(DateTime date) {
    return '${date.day.toString().padLeft(2, '0')}/${date.month.toString().padLeft(2, '0')}';
  }
}

class _AcknowledgeButton extends StatefulWidget {
  const _AcknowledgeButton({required this.parentId, required this.itemId, required this.initialValue});

  final String parentId;
  final String itemId;
  final bool initialValue;

  @override
  State<_AcknowledgeButton> createState() => _AcknowledgeButtonState();
}

class _AcknowledgeButtonState extends State<_AcknowledgeButton> {
  bool _acknowledged = false;

  @override
  void initState() {
    super.initState();
    _acknowledged = widget.initialValue;
  }

  @override
  Widget build(BuildContext context) {
    final acknowledged = _acknowledged;
    return Semantics(
      button: true,
      label: acknowledged ? 'Acknowledged' : 'Tap to acknowledge this post',
      child: OutlinedButton.icon(
        onPressed: _toggle,
        style: OutlinedButton.styleFrom(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppSpacing.buttonRadius)),
        ),
        icon: Icon(acknowledged ? Icons.favorite : Icons.favorite_border, color: acknowledged ? AppColors.secondary : AppColors.mutedText),
        label: Text(acknowledged ? 'Liked' : 'Acknowledge'),
      ),
    );
  }

  Future<void> _toggle() async {
    final newValue = !_acknowledged;
    setState(() => _acknowledged = newValue);
    await ClassBoardService.instance.toggleAcknowledge(
      widget.parentId,
      widget.itemId,
      acknowledged: newValue,
    );
  }
}

class SectionHeader extends StatelessWidget {
  const SectionHeader({required this.title, this.subtitle, this.action, super.key});

  final String title;
  final String? subtitle;
  final Widget? action;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(title, style: theme.textTheme.titleLarge?.copyWith(color: AppColors.text), maxLines: 2, overflow: TextOverflow.ellipsis),
              if (subtitle != null) ...[
                const SizedBox(height: 4),
                Text(subtitle!, style: theme.textTheme.bodySmall?.copyWith(color: AppColors.mutedText), maxLines: 2, overflow: TextOverflow.ellipsis),
              ],
            ],
          ),
        ),
        if (action != null) action!,
      ],
    );
  }
}

class InfoBadge extends StatelessWidget {
  const InfoBadge({required this.label, super.key});

  final String label;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      decoration: BoxDecoration(
        color: AppColors.secondary.withOpacity(0.14),
        borderRadius: BorderRadius.circular(AppSpacing.buttonRadius),
      ),
      child: Text(label, style: Theme.of(context).textTheme.bodySmall?.copyWith(color: AppColors.secondary, fontWeight: FontWeight.w600)),
    );
  }
}

class SurfaceCard extends StatelessWidget {
  const SurfaceCard({
    required this.child,
    this.padding,
    this.background,
    this.borderColor,
    super.key,
  });

  final Widget child;
  final EdgeInsets? padding;
  final Color? background;
  final Color? borderColor;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      padding: padding ?? const EdgeInsets.all(AppSpacing.base),
      decoration: BoxDecoration(
        color: background ?? Colors.white,
        borderRadius: BorderRadius.circular(AppSpacing.cardRadius),
        border: Border.all(color: borderColor ?? AppColors.border),
        boxShadow: const [
          BoxShadow(color: Color(0x0A000000), blurRadius: 12, offset: Offset(0, 8)),
        ],
      ),
      child: child,
    );
  }
}

class TextChip extends StatelessWidget {
  const TextChip({required this.label, required this.background, required this.color, super.key});

  final String label;
  final Color background;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
      decoration: BoxDecoration(
        color: background,
        borderRadius: BorderRadius.circular(999),
      ),
      child: Text(label, style: Theme.of(context).textTheme.bodySmall?.copyWith(color: color)),
    );
  }
}
