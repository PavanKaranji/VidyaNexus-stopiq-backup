import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../../providers/parent_workspace_controller.dart';
import '../../features/timetable/timetable_model.dart';
import '../../features/timetable/timetable_screen.dart';
import '../../widgets/mobile_workspace_widgets.dart';
import '../../widgets/app_state_view.dart';

class ParentAcademicsTab extends StatelessWidget {
  const ParentAcademicsTab({super.key});

  @override
  Widget build(BuildContext context) {
    return DefaultTabController(
      length: 4,
      child: Consumer<ParentWorkspaceController>(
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
                  WorkspaceSection(
                    title: 'Academics',
                    subtitle:
                        'Assignments, timetable, and marks will appear after the school links a child record.',
                  ),
                  const SizedBox(height: 16),
                  WorkspaceEmptyCard(
                    title: 'Academic data not available yet',
                    message:
                        (controller.errorMessage ?? '').isNotEmpty
                            ? controller.errorMessage!
                            : 'No linked child data is available for this parent account yet.',
                    icon: Icons.school_rounded,
                  ),
                ],
              ),
            );
          }
          return Column(
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
                child: Column(
                  children: [
                    WorkspaceSection(
                      title: 'Academics',
                      subtitle:
                          'Assignments with attached materials, timetable, and marks are pulled from your child\'s live class data.',
                    ),
                    if (controller.selectedLanguageSelections.isNotEmpty) ...[
                      const SizedBox(height: 12),
                      Align(
                        alignment: Alignment.centerLeft,
                        child: Wrap(
                          spacing: 8,
                          runSpacing: 8,
                          children:
                              controller.selectedLanguageSelections.map((
                                selection,
                              ) {
                                final label = switch (selection.languageSlot
                                    .toLowerCase()) {
                                  'first' => 'First',
                                  'second' => 'Second',
                                  'third' => 'Third',
                                  _ => selection.languageSlot,
                                };
                                final languageName =
                                    selection.classSubject?.subjectName ??
                                    selection.languageOption.name;
                                return Chip(
                                  avatar: const Icon(
                                    Icons.translate_rounded,
                                    size: 16,
                                  ),
                                  label: Text('$label · $languageName'),
                                );
                              }).toList(),
                        ),
                      ),
                    ],
                    const SizedBox(height: 12),
                    const TabBar(
                      tabs: [
                        Tab(text: 'Timetable'),
                        Tab(text: 'Exams'),
                        Tab(text: 'Assignments'),
                        Tab(text: 'Scorecard'),
                      ],
                    ),
                  ],
                ),
              ),
              Expanded(
                child: TabBarView(
                  children: [
                    _TimetablePane(controller: controller),
                    _ExamSchedulePane(controller: controller),
                    _MaterialsPane(controller: controller),
                    _ScorecardPane(controller: controller),
                  ],
                ),
              ),
            ],
          );
        },
      ),
    );
  }
}

class _TimetablePane extends StatelessWidget {
  const _TimetablePane({required this.controller});

  final ParentWorkspaceController controller;

  @override
  Widget build(BuildContext context) {
    final slots = controller.weeklyTimetableSlots;
    final entries = controller.weeklyTimetableEntries;
    if (slots.isEmpty || entries.isEmpty) {
      return RefreshIndicator(
        onRefresh: controller.refresh,
        child: ListView(
          physics: const AlwaysScrollableScrollPhysics(),
          padding: const EdgeInsets.all(16),
          children: [
            WorkspaceEmptyCard(
              title: 'No timetable published yet',
              message:
                  (controller.errorMessage ?? '').isNotEmpty
                      ? controller.errorMessage!
                      : 'Once the school saves the class timetable, period cards will appear here automatically.',
              icon: Icons.event_note_rounded,
            ),
          ],
        ),
      );
    }
    final model = TimetableModel.fromParentData(
      slots: slots,
      entries: entries,
      classLabel: controller.selectedChildClassLabel,
    );
    return TimetableScreen(
      model: model,
      onRefresh: controller.refresh,
      isLoading: controller.isLoading,
      errorMessage: controller.errorMessage,
    );
  }
}

class _MaterialsPane extends StatelessWidget {
  const _MaterialsPane({required this.controller});

  final ParentWorkspaceController controller;

  @override
  Widget build(BuildContext context) {
    return RefreshIndicator(
      onRefresh: controller.refresh,
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          if (controller.classAssignments.isEmpty)
            const AppStateView(
              type: 'assignments',
              state: ViewState.empty,
              radius: 80,
            )
          else
            ...controller.classAssignments.map(
              (item) => Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: Card(
                  child: ListTile(
                    leading: CircleAvatar(
                      backgroundColor:
                          item.dueDate == null
                              ? Colors.indigo.shade100
                              : Colors.orange.shade100,
                      foregroundColor:
                          item.dueDate == null
                              ? Colors.indigo.shade700
                              : Colors.orange.shade700,
                      child: Icon(
                        item.dueDate == null
                            ? Icons.picture_as_pdf_rounded
                            : Icons.assignment_rounded,
                      ),
                    ),
                    title: Text(item.title),
                    subtitle: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          item.dueDate == null
                              ? 'Reference material'
                              : 'Due ${DateFormat('dd MMM yyyy').format(item.dueDate!)}',
                        ),
                        if (item.fileUrl != null)
                          Padding(
                            padding: const EdgeInsets.only(top: 4),
                            child: Row(
                              children: [
                                Icon(
                                  Icons.attach_file_rounded,
                                  size: 14,
                                  color: Colors.grey.shade600,
                                ),
                                const SizedBox(width: 4),
                                Text(
                                  'Material attached',
                                  style: TextStyle(
                                    fontSize: 12,
                                    color: Colors.grey.shade600,
                                  ),
                                ),
                              ],
                            ),
                          ),
                      ],
                    ),
                    trailing:
                        item.fileUrl == null
                            ? null
                            : const Icon(Icons.cloud_done_rounded),
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class _ExamSchedulePane extends StatelessWidget {
  const _ExamSchedulePane({required this.controller});

  final ParentWorkspaceController controller;

  @override
  Widget build(BuildContext context) {
    final items = controller.selectedExamSchedules;
    return RefreshIndicator(
      onRefresh: controller.refresh,
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          if (items.isEmpty)
            const WorkspaceEmptyCard(
              title: 'No exam schedule yet',
              message:
                  'Unit test, test, mid term, and final exam dates will appear here after school configures them.',
              icon: Icons.calendar_month_rounded,
            )
          else
            ...items.map(
              (item) => Card(
                margin: const EdgeInsets.only(bottom: 12),
                child: ListTile(
                  leading: const CircleAvatar(
                    child: Icon(Icons.calendar_month_rounded),
                  ),
                  title: Text(
                    '${item.examLabel} - ${item.subject}',
                    style: const TextStyle(fontWeight: FontWeight.w800),
                  ),
                  subtitle: Text(
                    '${DateFormat('dd MMM yyyy').format(item.examDate)} · ${item.startTime}-${item.endTime}'
                    '${item.syllabus == null ? '' : '\nSyllabus: ${item.syllabus}'}',
                  ),
                  isThreeLine: item.syllabus != null,
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class _ScorecardPane extends StatelessWidget {
  const _ScorecardPane({required this.controller});

  final ParentWorkspaceController controller;

  @override
  Widget build(BuildContext context) {
    final groups = <String, List<dynamic>>{};
    for (final mark in controller.selectedMarks) {
      groups.putIfAbsent(mark.subject, () => []).add(mark);
    }

    return RefreshIndicator(
      onRefresh: controller.refresh,
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          if (groups.isEmpty)
            const WorkspaceEmptyCard(
              title: 'No marks uploaded yet',
              message:
                  'The scorecard comes alive automatically as soon as teachers publish marks.',
              icon: Icons.grading_rounded,
            )
          else
            ...groups.entries.map(
              (entry) => Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: Card(
                  child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          entry.key,
                          style: Theme.of(context).textTheme.titleMedium
                              ?.copyWith(fontWeight: FontWeight.w800),
                        ),
                        const SizedBox(height: 12),
                        ...entry.value.map(
                          (mark) => Padding(
                            padding: const EdgeInsets.only(bottom: 8),
                            child: Row(
                              children: [
                                Expanded(
                                  child: Text(_examLabel(mark.examType)),
                                ),
                                Text(
                                  mark.marks.toStringAsFixed(
                                    mark.marks.truncateToDouble() == mark.marks
                                        ? 0
                                        : 1,
                                  ),
                                  style: const TextStyle(
                                    fontWeight: FontWeight.w700,
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }

  String _examLabel(String examType) {
    switch (examType) {
      case 'UNIT_TEST':
        return 'Unit Test';
      case 'MID_TERM':
        return 'Mid Term';
      default:
        return examType
            .split('_')
            .map((part) => '${part[0]}${part.substring(1).toLowerCase()}')
            .join(' ');
    }
  }
}
