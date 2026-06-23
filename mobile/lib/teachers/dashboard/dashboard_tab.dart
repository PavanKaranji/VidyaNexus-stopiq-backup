import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../../models/mobile_workspace_view_models.dart';
import '../../models/user_role.dart';
import '../../services/dataconnect_service/dataconnect_service.dart';
import '../../widgets/mobile_workspace_widgets.dart';
import '../../providers/teacher_workspace_controller.dart';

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
        if (controller.isLoading) {
          return const WorkspaceShimmer(showHeader: false);
        }

        if (!controller.hasData && controller.errorMessage != null) {
          return RefreshIndicator(
            onRefresh: controller.refresh,
            child: ListView(
              padding: const EdgeInsets.all(16),
              children: [
                WorkspaceEmptyCard(
                  title: 'Could not load today\'s workspace',
                  message: controller.errorMessage!,
                  icon: Icons.cloud_off_rounded,
                ),
              ],
            ),
          );
        }

        final schedule = controller.dashboardScheduleEntries;
        final currentUser = controller.authController.currentUser;
        final roleLabel =
            currentUser?.role == UserRole.principal ? 'Principal' : 'Teacher';
        final pendingCount =
            schedule.where((e) => !e.hasClassWindowEntry).length;

        return RefreshIndicator(
          onRefresh: controller.refresh,
          child: ListView(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 24),
            children: [
              Text(
                'Good ${_timeGreeting()}, ${currentUser?.displayName.split(' ').first ?? roleLabel}',
                style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                  fontWeight: FontWeight.w800,
                  letterSpacing: -0.5,
                ),
              ),
              const SizedBox(height: 20),
              GridView.count(
                crossAxisCount: 2,
                childAspectRatio: 1.18,
                crossAxisSpacing: 12,
                mainAxisSpacing: 12,
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                children: [
                  MetricCard(
                    label: 'Classes Today',
                    value: '${schedule.length}',
                    icon: Icons.calendar_view_day_rounded,
                    color: const Color(0xFF2563EB),
                  ),
                  MetricCard(
                    label: 'Pending Work',
                    value: '$pendingCount',
                    icon: Icons.assignment_late_rounded,
                    color: const Color(0xFFD97706),
                  ),
                  MetricCard(
                    label: 'Homework',
                    value: '${controller.selectedHomework.length}',
                    icon: Icons.menu_book_rounded,
                    color: const Color(0xFF7C3AED),
                  ),
                  MetricCard(
                    label: 'Materials',
                    value: '${controller.selectedReferenceMaterials.length}',
                    icon: Icons.cloud_done_rounded,
                    color: const Color(0xFF059669),
                  ),
                ],
              ),
              const SizedBox(height: 24),
              WorkspaceSection(
                title: 'Today\'s Classes',
                subtitle:
                    'Use the buttons on each period card to log class work, publish updates, and handle attendance only when period-wise mode is enabled.',
              ),
              const SizedBox(height: 12),
              if (schedule.isEmpty)
                const WorkspaceEmptyCard(
                  title: 'No classes assigned today',
                  message:
                      'No timetable periods were found for the selected date. Pull to refresh or verify the timetable assignment.',
                  icon: Icons.event_available_rounded,
                )
              else
                ...schedule.map(
                  (entry) => _TimelineScheduleCard(
                    entry: entry,
                    canShowAttendance: controller.isPerPeriodMode,
                    canPublish: controller.canReviewClassWindowForClass(
                      entry.classId,
                    ),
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
                    onMarkAttendance:
                        controller.isPerPeriodMode
                            ? () => _runCardAction(
                              controller: controller,
                              entry: entry,
                              action:
                                  () => _showAttendanceDialog(
                                    context,
                                    controller,
                                    entry,
                                  ),
                            )
                            : null,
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
          title: Text(
            existing == null
                ? 'Log Class Work • ${entry.subject}'
                : 'Edit Class Work • ${entry.subject}',
          ),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: taughtController,
                  decoration: const InputDecoration(
                    labelText: 'What was taught',
                    hintText: 'Chapter, concept, or lesson coverage',
                  ),
                  minLines: 2,
                  maxLines: 4,
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: activityController,
                  decoration: const InputDecoration(
                    labelText: 'Activity done',
                    hintText: 'Experiment, discussion, practice, worksheet',
                  ),
                  minLines: 2,
                  maxLines: 4,
                ),
              ],
            ),
          ),
          actions: [
            if (existing != null && controller.canReviewSelectedClassWindow)
              TextButton(
                onPressed:
                    controller.isBusy
                        ? null
                        : () async {
                          try {
                            await controller.publishClassWindowEntry(
                              entry: entry,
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
            TextButton(
              onPressed: () => Navigator.of(dialogContext).pop(),
              child: const Text('Cancel'),
            ),
            FilledButton(
              onPressed:
                  controller.isBusy
                      ? null
                      : () async {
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
                            ScaffoldMessenger.of(dialogContext).showSnackBar(
                              SnackBar(content: Text(error.toString())),
                            );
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

  Future<void> _showAttendanceDialog(
    BuildContext context,
    TeacherWorkspaceController controller,
    TeachingScheduleEntry entry,
  ) async {
    final rows = await DataConnectService.instance.getPeriodAttendance(
      entry.classId,
      controller.selectedDate.toIso8601String().split('T').first,
    );
    final draft = <String, String>{
      for (final student in controller.selectedStudents) student.id: 'present',
    };
    final persistedStudentIds = <String>{};

    for (final row in rows) {
      final studentId = row['studentId'] as String?;
      final status = row['status'] as String?;
      final periodNumber = row['periodNumber'] as int?;
      if (studentId == null ||
          status == null ||
          periodNumber != entry.periodNumber) {
        continue;
      }
      draft[studentId] = status.toLowerCase();
      persistedStudentIds.add(studentId);
    }

    if (!context.mounted) return;

    await showDialog<void>(
      context: context,
      builder: (dialogContext) {
        return StatefulBuilder(
          builder: (dialogContext, setDialogState) {
            final allRowsPersisted =
                controller.selectedStudents.isNotEmpty &&
                persistedStudentIds.length >=
                    controller.selectedStudents.length;
            return AlertDialog(
              title: Text(
                'Attendance • ${entry.classLabel} • P${entry.periodNumber}',
              ),
              content: SizedBox(
                width: double.maxFinite,
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    _DashboardAttendanceHeader(
                      classLabel: entry.classLabel,
                      studentCount: controller.selectedStudents.length,
                      subtitle:
                          'Period ${entry.periodNumber} - ${entry.subject}',
                      trailing:
                          allRowsPersisted ? 'Attendance Taken' : 'Pending',
                    ),
                    const SizedBox(height: 12),
                    Flexible(
                      child: ListView.builder(
                        shrinkWrap: true,
                        itemCount: controller.selectedStudents.length,
                        itemBuilder: (context, index) {
                          final student = controller.selectedStudents[index];
                          final selected = draft[student.id] ?? 'present';
                          return Padding(
                            padding: const EdgeInsets.only(bottom: 10),
                            child: Card(
                              child: Padding(
                                padding: const EdgeInsets.all(12),
                                child: Row(
                                  children: [
                                    Expanded(
                                      child: Column(
                                        crossAxisAlignment:
                                            CrossAxisAlignment.start,
                                        children: [
                                          Text(
                                            student.name,
                                            maxLines: 2,
                                            overflow: TextOverflow.ellipsis,
                                            style: const TextStyle(
                                              fontWeight: FontWeight.w800,
                                            ),
                                          ),
                                          if (student.admissionNumber
                                                  ?.trim()
                                                  .isNotEmpty ??
                                              false)
                                            Padding(
                                              padding: const EdgeInsets.only(
                                                top: 3,
                                              ),
                                              child: Text(
                                                'Adm: ${student.admissionNumber}',
                                                style: TextStyle(
                                                  color: Colors.grey.shade700,
                                                  fontSize: 12,
                                                ),
                                              ),
                                            ),
                                        ],
                                      ),
                                    ),
                                    const SizedBox(width: 10),
                                    _DashboardAttendanceToggleButton(
                                      label: 'Present',
                                      color: Colors.green.shade700,
                                      selected: selected == 'present',
                                      onTap:
                                          allRowsPersisted
                                              ? null
                                              : () => setDialogState(
                                                () =>
                                                    draft[student.id] =
                                                        'present',
                                              ),
                                    ),
                                    const SizedBox(width: 8),
                                    _DashboardAttendanceToggleButton(
                                      label: 'Absent',
                                      color: Colors.red.shade700,
                                      selected: selected == 'absent',
                                      onTap:
                                          allRowsPersisted
                                              ? null
                                              : () => setDialogState(
                                                () =>
                                                    draft[student.id] =
                                                        'absent',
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
                  ],
                ),
              ),
              actions: [
                TextButton(
                  onPressed: () => Navigator.of(dialogContext).pop(),
                  child: const Text('Cancel'),
                ),
                FilledButton(
                  onPressed:
                      controller.isBusy || allRowsPersisted
                          ? null
                          : () async {
                            try {
                              final payload = Map<String, String>.fromEntries(
                                draft.entries.where(
                                  (row) =>
                                      !persistedStudentIds.contains(row.key),
                                ),
                              );
                              await controller.submitPeriodAttendance(
                                periodNumber: entry.periodNumber,
                                attendanceRecords:
                                    payload.entries
                                        .map(
                                          (row) => <String, dynamic>{
                                            'studentId': row.key,
                                            'status': row.value,
                                            'id': null,
                                          },
                                        )
                                        .toList(),
                              );
                              if (dialogContext.mounted) {
                                Navigator.of(dialogContext).pop();
                              }
                            } catch (error) {
                              if (dialogContext.mounted) {
                                ScaffoldMessenger.of(
                                  dialogContext,
                                ).showSnackBar(
                                  SnackBar(content: Text(error.toString())),
                                );
                              }
                            }
                          },
                  child: Text(
                    allRowsPersisted
                        ? 'Attendance Already Taken'
                        : 'Save Attendance',
                  ),
                ),
              ],
            );
          },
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
    String? selectedSubjectId =
        entry.classSubjectId ??
        (subjectOptions.isNotEmpty ? subjectOptions.first.id : null);
    DateTime dueDate = controller.selectedDate;
    bool attachFile = true;

    await showDialog<void>(
      context: context,
      builder: (dialogContext) {
        return StatefulBuilder(
          builder: (dialogContext, setDialogState) {
            return AlertDialog(
              title: const Text('Publish Learning Item'),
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
                          child: Text('Reference Material'),
                        ),
                      ],
                      onChanged: (value) {
                        if (value == null) return;
                        setDialogState(() => kind = value);
                      },
                      decoration: const InputDecoration(labelText: 'Item type'),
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
                      decoration: const InputDecoration(
                        labelText: 'Description',
                      ),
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
                      title: const Text('Attach PDF or image'),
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
                  onPressed:
                      controller.isBusy
                          ? null
                          : () async {
                            try {
                              if (selectedSubjectId == null ||
                                  titleController.text.trim().isEmpty) {
                                throw Exception(
                                  'Add a subject and a title first.',
                                );
                              }
                              final subjectName = controller
                                  .subjectNameForClassSubject(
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
                              final composedTitle =
                                  '$subjectName: ${titleController.text.trim()}';
                              await controller.publishLearningResource(
                                entry: payloadEntry,
                                title: composedTitle,
                                description: descriptionController.text.trim(),
                                dueDate: kind == 'assignment' ? dueDate : null,
                                pickAttachment: attachFile,
                              );
                              if (dialogContext.mounted) {
                                Navigator.of(dialogContext).pop();
                              }
                            } catch (error) {
                              if (dialogContext.mounted) {
                                ScaffoldMessenger.of(
                                  dialogContext,
                                ).showSnackBar(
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

  String _timeGreeting() {
    final hour = DateTime.now().hour;
    if (hour < 12) return 'morning';
    if (hour < 17) return 'afternoon';
    return 'evening';
  }

  String _entryKey(TeachingScheduleEntry entry) =>
      '${entry.classId}|${entry.periodNumber}|${entry.classSubjectId ?? entry.subject}';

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
}

class _TimelineScheduleCard extends StatelessWidget {
  const _TimelineScheduleCard({
    required this.entry,
    required this.canShowAttendance,
    required this.canPublish,
    required this.isActionLocked,
    required this.onLogClassWork,
    required this.onPublishMaterial,
    this.onMarkAttendance,
  });

  final TeachingScheduleEntry entry;
  final bool canShowAttendance;
  final bool canPublish;
  final bool isActionLocked;
  final VoidCallback onLogClassWork;
  final VoidCallback onPublishMaterial;
  final VoidCallback? onMarkAttendance;

  @override
  Widget build(BuildContext context) {
    final bool isCompleted = entry.hasClassWindowEntry;
    final bool isLive = entry.phase == SchedulePhase.current;
    final subjectColor = _subjectColor(entry.subject);

    final Color stateColor =
        isCompleted
            ? const Color(0xFF10B981) // Green Soft
            : isLive
            ? subjectColor
            : subjectColor;
    final cardColor = subjectColor.withValues(alpha: isLive ? 0.18 : 0.12);

    final String statusText =
        isCompleted
            ? 'Completed'
            : isLive
            ? 'Ready to start'
            : 'Pending';

    return Container(
      width: double.infinity,
      margin: const EdgeInsets.only(bottom: 16),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: cardColor,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: subjectColor.withValues(alpha: 0.35)),
        boxShadow: [
          if (isLive)
            BoxShadow(
              color: subjectColor.withValues(alpha: 0.18),
              blurRadius: 16,
              spreadRadius: -4,
            ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                width: 16,
                height: 16,
                decoration: BoxDecoration(
                  color: stateColor.withValues(alpha: 0.18),
                  shape: BoxShape.circle,
                  border: Border.all(color: stateColor, width: 2),
                ),
                child:
                    isCompleted
                        ? const Icon(
                          Icons.check,
                          size: 10,
                          color: Color(0xFF10B981),
                        )
                        : null,
              ),
              const SizedBox(width: 10),
              Text(
                DateFormat('h:mm a').format(entry.startsAt),
                style: TextStyle(
                  color: stateColor,
                  fontWeight: FontWeight.w700,
                  fontSize: 13,
                ),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: Text(
                  '- ${entry.subject}',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    fontWeight: FontWeight.w700,
                    fontSize: 16,
                    color: Color(0xFF111827),
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              Expanded(
                child: Text(
                  'Class ${entry.classLabel}',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: const TextStyle(
                    color: Color(0xFF4B5563),
                    fontSize: 13,
                  ),
                ),
              ),
              const SizedBox(width: 8),
              Text(
                'Status: $statusText',
                style: TextStyle(
                  color: stateColor,
                  fontSize: 12,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          Row(
            children: [
              Expanded(
                child: InkWell(
                  onTap: isActionLocked ? null : onLogClassWork,
                  borderRadius: BorderRadius.circular(8),
                  child: Container(
                    padding: const EdgeInsets.symmetric(vertical: 8),
                    decoration: BoxDecoration(
                      color:
                          isCompleted
                              ? Colors.grey.withValues(alpha: 0.1)
                              : stateColor.withValues(alpha: 0.1),
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: Center(
                      child: Text(
                        isCompleted ? 'Edit Summary' : 'Log Work',
                        style: TextStyle(
                          color:
                              isCompleted ? Colors.grey.shade400 : stateColor,
                          fontWeight: FontWeight.w600,
                          fontSize: 13,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              if (canShowAttendance && onMarkAttendance != null) ...[
                const SizedBox(width: 8),
                Expanded(
                  child: InkWell(
                    onTap: isActionLocked ? null : onMarkAttendance,
                    borderRadius: BorderRadius.circular(8),
                    child: Container(
                      padding: const EdgeInsets.symmetric(vertical: 8),
                      decoration: BoxDecoration(
                        color: Colors.grey.withValues(alpha: 0.1),
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: const Center(
                        child: Text(
                          'Attendance',
                          style: TextStyle(
                            fontWeight: FontWeight.w600,
                            fontSize: 13,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ],
              const SizedBox(width: 8),
              Expanded(
                child: InkWell(
                  onTap: isActionLocked ? null : onPublishMaterial,
                  borderRadius: BorderRadius.circular(8),
                  child: Container(
                    padding: const EdgeInsets.symmetric(vertical: 8),
                    decoration: BoxDecoration(
                      color: Colors.grey.withValues(alpha: 0.1),
                      borderRadius: BorderRadius.circular(8),
                    ),
                    child: const Center(
                      child: Text(
                        '+ Material',
                        style: TextStyle(
                          fontWeight: FontWeight.w600,
                          fontSize: 13,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Color _subjectColor(String subject) {
    final normalized = subject.trim().toLowerCase();
    final palette = <Color>[
      const Color(0xFF2563EB),
      const Color(0xFF7C3AED),
      const Color(0xFF059669),
      const Color(0xFFDC2626),
      const Color(0xFFD97706),
      const Color(0xFF0891B2),
      const Color(0xFFDB2777),
      const Color(0xFF4F46E5),
    ];
    var hash = 0;
    for (final unit in normalized.codeUnits) {
      hash = (hash * 31 + unit) & 0x7fffffff;
    }
    return palette[hash % palette.length];
  }
}

class _DashboardAttendanceHeader extends StatelessWidget {
  const _DashboardAttendanceHeader({
    required this.classLabel,
    required this.studentCount,
    required this.subtitle,
    required this.trailing,
  });

  final String classLabel;
  final int studentCount;
  final String subtitle;
  final String trailing;

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: EdgeInsets.zero,
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Row(
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Class $classLabel',
                    style: const TextStyle(fontWeight: FontWeight.w900),
                  ),
                  Text('$studentCount students - $subtitle'),
                ],
              ),
            ),
            StatusPill(
              label: trailing,
              color:
                  trailing == 'Attendance Taken'
                      ? Colors.green.shade700
                      : Colors.orange.shade700,
            ),
          ],
        ),
      ),
    );
  }
}

class _DashboardAttendanceToggleButton extends StatelessWidget {
  const _DashboardAttendanceToggleButton({
    required this.label,
    required this.color,
    required this.selected,
    required this.onTap,
  });

  final String label;
  final Color color;
  final bool selected;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return Opacity(
      opacity: selected ? 1 : 0.75,
      child: FilledButton(
        style: FilledButton.styleFrom(
          backgroundColor: selected ? color : color.withValues(alpha: 0.12),
          foregroundColor: selected ? Colors.white : color,
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
          minimumSize: const Size(0, 40),
        ),
        onPressed: onTap,
        child: Text(label),
      ),
    );
  }
}
