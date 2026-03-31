import 'package:flutter/material.dart';

import '../models/report.dart';
import '../services/report_service.dart';
import '../theme/colors.dart';
import '../theme/layout.dart';
import '../widgets/auth_scope.dart';

class ParentReportsScreen extends StatelessWidget {
  const ParentReportsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final controller = AuthScope.of(context);
    final profile = controller.state.user;
    final parentId = profile?.id ?? 'parent-temp';
    final children = (profile?.metadata['children'] as List?)?.cast<Map>() ?? const [];
    final childIds = children.map((child) => child['id'] as String).toList();
    final padding = AppSpacing.responsiveScreenPadding(context);

    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            colors: [AppColors.background, AppColors.backgroundAlt],
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
          ),
        ),
        child: StreamBuilder<List<Report>>(
          stream: ReportService.instance.watchReports(),
          initialData: ReportService.instance.getAllReports(),
          builder: (context, snapshot) {
            final reports = (snapshot.data ?? [])
                .where((report) => childIds.isEmpty || childIds.contains(report.studentId))
                .toList();
            return FocusTraversalGroup(
              child: ListView.separated(
                padding: padding.copyWith(bottom: AppSpacing.large),
                itemBuilder: (context, index) {
                  if (index == 0) {
                    return _buildHeader(context, reports, parentId);
                  }
                  final report = reports[index - 1];
                  final isRead = ReportService.instance.isReportRead(parentId, report.id);
                  return _ReportRow(report: report, parentId: parentId, isRead: isRead);
                },
                separatorBuilder: (_, __) => const SizedBox(height: AppSpacing.small),
                itemCount: reports.length + 1,
              ),
            );
          },
        ),
      ),
    );
  }

  Widget _buildHeader(BuildContext context, List<Report> reports, String parentId) {
    final unreadCount = reports.where((report) => !ReportService.instance.isReportRead(parentId, report.id)).length;
    return Padding(
      padding: const EdgeInsets.only(bottom: AppSpacing.base),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('Reports', style: Theme.of(context).textTheme.headlineMedium?.copyWith(color: AppColors.text)),
          const SizedBox(height: AppSpacing.small),
          Text(
            'View complaints and appreciations logged for your child. Tap Mark read when you have acknowledged them.',
            style: Theme.of(context).textTheme.bodyMedium?.copyWith(color: AppColors.mutedText),
          ),
          const SizedBox(height: AppSpacing.small),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
            decoration: BoxDecoration(
              color: AppColors.secondary.withOpacity(0.14),
              borderRadius: BorderRadius.circular(AppSpacing.buttonRadius),
            ),
            child: Text('$unreadCount unread', style: Theme.of(context).textTheme.bodySmall?.copyWith(color: AppColors.secondary)),
          ),
        ],
      ),
    );
  }
}

class _ReportRow extends StatelessWidget {
  const _ReportRow({required this.report, required this.parentId, required this.isRead});

  final Report report;
  final String parentId;
  final bool isRead;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final statusColor = report.type == 'complaint' ? AppColors.negative : AppColors.positive;
    return Container(
      padding: const EdgeInsets.all(AppSpacing.base),
      decoration: BoxDecoration(
        color: isRead ? Colors.white.withOpacity(0.6) : Colors.white,
        borderRadius: BorderRadius.circular(AppSpacing.cardRadius),
        border: Border.all(color: isRead ? AppColors.border : statusColor.withOpacity(0.4)),
      ),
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
                    Text(report.title, style: theme.textTheme.titleMedium?.copyWith(color: AppColors.text), maxLines: 2, overflow: TextOverflow.ellipsis),
                    const SizedBox(height: AppSpacing.small / 2),
                    Text(report.message, style: theme.textTheme.bodyMedium?.copyWith(color: AppColors.mutedText), maxLines: 4, overflow: TextOverflow.ellipsis),
                  ],
                ),
              ),
              const SizedBox(width: AppSpacing.small),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                decoration: BoxDecoration(color: statusColor.withOpacity(0.12), borderRadius: BorderRadius.circular(999)),
                child: Text(report.type.toUpperCase(), style: theme.textTheme.bodySmall?.copyWith(color: statusColor, fontWeight: FontWeight.w600)),
              ),
            ],
          ),
          const SizedBox(height: AppSpacing.small),
          Row(
            children: [
              Icon(Icons.schedule_rounded, size: 18, color: AppColors.mutedText),
              const SizedBox(width: 6),
              Expanded(
                child: Text(
                  'Logged ${_formatDate(report.createdAt)} · Expires ${_formatDate(report.expiresAt)}',
                  style: theme.textTheme.bodySmall?.copyWith(color: AppColors.mutedText),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ),
              const SizedBox(width: AppSpacing.small),
              if (!isRead)
                ElevatedButton(
                  onPressed: () => ReportService.instance.markAsRead(parentId, report.id),
                  child: const Text('Mark read'),
                )
              else
                Text('Acknowledged', style: theme.textTheme.bodySmall?.copyWith(color: AppColors.mutedText)),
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
