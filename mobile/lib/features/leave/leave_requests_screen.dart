import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../../dataconnect-sdk/schoolerp.dart';
import '../../models/user_role.dart';
import '../../providers/auth_controller.dart';
import '../../providers/parent_workspace_controller.dart';
import '../../providers/teacher_workspace_controller.dart';
import '../../widgets/app_toast.dart';
import '../../widgets/mobile_workspace_widgets.dart';

class LeaveRequestsScreen extends StatelessWidget {
  const LeaveRequestsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final role =
        context.select<AuthController, UserRole?>(
          (auth) => auth.currentUser?.role,
        ) ??
        UserRole.parent;
    final isParent = role == UserRole.parent;

    return Scaffold(
      appBar: AppBar(title: Text(isParent ? 'Apply Leave' : 'Leave Requests')),
      body: isParent ? const _ParentLeaveView() : const _TeacherLeaveView(),
    );
  }
}

class _ParentLeaveView extends StatefulWidget {
  const _ParentLeaveView();

  @override
  State<_ParentLeaveView> createState() => _ParentLeaveViewState();
}

class _ParentLeaveViewState extends State<_ParentLeaveView> {
  final TextEditingController _reasonController = TextEditingController();
  final GlobalKey<FormState> _formKey = GlobalKey<FormState>();
  DateTime _fromDate = DateTime.now();
  DateTime _toDate = DateTime.now();

  @override
  void dispose() {
    _reasonController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Consumer<ParentWorkspaceController>(
      builder: (context, controller, _) {
        final child = controller.selectedChild;
        final requests = controller.selectedSubmittedLeaveRequests;

        if (controller.isLoading) {
          return const WorkspaceShimmer();
        }

        return RefreshIndicator(
          onRefresh: controller.refresh,
          child: ListView(
            padding: const EdgeInsets.all(16),
            children: [
              WorkspaceSection(
                title: 'Leave Request',
                subtitle:
                    'Apply leave for your child and track approval status from the class teacher or principal.',
              ),
              const SizedBox(height: 16),
              if (child == null)
                const WorkspaceEmptyCard(
                  title: 'No child linked',
                  message:
                      'Leave requests will be available once this parent account is linked to a student.',
                  icon: Icons.family_restroom_rounded,
                )
              else
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(16),
                    child: Form(
                      key: _formKey,
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          DropdownButtonFormField<String>(
                            initialValue:
                                controller.selectedChildId ?? child.id,
                            decoration: const InputDecoration(
                              labelText: 'Student',
                              border: OutlineInputBorder(),
                            ),
                            items:
                                controller.children
                                    .map(
                                      (item) => DropdownMenuItem<String>(
                                        value: item.id,
                                        child: Text(
                                          '${item.name} • ${item.schoolClass.grade}-${item.schoolClass.section.toUpperCase()}',
                                        ),
                                      ),
                                    )
                                    .toList(),
                            onChanged: (value) {
                              if (value == null) {
                                return;
                              }
                              controller.selectChild(value);
                            },
                          ),
                          const SizedBox(height: 12),
                          Row(
                            children: [
                              Expanded(
                                child: _DateField(
                                  label: 'From',
                                  value: _fromDate,
                                  onTap:
                                      () => _pickDate(
                                        context,
                                        initialDate: _fromDate,
                                        onPicked:
                                            (value) => setState(() {
                                              _fromDate = value;
                                              if (_toDate.isBefore(_fromDate)) {
                                                _toDate = _fromDate;
                                              }
                                            }),
                                      ),
                                ),
                              ),
                              const SizedBox(width: 12),
                              Expanded(
                                child: _DateField(
                                  label: 'To',
                                  value: _toDate,
                                  onTap:
                                      () => _pickDate(
                                        context,
                                        initialDate: _toDate,
                                        firstDate: _fromDate,
                                        onPicked:
                                            (value) =>
                                                setState(() => _toDate = value),
                                      ),
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 12),
                          TextFormField(
                            controller: _reasonController,
                            minLines: 3,
                            maxLines: 5,
                            decoration: const InputDecoration(
                              labelText: 'Reason',
                              hintText: 'Enter leave reason',
                              border: OutlineInputBorder(),
                            ),
                            validator: (value) {
                              final clean = (value ?? '').trim();
                              if (clean.isEmpty) {
                                return 'Reason is required.';
                              }
                              if (clean.length < 3) {
                                return 'Enter a valid reason.';
                              }
                              return null;
                            },
                          ),
                          const SizedBox(height: 16),
                          SizedBox(
                            width: double.infinity,
                            child: FilledButton(
                              onPressed:
                                  controller.isBusy
                                      ? null
                                      : () => _submit(context, controller),
                              child:
                                  controller.isBusy
                                      ? const SizedBox(
                                        width: 18,
                                        height: 18,
                                        child: CircularProgressIndicator(
                                          strokeWidth: 2,
                                          color: Colors.white,
                                        ),
                                      )
                                      : const Text('Submit Leave Request'),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
              const SizedBox(height: 24),
              WorkspaceSection(
                title: 'Request History',
                subtitle: 'Pending, approved, and rejected leave requests.',
              ),
              const SizedBox(height: 12),
              if (requests.isEmpty)
                const WorkspaceEmptyCard(
                  title: 'No leave requests yet',
                  message:
                      'Once you submit leave for this child, the request status will appear here.',
                  icon: Icons.event_note_rounded,
                )
              else
                ...requests.map(_buildParentRequestCard),
            ],
          ),
        );
      },
    );
  }

  Widget _buildParentRequestCard(GetParentWorkspaceLeaveRequests request) {
    final status = request.status.toLowerCase();
    final tone = _statusTone(status);
    final approverName = request.approver?.name.trim() ?? '';
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Card(
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Expanded(
                    child: Text(
                      '${DateFormat('dd MMM yyyy').format(request.fromDate)} - ${DateFormat('dd MMM yyyy').format(request.toDate)}',
                      style: const TextStyle(
                        fontWeight: FontWeight.w700,
                        fontSize: 16,
                      ),
                    ),
                  ),
                  StatusPill(label: status.toUpperCase(), color: tone),
                ],
              ),
              const SizedBox(height: 8),
              Text(request.reason, style: const TextStyle(height: 1.4)),
              if (approverName.isNotEmpty ||
                  (request.approverComment ?? '').trim().isNotEmpty) ...[
                const SizedBox(height: 10),
                Text(
                  approverName.isEmpty
                      ? 'School response'
                      : 'Updated by $approverName',
                  style: TextStyle(
                    color: Colors.grey.shade700,
                    fontWeight: FontWeight.w600,
                  ),
                ),
                if ((request.approverComment ?? '').trim().isNotEmpty) ...[
                  const SizedBox(height: 4),
                  Text(
                    request.approverComment!.trim(),
                    style: TextStyle(color: Colors.grey.shade800),
                  ),
                ],
              ],
            ],
          ),
        ),
      ),
    );
  }

  Future<void> _pickDate(
    BuildContext context, {
    required DateTime initialDate,
    DateTime? firstDate,
    required ValueChanged<DateTime> onPicked,
  }) async {
    final picked = await showDatePicker(
      context: context,
      initialDate: initialDate,
      firstDate:
          firstDate ?? DateTime.now().subtract(const Duration(days: 365)),
      lastDate: DateTime.now().add(const Duration(days: 365)),
    );
    if (picked != null) {
      onPicked(DateTime(picked.year, picked.month, picked.day));
    }
  }

  Future<void> _submit(
    BuildContext context,
    ParentWorkspaceController controller,
  ) async {
    if (!_formKey.currentState!.validate()) {
      return;
    }
    final child = controller.selectedChild;
    if (child == null) {
      AppToast.error('Select a child before applying leave.');
      return;
    }
    try {
      await controller.submitLeaveRequest(
        studentId: child.id,
        fromDate: _fromDate,
        toDate: _toDate,
        reason: _reasonController.text,
      );
      _reasonController.clear();
      if (!mounted) {
        return;
      }
      AppToast.success('Leave request submitted.');
    } catch (error) {
      AppToast.error(error.toString().replaceFirst('Exception: ', ''));
    }
  }
}

class _TeacherLeaveView extends StatefulWidget {
  const _TeacherLeaveView();

  @override
  State<_TeacherLeaveView> createState() => _TeacherLeaveViewState();
}

class _TeacherLeaveViewState extends State<_TeacherLeaveView> {
  String _classFilter = 'all';
  String _statusFilter = 'all';
  String? _activeActionId;

  @override
  Widget build(BuildContext context) {
    return Consumer<TeacherWorkspaceController>(
      builder: (context, controller, _) {
        final requests =
            controller.visibleLeaveRequests.where((request) {
              if (_classFilter != 'all' && request.classId != _classFilter) {
                return false;
              }
              if (_statusFilter != 'all' &&
                  request.status.toLowerCase() != _statusFilter) {
                return false;
              }
              return true;
            }).toList();

        if (controller.isLoading) {
          return const WorkspaceShimmer();
        }

        return RefreshIndicator(
          onRefresh: controller.refresh,
          child: ListView(
            padding: const EdgeInsets.all(16),
            children: [
              WorkspaceSection(
                title: 'Leave Approval Queue',
                subtitle:
                    'Class teachers see only their class requests. Principals can review every class.',
              ),
              const SizedBox(height: 16),
              Row(
                children: [
                  Expanded(
                    child: DropdownButtonFormField<String>(
                      initialValue: _classFilter,
                      decoration: const InputDecoration(
                        labelText: 'Class',
                        border: OutlineInputBorder(),
                      ),
                      items: [
                        const DropdownMenuItem<String>(
                          value: 'all',
                          child: Text('All classes'),
                        ),
                        ...controller.leaveClassOptions.map(
                          (item) => DropdownMenuItem<String>(
                            value: item.classId,
                            child: Text(item.classLabel),
                          ),
                        ),
                      ],
                      onChanged: (value) {
                        if (value == null) {
                          return;
                        }
                        setState(() => _classFilter = value);
                      },
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: DropdownButtonFormField<String>(
                      initialValue: _statusFilter,
                      decoration: const InputDecoration(
                        labelText: 'Status',
                        border: OutlineInputBorder(),
                      ),
                      items: const [
                        DropdownMenuItem<String>(
                          value: 'all',
                          child: Text('All statuses'),
                        ),
                        DropdownMenuItem<String>(
                          value: 'pending',
                          child: Text('Pending'),
                        ),
                        DropdownMenuItem<String>(
                          value: 'approved',
                          child: Text('Approved'),
                        ),
                        DropdownMenuItem<String>(
                          value: 'rejected',
                          child: Text('Rejected'),
                        ),
                      ],
                      onChanged: (value) {
                        if (value == null) {
                          return;
                        }
                        setState(() => _statusFilter = value);
                      },
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 20),
              if (requests.isEmpty)
                const WorkspaceEmptyCard(
                  title: 'No leave requests',
                  message:
                      'New parent leave requests will appear here as soon as they are submitted.',
                  icon: Icons.inbox_rounded,
                )
              else
                ...requests.map(
                  (request) => _TeacherLeaveRequestCard(
                    request: request,
                    canApprove: controller.canApproveLeaveRequest(request),
                    isLoading:
                        controller.isBusy && _activeActionId == request.id,
                    onApprove:
                        () => _handleDecision(
                          context,
                          controller,
                          request,
                          status: 'approved',
                        ),
                    onReject:
                        () => _handleDecision(
                          context,
                          controller,
                          request,
                          status: 'rejected',
                        ),
                  ),
                ),
            ],
          ),
        );
      },
    );
  }

  Future<void> _handleDecision(
    BuildContext context,
    TeacherWorkspaceController controller,
    GetLeaveWorkspaceLeaveRequests request, {
    required String status,
  }) async {
    final response = await _showDecisionDialog(
      context,
      status: status,
      studentName: request.student?.name ?? 'Student',
    );
    if (response == null) {
      return;
    }

    setState(() => _activeActionId = request.id);
    try {
      if (status == 'approved') {
        await controller.approveLeaveRequest(
          request,
          comment: response.trim().isEmpty ? null : response.trim(),
        );
        AppToast.success('Leave request approved.');
      } else {
        await controller.rejectLeaveRequest(request, reason: response);
        AppToast.success('Leave request rejected.');
      }
    } catch (error) {
      AppToast.error(error.toString().replaceFirst('Exception: ', ''));
    } finally {
      if (mounted) {
        setState(() => _activeActionId = null);
      }
    }
  }

  Future<String?> _showDecisionDialog(
    BuildContext context, {
    required String status,
    required String studentName,
  }) async {
    final isReject = status == 'rejected';
    final controller = TextEditingController();
    final formKey = GlobalKey<FormState>();
    try {
      return await showDialog<String>(
        context: context,
        builder: (dialogContext) {
          return AlertDialog(
            title: Text(isReject ? 'Reject Leave' : 'Approve Leave'),
            content: Form(
              key: formKey,
              child: TextFormField(
                controller: controller,
                minLines: 3,
                maxLines: 5,
                decoration: InputDecoration(
                  labelText: isReject ? 'Reject reason' : 'Comment (optional)',
                  hintText:
                      isReject
                          ? 'Tell the parent why this leave is rejected'
                          : 'Add an optional note for $studentName',
                  border: const OutlineInputBorder(),
                ),
                validator:
                    isReject
                        ? (value) {
                          if ((value ?? '').trim().isEmpty) {
                            return 'Reject reason is required.';
                          }
                          return null;
                        }
                        : null,
              ),
            ),
            actions: [
              TextButton(
                onPressed: () => Navigator.of(dialogContext).pop(),
                child: const Text('Cancel'),
              ),
              FilledButton(
                onPressed: () {
                  if (isReject && !formKey.currentState!.validate()) {
                    return;
                  }
                  Navigator.of(dialogContext).pop(controller.text);
                },
                child: Text(isReject ? 'Reject' : 'Approve'),
              ),
            ],
          );
        },
      );
    } finally {
      controller.dispose();
    }
  }
}

class _TeacherLeaveRequestCard extends StatelessWidget {
  const _TeacherLeaveRequestCard({
    required this.request,
    required this.canApprove,
    required this.isLoading,
    required this.onApprove,
    required this.onReject,
  });

  final GetLeaveWorkspaceLeaveRequests request;
  final bool canApprove;
  final bool isLoading;
  final VoidCallback onApprove;
  final VoidCallback onReject;

  @override
  Widget build(BuildContext context) {
    final status = request.status.toLowerCase();
    final tone = _statusTone(status);
    final schoolClass = request.student?.schoolClass;
    final classLabel =
        schoolClass == null
            ? 'Unassigned class'
            : '${schoolClass.grade}-${schoolClass.section.toUpperCase()}';
    final approverName = request.approver?.name.trim() ?? '';

    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Card(
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          request.student?.name ?? 'Student',
                          style: const TextStyle(
                            fontWeight: FontWeight.w700,
                            fontSize: 16,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          '$classLabel • ${DateFormat('dd MMM yyyy').format(request.fromDate)} - ${DateFormat('dd MMM yyyy').format(request.toDate)}',
                          style: TextStyle(color: Colors.grey.shade700),
                        ),
                      ],
                    ),
                  ),
                  StatusPill(label: status.toUpperCase(), color: tone),
                ],
              ),
              const SizedBox(height: 10),
              Text(request.reason, style: const TextStyle(height: 1.4)),
              if (approverName.isNotEmpty ||
                  (request.approverComment ?? '').trim().isNotEmpty) ...[
                const SizedBox(height: 10),
                Text(
                  approverName.isEmpty
                      ? 'School response'
                      : 'Updated by $approverName',
                  style: TextStyle(
                    color: Colors.grey.shade700,
                    fontWeight: FontWeight.w600,
                  ),
                ),
                if ((request.approverComment ?? '').trim().isNotEmpty) ...[
                  const SizedBox(height: 4),
                  Text(
                    request.approverComment!.trim(),
                    style: TextStyle(color: Colors.grey.shade800),
                  ),
                ],
              ],
              if (canApprove) ...[
                const SizedBox(height: 14),
                Row(
                  children: [
                    Expanded(
                      child: OutlinedButton(
                        onPressed: isLoading ? null : onReject,
                        style: OutlinedButton.styleFrom(
                          foregroundColor: Colors.red.shade700,
                        ),
                        child:
                            isLoading
                                ? const SizedBox(
                                  width: 16,
                                  height: 16,
                                  child: CircularProgressIndicator(
                                    strokeWidth: 2,
                                  ),
                                )
                                : const Text('Reject'),
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: FilledButton(
                        onPressed: isLoading ? null : onApprove,
                        child:
                            isLoading
                                ? const SizedBox(
                                  width: 16,
                                  height: 16,
                                  child: CircularProgressIndicator(
                                    strokeWidth: 2,
                                    color: Colors.white,
                                  ),
                                )
                                : const Text('Approve'),
                      ),
                    ),
                  ],
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }
}

class _DateField extends StatelessWidget {
  const _DateField({
    required this.label,
    required this.value,
    required this.onTap,
  });

  final String label;
  final DateTime value;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: InputDecorator(
        decoration: InputDecoration(
          labelText: label,
          border: const OutlineInputBorder(),
          suffixIcon: const Icon(Icons.calendar_today_rounded),
        ),
        child: Text(DateFormat('dd MMM yyyy').format(value)),
      ),
    );
  }
}

Color _statusTone(String status) {
  switch (status) {
    case 'approved':
      return Colors.green.shade700;
    case 'rejected':
      return Colors.red.shade700;
    default:
      return Colors.amber.shade800;
  }
}
