import 'package:flutter/material.dart';

import '../../providers/teacher_workspace_controller.dart';

Future<void> showTeacherNoticeComposer(
  BuildContext context, {
  required TeacherWorkspaceController controller,
  required String initialKind,
}) async {
  final classes = controller.noticeAudienceClasses;
  if (classes.isEmpty && !controller.isPrincipal) {
    ScaffoldMessenger.of(
      context,
    ).showSnackBar(const SnackBar(content: Text('No class available.')));
    return;
  }

  final titleController = TextEditingController();
  final messageController = TextEditingController();
  final urlController = TextEditingController();
  final activeKind = _normalizeNoticeKind(initialKind);
  var allClasses = controller.isPrincipal;
  var selectedTeacherClassId =
      classes.isNotEmpty ? classes.first.classId : null;
  final selectedGrades = <int>{};
  final selectedSections = <String>{};
  final selectedClassIds = <String>{};

  await showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    backgroundColor: Colors.transparent,
    builder: (sheetContext) {
      return StatefulBuilder(
        builder: (sheetContext, setSheetState) {
          final bottomInset = MediaQuery.viewInsetsOf(sheetContext).bottom;
          final sections =
              classes.map((item) => item.section).toSet().toList()..sort();
          final grades =
              classes.map((item) => item.grade).toSet().toList()..sort();
          final visibleClasses =
              classes.where((item) {
                final gradeMatch =
                    selectedGrades.isEmpty ||
                    selectedGrades.contains(item.grade);
                final sectionMatch =
                    selectedSections.isEmpty ||
                    selectedSections.contains(item.section);
                return gradeMatch && sectionMatch;
              }).toList();

          List<String> resolveTargetClassIds() {
            if (controller.isPrincipal) {
              if (allClasses) {
                return classes.map((item) => item.classId).toList();
              }
              if (selectedClassIds.isNotEmpty) {
                return selectedClassIds.toList();
              }
              if (selectedSections.isNotEmpty) {
                return visibleClasses.map((item) => item.classId).toList();
              }
              return const <String>[];
            }
            return selectedTeacherClassId == null
                ? const <String>[]
                : <String>[selectedTeacherClassId!];
          }

          final targetClassIds = resolveTargetClassIds();

          return SafeArea(
            child: Padding(
              padding: EdgeInsets.fromLTRB(12, 12, 12, bottomInset + 12),
              child: Material(
                color: Colors.white,
                borderRadius: BorderRadius.circular(24),
                clipBehavior: Clip.antiAlias,
                child: SingleChildScrollView(
                  child: Padding(
                    padding: const EdgeInsets.fromLTRB(18, 14, 18, 18),
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Center(
                          child: Container(
                            width: 46,
                            height: 5,
                            decoration: BoxDecoration(
                              color: Colors.grey.shade300,
                              borderRadius: BorderRadius.circular(99),
                            ),
                          ),
                        ),
                        const SizedBox(height: 16),
                        Row(
                          children: [
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    _dialogTitle(activeKind),
                                    style: Theme.of(sheetContext)
                                        .textTheme
                                        .titleLarge
                                        ?.copyWith(fontWeight: FontWeight.w800),
                                  ),
                                ],
                              ),
                            ),
                            IconButton(
                              onPressed: () => Navigator.of(sheetContext).pop(),
                              icon: const Icon(Icons.close_rounded),
                            ),
                          ],
                        ),
                        const SizedBox(height: 12),
                        Container(
                          width: double.infinity,
                          padding: const EdgeInsets.all(12),
                          decoration: BoxDecoration(
                            color: _kindColor(
                              activeKind,
                            ).withValues(alpha: 0.1),
                            borderRadius: BorderRadius.circular(16),
                            border: Border.all(
                              color: _kindColor(
                                activeKind,
                              ).withValues(alpha: 0.22),
                            ),
                          ),
                          child: Row(
                            children: [
                              Icon(
                                _kindIcon(activeKind),
                                color: _kindColor(activeKind),
                              ),
                              const SizedBox(width: 10),
                              Expanded(
                                child: Text(
                                  _kindDescription(activeKind),
                                  style: TextStyle(
                                    color: _kindColor(activeKind),
                                    fontWeight: FontWeight.w700,
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ),
                        const SizedBox(height: 16),
                        if (controller.isPrincipal) ...[
                          SwitchListTile(
                            contentPadding: EdgeInsets.zero,
                            title: const Text('All classes'),
                            value: allClasses,
                            onChanged:
                                controller.isBusy
                                    ? null
                                    : (value) => setSheetState(() {
                                      allClasses = value;
                                      if (value) {
                                        selectedGrades.clear();
                                        selectedSections.clear();
                                        selectedClassIds.clear();
                                      }
                                    }),
                          ),
                          if (!allClasses) ...[
                            const SizedBox(height: 8),
                            Text(
                              'Filter by grade',
                              style: Theme.of(sheetContext).textTheme.titleSmall
                                  ?.copyWith(fontWeight: FontWeight.w700),
                            ),
                            const SizedBox(height: 8),
                            Wrap(
                              spacing: 8,
                              runSpacing: 8,
                              children:
                                  grades
                                      .map(
                                        (grade) => FilterChip(
                                          label: Text('Grade $grade'),
                                          selected: selectedGrades.contains(
                                            grade,
                                          ),
                                          onSelected:
                                              controller.isBusy
                                                  ? null
                                                  : (value) =>
                                                      setSheetState(() {
                                                        if (value) {
                                                          selectedGrades.add(
                                                            grade,
                                                          );
                                                        } else {
                                                          selectedGrades.remove(
                                                            grade,
                                                          );
                                                        }
                                                      }),
                                        ),
                                      )
                                      .toList(),
                            ),
                            const SizedBox(height: 12),
                            Text(
                              'Filter by section',
                              style: Theme.of(sheetContext).textTheme.titleSmall
                                  ?.copyWith(fontWeight: FontWeight.w700),
                            ),
                            const SizedBox(height: 8),
                            Wrap(
                              spacing: 8,
                              runSpacing: 8,
                              children:
                                  sections
                                      .map(
                                        (section) => FilterChip(
                                          label: Text('Section $section'),
                                          selected: selectedSections.contains(
                                            section,
                                          ),
                                          onSelected:
                                              controller.isBusy
                                                  ? null
                                                  : (value) =>
                                                      setSheetState(() {
                                                        if (value) {
                                                          selectedSections.add(
                                                            section,
                                                          );
                                                        } else {
                                                          selectedSections
                                                              .remove(section);
                                                        }
                                                      }),
                                        ),
                                      )
                                      .toList(),
                            ),
                            const SizedBox(height: 12),
                            Row(
                              children: [
                                Text(
                                  'Target classes',
                                  style: Theme.of(sheetContext)
                                      .textTheme
                                      .titleSmall
                                      ?.copyWith(fontWeight: FontWeight.w700),
                                ),
                                const Spacer(),
                                TextButton(
                                  onPressed:
                                      controller.isBusy ||
                                              visibleClasses.isEmpty
                                          ? null
                                          : () => setSheetState(() {
                                            selectedClassIds
                                              ..clear()
                                              ..addAll(
                                                visibleClasses.map(
                                                  (item) => item.classId,
                                                ),
                                              );
                                          }),
                                  child: const Text('Select visible'),
                                ),
                              ],
                            ),
                            const SizedBox(height: 8),
                            if (visibleClasses.isEmpty)
                              const Text('Select a grade, section, or class.')
                            else
                              Container(
                                constraints: const BoxConstraints(
                                  maxHeight: 220,
                                ),
                                decoration: BoxDecoration(
                                  border: Border.all(
                                    color: Colors.grey.shade300,
                                  ),
                                  borderRadius: BorderRadius.circular(16),
                                ),
                                child: ListView(
                                  shrinkWrap: true,
                                  children:
                                      visibleClasses
                                          .map(
                                            (item) => CheckboxListTile(
                                              value: selectedClassIds.contains(
                                                item.classId,
                                              ),
                                              title: Text(item.classLabel),
                                              subtitle: Text(
                                                'Grade ${item.grade} • Section ${item.section}',
                                              ),
                                              onChanged:
                                                  controller.isBusy
                                                      ? null
                                                      : (
                                                        value,
                                                      ) => setSheetState(() {
                                                        if (value ?? false) {
                                                          if (!selectedClassIds
                                                              .contains(
                                                                item.classId,
                                                              )) {
                                                            selectedClassIds
                                                                .add(
                                                                  item.classId,
                                                                );
                                                          }
                                                        } else {
                                                          selectedClassIds
                                                              .remove(
                                                                item.classId,
                                                              );
                                                        }
                                                      }),
                                            ),
                                          )
                                          .toList(),
                                ),
                              ),
                          ],
                        ] else ...[
                          DropdownButtonFormField<String>(
                            initialValue: selectedTeacherClassId,
                            items:
                                classes
                                    .map(
                                      (item) => DropdownMenuItem(
                                        value: item.classId,
                                        child: Text(item.classLabel),
                                      ),
                                    )
                                    .toList(),
                            onChanged:
                                controller.isBusy
                                    ? null
                                    : (value) => setSheetState(
                                      () => selectedTeacherClassId = value,
                                    ),
                            decoration: const InputDecoration(
                              labelText: 'Target class',
                            ),
                          ),
                        ],
                        const SizedBox(height: 16),
                        TextField(
                          controller: titleController,
                          textCapitalization: TextCapitalization.sentences,
                          decoration: InputDecoration(
                            labelText:
                                activeKind == 'memo'
                                    ? 'Memo title'
                                    : activeKind == 'activity'
                                    ? 'Activity title'
                                    : 'School feed title',
                          ),
                        ),
                        const SizedBox(height: 12),
                        TextField(
                          controller: messageController,
                          textCapitalization: TextCapitalization.sentences,
                          minLines: 3,
                          maxLines: 5,
                          decoration: InputDecoration(
                            labelText:
                                activeKind == 'memo'
                                    ? 'Memo message'
                                    : activeKind == 'activity'
                                    ? 'Activity details'
                                    : 'Feed update summary',
                          ),
                        ),
                        if (activeKind == 'school_feed') ...[
                          const SizedBox(height: 12),
                          TextField(
                            controller: urlController,
                            keyboardType: TextInputType.url,
                            decoration: const InputDecoration(
                              labelText: 'Social media URL',
                              hintText: 'https://...',
                            ),
                          ),
                        ],
                        const SizedBox(height: 12),
                        Container(
                          width: double.infinity,
                          padding: const EdgeInsets.all(14),
                          decoration: BoxDecoration(
                            color: const Color(0xFFF8FAFC),
                            borderRadius: BorderRadius.circular(16),
                          ),
                          child: Text(
                            targetClassIds.isEmpty
                                ? 'No audience selected.'
                                : '${targetClassIds.length} class${targetClassIds.length == 1 ? '' : 'es'} selected.',
                            style: TextStyle(color: Colors.grey.shade700),
                          ),
                        ),
                        const SizedBox(height: 16),
                        Row(
                          children: [
                            Expanded(
                              child: OutlinedButton(
                                onPressed:
                                    controller.isBusy
                                        ? null
                                        : () =>
                                            Navigator.of(sheetContext).pop(),
                                child: const Text('Cancel'),
                              ),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: FilledButton(
                                onPressed:
                                    controller.isBusy
                                        ? null
                                        : () async {
                                          try {
                                            await controller
                                                .publishAudienceNotice(
                                                  kind: activeKind,
                                                  title: titleController.text,
                                                  message:
                                                      messageController.text,
                                                  classIds: targetClassIds,
                                                  externalUrl:
                                                      activeKind ==
                                                              'school_feed'
                                                          ? urlController.text
                                                          : null,
                                                );
                                            if (sheetContext.mounted) {
                                              Navigator.of(sheetContext).pop();
                                            }
                                            if (context.mounted) {
                                              ScaffoldMessenger.of(
                                                context,
                                              ).showSnackBar(
                                                SnackBar(
                                                  content: Text(
                                                    activeKind == 'memo'
                                                        ? 'Memo sent to parents.'
                                                        : activeKind ==
                                                            'activity'
                                                        ? 'Activity update sent to parents.'
                                                        : 'School feed sent to parents.',
                                                  ),
                                                ),
                                              );
                                            }
                                          } catch (error) {
                                            if (context.mounted) {
                                              ScaffoldMessenger.of(
                                                context,
                                              ).showSnackBar(
                                                SnackBar(
                                                  content: Text(
                                                    error
                                                        .toString()
                                                        .replaceFirst(
                                                          'Exception: ',
                                                          '',
                                                        ),
                                                  ),
                                                ),
                                              );
                                            }
                                          }
                                        },
                                child: Text(
                                  controller.isBusy
                                      ? 'Sending...'
                                      : _sendButtonLabel(activeKind),
                                ),
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ),
          );
        },
      );
    },
  );
}

String _normalizeNoticeKind(String kind) {
  final value = kind.trim().toLowerCase();
  if (value == 'activity' || value == 'school_feed') {
    return value;
  }
  return 'memo';
}

String _dialogTitle(String kind) {
  if (kind == 'activity') return 'Add Activity';
  if (kind == 'school_feed') return 'Add School Feed';
  return 'Add Memo';
}

String _kindDescription(String kind) {
  if (kind == 'activity') {
    return 'Activity notice. Parents receive this as an activity update.';
  }
  if (kind == 'school_feed') {
    return 'School feed post. Add the social media URL before sending.';
  }
  return 'Memo notice. Parents receive this as an important memo.';
}

String _sendButtonLabel(String kind) {
  if (kind == 'activity') return 'Send Activity';
  if (kind == 'school_feed') return 'Send Feed';
  return 'Send Memo';
}

IconData _kindIcon(String kind) {
  if (kind == 'activity') return Icons.celebration_rounded;
  if (kind == 'school_feed') return Icons.campaign_rounded;
  return Icons.note_alt_rounded;
}

Color _kindColor(String kind) {
  if (kind == 'activity') return const Color(0xFFD97706);
  if (kind == 'school_feed') return const Color(0xFF2563EB);
  return const Color(0xFF7C3AED);
}
