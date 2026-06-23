import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../../models/mobile_workspace_view_models.dart';
import '../../models/user_role.dart';
import '../../providers/teacher_workspace_controller.dart';
import '../../widgets/mobile_workspace_widgets.dart';

class TeacherDashboardTab extends StatefulWidget {
  const TeacherDashboardTab({super.key});

  @override
  State<TeacherDashboardTab> createState() => _TeacherDashboardTabState();
}

class _TeacherDashboardTabState extends State<TeacherDashboardTab> {
  String? _activeActionKey;

  @override
  Widget build(BuildContext context) {
    return Consumer<TeacherWorkspaceController>(
      builder: (context, controller, _) {
        if (controller.isLoading && !controller.hasData) {
          return const Center(child: CircularProgressIndicator());
        }

        if (!controller.hasData && controller.errorMessage != null) {
          return RefreshIndicator(
            onRefresh: controller.refresh,
            child: ListView(
              padding: const EdgeInsets.all(16),
              children: [
                WorkspaceEmptyCard(
                  title: 'Could not load dashboard',
                  message: controller.errorMessage!,
                  icon: Icons.cloud_off_rounded,
                ),
              ],
            ),
          );
        }

        final schedule = controller.scheduleEntries;
        final currentUser = controller.authController.currentUser;
        final roleLabel =
            currentUser?.role == UserRole.principal ? 'Principal' : 'Teacher';
        final loggedCount =
            schedule.where((entry) => entry.hasClassWindowEntry).length;

        return RefreshIndicator(
          onRefresh: controller.refresh,
          child: ListView(
            padding: const EdgeInsets.all(16),
            children: [
              Text(
                'Good ${_timeGreeting()}, ${currentUser?.displayName.split(' ').first ?? roleLabel}',
                style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                  fontWeight: FontWeight.w800,
                ),
              ),
              const SizedBox(height: 20),
              Row(
                children: [
                  Expanded(
                    child: MetricCard(
                      label: 'Classes Today',
                      value: '${schedule.length}',
                      icon: Icons.calendar_view_day_rounded,
                      color: Colors.blue.shade700,
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: MetricCard(
                      label: 'Periods Logged',
                      value: '$loggedCount',
                      icon: Icons.auto_stories_rounded,
                      color: Colors.green.shade700,
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 12),
              Row(
                children: [
                  Expanded(
                    child: MetricCard(
                      label: 'Assignments',
                      value: '${controller.selectedHomework.length}',
                      icon: Icons.assignment_rounded,
                      color: Colors.deepOrange.shade700,
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: MetricCard(
                      label: 'Materials',
                      value: '${controller.selectedReferenceMaterials.length}',
                      icon: Icons.picture_as_pdf_rounded,
                      color: Colors.purple.shade700,
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 24),
              const WorkspaceSection(
                title: 'Birthdays',
                subtitle:
                    'Today and the next 2 days across your assigned classes.',
              ),
              const SizedBox(height: 12),
              if (controller.todayBirthdayStudents.isEmpty &&
                  controller.upcomingBirthdayStudents.isEmpty)
                const WorkspaceEmptyCard(
                  title: 'No birthdays in the next 2 days',
                  message:
                      'Student birthdays from your assigned classes will show up here automatically.',
                  icon: Icons.cake_outlined,
                )
              else ...[
                if (controller.todayBirthdayStudents.isNotEmpty)
                  ...controller.todayBirthdayStudents.map(
                    (item) => Padding(
                      padding: const EdgeInsets.only(bottom: 12),
                      child: Card(
                        color: Colors.pink.shade50,
                        child: ListTile(
                          leading: const CircleAvatar(
                            backgroundColor: Colors.pink,
                            foregroundColor: Colors.white,
                            child: Icon(Icons.cake_rounded),
                          ),
                          title: Text(item.studentName),
                          subtitle: Text('${item.classLabel} · Birthday today'),
                        ),
                      ),
                    ),
                  ),
                if (controller.upcomingBirthdayStudents.isNotEmpty)
                  ...controller.upcomingBirthdayStudents.map(
                    (item) => Padding(
                      padding: const EdgeInsets.only(bottom: 12),
                      child: Card(
                        child: ListTile(
                          leading: CircleAvatar(
                            backgroundColor: Colors.orange.shade100,
                            foregroundColor: Colors.orange.shade700,
                            child: const Icon(Icons.cake_outlined),
                          ),
                          title: Text(item.studentName),
                          subtitle: Text(
                            '${item.classLabel} · ${DateFormat('dd MMM').format(item.birthdayDate)}'
                            ' · in ${item.daysUntil} day${item.daysUntil == 1 ? '' : 's'}',
                          ),
                        ),
                      ),
                    ),
                  ),
              ],
              const SizedBox(height: 24),
              const WorkspaceSection(title: 'Today\'s Classes'),
              const SizedBox(height: 12),
              if (controller.canReviewSelectedClassWindow &&
                  controller.selectedClassId != null)
                Padding(
                  padding: const EdgeInsets.only(bottom: 12),
                  child: Card(
                    child: Padding(
                      padding: const EdgeInsets.all(14),
                      child: Row(
                        children: [
                          Expanded(
                            child: Text(
                              controller.selectedClassWindowMissingCount == 0
                                  ? 'All periods logged'
                                  : '${controller.selectedClassWindowMissingCount} periods pending',
                              style: const TextStyle(
                                fontWeight: FontWeight.w700,
                              ),
                            ),
                          ),
                          FilledButton.icon(
                            onPressed:
                                controller.canPublishSelectedClassWindow
                                    ? () async {
                                      final messenger = ScaffoldMessenger.of(
                                        context,
                                      );
                                      try {
                                        await controller
                                            .publishSelectedClassWindowSummary();
                                        if (!context.mounted) return;
                                        messenger.showSnackBar(
                                          const SnackBar(
                                            content: Text(
                                              'Class work published.',
                                            ),
                                          ),
                                        );
                                      } catch (error) {
                                        if (!context.mounted) return;
                                        messenger.showSnackBar(
                                          SnackBar(
                                            content: Text(error.toString()),
                                          ),
                                        );
                                      }
                                    }
                                    : null,
                            icon: const Icon(Icons.send_rounded, size: 18),
                            label: const Text('Publish Class'),
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
              if (schedule.isEmpty)
                const WorkspaceEmptyCard(
                  title: 'No classes today',
                  message: 'Nothing is scheduled for this date.',
                  icon: Icons.event_busy_rounded,
                )
              else
                ...schedule.map(
                  (entry) => Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    child: _ScheduleCard(
                      entry: entry,
                      isActionLocked:
                          controller.isBusy ||
                          _activeActionKey == _entryKey(entry),
                      onLogClassWork:
                          () => _runCardAction(
                            controller: controller,
                            entry: entry,
                            action:
                                () => _showLessonLogDialog(
                                  context,
                                  controller,
                                  entry,
                                ),
                          ),
                      onPublishMaterial:
                          () => _runCardAction(
                            controller: controller,
                            entry: entry,
                            action:
                                () => _showMaterialDialog(
                                  context,
                                  controller,
                                  entry,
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

  Future<void> _runCardAction({
    required TeacherWorkspaceController controller,
    required TeachingScheduleEntry entry,
    required Future<void> Function() action,
  }) async {
    final key = _entryKey(entry);
    if (_activeActionKey != null) {
      return;
    }

    setState(() => _activeActionKey = key);
    try {
      await controller.selectClass(entry.classId);
      if (!mounted) return;
      await action();
    } finally {
      if (mounted) {
        setState(() => _activeActionKey = null);
      }
    }
  }

  Future<void> _showLessonLogDialog(
    BuildContext context,
    TeacherWorkspaceController controller,
    TeachingScheduleEntry entry,
  ) async {
    final existing = controller.classWindowForPeriod(entry.periodNumber);
    final taughtController = TextEditingController(
      text: _extractLabel(existing?.description, 'Taught'),
    );
    final activityController = TextEditingController(
      text: _extractLabel(existing?.description, 'Activity'),
    );

    await showDialog<void>(
      context: context,
      builder: (dialogContext) {
        return AlertDialog(
          title: Text(existing == null ? 'Log Class Work' : 'Edit Class Work'),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: taughtController,
                  decoration: const InputDecoration(
                    labelText: 'What was taught',
                  ),
                  minLines: 2,
                  maxLines: 4,
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: activityController,
                  decoration: const InputDecoration(labelText: 'Activity'),
                  minLines: 2,
                  maxLines: 4,
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(dialogContext).pop(),
              child: const Text('Cancel'),
            ),
            FilledButton(
              onPressed: () async {
                try {
                  await controller.saveClassWindowEntry(
                    entry: entry,
                    taughtText: taughtController.text,
                    activityText: activityController.text,
                    existingEntryId: existing?.id,
                  );
                  if (dialogContext.mounted) {
                    Navigator.of(dialogContext).pop();
                  }
                } catch (error) {
                  if (dialogContext.mounted) {
                    ScaffoldMessenger.of(
                      dialogContext,
                    ).showSnackBar(SnackBar(content: Text(error.toString())));
                  }
                }
              },
              child: Text(existing == null ? 'Save' : 'Update'),
            ),
          ],
        );
      },
    );
  }

  Future<void> _showMaterialDialog(
    BuildContext context,
    TeacherWorkspaceController controller,
    TeachingScheduleEntry entry,
  ) async {
    final titleController = TextEditingController();
    final descriptionController = TextEditingController();
    final subjectOptions = controller.editableSubjects;
    String kind = 'assignment';
    final bool isValidId =
        entry.classSubjectId != null &&
        subjectOptions.any((s) => s.id == entry.classSubjectId);
    String? selectedSubjectId =
        isValidId
            ? entry.classSubjectId
            : (subjectOptions.isNotEmpty ? subjectOptions.first.id : null);
    DateTime dueDate = controller.selectedDate;
    bool attachFile = true;

    await showDialog<void>(
      context: context,
      builder: (dialogContext) {
        return StatefulBuilder(
          builder: (dialogContext, setDialogState) {
            return AlertDialog(
              title: const Text('Add Assignment'),
              content: SingleChildScrollView(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    DropdownButtonFormField<String>(
                      initialValue: kind,
                      items: const [
                        DropdownMenuItem(
                          value: 'assignment',
                          child: Text('Assignment'),
                        ),
                        DropdownMenuItem(
                          value: 'reference',
                          child: Text('Reference'),
                        ),
                      ],
                      onChanged: (value) {
                        if (value == null) return;
                        setDialogState(() => kind = value);
                      },
                      decoration: const InputDecoration(labelText: 'Type'),
                    ),
                    const SizedBox(height: 12),
                    DropdownButtonFormField<String>(
                      initialValue: selectedSubjectId,
                      items:
                          subjectOptions
                              .map(
                                (subject) => DropdownMenuItem(
                                  value: subject.id,
                                  child: Text(subject.subjectName),
                                ),
                              )
                              .toList(),
                      onChanged: (value) {
                        setDialogState(() => selectedSubjectId = value);
                      },
                      decoration: const InputDecoration(labelText: 'Subject'),
                    ),
                    const SizedBox(height: 12),
                    TextField(
                      controller: titleController,
                      decoration: const InputDecoration(labelText: 'Title'),
                    ),
                    const SizedBox(height: 12),
                    TextField(
                      controller: descriptionController,
                      decoration: const InputDecoration(labelText: 'Notes'),
                      minLines: 2,
                      maxLines: 4,
                    ),
                    if (kind == 'assignment') ...[
                      const SizedBox(height: 12),
                      ListTile(
                        contentPadding: EdgeInsets.zero,
                        title: const Text('Due date'),
                        subtitle: Text(
                          DateFormat('dd MMM yyyy').format(dueDate),
                        ),
                        trailing: IconButton(
                          onPressed: () async {
                            final picked = await showDatePicker(
                              context: dialogContext,
                              initialDate: dueDate,
                              firstDate: controller.selectedDate,
                              lastDate: controller.selectedDate.add(
                                const Duration(days: 120),
                              ),
                            );
                            if (picked != null) {
                              setDialogState(() => dueDate = picked);
                            }
                          },
                          icon: const Icon(Icons.calendar_today_rounded),
                        ),
                      ),
                    ],
                    const SizedBox(height: 12),
                    SwitchListTile(
                      value: attachFile,
                      title: const Text('Attach file'),
                      contentPadding: EdgeInsets.zero,
                      onChanged: (value) {
                        setDialogState(() => attachFile = value);
                      },
                    ),
                  ],
                ),
              ),
              actions: [
                TextButton(
                  onPressed: () => Navigator.of(dialogContext).pop(),
                  child: const Text('Cancel'),
                ),
                FilledButton(
                  onPressed: () async {
                    try {
                      if (selectedSubjectId == null ||
                          titleController.text.trim().isEmpty) {
                        throw Exception('Add a subject and title.');
                      }
                      final subjectName = controller.subjectNameForClassSubject(
                        selectedSubjectId!,
                      );
                      final payloadEntry = TeachingScheduleEntry(
                        classId: entry.classId,
                        classLabel: entry.classLabel,
                        periodNumber: entry.periodNumber,
                        subject: subjectName,
                        classSubjectId: selectedSubjectId,
                        startsAt: controller.selectedDate,
                        endsAt: controller.selectedDate,
                        phase: SchedulePhase.upcoming,
                      );
                      await controller.publishLearningResource(
                        entry: payloadEntry,
                        title: '$subjectName: ${titleController.text.trim()}',
                        description: descriptionController.text.trim(),
                        dueDate: kind == 'assignment' ? dueDate : null,
                        pickAttachment: attachFile,
                      );
                      if (dialogContext.mounted) {
                        Navigator.of(dialogContext).pop();
                      }
                    } catch (error) {
                      if (dialogContext.mounted) {
                        ScaffoldMessenger.of(dialogContext).showSnackBar(
                          SnackBar(content: Text(error.toString())),
                        );
                      }
                    }
                  },
                  child: const Text('Publish'),
                ),
              ],
            );
          },
        );
      },
    );
  }

  String _extractLabel(String? description, String label) {
    if (description == null || description.isEmpty) return '';
    final prefix = '$label:';
    for (final line in description.split('\n')) {
      if (line.trim().startsWith(prefix)) {
        return line.trim().substring(prefix.length).trim();
      }
    }
    return '';
  }

  String _entryKey(TeachingScheduleEntry entry) =>
      '${entry.classId}|${entry.periodNumber}|${entry.classSubjectId ?? entry.subject}';

  String _timeGreeting() {
    final hour = DateTime.now().hour;
    if (hour < 12) return 'morning';
    if (hour < 17) return 'afternoon';
    return 'evening';
  }
}

class _ScheduleCard extends StatelessWidget {
  const _ScheduleCard({
    required this.entry,
    required this.isActionLocked,
    required this.onLogClassWork,
    required this.onPublishMaterial,
  });

  final TeachingScheduleEntry entry;
  final bool isActionLocked;
  final VoidCallback onLogClassWork;
  final VoidCallback onPublishMaterial;

  @override
  Widget build(BuildContext context) {
    final phaseColor = switch (entry.phase) {
      SchedulePhase.current => Colors.red.shade700,
      SchedulePhase.upcoming => Colors.green.shade700,
      SchedulePhase.completed => Colors.grey.shade700,
    };
    final phaseLabel = switch (entry.phase) {
      SchedulePhase.current => 'Current',
      SchedulePhase.upcoming => 'Upcoming',
      SchedulePhase.completed => 'Done',
    };

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Expanded(
                  child: Text(
                    '${DateFormat('h:mm a').format(entry.startsAt)} - ${DateFormat('h:mm a').format(entry.endsAt)}',
                    style: const TextStyle(fontWeight: FontWeight.w700),
                  ),
                ),
                StatusPill(label: phaseLabel, color: phaseColor),
              ],
            ),
            const SizedBox(height: 10),
            Text(
              '${entry.classLabel} • ${entry.subject}',
              style: Theme.of(
                context,
              ).textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w800),
            ),
            if (entry.topic?.trim().isNotEmpty ?? false) ...[
              const SizedBox(height: 4),
              Text(
                entry.topic!.trim(),
                style: TextStyle(color: Colors.grey.shade700),
              ),
            ],
            const SizedBox(height: 12),
            Row(
              children: [
                Icon(
                  entry.hasClassWindowEntry
                      ? Icons.check_circle_rounded
                      : Icons.pending_actions_rounded,
                  size: 18,
                  color:
                      entry.hasClassWindowEntry
                          ? Colors.green.shade700
                          : Colors.orange.shade700,
                ),
                const SizedBox(width: 6),
                Text(
                  entry.hasClassWindowEntry ? 'Logged' : 'Pending',
                  style: TextStyle(color: Colors.grey.shade700),
                ),
              ],
            ),
            const SizedBox(height: 14),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                FilledButton.icon(
                  onPressed: isActionLocked ? null : onLogClassWork,
                  icon: const Icon(Icons.edit_note_rounded, size: 18),
                  label: Text(entry.hasClassWindowEntry ? 'Edit' : 'Log'),
                  style: FilledButton.styleFrom(
                    visualDensity: VisualDensity.compact,
                  ),
                ),
                OutlinedButton.icon(
                  onPressed: isActionLocked ? null : onPublishMaterial,
                  icon: const Icon(Icons.assignment_rounded, size: 18),
                  label: const Text('Assignment'),
                  style: OutlinedButton.styleFrom(
                    visualDensity: VisualDensity.compact,
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
