import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../../providers/parent_workspace_controller.dart';
import '../../widgets/mobile_workspace_widgets.dart';

class ParentAttendanceTab extends StatelessWidget {
  const ParentAttendanceTab({super.key});

  @override
  Widget build(BuildContext context) {
    return Consumer<ParentWorkspaceController>(
      builder: (context, controller, _) {
        if (controller.isLoading) {
          return const Center(child: CircularProgressIndicator());
        }
        if (!controller.hasData) {
          return RefreshIndicator(
            onRefresh: controller.refresh,
            child: ListView(
              physics: const AlwaysScrollableScrollPhysics(),
              padding: const EdgeInsets.all(16),
              children: [
                WorkspaceEmptyCard(
                  title: 'Attendance data not available yet',
                  message:
                      (controller.errorMessage ?? '').isNotEmpty
                          ? controller.errorMessage!
                          : 'Attendance will appear once a linked child record is available.',
                  icon: Icons.calendar_today_rounded,
                ),
              ],
            ),
          );
        }
        final child = controller.selectedChild;
        if (child == null) {
          return const Padding(
            padding: EdgeInsets.all(16),
            child: WorkspaceEmptyCard(
              title: 'No child selected',
              message:
                  'Attendance will appear here once a linked child is available in the dashboard.',
            ),
          );
        }

        return RefreshIndicator(
          onRefresh: controller.refresh,
          child: ListView(
            padding: const EdgeInsets.all(16),
            children: [
              WorkspaceSection(
                title: 'Attendance',
                subtitle:
                    'Recent attendance stays scoped to ${child.name} and updates from the live class record.',
              ),
              const SizedBox(height: 16),
              Row(
                children: [
                  Expanded(
                    child: MetricCard(
                      label: 'Overall',
                      value:
                          '${controller.attendancePercentage.toStringAsFixed(0)}%',
                      icon: Icons.show_chart_rounded,
                      color: Colors.green.shade700,
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: MetricCard(
                      label: 'Records',
                      value: '${controller.selectedAttendance.length}',
                      icon: Icons.history_rounded,
                      color: Colors.blue.shade700,
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 24),
              if (controller.selectedAttendance.isEmpty)
                const WorkspaceEmptyCard(
                  title: 'No attendance history yet',
                  message:
                      'Attendance records will appear here as teachers submit them.',
                  icon: Icons.event_available_rounded,
                )
              else
                ...controller.selectedAttendance.map((record) {
                  final isPeriodBased = _hasPeriodNumber(record);
                  final status = record.status.toLowerCase();
                  final isAbsent = status == 'absent';
                  final acknowledgement = controller.absenceAcknowledgementFor(
                    studentId: record.studentId,
                    classId: record.classId,
                    date: record.date,
                  );
                  final absenceReason = acknowledgement?.reason ?? '';
                  final isAcknowledged = acknowledgement != null;
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    child: Card(
                      child: Padding(
                        padding: const EdgeInsets.symmetric(vertical: 6),
                        child: ListTile(
                          leading: CircleAvatar(
                            backgroundColor:
                                status == 'present'
                                    ? Colors.green.shade100
                                    : status == 'leave'
                                    ? Colors.amber.shade100
                                    : Colors.red.shade100,
                            foregroundColor:
                                status == 'present'
                                    ? Colors.green.shade700
                                    : status == 'leave'
                                    ? Colors.amber.shade700
                                    : Colors.red.shade700,
                            child: Icon(
                              status == 'present'
                                  ? Icons.check_rounded
                                  : status == 'leave'
                                  ? Icons.event_busy_rounded
                                  : Icons.close_rounded,
                            ),
                          ),
                          title: Text(
                            DateFormat('dd MMM yyyy').format(record.date),
                          ),
                          subtitle: Padding(
                            padding: const EdgeInsets.only(top: 4),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  isPeriodBased
                                      ? 'Period ${_getPeriodNumber(record)} • ${record.status}'
                                      : record.status,
                                ),
                                if (isAbsent) ...[
                                  const SizedBox(height: 6),
                                  _AcknowledgementChip(
                                    isAcknowledged: isAcknowledged,
                                  ),
                                  if (isAcknowledged &&
                                      absenceReason.trim().isNotEmpty) ...[
                                    const SizedBox(height: 6),
                                    Text(
                                      'Reason: $absenceReason',
                                      style: TextStyle(
                                        color: Colors.grey.shade700,
                                        fontSize: 12,
                                      ),
                                    ),
                                  ],
                                ],
                              ],
                            ),
                          ),
                          trailing:
                              isAbsent && !isAcknowledged
                                  ? FilledButton.tonal(
                                    onPressed:
                                        controller.isBusy
                                            ? null
                                            : () => _showAcknowledgeDialog(
                                              context,
                                              controller,
                                              record.studentId,
                                              record.classId,
                                              record.date,
                                            ),
                                    child:
                                        controller.isBusy
                                            ? const SizedBox(
                                              width: 16,
                                              height: 16,
                                              child: CircularProgressIndicator(
                                                strokeWidth: 2,
                                              ),
                                            )
                                            : const Text('Acknowledge'),
                                  )
                                  : null,
                        ),
                      ),
                    ),
                  );
                }),
            ],
          ),
        );
      },
    );
  }

  /// Check if record has period information (from toJson)
  bool _hasPeriodNumber(dynamic record) {
    try {
      final json = record.toJson();
      return json['periodNumber'] != null;
    } catch (_) {
      return false;
    }
  }

  int? _getPeriodNumber(dynamic record) {
    try {
      final json = record.toJson();
      return json['periodNumber'] as int?;
    } catch (_) {
      return null;
    }
  }

  Future<void> _showAcknowledgeDialog(
    BuildContext context,
    ParentWorkspaceController controller,
    String studentId,
    String classId,
    DateTime date,
  ) async {
    final reasonController = TextEditingController();
    final formKey = GlobalKey<FormState>();
    try {
      await showDialog<void>(
        context: context,
        builder: (dialogContext) {
          var isSaving = false;
          return StatefulBuilder(
            builder: (context, setDialogState) {
              return AlertDialog(
                title: const Text('Acknowledge Absence'),
                content: Form(
                  key: formKey,
                  child: TextFormField(
                    controller: reasonController,
                    minLines: 3,
                    maxLines: 5,
                    textInputAction: TextInputAction.done,
                    decoration: const InputDecoration(
                      labelText: 'Reason',
                      hintText: 'Enter reason shared by parent',
                      border: OutlineInputBorder(),
                    ),
                    validator: (value) {
                      if ((value ?? '').trim().isEmpty) {
                        return 'Reason is required.';
                      }
                      if ((value ?? '').trim().length < 3) {
                        return 'Enter a valid reason.';
                      }
                      return null;
                    },
                  ),
                ),
                actions: [
                  TextButton(
                    onPressed:
                        isSaving ? null : () => Navigator.pop(dialogContext),
                    child: const Text('Cancel'),
                  ),
                  FilledButton(
                    onPressed:
                        isSaving
                            ? null
                            : () async {
                              if (!formKey.currentState!.validate()) {
                                return;
                              }
                              setDialogState(() => isSaving = true);
                              try {
                                await controller.acknowledgeAttendanceAbsence(
                                  studentId: studentId,
                                  classId: classId,
                                  date: date,
                                  reason: reasonController.text,
                                );
                                if (!dialogContext.mounted) return;
                                Navigator.pop(dialogContext);
                                ScaffoldMessenger.of(context)
                                  ..hideCurrentSnackBar()
                                  ..showSnackBar(
                                    const SnackBar(
                                      content: Text('Absence acknowledged.'),
                                      behavior: SnackBarBehavior.floating,
                                    ),
                                  );
                              } catch (error) {
                                setDialogState(() => isSaving = false);
                                if (!dialogContext.mounted) return;
                                ScaffoldMessenger.of(context)
                                  ..hideCurrentSnackBar()
                                  ..showSnackBar(
                                    SnackBar(
                                      content: Text(
                                        error.toString().replaceFirst(
                                          'Exception: ',
                                          '',
                                        ),
                                      ),
                                      behavior: SnackBarBehavior.floating,
                                      backgroundColor: Colors.red.shade700,
                                    ),
                                  );
                              }
                            },
                    child:
                        isSaving
                            ? const SizedBox(
                              width: 18,
                              height: 18,
                              child: CircularProgressIndicator(
                                strokeWidth: 2,
                                color: Colors.white,
                              ),
                            )
                            : const Text('Submit'),
                  ),
                ],
              );
            },
          );
        },
      );
    } finally {
      reasonController.dispose();
    }
  }
}

class _AcknowledgementChip extends StatelessWidget {
  const _AcknowledgementChip({required this.isAcknowledged});

  final bool isAcknowledged;

  @override
  Widget build(BuildContext context) {
    final color =
        isAcknowledged ? Colors.green.shade700 : Colors.orange.shade800;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.12),
        borderRadius: BorderRadius.circular(16),
      ),
      child: Text(
        isAcknowledged ? 'Acknowledged' : 'Parent acknowledgement pending',
        style: TextStyle(
          color: color,
          fontSize: 11,
          fontWeight: FontWeight.w700,
        ),
      ),
    );
  }
}
