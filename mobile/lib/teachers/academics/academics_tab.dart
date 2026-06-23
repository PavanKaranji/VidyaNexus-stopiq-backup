import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../../providers/teacher_workspace_controller.dart';
import '../../features/timetable/timetable_model.dart';
import '../../features/timetable/timetable_screen.dart';
import '../../models/mobile_workspace_view_models.dart';
import '../../widgets/mobile_workspace_widgets.dart';
import '../../widgets/app_state_view.dart';

class TeacherAcademicsTab extends StatefulWidget {
  const TeacherAcademicsTab({super.key});

  @override
  State<TeacherAcademicsTab> createState() => _TeacherAcademicsTabState();
}

class _TeacherAcademicsTabState extends State<TeacherAcademicsTab>
    with AutomaticKeepAliveClientMixin, SingleTickerProviderStateMixin {
  late final TabController _tabController;

  @override
  bool get wantKeepAlive => true;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 4, vsync: this);
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    super.build(context);
    return Consumer<TeacherWorkspaceController>(
      builder: (context, controller, _) {
        if (controller.isLoading) {
          return const WorkspaceShimmer();
        }
        final classOptions = controller.academicClassOptions;
        final bool isTimetableTab = _tabController.index == 0;
        final bool isMaterialsTab = _tabController.index == 1;

        return Stack(
          children: [
            Column(
              children: [
                Padding(
                  padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
                  child: Column(
                    children: [
                      WorkspaceSection(title: 'Academics'),
                      const SizedBox(height: 12),
                      if (classOptions.isNotEmpty)
                        DropdownButtonFormField<String>(
                          initialValue:
                              classOptions.any(
                                    (item) =>
                                        item.classId ==
                                        controller.selectedClassId,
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
                                  : (value) {
                                    if (value != null) {
                                      controller.selectClass(value);
                                    }
                                  },
                          decoration: const InputDecoration(
                            labelText: 'Focused class',
                          ),
                        )
                      else
                        const WorkspaceEmptyCard(
                          title: 'No assigned classes',
                          message: 'Assigned classes will appear here.',
                        ),
                      const SizedBox(height: 12),
                      TabBar(
                        controller: _tabController,
                        onTap: (_) => setState(() {}),
                        tabs: const [
                          Tab(text: 'Timetable'),
                          Tab(text: 'Assignments'),
                          Tab(text: 'Marks'),
                          Tab(text: 'Exams'),
                        ],
                      ),
                    ],
                  ),
                ),
                Expanded(
                  child: TabBarView(
                    controller: _tabController,
                    physics: const NeverScrollableScrollPhysics(),
                    children: [
                      _TimetablePane(controller: controller),
                      _MaterialsPane(controller: controller),
                      _MarksPane(controller: controller),
                      _ExamSchedulePane(controller: controller),
                    ],
                  ),
                ),
              ],
            ),
            if (controller.selectedClassId != null && !isTimetableTab)
              Positioned(
                right: 16,
                bottom: 16,
                child: FloatingActionButton.extended(
                  onPressed: () {
                    if (isMaterialsTab) {
                      _showPublishDialog(context, controller);
                    } else {
                      if (!controller.isClassFeedLoading &&
                          controller.editableSubjects.isNotEmpty) {
                        _showMarksDialog(context, controller);
                      }
                    }
                  },
                  icon: Icon(
                    isMaterialsTab
                        ? Icons.add_rounded
                        : Icons.edit_note_rounded,
                  ),
                  label: Text(
                    isMaterialsTab ? 'New Assignment' : 'Enter Marks',
                  ),
                  backgroundColor: const Color(0xFF6C63FF),
                  foregroundColor: Colors.white,
                ),
              ),
          ],
        );
      },
    );
  }

  Future<void> _showPublishDialog(
    BuildContext context,
    TeacherWorkspaceController controller,
  ) async {
    final selectedClass = controller.selectedClass;
    if (selectedClass == null) {
      return;
    }
    final titleController = TextEditingController();
    final descriptionController = TextEditingController();
    final subjectOptions = controller.editableSubjects;
    String kind = 'assignment';
    String? selectedSubjectId =
        subjectOptions.isEmpty ? null : subjectOptions.first.id;
    bool attachFile = true;
    DateTime dueDate = controller.selectedDate;

    await showDialog<void>(
      context: context,
      builder: (dialogContext) {
        return StatefulBuilder(
          builder: (dialogContext, setDialogState) {
            return AlertDialog(
              title: const Text('Publish Assignment'),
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
                        if (value != null) {
                          setDialogState(() => kind = value);
                        }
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
                      minLines: 2,
                      maxLines: 4,
                      decoration: const InputDecoration(
                        labelText: 'Description',
                      ),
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
                      contentPadding: EdgeInsets.zero,
                      value: attachFile,
                      title: const Text('Attach PDF or image'),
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
                        throw Exception('Pick a subject and add a title.');
                      }
                      final subjectName = controller.subjectNameForClassSubject(
                        selectedSubjectId!,
                      );
                      final classLabel =
                          '${selectedClass.grade}-${selectedClass.section.toUpperCase()}';
                      final payloadEntry = TeachingScheduleEntry(
                        classId: selectedClass.id,
                        classLabel: classLabel,
                        periodNumber: 0,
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

  Future<void> _showMarksDialog(
    BuildContext context,
    TeacherWorkspaceController controller,
  ) async {
    final selectedClass = controller.selectedClass;
    if (selectedClass == null || controller.editableSubjects.isEmpty) {
      return;
    }
    String selectedSubjectId = controller.editableSubjects.first.id;
    String selectedExamType = 'UNIT_TEST';
    final inputs = <String, TextEditingController>{
      for (final student in controller.selectedStudents)
        student.id: TextEditingController(),
    };

    await showDialog<void>(
      context: context,
      builder: (dialogContext) {
        return StatefulBuilder(
          builder: (dialogContext, setDialogState) {
            final maxMarks = controller.maxMarksForExam(
              selectedExamType,
              selectedClass.grade,
            );
            final eligibleStudents = controller.studentsForClassSubject(
              selectedSubjectId,
            );
            return AlertDialog(
              title: const Text('Enter Marks'),
              content: SizedBox(
                width: double.maxFinite,
                child: SingleChildScrollView(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      DropdownButtonFormField<String>(
                        initialValue: selectedSubjectId,
                        items:
                            controller.editableSubjects
                                .map(
                                  (subject) => DropdownMenuItem(
                                    value: subject.id,
                                    child: Text(subject.subjectName),
                                  ),
                                )
                                .toList(),
                        onChanged: (value) {
                          if (value != null) {
                            setDialogState(() => selectedSubjectId = value);
                          }
                        },
                        decoration: const InputDecoration(labelText: 'Subject'),
                      ),
                      const SizedBox(height: 12),
                      DropdownButtonFormField<String>(
                        initialValue: selectedExamType,
                        items: const [
                          DropdownMenuItem(
                            value: 'UNIT_TEST',
                            child: Text('Unit Test'),
                          ),
                          DropdownMenuItem(value: 'TEST', child: Text('Test')),
                          DropdownMenuItem(
                            value: 'MID_TERM',
                            child: Text('Mid Term'),
                          ),
                          DropdownMenuItem(
                            value: 'FINAL',
                            child: Text('Final'),
                          ),
                        ],
                        onChanged: (value) {
                          if (value != null) {
                            setDialogState(() => selectedExamType = value);
                          }
                        },
                        decoration: const InputDecoration(
                          labelText: 'Exam type',
                        ),
                      ),
                      const SizedBox(height: 12),
                      Align(
                        alignment: Alignment.centerLeft,
                        child: Text(
                          'Maximum marks: $maxMarks · Students: ${eligibleStudents.length}',
                          style: TextStyle(color: Colors.grey.shade700),
                        ),
                      ),
                      const SizedBox(height: 12),
                      ...eligibleStudents.map(
                        (student) => Padding(
                          padding: const EdgeInsets.only(bottom: 10),
                          child: TextField(
                            controller: inputs[student.id],
                            keyboardType: const TextInputType.numberWithOptions(
                              decimal: true,
                            ),
                            decoration: InputDecoration(
                              labelText: student.name,
                              hintText: 'Enter marks',
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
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
                      final subjectName = controller.subjectNameForClassSubject(
                        selectedSubjectId,
                      );
                      final values = <String, double>{};
                      for (final entry in inputs.entries) {
                        if (!eligibleStudents.any(
                          (student) => student.id == entry.key,
                        )) {
                          continue;
                        }
                        final raw = entry.value.text.trim();
                        if (raw.isEmpty) continue;
                        final parsed = double.tryParse(raw);
                        if (parsed == null) {
                          throw Exception('Enter valid numeric marks.');
                        }
                        values[entry.key] = parsed;
                      }
                      if (values.isEmpty) {
                        throw Exception(
                          'Enter marks for at least one student.',
                        );
                      }
                      await controller.submitMarks(
                        classSubjectId: selectedSubjectId,
                        subjectName: subjectName,
                        examType: selectedExamType,
                        marksByStudentId: values,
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
                  child: const Text('Submit'),
                ),
              ],
            );
          },
        );
      },
    );
  }
}

class _TimetablePane extends StatelessWidget {
  const _TimetablePane({required this.controller});

  final TeacherWorkspaceController controller;

  @override
  Widget build(BuildContext context) {
    final slots = controller.selectedClassTimetableSlots;
    final entries = controller.selectedClassWeeklyTimetableEntries;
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
                      : 'Once the school saves this class timetable, assigned period cards will appear here.',
              icon: Icons.event_note_rounded,
            ),
          ],
        ),
      );
    }

    final model = TimetableModel.fromParentData(
      slots: slots,
      entries: entries,
      classLabel: controller.selectedClassWindowLabel,
    );
    return TimetableScreen(
      model: model,
      onRefresh: controller.refresh,
      isLoading: controller.isLoading || controller.isClassFeedLoading,
      errorMessage: controller.errorMessage,
    );
  }
}

class _MaterialsPane extends StatelessWidget {
  const _MaterialsPane({required this.controller});

  final TeacherWorkspaceController controller;

  @override
  Widget build(BuildContext context) {
    final selectedClass = controller.selectedClass;
    if (controller.selectedClassId != null &&
        selectedClass == null &&
        controller.isClassFeedLoading) {
      return const WorkspaceShimmer(
        showHeader: false,
        scrollable: false,
        cardHeights: [96, 96, 84, 84],
      );
    }
    if (selectedClass == null) {
      return const Padding(
        padding: EdgeInsets.all(16),
        child: WorkspaceEmptyCard(
          title: 'Choose a class to manage assignments',
          message: 'Select a class to view assignments and attached materials.',
        ),
      );
    }

    return RefreshIndicator(
      onRefresh: () => controller.refresh(background: true),
      child: ListView(
        padding: const EdgeInsets.fromLTRB(16, 16, 16, 80),
        children: [
          const SizedBox(height: 24),
          if (controller.selectedAssignments.isEmpty)
            const AppStateView(
              type: 'assignments',
              state: ViewState.empty,
              radius: 80,
            )
          else
            ...controller.selectedAssignments.map(
              (item) => Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: Card(
                  child: ListTile(
                    leading: CircleAvatar(
                      backgroundColor:
                          item.dueDate == null
                              ? const Color(0xFF3B82F6).withValues(alpha: 0.2)
                              : const Color(0xFFF59E0B).withValues(alpha: 0.2),
                      child: Icon(
                        item.dueDate == null
                            ? Icons.picture_as_pdf_rounded
                            : Icons.assignment_rounded,
                        color:
                            item.dueDate == null
                                ? const Color(0xFF3B82F6)
                                : const Color(0xFFF59E0B),
                      ),
                    ),
                    title: Text(
                      item.title,
                      style: const TextStyle(fontWeight: FontWeight.w700),
                    ),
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
                            : const Icon(
                              Icons.cloud_done_rounded,
                              color: Color(0xFF10B981),
                            ),
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class _MarksPane extends StatelessWidget {
  const _MarksPane({required this.controller});

  final TeacherWorkspaceController controller;

  @override
  Widget build(BuildContext context) {
    final selectedClass = controller.selectedClass;
    if (controller.selectedClassId != null &&
        selectedClass == null &&
        controller.isClassFeedLoading) {
      return const WorkspaceShimmer(
        showHeader: false,
        scrollable: false,
        cardHeights: [96, 96, 84, 84],
      );
    }
    if (selectedClass == null) {
      return const Padding(
        padding: EdgeInsets.all(16),
        child: WorkspaceEmptyCard(
          title: 'Choose a class to enter marks',
          message: 'Select a class to enter marks.',
        ),
      );
    }

    return RefreshIndicator(
      onRefresh: () => controller.refresh(background: true),
      child: ListView(
        padding: const EdgeInsets.fromLTRB(16, 16, 16, 80),
        children: [
          const SizedBox(height: 16),
          if (controller.isClassFeedLoading)
            const WorkspaceShimmer(
              showHeader: false,
              scrollable: false,
              cardHeights: [96, 96, 84, 84],
            )
          else if (controller.editableSubjects.isEmpty)
            const WorkspaceEmptyCard(
              title: 'No subject allocation found',
              message: 'No subjects are assigned for this class.',
            )
          else
            ...controller.editableSubjects.map(
              (subject) => Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: Card(
                  child: ListTile(
                    leading: const Icon(
                      Icons.menu_book_rounded,
                      color: Color(0xFF00C9A7),
                    ),
                    title: Text(
                      subject.subjectName,
                      style: const TextStyle(fontWeight: FontWeight.w700),
                    ),
                    subtitle: Text(
                      'Class ${selectedClass.grade}-${selectedClass.section.toUpperCase()}',
                    ),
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

  final TeacherWorkspaceController controller;

  @override
  Widget build(BuildContext context) {
    final items = controller.selectedExamSchedules;
    return RefreshIndicator(
      onRefresh: controller.refresh,
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          WorkspaceSection(
            title: 'Exam Schedule',
            subtitle: 'Unit tests, tests, mid term, and final exam dates.',
            action:
                controller.canReviewSelectedClassWindow
                    ? FilledButton.icon(
                      onPressed: () => _showExamDialog(context),
                      icon: const Icon(Icons.add_rounded, size: 18),
                      label: const Text('Add'),
                    )
                    : null,
          ),
          const SizedBox(height: 12),
          if (controller.isClassFeedLoading)
            const WorkspaceShimmer(
              showHeader: false,
              scrollable: false,
              cardHeights: [96, 96, 96],
            )
          else if (items.isEmpty)
            const WorkspaceEmptyCard(
              title: 'No exam schedule yet',
              message: 'Configured exam dates and times will appear here.',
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
                    '${DateFormat('dd MMM yyyy').format(item.examDate)} · ${item.startTime}-${item.endTime}\nUpdated by ${item.updater.name}',
                  ),
                  isThreeLine: true,
                  trailing:
                      controller.canReviewSelectedClassWindow
                          ? IconButton(
                            icon: const Icon(Icons.edit_rounded),
                            onPressed: () => _showExamDialog(context, item),
                          )
                          : null,
                ),
              ),
            ),
        ],
      ),
    );
  }

  Future<void> _showExamDialog(BuildContext context, [dynamic existing]) async {
    final subjectController = TextEditingController(
      text: existing?.subject ?? '',
    );
    final labelController = TextEditingController(
      text: existing?.examLabel ?? 'Unit Test 1',
    );
    final maxMarksController = TextEditingController(
      text: existing?.maxMarks == null ? '' : '${existing.maxMarks}',
    );
    final syllabusController = TextEditingController(
      text: existing?.syllabus ?? '',
    );
    var examType = existing?.examType ?? 'unit_test';
    var examDate = existing?.examDate as DateTime? ?? DateTime.now();
    var startTime = existing?.startTime ?? '09:00';
    var endTime = existing?.endTime ?? '10:00';

    await showDialog<void>(
      context: context,
      builder:
          (dialogContext) => StatefulBuilder(
            builder:
                (context, setDialogState) => AlertDialog(
                  title: Text(existing == null ? 'Add Exam' : 'Edit Exam'),
                  content: SingleChildScrollView(
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        DropdownButtonFormField<String>(
                          initialValue: examType,
                          items: const [
                            DropdownMenuItem(
                              value: 'unit_test',
                              child: Text('Unit Test'),
                            ),
                            DropdownMenuItem(
                              value: 'test',
                              child: Text('Test'),
                            ),
                            DropdownMenuItem(
                              value: 'mid_term',
                              child: Text('Mid Term'),
                            ),
                            DropdownMenuItem(
                              value: 'final',
                              child: Text('Final'),
                            ),
                          ],
                          onChanged:
                              (value) => setDialogState(
                                () => examType = value ?? examType,
                              ),
                          decoration: const InputDecoration(labelText: 'Type'),
                        ),
                        TextField(
                          controller: labelController,
                          decoration: const InputDecoration(
                            labelText: 'Label',
                            hintText: 'Unit Test 1',
                          ),
                        ),
                        TextField(
                          controller: subjectController,
                          decoration: const InputDecoration(
                            labelText: 'Subject',
                          ),
                        ),
                        const SizedBox(height: 12),
                        ListTile(
                          contentPadding: EdgeInsets.zero,
                          title: const Text('Date'),
                          subtitle: Text(
                            DateFormat('dd MMM yyyy').format(examDate),
                          ),
                          trailing: const Icon(Icons.calendar_today_rounded),
                          onTap: () async {
                            final picked = await showDatePicker(
                              context: context,
                              initialDate: examDate,
                              firstDate: DateTime.now().subtract(
                                const Duration(days: 30),
                              ),
                              lastDate: DateTime.now().add(
                                const Duration(days: 365),
                              ),
                            );
                            if (picked != null) {
                              setDialogState(() => examDate = picked);
                            }
                          },
                        ),
                        Row(
                          children: [
                            Expanded(
                              child: TextField(
                                controller: TextEditingController(
                                  text: startTime,
                                ),
                                decoration: const InputDecoration(
                                  labelText: 'Start HH:mm',
                                ),
                                onChanged: (value) => startTime = value,
                              ),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: TextField(
                                controller: TextEditingController(
                                  text: endTime,
                                ),
                                decoration: const InputDecoration(
                                  labelText: 'End HH:mm',
                                ),
                                onChanged: (value) => endTime = value,
                              ),
                            ),
                          ],
                        ),
                        TextField(
                          controller: maxMarksController,
                          keyboardType: TextInputType.number,
                          decoration: const InputDecoration(
                            labelText: 'Max marks',
                          ),
                        ),
                        TextField(
                          controller: syllabusController,
                          decoration: const InputDecoration(
                            labelText: 'Syllabus / instructions',
                          ),
                        ),
                      ],
                    ),
                  ),
                  actions: [
                    TextButton(
                      onPressed: () => Navigator.pop(dialogContext),
                      child: const Text('Cancel'),
                    ),
                    FilledButton(
                      onPressed: () async {
                        try {
                          await controller.saveExamSchedule(
                            examScheduleId: existing?.id,
                            subject: subjectController.text,
                            examType: examType,
                            examLabel: labelController.text,
                            examDate: examDate,
                            startTime: startTime,
                            endTime: endTime,
                            maxMarks: double.tryParse(maxMarksController.text),
                            syllabus: syllabusController.text,
                          );
                          if (dialogContext.mounted) {
                            Navigator.pop(dialogContext);
                          }
                        } catch (error) {
                          if (!dialogContext.mounted) return;
                          ScaffoldMessenger.of(dialogContext).showSnackBar(
                            SnackBar(content: Text(error.toString())),
                          );
                        }
                      },
                      child: const Text('Save'),
                    ),
                  ],
                ),
          ),
    );
  }
}
