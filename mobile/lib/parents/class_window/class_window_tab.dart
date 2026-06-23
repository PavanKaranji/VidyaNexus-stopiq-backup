import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../../providers/parent_workspace_controller.dart';
import '../../widgets/mobile_workspace_widgets.dart';

Color _subjectBaseColor(String subject) {
  final normalized = subject.trim().toLowerCase();
  const palette = <Color>[
    Color(0xFF2563EB),
    Color(0xFF7C3AED),
    Color(0xFFEA580C),
    Color(0xFF059669),
    Color(0xFFDB2777),
    Color(0xFF0891B2),
    Color(0xFF4F46E5),
    Color(0xFF65A30D),
  ];
  if (normalized.isEmpty) return palette.first;
  final hash = normalized.codeUnits.fold<int>(0, (value, unit) => value + unit);
  return palette[hash % palette.length];
}

class ParentClassWindowTab extends StatelessWidget {
  const ParentClassWindowTab({super.key});

  @override
  Widget build(BuildContext context) {
    return Consumer<ParentWorkspaceController>(
      builder: (context, controller, _) {
        if (controller.isLoading) {
          return const Center(child: CircularProgressIndicator());
        }
        if (!controller.hasData || controller.selectedChild == null) {
          return RefreshIndicator(
            onRefresh: controller.refresh,
            child: ListView(
              physics: const AlwaysScrollableScrollPhysics(),
              padding: const EdgeInsets.all(16),
              children: [
                WorkspaceEmptyCard(
                  title: 'Class window data not available yet',
                  message:
                      (controller.errorMessage ?? '').isNotEmpty
                          ? controller.errorMessage!
                          : 'Class window updates will appear once a child record is linked.',
                  icon: Icons.auto_stories_rounded,
                ),
              ],
            ),
          );
        }
        final selectedDateLabel = DateFormat(
          'EEE, dd MMM yyyy',
        ).format(controller.selectedDate);

        return RefreshIndicator(
          onRefresh: controller.refresh,
          child: ListView(
            padding: const EdgeInsets.all(16),
            children: [
              WorkspaceSection(
                title:
                    controller.isSelectedDateToday
                        ? 'Today\'s Class Window'
                        : 'Class Window Log',
                subtitle:
                    'Teachers update this feed period by period so parents can recollect what was taught and what activity happened in class.',
              ),
              const SizedBox(height: 12),
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          const Icon(Icons.auto_stories_rounded),
                          const SizedBox(width: 10),
                          Expanded(
                            child: Text(
                              controller.selectedChildClassLabel,
                              style: const TextStyle(
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ),
                          TextButton.icon(
                            onPressed: () => _pickDate(context, controller),
                            icon: const Icon(
                              Icons.calendar_month_rounded,
                              size: 18,
                            ),
                            label: const Text('Pick date'),
                          ),
                        ],
                      ),
                      const SizedBox(height: 8),
                      Text(
                        selectedDateLabel,
                        style: TextStyle(color: Colors.grey.shade700),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 16),
              if (controller.todayClassActivities.isEmpty)
                WorkspaceEmptyCard(
                  title:
                      controller.isSelectedDateToday
                          ? 'No class window updates yet'
                          : 'No class log found for this date',
                  message:
                      controller.isSelectedDateToday
                          ? 'This feed becomes active once teachers log lesson coverage or period activity during the school day.'
                          : 'Try another past school day to review what happened in class.',
                  icon: Icons.auto_stories_rounded,
                )
              else
                ...controller.todayClassActivities.map(
                  (item) => Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    child: Builder(
                      builder: (context) {
                        final subjectColor = _subjectBaseColor(item.subject);
                        return Card(
                          child: Container(
                            decoration: BoxDecoration(
                              color: subjectColor.withValues(alpha: 0.12),
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(
                                color: subjectColor.withValues(alpha: 0.3),
                              ),
                            ),
                            child: Padding(
                              padding: const EdgeInsets.all(16),
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Row(
                                    children: [
                                      CircleAvatar(
                                        backgroundColor: subjectColor
                                            .withValues(alpha: 0.14),
                                        foregroundColor: subjectColor,
                                        child: Text('${item.periodNumber}'),
                                      ),
                                      const SizedBox(width: 12),
                                      Expanded(
                                        child: Column(
                                          crossAxisAlignment:
                                              CrossAxisAlignment.start,
                                          children: [
                                            Text(
                                              item.subject,
                                              style: const TextStyle(
                                                fontWeight: FontWeight.w800,
                                                color: Color(0xFF111827),
                                              ),
                                            ),
                                            Text(
                                              'Updated by ${item.creator.name}',
                                              style: const TextStyle(
                                                color: Color(0xFF4B5563),
                                              ),
                                            ),
                                          ],
                                        ),
                                      ),
                                      Text(
                                        DateFormat('dd MMM').format(item.date),
                                        style: const TextStyle(
                                          color: Color(0xFF4B5563),
                                        ),
                                      ),
                                    ],
                                  ),
                                  const SizedBox(height: 12),
                                  Container(
                                    width: 44,
                                    height: 4,
                                    decoration: BoxDecoration(
                                      color: subjectColor,
                                      borderRadius: BorderRadius.circular(999),
                                    ),
                                  ),
                                  const SizedBox(height: 12),
                                  Text(
                                    item.description,
                                    style: const TextStyle(
                                      color: Color(0xFF1F2937),
                                      height: 1.45,
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          ),
                        );
                      },
                    ),
                  ),
                ),
              const SizedBox(height: 24),
              WorkspaceSection(
                title: 'Recent Notifications',
                subtitle:
                    'Class window, marks, and reminder notifications stay scoped to the selected child.',
              ),
              const SizedBox(height: 12),
              if (controller.selectedNotifications.isEmpty)
                const WorkspaceEmptyCard(
                  title: 'No notifications yet',
                  message:
                      'Once the system posts class updates or reminders for this child, they appear here.',
                  icon: Icons.notifications_none_rounded,
                )
              else
                ...controller.selectedNotifications
                    .take(10)
                    .map(
                      (notification) => Padding(
                        padding: const EdgeInsets.only(bottom: 12),
                        child: Card(
                          child: ListTile(
                            leading: CircleAvatar(
                              backgroundColor:
                                  notification.isRead
                                      ? Colors.grey.shade200
                                      : Colors.orange.shade100,
                              foregroundColor:
                                  notification.isRead
                                      ? Colors.grey.shade700
                                      : Colors.orange.shade700,
                              child: const Icon(
                                Icons.notifications_active_rounded,
                              ),
                            ),
                            title: Text(notification.title),
                            subtitle: Text(notification.message),
                            trailing:
                                notification.isRead
                                    ? null
                                    : TextButton(
                                      onPressed:
                                          () => controller.markNotificationRead(
                                            notification.id,
                                          ),
                                      child: const Text('Mark read'),
                                    ),
                          ),
                        ),
                      ),
                    ),
            ],
          ),
        );
      },
    );
  }

  Future<void> _pickDate(
    BuildContext context,
    ParentWorkspaceController controller,
  ) async {
    final picked = await showDatePicker(
      context: context,
      initialDate: controller.selectedDate,
      firstDate: DateTime(2024),
      lastDate: DateTime.now(),
    );
    if (picked == null || !context.mounted) {
      return;
    }
    await controller.setSelectedDate(picked);
  }
}
