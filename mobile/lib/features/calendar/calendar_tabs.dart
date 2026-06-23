import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../../providers/parent_workspace_controller.dart';
import '../../providers/teacher_workspace_controller.dart';
import '../../services/school_calendar_service.dart';
import '../../widgets/mobile_workspace_widgets.dart';

class ParentCalendarTab extends StatefulWidget {
  const ParentCalendarTab({super.key});

  @override
  State<ParentCalendarTab> createState() => _ParentCalendarTabState();
}

class _ParentCalendarTabState extends State<ParentCalendarTab> {
  bool _isCalendarLoading = true;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _loadCalendar();
    });
  }

  Future<void> _loadCalendar({bool refreshWorkspace = false}) async {
    if (mounted) setState(() => _isCalendarLoading = true);
    try {
      final controller = context.read<ParentWorkspaceController>();
      if (refreshWorkspace) {
        await controller.refresh();
        if (!mounted) return;
      }
      final today = DateTime.now();
      await controller.loadCalendarWindow(
        startDate: DateTime(today.year, 1, 1),
        endDate: _calendarWindowEnd(today),
      );
    } finally {
      if (mounted) setState(() => _isCalendarLoading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Consumer<ParentWorkspaceController>(
      builder: (context, controller, _) {
        final showShimmer =
            _isCalendarLoading && controller.schoolCalendarEntries.isEmpty;
        if (showShimmer) {
          return const WorkspaceShimmer(cardHeights: [96, 96, 132, 132, 132]);
        }
        return RefreshIndicator(
          onRefresh: () => _loadCalendar(refreshWorkspace: true),
          child: _SchoolCalendarList(
            audienceLabel: controller.selectedChild?.name ?? 'your child',
            scopeText:
                'Holidays, activities, and school events configured by the school.',
            entries: controller.schoolCalendarEntries,
            upcomingEntries: controller.upcomingCalendarEntries,
          ),
        );
      },
    );
  }
}

class TeacherCalendarTab extends StatefulWidget {
  const TeacherCalendarTab({super.key});

  @override
  State<TeacherCalendarTab> createState() => _TeacherCalendarTabState();
}

class _TeacherCalendarTabState extends State<TeacherCalendarTab> {
  bool _isCalendarLoading = true;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _loadCalendar();
    });
  }

  Future<void> _loadCalendar({bool refreshWorkspace = false}) async {
    if (mounted) setState(() => _isCalendarLoading = true);
    try {
      final controller = context.read<TeacherWorkspaceController>();
      if (refreshWorkspace) {
        await controller.refresh();
        if (!mounted) return;
      }
      final today = DateTime.now();
      await controller.loadCalendarWindow(
        startDate: DateTime(today.year, 1, 1),
        endDate: _calendarWindowEnd(today),
      );
    } finally {
      if (mounted) setState(() => _isCalendarLoading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Consumer<TeacherWorkspaceController>(
      builder: (context, controller, _) {
        final showShimmer =
            _isCalendarLoading && controller.schoolCalendarEntries.isEmpty;
        if (showShimmer) {
          return const WorkspaceShimmer(cardHeights: [96, 96, 132, 132, 132]);
        }
        return RefreshIndicator(
          onRefresh: () => _loadCalendar(refreshWorkspace: true),
          child: _SchoolCalendarList(
            audienceLabel: 'assigned classes',
            scopeText:
                'School-created holidays, activities, and events for your assigned classes.',
            entries: controller.schoolCalendarEntries,
            upcomingEntries: controller.upcomingCalendarEntries,
          ),
        );
      },
    );
  }
}

class _SchoolCalendarList extends StatelessWidget {
  const _SchoolCalendarList({
    required this.audienceLabel,
    required this.scopeText,
    required this.entries,
    required this.upcomingEntries,
  });

  final String audienceLabel;
  final String scopeText;
  final List<SchoolCalendarEntryView> entries;
  final List<SchoolCalendarEntryView> upcomingEntries;

  @override
  Widget build(BuildContext context) {
    final sortedEntries = List<SchoolCalendarEntryView>.from(entries)
      ..sort((a, b) => a.date.compareTo(b.date));

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        WorkspaceSection(
          title: 'School Calendar',
          subtitle: '$scopeText Shown for $audienceLabel.',
        ),
        const SizedBox(height: 16),
        _SchoolCalendarSummary(entries: sortedEntries),
        if (upcomingEntries.isNotEmpty) ...[
          const SizedBox(height: 20),
          _EntryListSection(
            title: 'Upcoming',
            subtitle: 'Next 7 days from the school calendar.',
            entries: upcomingEntries,
          ),
          const SizedBox(height: 24),
        ] else
          const SizedBox(height: 20),
        _EntryListSection(
          title: 'Holidays & Events',
          subtitle: 'Configured in the school calendar by admin or principal.',
          entries: sortedEntries,
        ),
      ],
    );
  }
}

class _SchoolCalendarSummary extends StatelessWidget {
  const _SchoolCalendarSummary({required this.entries});

  final List<SchoolCalendarEntryView> entries;

  @override
  Widget build(BuildContext context) {
    final holidays = entries.where((entry) => entry.type == 'holiday').length;
    final activities =
        entries.where((entry) => entry.type == 'activity').length;
    final events =
        entries
            .where(
              (entry) => entry.type != 'holiday' && entry.type != 'activity',
            )
            .length;

    return Row(
      children: [
        Expanded(
          child: _SummaryPill(
            label: 'Holidays',
            value: '$holidays',
            icon: Icons.beach_access_rounded,
            color: Colors.green.shade700,
          ),
        ),
        const SizedBox(width: 10),
        Expanded(
          child: _SummaryPill(
            label: 'Events',
            value: '$events',
            icon: Icons.event_rounded,
            color: Colors.blue.shade700,
          ),
        ),
        const SizedBox(width: 10),
        Expanded(
          child: _SummaryPill(
            label: 'Activities',
            value: '$activities',
            icon: Icons.celebration_rounded,
            color: Colors.orange.shade700,
          ),
        ),
      ],
    );
  }
}

class _SummaryPill extends StatelessWidget {
  const _SummaryPill({
    required this.label,
    required this.value,
    required this.icon,
    required this.color,
  });

  final String label;
  final String value;
  final IconData icon;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Icon(icon, color: color, size: 22),
            const SizedBox(height: 8),
            Text(
              value,
              style: TextStyle(
                color: color,
                fontSize: 20,
                fontWeight: FontWeight.w800,
              ),
            ),
            Text(
              label,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: const TextStyle(fontSize: 12, color: Color(0xFF4B5563)),
            ),
          ],
        ),
      ),
    );
  }
}

class _EntryListSection extends StatelessWidget {
  const _EntryListSection({
    required this.title,
    required this.subtitle,
    required this.entries,
  });

  final String title;
  final String subtitle;
  final List<SchoolCalendarEntryView> entries;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        WorkspaceSection(title: title, subtitle: subtitle),
        const SizedBox(height: 12),
        if (entries.isEmpty)
          const WorkspaceEmptyCard(
            title: 'No configured school items',
            message:
                'School holidays, activities, and events will appear here after the admin or principal configures them.',
            icon: Icons.event_busy_rounded,
          )
        else
          ...entries.map(
            (entry) => Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: _SchoolCalendarEntryCard(
                entry: entry,
                onTap: () => _showEntryDetails(context, entry),
              ),
            ),
          ),
      ],
    );
  }

  void _showEntryDetails(BuildContext context, SchoolCalendarEntryView entry) {
    showDialog<void>(
      context: context,
      builder: (context) {
        return AlertDialog(
          title: Text(entry.title),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                '${DateFormat('EEEE, dd MMM yyyy').format(entry.date)} · ${_entryTypeLabel(entry.type)}',
                style: TextStyle(
                  color: Colors.grey.shade700,
                  fontWeight: FontWeight.w600,
                ),
              ),
              const SizedBox(height: 8),
              Text(
                entry.scopeLabel,
                style: TextStyle(color: Colors.grey.shade700),
              ),
              if ((entry.description ?? '').trim().isNotEmpty) ...[
                const SizedBox(height: 12),
                Text(entry.description!.trim()),
              ],
            ],
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(context).pop(),
              child: const Text('Close'),
            ),
          ],
        );
      },
    );
  }
}

class _SchoolCalendarEntryCard extends StatelessWidget {
  const _SchoolCalendarEntryCard({required this.entry, required this.onTap});

  final SchoolCalendarEntryView entry;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final foreground = _entryForeground(entry.type);
    return Card(
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(12),
        child: Container(
          decoration: BoxDecoration(
            color: _entryBackground(entry.type),
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: foreground.withValues(alpha: 0.2)),
          ),
          padding: const EdgeInsets.all(14),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              CircleAvatar(
                backgroundColor: Colors.white.withValues(alpha: 0.7),
                foregroundColor: foreground,
                child: Icon(_entryIcon(entry.type)),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        Expanded(
                          child: Text(
                            entry.title,
                            maxLines: 2,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(
                              color: Color(0xFF111827),
                              fontWeight: FontWeight.w800,
                              fontSize: 15,
                            ),
                          ),
                        ),
                        const SizedBox(width: 8),
                        StatusPill(
                          label: _entryTypeLabel(entry.type),
                          color: foreground,
                        ),
                      ],
                    ),
                    const SizedBox(height: 6),
                    Text(
                      '${DateFormat('EEE, dd MMM yyyy').format(entry.date)} · ${entry.scopeLabel}',
                      style: const TextStyle(
                        color: Color(0xFF4B5563),
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                    if ((entry.description ?? '').trim().isNotEmpty) ...[
                      const SizedBox(height: 8),
                      Text(
                        entry.description!.trim(),
                        maxLines: 3,
                        overflow: TextOverflow.ellipsis,
                        style: const TextStyle(
                          color: Color(0xFF374151),
                          height: 1.35,
                        ),
                      ),
                    ],
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

DateTime _calendarWindowEnd(DateTime focusedDay) {
  return DateTime(focusedDay.year + 1, focusedDay.month, focusedDay.day);
}

Color _entryBackground(String type) {
  switch (type) {
    case 'holiday':
      return Colors.green.shade100;
    case 'activity':
      return Colors.orange.shade100;
    default:
      return Colors.blue.shade100;
  }
}

Color _entryForeground(String type) {
  switch (type) {
    case 'holiday':
      return Colors.green.shade700;
    case 'activity':
      return Colors.orange.shade700;
    default:
      return Colors.blue.shade700;
  }
}

IconData _entryIcon(String type) {
  switch (type) {
    case 'holiday':
      return Icons.beach_access_rounded;
    case 'activity':
      return Icons.celebration_rounded;
    default:
      return Icons.event_rounded;
  }
}

String _entryTypeLabel(String type) {
  switch (type) {
    case 'holiday':
      return 'Holiday';
    case 'activity':
      return 'Activity';
    default:
      return 'School Event';
  }
}
