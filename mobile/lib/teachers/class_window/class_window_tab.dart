import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../../models/mobile_workspace_view_models.dart';
import '../../providers/teacher_workspace_controller.dart';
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

class TeacherClassWindowTab extends StatefulWidget {
  const TeacherClassWindowTab({super.key});

  @override
  State<TeacherClassWindowTab> createState() => _TeacherClassWindowTabState();
}

class _TeacherClassWindowTabState extends State<TeacherClassWindowTab> {
  final TextEditingController _taughtController = TextEditingController();
  final TextEditingController _activityController = TextEditingController();
  String? _activeEditKey;
  String? _savingKey;
  String? _publishingKey;
  int _selectedViewIndex = 0;

  @override
  void dispose() {
    _taughtController.dispose();
    _activityController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Consumer<TeacherWorkspaceController>(
      builder: (context, controller, _) {
        if (controller.isLoading) {
          return const WorkspaceShimmer();
        }

        final classOptions = controller.availableClassOptions;

        return RefreshIndicator(
          onRefresh: () async {
            await controller.refresh();
          },
          child: ListView(
            padding: const EdgeInsets.all(16),
            children: [
              WorkspaceSection(
                title: 'Class Window',
                subtitle:
                    _selectedViewIndex == 0
                        ? 'Log and review today\'s periods for the selected class.'
                        : 'Browse past class logs by date and class in a read-only history view.',
              ),
              const SizedBox(height: 12),
              Container(
                padding: const EdgeInsets.all(4),
                decoration: BoxDecoration(
                  color: Colors.grey.shade200,
                  borderRadius: BorderRadius.circular(14),
                ),
                child: Row(
                  children: [
                    Expanded(
                      child: _ViewModeButton(
                        label: 'Today',
                        selected: _selectedViewIndex == 0,
                        onTap: () async {
                          if (_selectedViewIndex == 0) return;
                          setState(() => _selectedViewIndex = 0);
                          _closeEditor();
                          if (!controller.isSelectedDateToday) {
                            await controller.setSelectedDate(DateTime.now());
                          }
                        },
                      ),
                    ),
                    Expanded(
                      child: _ViewModeButton(
                        label: 'Logs',
                        selected: _selectedViewIndex == 1,
                        onTap: () {
                          if (_selectedViewIndex == 1) return;
                          setState(() => _selectedViewIndex = 1);
                          _closeEditor();
                        },
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 12),
              if (classOptions.isNotEmpty)
                DropdownButtonFormField<String>(
                  initialValue:
                      classOptions.any(
                            (item) =>
                                item.classId == controller.selectedClassId,
                          )
                          ? controller.selectedClassId
                          : null,
                  items:
                      classOptions
                          .map(
                            (classOption) => DropdownMenuItem(
                              value: classOption.classId,
                              child: Text(classOption.classLabel),
                            ),
                          )
                          .toList(),
                  onChanged:
                      controller.isBusy
                          ? null
                          : (value) async {
                            if (value != null) {
                              _closeEditor();
                              await controller.selectClass(value);
                            }
                          },
                  decoration: const InputDecoration(labelText: 'Focused class'),
                ),
              const SizedBox(height: 16),
              if (controller.errorMessage != null)
                Padding(
                  padding: const EdgeInsets.only(bottom: 12),
                  child: WorkspaceEmptyCard(
                    title: 'Could not sync latest class data',
                    message: controller.errorMessage!,
                    icon: Icons.cloud_off_rounded,
                  ),
                ),
              if (_selectedViewIndex == 1)
                _HistoryDateCard(
                  selectedDate: controller.selectedDate,
                  onPickDate: () => _pickHistoryDate(context, controller),
                ),
              if (_selectedViewIndex == 1) const SizedBox(height: 12),
              if (_selectedViewIndex == 0 &&
                  controller.canReviewSelectedClassWindow &&
                  controller.selectedClassId != null)
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(14),
                    child: Row(
                      children: [
                        Expanded(
                          child: Text(
                            controller.selectedClassWindowMissingCount == 0
                                ? 'All periods logged'
                                : '${controller.selectedClassWindowMissingCount} periods pending',
                            style: const TextStyle(fontWeight: FontWeight.w700),
                          ),
                        ),
                        FilledButton.icon(
                          onPressed:
                              controller.canPublishSelectedClassWindow &&
                                      _publishingKey == null
                                  ? () async {
                                    final messenger = ScaffoldMessenger.of(
                                      context,
                                    );
                                    setState(
                                      () => _publishingKey = 'class-publish',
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
                                    } finally {
                                      if (mounted) {
                                        setState(() => _publishingKey = null);
                                      }
                                    }
                                  }
                                  : null,
                          icon:
                              _publishingKey == 'class-publish'
                                  ? const SizedBox(
                                    width: 16,
                                    height: 16,
                                    child: CircularProgressIndicator(
                                      strokeWidth: 2,
                                      color: Colors.white,
                                    ),
                                  )
                                  : const Icon(Icons.send_rounded, size: 18),
                          label: const Text('Publish Class'),
                        ),
                      ],
                    ),
                  ),
                ),
              if (_selectedViewIndex == 0 &&
                  controller.canReviewSelectedClassWindow &&
                  controller.selectedClassId != null)
                const SizedBox(height: 12),
              if (_selectedViewIndex == 0)
                if (controller.isClassFeedLoading)
                  const WorkspaceShimmer(
                    showHeader: false,
                    scrollable: false,
                    cardHeights: [96, 96, 118, 118, 118],
                  )
                else if (controller.selectedClassSchedule.isEmpty)
                  const WorkspaceEmptyCard(
                    title: 'No periods ready for logging',
                    message: 'Choose a class with active periods.',
                  )
                else
                  ...controller.selectedClassSchedule.map(
                    (entry) => Padding(
                      padding: const EdgeInsets.only(bottom: 12),
                      child: _ClassWindowPeriodCard(
                        entry: entry,
                        activeEditKey: _activeEditKey,
                        savingKey: _savingKey,
                        publishingKey: _publishingKey,
                        taughtController: _taughtController,
                        activityController: _activityController,
                        onStartEdit: _startEditing,
                        onCancelEdit: _closeEditor,
                        onSave: _saveEntry,
                      ),
                    ),
                  ),
              if (_selectedViewIndex == 1)
                _ClassWindowHistoryList(
                  classLabel: controller.selectedClassWindowLabel,
                  selectedDate: controller.selectedDate,
                  entries: controller.selectedClassWindowEntries,
                ),
            ],
          ),
        );
      },
    );
  }

  void _startEditing(TeachingScheduleEntry entry, String? existingDescription) {
    setState(() {
      _activeEditKey = _entryKey(entry);
      _taughtController.text = _extractLine(existingDescription, 'Taught');
      _activityController.text = _extractLine(existingDescription, 'Activity');
    });
  }

  void _closeEditor() {
    setState(() {
      _activeEditKey = null;
      _taughtController.clear();
      _activityController.clear();
    });
  }

  Future<void> _saveEntry(
    BuildContext context,
    TeacherWorkspaceController controller,
    TeachingScheduleEntry entry,
  ) async {
    final existing = controller.classWindowForPeriod(entry.periodNumber);
    final key = _entryKey(entry);
    final messenger = ScaffoldMessenger.of(context);
    setState(() => _savingKey = key);
    try {
      await controller.saveClassWindowEntry(
        entry: entry,
        taughtText: _taughtController.text,
        activityText: _activityController.text,
        existingEntryId: existing?.id,
      );
      _closeEditor();
      if (!context.mounted) return;
      messenger.showSnackBar(
        const SnackBar(content: Text('Class work saved.')),
      );
    } catch (error) {
      if (!context.mounted) return;
      messenger.showSnackBar(SnackBar(content: Text(error.toString())));
    } finally {
      if (mounted) {
        setState(() => _savingKey = null);
      }
    }
  }

  String _entryKey(TeachingScheduleEntry entry) =>
      '${entry.classId}|${entry.periodNumber}|${entry.classSubjectId ?? entry.subject}';

  String _extractLine(String? description, String label) {
    if (description == null || description.isEmpty) return '';
    final prefix = '$label:';
    for (final line in description.split('\n')) {
      if (line.trim().startsWith(prefix)) {
        return line.trim().substring(prefix.length).trim();
      }
    }
    return '';
  }

  Future<void> _pickHistoryDate(
    BuildContext context,
    TeacherWorkspaceController controller,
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

class _ViewModeButton extends StatelessWidget {
  const _ViewModeButton({
    required this.label,
    required this.selected,
    required this.onTap,
  });

  final String label;
  final bool selected;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 12),
        decoration: BoxDecoration(
          color:
              selected
                  ? Theme.of(context).colorScheme.primary
                  : Colors.transparent,
          borderRadius: BorderRadius.circular(10),
        ),
        alignment: Alignment.center,
        child: Text(
          label,
          style: TextStyle(
            fontWeight: FontWeight.w700,
            color: selected ? Colors.white : Colors.black87,
          ),
        ),
      ),
    );
  }
}

class _HistoryDateCard extends StatelessWidget {
  const _HistoryDateCard({
    required this.selectedDate,
    required this.onPickDate,
  });

  final DateTime selectedDate;
  final VoidCallback onPickDate;

  @override
  Widget build(BuildContext context) {
    return Card(
      child: ListTile(
        leading: const Icon(Icons.event_note_rounded),
        title: const Text('History date'),
        subtitle: Text(DateFormat('EEE, dd MMM yyyy').format(selectedDate)),
        trailing: TextButton.icon(
          onPressed: onPickDate,
          icon: const Icon(Icons.calendar_month_rounded, size: 18),
          label: const Text('Change'),
        ),
      ),
    );
  }
}

class _ClassWindowHistoryList extends StatelessWidget {
  const _ClassWindowHistoryList({
    required this.classLabel,
    required this.selectedDate,
    required this.entries,
  });

  final String classLabel;
  final DateTime selectedDate;
  final List<dynamic> entries;

  @override
  Widget build(BuildContext context) {
    if (entries.isEmpty) {
      return WorkspaceEmptyCard(
        title: 'No class logs for ${DateFormat('dd MMM').format(selectedDate)}',
        message:
            'Teachers have not logged a class window note for $classLabel on this date yet.',
        icon: Icons.history_edu_rounded,
      );
    }

    return Column(
      children: [
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Row(
              children: [
                const Icon(Icons.auto_stories_rounded),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        '$classLabel history',
                        style: const TextStyle(fontWeight: FontWeight.w700),
                      ),
                      Text(
                        '${entries.length} period logs on ${DateFormat('dd MMM yyyy').format(selectedDate)}',
                        style: TextStyle(color: Colors.grey.shade700),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        ...entries.map(
          (entry) => Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: Builder(
              builder: (context) {
                final subjectColor = _subjectBaseColor(entry.subject);
                return Card(
                  child: Container(
                    decoration: BoxDecoration(
                      color: subjectColor.withValues(alpha: 0.12),
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(
                        color: subjectColor.withValues(alpha: 0.28),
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
                                backgroundColor: subjectColor.withValues(
                                  alpha: 0.18,
                                ),
                                foregroundColor: subjectColor,
                                child: Text('${entry.periodNumber}'),
                              ),
                              const SizedBox(width: 12),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      entry.subject,
                                      style: const TextStyle(
                                        fontWeight: FontWeight.w800,
                                        color: Color(0xFF111827),
                                      ),
                                    ),
                                    Text(
                                      entry.classSubject?.subjectName ??
                                          'Logged class note',
                                      style: const TextStyle(
                                        color: Color(0xFF4B5563),
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 12),
                          Text(
                            entry.description,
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
      ],
    );
  }
}

class _ClassWindowPeriodCard extends StatelessWidget {
  const _ClassWindowPeriodCard({
    required this.entry,
    required this.activeEditKey,
    required this.savingKey,
    required this.publishingKey,
    required this.taughtController,
    required this.activityController,
    required this.onStartEdit,
    required this.onCancelEdit,
    required this.onSave,
  });

  final TeachingScheduleEntry entry;
  final String? activeEditKey;
  final String? savingKey;
  final String? publishingKey;
  final TextEditingController taughtController;
  final TextEditingController activityController;
  final void Function(TeachingScheduleEntry entry, String? existingDescription)
  onStartEdit;
  final VoidCallback onCancelEdit;
  final Future<void> Function(
    BuildContext context,
    TeacherWorkspaceController controller,
    TeachingScheduleEntry entry,
  )
  onSave;

  @override
  Widget build(BuildContext context) {
    final controller = context.watch<TeacherWorkspaceController>();
    final existing = controller.classWindowForPeriod(entry.periodNumber);
    final key =
        '${entry.classId}|${entry.periodNumber}|${entry.classSubjectId ?? entry.subject}';
    final isEditing = activeEditKey == key;
    final isSaving = savingKey == key;
    final isPublishing = publishingKey == key;
    final isBusy = controller.isBusy || isSaving || isPublishing;

    final isLive = entry.phase == SchedulePhase.current;
    final Color subjectColor = _subjectBaseColor(entry.subject);
    final Color stateColor =
        isLive ? subjectColor : subjectColor.withValues(alpha: 0.9);
    final Color cardTint = subjectColor.withValues(alpha: isLive ? 0.16 : 0.11);

    return Container(
      margin: const EdgeInsets.only(bottom: 24),
      decoration: BoxDecoration(
        color: cardTint,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: stateColor.withValues(alpha: 0.32)),
        boxShadow: [
          if (isLive)
            BoxShadow(
              color: stateColor.withValues(alpha: 0.16),
              blurRadius: 24,
              spreadRadius: -4,
            ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          // LIVE STATUS HEADER
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
            decoration: BoxDecoration(
              color: stateColor.withValues(alpha: 0.08),
              borderRadius: const BorderRadius.vertical(
                top: Radius.circular(20),
              ),
              border: Border(
                bottom: BorderSide(color: stateColor.withValues(alpha: 0.1)),
              ),
            ),
            child: Row(
              children: [
                Container(
                  width: 12,
                  height: 12,
                  decoration: BoxDecoration(
                    color:
                        isLive ? const Color(0xFF10B981) : Colors.grey.shade500,
                    shape: BoxShape.circle,
                    boxShadow:
                        isLive
                            ? [
                              BoxShadow(
                                color: const Color(
                                  0xFF10B981,
                                ).withValues(alpha: 0.4),
                                blurRadius: 8,
                              ),
                            ]
                            : null,
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Period ${entry.periodNumber} ${isLive ? 'LIVE' : ''}',
                        style: TextStyle(
                          color: stateColor,
                          fontWeight: FontWeight.w800,
                          fontSize: 14,
                          letterSpacing: 1,
                        ),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        entry.subject,
                        style: const TextStyle(
                          fontWeight: FontWeight.w800,
                          fontSize: 20,
                          color: Color(0xFF111827),
                        ),
                      ),
                    ],
                  ),
                ),
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 12,
                    vertical: 6,
                  ),
                  decoration: BoxDecoration(
                    color: Colors.white.withValues(alpha: 0.74),
                    borderRadius: BorderRadius.circular(12),
                    border: Border.all(
                      color: stateColor.withValues(alpha: 0.18),
                    ),
                  ),
                  child: Row(
                    children: [
                      Icon(Icons.timer_outlined, size: 16, color: stateColor),
                      const SizedBox(width: 6),
                      Text(
                        '${DateFormat('h:mm').format(entry.startsAt)} - ${DateFormat('h:mm').format(entry.endsAt)}',
                        style: const TextStyle(
                          fontWeight: FontWeight.w600,
                          fontSize: 13,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),

          // CENTER: AI Content
          Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _ExistingClassWorkBox(
                  existingDescription: existing?.description,
                ),

                if (isEditing) ...[
                  const SizedBox(height: 20),
                  Container(
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      color: Colors.white.withValues(alpha: 0.78),
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: stateColor),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Icon(
                              Icons.edit_note_rounded,
                              size: 18,
                              color: subjectColor,
                            ),
                            const SizedBox(width: 8),
                            Text(
                              'Log Class Work',
                              style: TextStyle(
                                fontWeight: FontWeight.w700,
                                color: subjectColor,
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 12),
                        TextField(
                          controller: taughtController,
                          decoration: InputDecoration(
                            labelText: 'What was taught',
                            fillColor: Colors.white.withValues(alpha: 0.92),
                          ),
                          minLines: 2,
                          maxLines: 4,
                          enabled: !isBusy,
                        ),
                        const SizedBox(height: 12),
                        TextField(
                          controller: activityController,
                          decoration: InputDecoration(
                            labelText: 'Activity done',
                            fillColor: Colors.white.withValues(alpha: 0.92),
                          ),
                          minLines: 2,
                          maxLines: 4,
                          enabled: !isBusy,
                        ),
                        const SizedBox(height: 16),
                        Row(
                          children: [
                            Expanded(
                              child: OutlinedButton(
                                onPressed: isBusy ? null : onCancelEdit,
                                child: const Text('Cancel'),
                              ),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: FilledButton.icon(
                                onPressed:
                                    isBusy
                                        ? null
                                        : () =>
                                            onSave(context, controller, entry),
                                icon:
                                    isSaving
                                        ? const SizedBox(
                                          width: 16,
                                          height: 16,
                                          child: CircularProgressIndicator(
                                            strokeWidth: 2,
                                            color: Colors.white,
                                          ),
                                        )
                                        : const Icon(
                                          Icons.auto_awesome_rounded,
                                          size: 18,
                                        ),
                                label: const Text('Save'),
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                ],
              ],
            ),
          ),

          // BOTTOM ACTIONS (Floating Bar Style)
          if (!isEditing)
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                border: Border(
                  top: BorderSide(color: stateColor.withValues(alpha: 0.18)),
                ),
              ),
              child: Row(
                children: [
                  if (entry.canEditClassWindow) ...[
                    Expanded(
                      child: InkWell(
                        onTap:
                            isBusy
                                ? null
                                : () =>
                                    onStartEdit(entry, existing?.description),
                        borderRadius: BorderRadius.circular(12),
                        child: Container(
                          padding: const EdgeInsets.symmetric(vertical: 12),
                          decoration: BoxDecoration(
                            color: subjectColor.withValues(alpha: 0.1),
                            borderRadius: BorderRadius.circular(12),
                            border: Border.all(
                              color: subjectColor.withValues(alpha: 0.24),
                            ),
                          ),
                          child: Row(
                            mainAxisAlignment: MainAxisAlignment.center,
                            children: [
                              Icon(
                                Icons.edit_note_rounded,
                                color: subjectColor,
                                size: 18,
                              ),
                              SizedBox(width: 8),
                              Text(
                                existing == null ? 'Log Class Work' : 'Edit',
                                style: TextStyle(
                                  color: subjectColor,
                                  fontWeight: FontWeight.w700,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ),
                    ),
                  ] else
                    Expanded(
                      child: Text(
                        'View only. This period is not assigned to you.',
                        style: TextStyle(
                          color: Colors.grey.shade500,
                          fontStyle: FontStyle.italic,
                        ),
                        textAlign: TextAlign.center,
                      ),
                    ),
                ],
              ),
            ),
        ],
      ),
    );
  }
}

class _ExistingClassWorkBox extends StatelessWidget {
  const _ExistingClassWorkBox({required this.existingDescription});

  final String? existingDescription;

  @override
  Widget build(BuildContext context) {
    final hasEntry = existingDescription?.trim().isNotEmpty ?? false;

    if (!hasEntry) {
      return Container(
        width: double.infinity,
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Theme.of(context).scaffoldBackgroundColor,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(
            color: Theme.of(context).dividerColor,
            style: BorderStyle.solid,
          ),
        ),
        child: const Column(
          children: [
            Icon(Icons.edit_note_rounded, color: Colors.grey, size: 24),
            SizedBox(height: 8),
            Text('No class work yet.', style: TextStyle(color: Colors.grey)),
          ],
        ),
      );
    }

    final lines =
        existingDescription!
            .split('\n')
            .where((l) => l.trim().isNotEmpty)
            .toList();

    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Theme.of(context).scaffoldBackgroundColor,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: Theme.of(context).dividerColor),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children:
            lines.map((line) {
              return Padding(
                padding: const EdgeInsets.only(bottom: 8),
                child: Text(
                  line.trim(),
                  style: const TextStyle(height: 1.5, fontSize: 14),
                ),
              );
            }).toList(),
      ),
    );
  }
}
