import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../../providers/parent_workspace_controller.dart';
import '../../models/mobile_workspace_view_models.dart';
import '../../widgets/mobile_workspace_widgets.dart';

class ParentDashboardTab extends StatelessWidget {
  const ParentDashboardTab({super.key, this.onOpenClassWindow});

  final VoidCallback? onOpenClassWindow;

  @override
  Widget build(BuildContext context) {
    return Consumer<ParentWorkspaceController>(
      builder: (context, controller, _) {
        if (controller.isLoading) {
          return const WorkspaceShimmer(showHeader: false);
        }

        if (!controller.hasData) {
          return RefreshIndicator(
            onRefresh: controller.refresh,
            child: ListView(
              physics: const AlwaysScrollableScrollPhysics(),
              padding: const EdgeInsets.all(16),
              children: [
                WorkspaceEmptyCard(
                  title: 'Dashboard data not available yet',
                  message:
                      (controller.errorMessage ?? '').isNotEmpty
                          ? controller.errorMessage!
                          : 'Your parent account is active. Dashboard cards will appear once the school links a child record.',
                  icon: Icons.dashboard_customize_rounded,
                ),
              ],
            ),
          );
        }

        if (controller.errorMessage != null && controller.children.isEmpty) {
          return RefreshIndicator(
            onRefresh: controller.refresh,
            child: ListView(
              padding: const EdgeInsets.all(16),
              children: [
                WorkspaceEmptyCard(
                  title: 'Could not load parent dashboard',
                  message: controller.errorMessage!,
                  icon: Icons.cloud_off_rounded,
                ),
              ],
            ),
          );
        }

        return RefreshIndicator(
          onRefresh: controller.refresh,
          child: ListView(
            padding: const EdgeInsets.all(16),
            children: [
              if (controller.selectedChild == null)
                const WorkspaceEmptyCard(
                  title: 'No linked child found',
                  message:
                      'This parent account does not have a child linked in Data Connect yet.',
                )
              else ...[
                _ChildChips(controller: controller),
                const SizedBox(height: 16),
                Row(
                  children: [
                    Expanded(
                      child: MetricCard(
                        label: 'Attendance',
                        value:
                            '${controller.attendancePercentage.toStringAsFixed(0)}%',
                        icon: Icons.calendar_month_rounded,
                        color: Colors.green.shade700,
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: MetricCard(
                        label: 'Urgent Items',
                        value: '${controller.urgentItems.length}',
                        icon: Icons.priority_high_rounded,
                        color: Colors.deepOrange.shade700,
                      ),
                    ),
                  ],
                ),
                if (controller.birthdayAgendaItem != null) ...[
                  const SizedBox(height: 24),
                  WorkspaceSection(
                    title: 'Birthday Wishes',
                    subtitle: 'Priority celebration update for your child.',
                  ),
                  const SizedBox(height: 12),
                  Card(
                    color: Colors.pink.shade50,
                    child: ListTile(
                      leading: const CircleAvatar(
                        backgroundColor: Colors.pink,
                        foregroundColor: Colors.white,
                        child: Icon(Icons.cake_rounded),
                      ),
                      title: Text(controller.birthdayAgendaItem!.title),
                      subtitle: Text(
                        controller.birthdayAgendaItem!.description ?? '',
                      ),
                    ),
                  ),
                ],
                if (controller.activeAcademicFees.isNotEmpty) ...[
                  const SizedBox(height: 24),
                  const WorkspaceSection(
                    title: 'Academic Fee Reminders',
                    subtitle: 'Open fee entries that need attention.',
                  ),
                  const SizedBox(height: 12),
                  ...controller.activeAcademicFees.map(
                    (entry) => _AcademicFeeCard(entry: entry),
                  ),
                ],
                if (controller.todayClassActivities.isNotEmpty) ...[
                  const SizedBox(height: 24),
                  const WorkspaceSection(
                    title: 'Class Window',
                    subtitle:
                        'Daily log overview. Tap any period to view all logs.',
                  ),
                  const SizedBox(height: 12),
                  ...controller.todayClassActivities.map(
                    (item) => _PriorityListCard(
                      icon: Icons.auto_stories_rounded,
                      color: Colors.blue.shade700,
                      title: 'Period ${item.periodNumber} · ${item.subject}',
                      subtitle: item.description,
                      leadingText: '${item.periodNumber}',
                      onTap: onOpenClassWindow,
                      trailing: const Icon(Icons.chevron_right_rounded),
                    ),
                  ),
                ],
                if (controller.urgentItems.isNotEmpty) ...[
                  const SizedBox(height: 24),
                  const WorkspaceSection(
                    title: 'Urgent Items',
                    subtitle:
                        'Assignments, reminders, and notices needing attention.',
                  ),
                  const SizedBox(height: 12),
                  ...controller.urgentItems.map(
                    (item) => _PriorityListCard(
                      icon: Icons.campaign_rounded,
                      color: Colors.orange.shade700,
                      title: item.title,
                      subtitle: item.subtitle,
                    ),
                  ),
                ],
                if (controller.morningClasses.isNotEmpty) ...[
                  const SizedBox(height: 24),
                  const WorkspaceSection(
                    title: 'Today\'s Class',
                    subtitle: 'Pulled from the same live class timetable.',
                  ),
                  const SizedBox(height: 12),
                  ...controller.morningClasses.map(
                    (entry) => _TodayClassCard(entry: entry),
                  ),
                ],
                if (_latestMarksNotification(controller) != null) ...[
                  const SizedBox(height: 24),
                  const WorkspaceSection(
                    title: 'Marks Update',
                    subtitle: 'Fresh marks uploaded by the school.',
                  ),
                  const SizedBox(height: 12),
                  _MarksHighlight(controller: controller),
                ],
                if (controller.upcomingAgenda.isNotEmpty) ...[
                  const SizedBox(height: 24),
                  const WorkspaceSection(
                    title: 'Upcoming Events',
                    subtitle:
                        'Next 7 days from the school calendar and holidays.',
                  ),
                  const SizedBox(height: 12),
                  ...controller.upcomingAgenda.map(
                    (item) => Padding(
                      padding: const EdgeInsets.only(bottom: 12),
                      child: Card(
                        child: ListTile(
                          leading: CircleAvatar(
                            backgroundColor: _agendaBackground(item.kind),
                            foregroundColor: _agendaForeground(item.kind),
                            child: Text(DateFormat('dd').format(item.date)),
                          ),
                          title: Text(item.title),
                          subtitle: Text(
                            item.description ??
                                DateFormat('dd MMM yyyy').format(item.date),
                          ),
                        ),
                      ),
                    ),
                  ),
                ],
              ],
            ],
          ),
        );
      },
    );
  }
}

class _ChildChips extends StatelessWidget {
  const _ChildChips({required this.controller});

  final ParentWorkspaceController controller;

  @override
  Widget build(BuildContext context) {
    if (controller.children.isEmpty) {
      return const SizedBox.shrink();
    }

    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: Row(
        children:
            controller.children.map((child) {
              final selected = child.id == controller.selectedChild?.id;
              final label =
                  '${child.name} • ${child.schoolClass.grade}-${child.schoolClass.section.toUpperCase()}';
              return Padding(
                padding: const EdgeInsets.only(right: 8),
                child: ChoiceChip(
                  selected: selected,
                  showCheckmark: true,
                  label: Text(
                    label,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                  ),
                  onSelected: (_) {
                    if (!selected) {
                      controller.selectChild(child.id);
                    }
                  },
                ),
              );
            }).toList(),
      ),
    );
  }
}

class _TodayClassCard extends StatelessWidget {
  const _TodayClassCard({required this.entry});

  final TeachingScheduleEntry entry;

  @override
  Widget build(BuildContext context) {
    final color = switch (entry.phase) {
      SchedulePhase.current => Colors.red.shade700,
      SchedulePhase.upcoming => Colors.green.shade700,
      SchedulePhase.completed => Colors.grey.shade700,
    };

    return _PriorityListCard(
      icon: Icons.menu_book_rounded,
      color: color,
      title: entry.subject,
      subtitle:
          '${DateFormat('h:mm a').format(entry.startsAt)} - ${DateFormat('h:mm a').format(entry.endsAt)}',
      leadingText: '${entry.periodNumber}',
      trailing: StatusPill(
        label: switch (entry.phase) {
          SchedulePhase.current => 'Current',
          SchedulePhase.upcoming => 'Upcoming',
          SchedulePhase.completed => 'Done',
        },
        color: color,
      ),
    );
  }
}

class _AcademicFeeCard extends StatelessWidget {
  const _AcademicFeeCard({required this.entry});

  final Map<String, dynamic> entry;

  @override
  Widget build(BuildContext context) {
    final status = (entry['status'] as String?) ?? 'pending';
    final dueDate =
        entry['dueDate'] is String ? DateTime.tryParse(entry['dueDate']) : null;
    final today = DateTime.now();
    final isOverdue =
        status == 'pending' &&
        dueDate != null &&
        DateTime(
          dueDate.year,
          dueDate.month,
          dueDate.day,
        ).isBefore(DateTime(today.year, today.month, today.day));
    final color = switch (status) {
      'pending' => isOverdue ? Colors.red.shade700 : Colors.amber.shade700,
      'partially_paid' => Colors.orange.shade700,
      'paid' => Colors.blue.shade700,
      _ => Colors.green.shade700,
    };

    return _PriorityListCard(
      icon: isOverdue ? Icons.warning_rounded : Icons.school_rounded,
      color: color,
      title: (entry['name'] as String?) ?? 'Fee',
      subtitle:
          '${dueDate != null ? 'Due ${DateFormat('dd MMM yyyy').format(dueDate)}' : 'Due date not set'}'
          ' · ₹${((entry['amount'] as num?) ?? 0).toStringAsFixed(0)}',
      trailing: StatusPill(
        label: isOverdue ? 'OVERDUE' : status.toUpperCase(),
        color: color,
      ),
    );
  }
}

class _PriorityListCard extends StatelessWidget {
  const _PriorityListCard({
    required this.icon,
    required this.color,
    required this.title,
    required this.subtitle,
    this.leadingText,
    this.trailing,
    this.onTap,
  });

  final IconData icon;
  final Color color;
  final String title;
  final String subtitle;
  final String? leadingText;
  final Widget? trailing;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Card(
        child: ListTile(
          onTap: onTap,
          leading: CircleAvatar(
            backgroundColor: color.withValues(alpha: 0.12),
            foregroundColor: color,
            child:
                leadingText == null
                    ? Icon(icon)
                    : Text(
                      leadingText!,
                      style: const TextStyle(fontWeight: FontWeight.w800),
                    ),
          ),
          title: Text(
            title,
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
            style: const TextStyle(fontWeight: FontWeight.w800),
          ),
          subtitle: Text(
            subtitle,
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
          ),
          trailing: trailing,
        ),
      ),
    );
  }
}

class _MarksHighlight extends StatelessWidget {
  const _MarksHighlight({required this.controller});

  final ParentWorkspaceController controller;

  @override
  Widget build(BuildContext context) {
    final markNotification = _latestMarksNotification(controller);
    if (markNotification == null) return const SizedBox.shrink();

    return Card(
      color: Colors.amber.shade50,
      child: ListTile(
        leading: const CircleAvatar(
          backgroundColor: Colors.amber,
          foregroundColor: Colors.white,
          child: Icon(Icons.star_rounded),
        ),
        title: Text(markNotification.title),
        subtitle: Text(markNotification.message),
      ),
    );
  }
}

dynamic _latestMarksNotification(ParentWorkspaceController controller) {
  final markNotifications =
      controller.selectedNotifications
          .where((notification) => notification.type == 'marks')
          .toList();
  return markNotifications.isEmpty ? null : markNotifications.first;
}

Color _agendaBackground(String kind) {
  if (kind == 'holiday') return Colors.green.shade100;
  if (kind == 'birthday_today' || kind == 'birthday_upcoming') {
    return Colors.pink.shade100;
  }
  return Colors.blue.shade100;
}

Color _agendaForeground(String kind) {
  if (kind == 'holiday') return Colors.green.shade700;
  if (kind == 'birthday_today' || kind == 'birthday_upcoming') {
    return Colors.pink.shade700;
  }
  return Colors.blue.shade700;
}
