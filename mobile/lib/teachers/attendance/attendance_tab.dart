import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:provider/provider.dart';

import '../../models/mobile_workspace_view_models.dart';
import '../../providers/teacher_workspace_controller.dart';
import '../../services/dataconnect_service/dataconnect_service.dart';
import '../../core/theme/saas_tokens.dart';
import '../../widgets/mobile_workspace_widgets.dart';

class TeacherAttendanceTab extends StatefulWidget {
  const TeacherAttendanceTab({super.key});

  @override
  State<TeacherAttendanceTab> createState() => _TeacherAttendanceTabState();
}

class _TeacherAttendanceTabState extends State<TeacherAttendanceTab> {
  final Map<String, String> _dailyStatuses = <String, String>{};
  final Map<String, String> _recordIds = <String, String>{};
  final Map<String, String> _draft = <String, String>{};
  final Set<String> _persistedStudentIds = <String>{};
  String? _loadedKey;
  String? _dailyStatusKey;
  bool _isLoadingDraft = false;
  bool _isLoadingDailyStatus = false;
  bool _isSubmittingDay = false;
  bool _isSubmittingPeriod = false;
  int _dailyRecordedCount = 0;
  int? _selectedPeriod;

  @override
  Widget build(BuildContext context) {
    return Consumer<TeacherWorkspaceController>(
      builder: (context, controller, _) {
        if (controller.isLoading) {
          return const WorkspaceShimmer();
        }
        if (controller.isPerPeriodMode) {
          return _buildPerPeriodMode(context, controller);
        }
        return _buildPerDayMode(context, controller);
      },
    );
  }

  // ── Per-Day Mode (Class Teacher) ──
  Widget _buildPerDayMode(
    BuildContext context,
    TeacherWorkspaceController controller,
  ) {
    _ensureDailyStatusLoaded(controller);
    final classOptions = controller.attendanceClassOptions;
    final students = controller.selectedStudents;
    final studentCount = students.length;
    final attendanceTaken =
        studentCount > 0 && _dailyRecordedCount >= studentCount;
    final canMark =
        controller.canMarkDailyAttendance && !controller.isSelectedDateFuture;

    // Always init draft from existing statuses for class teacher
    if (canMark && !_isLoadingDailyStatus) {
      for (final s in students) {
        _draft.putIfAbsent(s.id, () => _dailyStatuses[s.id] ?? 'present');
      }
    }

    // Submit enabled when class teacher can mark AND there are changes or first time
    final canSubmit = canMark && studentCount > 0;
    final isSubmitting = _isSubmittingDay || controller.isBusy;

    return Stack(
      children: [
        RefreshIndicator(
          onRefresh: () async {
            await controller.refresh();
            _dailyStatusKey = null;
            if (mounted) setState(() {});
          },
          child: ListView(
            padding: EdgeInsets.fromLTRB(16, 16, 16, canSubmit ? 100 : 16),
            children: [
              _SectionTitle(
                title: 'Attendance',
                subtitle: attendanceTaken ? 'Completed' : 'Per Day',
              ),
              const SizedBox(height: 16),
              _buildTopSelectors(controller, classOptions),
              const SizedBox(height: 16),
              if (controller.isClassFeedLoading &&
                  students.isEmpty &&
                  !_isSubmittingDay)
                const WorkspaceShimmer(
                  showHeader: false,
                  scrollable: false,
                  cardHeights: [96, 96, 84, 84],
                )
              else if (controller.selectedClassId == null)
                const _EmptyState(
                  title: 'Select a class',
                  message: 'Choose a class to begin.',
                )
              else if (_isLoadingDailyStatus && !_isSubmittingDay)
                const WorkspaceShimmer(
                  showHeader: false,
                  scrollable: false,
                  cardHeights: [96, 96, 84, 84],
                )
              else ...[
                _CountBadge(
                  present: _countStatus('present'),
                  absent: _countStatus('absent'),
                  total: studentCount,
                ),
                const SizedBox(height: 12),
                if (students.isEmpty)
                  const _EmptyState(
                    title: 'No students',
                    message: 'No active students in this class.',
                  )
                else
                  ...students.map((s) => _buildDayStudentCard(s, canMark)),
              ],
            ],
          ),
        ),
        if (canSubmit)
          Positioned(
            left: 0,
            right: 0,
            bottom: 0,
            child: _SubmitButton(
              label:
                  attendanceTaken ? 'Update Attendance' : 'Submit Attendance',
              isLoading: isSubmitting,
              onTap:
                  isSubmitting
                      ? null
                      : () => _submitDayAttendance(context, controller),
            ),
          ),
      ],
    );
  }

  Widget _buildDayStudentCard(dynamic student, bool canMark) {
    final persistedStatus = _dailyStatuses[student.id];
    final value =
        canMark
            ? (_draft[student.id] ?? persistedStatus ?? 'present')
            : (persistedStatus ?? 'not_marked');
    if (!canMark) {
      // View-only for non-class-teachers
      return _StudentCard(
        name: student.name,
        subtitle:
            student.admissionNumber?.trim().isNotEmpty == true
                ? 'Adm: ${student.admissionNumber}'
                : null,
        status: value,
      );
    }
    // Always show toggle buttons for class teacher
    return _StudentCard(
      name: student.name,
      subtitle:
          student.admissionNumber?.trim().isNotEmpty == true
              ? 'Adm: ${student.admissionNumber}'
              : null,
      status: value,
      onPresent:
          () => setState(() {
            _draft[student.id] = 'present';
          }),
      onAbsent:
          () => setState(() {
            _draft[student.id] = 'absent';
          }),
    );
  }

  // ── Per-Period Mode ──
  Widget _buildPerPeriodMode(
    BuildContext context,
    TeacherWorkspaceController controller,
  ) {
    _ensureDraftLoaded(controller);
    final classOptions = controller.attendanceClassOptions;
    final periods = controller.selectedAttendanceSchedule;
    final students = controller.selectedStudents;
    final allPersisted =
        controller.selectedStudents.isNotEmpty &&
        _persistedStudentIds.length >= controller.selectedStudents.length;

    final canSubmit =
        _selectedPeriod != null &&
        !allPersisted &&
        controller.selectedStudents.isNotEmpty;
    final isSubmitting = _isSubmittingPeriod || controller.isBusy;

    return Stack(
      children: [
        RefreshIndicator(
          onRefresh: () async {
            await controller.refresh();
            _loadedKey = null;
            if (mounted) setState(() {});
          },
          child: ListView(
            padding: EdgeInsets.fromLTRB(16, 16, 16, canSubmit ? 100 : 16),
            children: [
              const _SectionTitle(title: 'Attendance', subtitle: 'Per Period'),
              const SizedBox(height: 16),
              _buildTopSelectors(controller, classOptions),
              const SizedBox(height: 16),
              if (controller.selectedClassId == null)
                const _EmptyState(
                  title: 'Select a class',
                  message: 'Choose a class.',
                )
              else if (periods.isEmpty)
                const _EmptyState(
                  title: 'No periods',
                  message: 'No assigned periods found.',
                )
              else ...[
                _PeriodChips(
                  periods: periods,
                  selected: _selectedPeriod,
                  isBusy: controller.isBusy,
                  onSelect: (p) {
                    setState(() {
                      _selectedPeriod = p;
                      _loadedKey = null;
                      _draft.clear();
                      _persistedStudentIds.clear();
                    });
                    _ensureDraftLoaded(controller);
                  },
                ),
                const SizedBox(height: 16),
                if (_selectedPeriod == null)
                  const _EmptyState(
                    title: 'Select a period',
                    message: 'Pick a period above.',
                    icon: Icons.touch_app_rounded,
                  )
                else if (_isLoadingDraft)
                  const WorkspaceShimmer(
                    showHeader: false,
                    scrollable: false,
                    cardHeights: [96, 96, 84, 84],
                  )
                else if (controller.selectedStudents.isEmpty)
                  const _EmptyState(
                    title: 'No students',
                    message: 'No active students linked.',
                  )
                else ...[
                  _CountBadge(
                    present: _draft.values.where((v) => v == 'present').length,
                    absent: _draft.values.where((v) => v == 'absent').length,
                    total: controller.selectedStudents.length,
                  ),
                  const SizedBox(height: 12),
                  if (students.isEmpty)
                    const _EmptyState(
                      title: 'No students',
                      message: 'No active students linked.',
                    )
                  else
                    ...students.map((s) {
                      final value = _draft[s.id] ?? 'present';
                      return _StudentCard(
                        name: s.name,
                        subtitle:
                            s.admissionNumber?.trim().isNotEmpty == true
                                ? 'Adm: ${s.admissionNumber}'
                                : null,
                        status: value,
                        onPresent:
                            allPersisted
                                ? null
                                : () =>
                                    setState(() => _draft[s.id] = 'present'),
                        onAbsent:
                            allPersisted
                                ? null
                                : () => setState(() => _draft[s.id] = 'absent'),
                      );
                    }),
                ],
              ],
            ],
          ),
        ),
        if (canSubmit)
          Positioned(
            left: 0,
            right: 0,
            bottom: 0,
            child: _SubmitButton(
              label:
                  allPersisted
                      ? 'Already Submitted'
                      : 'Submit Period $_selectedPeriod',
              isLoading: isSubmitting,
              onTap:
                  isSubmitting || allPersisted
                      ? null
                      : () => _submitPeriodAttendance(context, controller),
            ),
          ),
      ],
    );
  }

  // ── Shared Widgets ──
  Widget _buildTopSelectors(
    TeacherWorkspaceController controller,
    List<AttendanceClassOption> classOptions,
  ) {
    final today = controller.today;
    final initialDate =
        controller.selectedDate.isAfter(today)
            ? today
            : controller.selectedDate;
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: const Color(0xFFE5E7EB)),
      ),
      child: Column(
        children: [
          InkWell(
            borderRadius: BorderRadius.circular(12),
            onTap: () async {
              final picked = await showDatePicker(
                context: context,
                initialDate: initialDate,
                firstDate: today.subtract(const Duration(days: 30)),
                lastDate: today,
              );
              if (picked != null) {
                _clearAttendanceState();
                await controller.setSelectedDate(picked);
              }
            },
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
              decoration: BoxDecoration(
                color: const Color(0xFFF6F8FC),
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: const Color(0xFFE5E7EB)),
              ),
              child: Row(
                children: [
                  const Icon(
                    Icons.calendar_today_rounded,
                    size: 18,
                    color: SaaSColors.primary,
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Text(
                      DateFormat('dd MMM yyyy').format(initialDate),
                      style: const TextStyle(
                        fontWeight: FontWeight.w600,
                        color: Color(0xFF26282B),
                      ),
                    ),
                  ),
                  const Icon(
                    Icons.keyboard_arrow_down_rounded,
                    color: Color(0xFF6B7280),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 12),
          DropdownButtonFormField<String>(
            initialValue:
                classOptions.any((c) => c.classId == controller.selectedClassId)
                    ? controller.selectedClassId
                    : null,
            items:
                classOptions
                    .map(
                      (c) => DropdownMenuItem(
                        value: c.classId,
                        child: Text(c.classLabel),
                      ),
                    )
                    .toList(),
            onChanged:
                controller.isBusy
                    ? null
                    : (value) async {
                      if (value == null) return;
                      _clearAttendanceState();
                      await controller.selectClass(value);
                    },
            decoration: InputDecoration(
              labelText: 'Class',
              filled: true,
              fillColor: const Color(0xFFF6F8FC),
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(12),
                borderSide: const BorderSide(color: Color(0xFFE5E7EB)),
              ),
              enabledBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(12),
                borderSide: const BorderSide(color: Color(0xFFE5E7EB)),
              ),
            ),
          ),
        ],
      ),
    );
  }

  int _countStatus(String status) {
    if (_draft.isNotEmpty) {
      return _draft.values.where((v) => v == status).length;
    }
    return _dailyStatuses.values.where((v) => v == status).length;
  }

  // ── Data Logic (unchanged) ──
  Future<void> _submitDayAttendance(
    BuildContext context,
    TeacherWorkspaceController controller,
  ) async {
    if (_isSubmittingDay) return;
    // Submit ALL students (allows updates to previously submitted attendance)
    final payload = <Map<String, dynamic>>[];
    for (final student in controller.selectedStudents) {
      payload.add({
        'studentId': student.id,
        'status': _draft[student.id] ?? 'present',
        'previousStatus': _dailyStatuses[student.id],
        'id': _recordIds[student.id],
      });
    }
    if (payload.isEmpty) {
      _showAttendanceToast(
        context,
        'No students available to save attendance.',
        isError: true,
      );
      return;
    }
    setState(() => _isSubmittingDay = true);
    try {
      await controller.submitAttendance(payload);
      _dailyStatusKey = null;
      await _reloadDailyStatusNow(controller);
      if (!context.mounted) return;
      setState(() {});
      _showAttendanceToast(context, 'Attendance saved successfully.');
    } catch (error) {
      if (!context.mounted) return;
      _showAttendanceToast(
        context,
        _formatAttendanceError(error),
        isError: true,
      );
    } finally {
      if (mounted) {
        setState(() => _isSubmittingDay = false);
      }
    }
  }

  Future<void> _submitPeriodAttendance(
    BuildContext context,
    TeacherWorkspaceController controller,
  ) async {
    if (_isSubmittingPeriod) return;
    final period = _selectedPeriod;
    if (period == null) return;
    final payload = <Map<String, dynamic>>[];
    for (final entry in _draft.entries) {
      payload.add({
        'studentId': entry.key,
        'status': entry.value,
        'id': _recordIds[entry.key],
      });
    }
    if (payload.isEmpty) {
      _showAttendanceToast(
        context,
        'No students available to save attendance.',
        isError: true,
      );
      return;
    }
    setState(() => _isSubmittingPeriod = true);
    try {
      await controller.submitPeriodAttendance(
        periodNumber: period,
        attendanceRecords: payload,
      );
      _loadedKey = null;
      await _reloadPeriodStatusNow(controller, period);
      if (!context.mounted) return;
      setState(() {});
      _showAttendanceToast(context, 'Period $period attendance saved.');
    } catch (error) {
      if (!context.mounted) return;
      _showAttendanceToast(
        context,
        _formatAttendanceError(error),
        isError: true,
      );
    } finally {
      if (mounted) {
        setState(() => _isSubmittingPeriod = false);
      }
    }
  }

  void _showAttendanceToast(
    BuildContext context,
    String message, {
    bool isError = false,
  }) {
    final messenger = ScaffoldMessenger.of(context);
    messenger.hideCurrentSnackBar();
    messenger.showSnackBar(
      SnackBar(
        content: Text(message),
        behavior: SnackBarBehavior.floating,
        backgroundColor:
            isError ? const Color(0xFFDC2626) : const Color(0xFF16A34A),
      ),
    );
  }

  String _formatAttendanceError(Object error) {
    final raw = error.toString().replaceFirst('Exception: ', '').trim();
    final lower = raw.toLowerCase();
    if (lower.contains('network') ||
        lower.contains('timeout') ||
        lower.contains('unavailable')) {
      return 'Network issue. Please check connection and try again.';
    }
    if (lower.contains('duplicate') ||
        lower.contains('unique') ||
        lower.contains('already exists')) {
      return 'Attendance already exists. Refreshing data and updating again should work.';
    }
    if (raw.isEmpty) {
      return 'Could not save attendance. Please try again.';
    }
    return raw;
  }

  void _ensureDailyStatusLoaded(TeacherWorkspaceController controller) {
    final classId = controller.selectedClassId;
    if (classId == null) return;
    final key = '$classId|${_dateKey(controller.selectedDate)}|day';
    if (_dailyStatusKey == key || _isLoadingDailyStatus) return;
    _dailyStatusKey = key;
    _isLoadingDailyStatus = true;
    WidgetsBinding.instance.addPostFrameCallback((_) async {
      try {
        await _reloadDailyStatusNow(controller);
      } finally {
        if (mounted) setState(() => _isLoadingDailyStatus = false);
      }
    });
  }

  void _ensureDraftLoaded(TeacherWorkspaceController controller) {
    final classId = controller.selectedClassId;
    if (classId == null || _selectedPeriod == null) return;
    final key =
        '$classId|${_dateKey(controller.selectedDate)}|p$_selectedPeriod';
    if (_loadedKey == key || _isLoadingDraft) return;
    _loadedKey = key;
    _isLoadingDraft = true;
    WidgetsBinding.instance.addPostFrameCallback((_) async {
      try {
        await _reloadPeriodStatusNow(controller, _selectedPeriod!);
      } finally {
        if (mounted) setState(() => _isLoadingDraft = false);
      }
    });
  }

  Future<void> _reloadDailyStatusNow(
    TeacherWorkspaceController controller,
  ) async {
    final classId = controller.selectedClassId;
    if (classId == null) return;
    final date = _dateKey(controller.selectedDate);
    final rows = await DataConnectService.instance.getClassAttendance(
      classId,
      date,
    );
    _dailyRecordedCount = rows.length;
    _dailyStatuses.clear();
    _recordIds.clear();
    for (final row in rows) {
      final studentId = row['studentId'] as String?;
      final id = row['id'] as String?;
      if (studentId == null) continue;
      _dailyStatuses[studentId] =
          (row['status'] ?? 'not_marked').toString().toLowerCase();
      if (id != null) {
        _recordIds[studentId] = id;
      }
    }
    _persistedStudentIds
      ..clear()
      ..addAll(rows.map((row) => row['studentId']).whereType<String>());
    _dailyStatusKey = '$classId|$date|day';
  }

  Future<void> _reloadPeriodStatusNow(
    TeacherWorkspaceController controller,
    int period,
  ) async {
    final classId = controller.selectedClassId;
    if (classId == null) return;
    final date = _dateKey(controller.selectedDate);
    final rows = await DataConnectService.instance.getPeriodAttendance(
      classId,
      date,
    );
    _draft
      ..clear()
      ..addEntries(
        controller.selectedStudents.map((s) => MapEntry(s.id, 'present')),
      );
    _recordIds.clear();
    _persistedStudentIds.clear();
    for (final row in rows) {
      final studentId = row['studentId'] as String?;
      final id = row['id'] as String?;
      final status = row['status'] as String?;
      final periodNumber = row['periodNumber'] as int?;
      if (studentId == null || status == null || periodNumber != period) {
        continue;
      }
      _draft[studentId] = status.toLowerCase();
      _persistedStudentIds.add(studentId);
      if (id != null) {
        _recordIds[studentId] = id;
      }
    }
    _loadedKey = '$classId|$date|p$period';
  }

  void _clearAttendanceState() {
    _loadedKey = null;
    _dailyStatusKey = null;
    _selectedPeriod = null;
    _dailyRecordedCount = 0;
    _dailyStatuses.clear();
    _draft.clear();
    _persistedStudentIds.clear();
  }

  String _dateKey(DateTime value) => value.toIso8601String().split('T').first;
}

// ── Reusable Widgets ──

class _SectionTitle extends StatelessWidget {
  const _SectionTitle({required this.title, this.subtitle});
  final String title;
  final String? subtitle;

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Text(
          title,
          style: const TextStyle(
            fontSize: 22,
            fontWeight: FontWeight.w800,
            color: Color(0xFF26282B),
          ),
        ),
        if (subtitle != null) ...[
          const SizedBox(width: 8),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
            decoration: BoxDecoration(
              color: const Color(0xFFE0E7FF),
              borderRadius: BorderRadius.circular(20),
            ),
            child: Text(
              subtitle!,
              style: const TextStyle(
                fontSize: 12,
                fontWeight: FontWeight.w600,
                color: SaaSColors.primary,
              ),
            ),
          ),
        ],
      ],
    );
  }
}

class _EmptyState extends StatelessWidget {
  const _EmptyState({
    required this.title,
    required this.message,
    this.icon = Icons.inbox_outlined,
  });
  final String title;
  final String message;
  final IconData icon;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(32),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
      ),
      child: Column(
        children: [
          Icon(icon, size: 36, color: SaaSColors.primary),
          const SizedBox(height: 12),
          Text(
            title,
            style: const TextStyle(
              fontWeight: FontWeight.w700,
              fontSize: 16,
              color: Color(0xFF26282B),
            ),
          ),
          const SizedBox(height: 6),
          Text(
            message,
            textAlign: TextAlign.center,
            style: const TextStyle(color: Color(0xFF6B7280), fontSize: 14),
          ),
        ],
      ),
    );
  }
}

class _CountBadge extends StatelessWidget {
  const _CountBadge({
    required this.present,
    required this.absent,
    required this.total,
  });
  final int present;
  final int absent;
  final int total;

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        _badge('$present Present', const Color(0xFF22C55E)),
        const SizedBox(width: 8),
        _badge('$absent Absent', const Color(0xFFEF4444)),
        const SizedBox(width: 8),
        _badge('$total Total', const Color(0xFF6B7280)),
      ],
    );
  }

  Widget _badge(String text, Color color) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.1),
        borderRadius: BorderRadius.circular(20),
      ),
      child: Text(
        text,
        style: TextStyle(
          fontSize: 12,
          fontWeight: FontWeight.w600,
          color: color,
        ),
      ),
    );
  }
}

class _StudentCard extends StatelessWidget {
  const _StudentCard({
    required this.name,
    this.subtitle,
    required this.status,
    this.onPresent,
    this.onAbsent,
  });
  final String name;
  final String? subtitle;
  final String status;
  final VoidCallback? onPresent;
  final VoidCallback? onAbsent;

  @override
  Widget build(BuildContext context) {
    final isEditable = onPresent != null;
    return Padding(
      padding: const EdgeInsets.only(bottom: 10),
      child: Container(
        padding: const EdgeInsets.all(16),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(16),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withValues(alpha: 0.04),
              blurRadius: 8,
              offset: const Offset(0, 2),
            ),
          ],
        ),
        child: Row(
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    name,
                    style: const TextStyle(
                      fontWeight: FontWeight.w700,
                      fontSize: 15,
                      color: Color(0xFF26282B),
                    ),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
                  if (subtitle != null)
                    Padding(
                      padding: const EdgeInsets.only(top: 3),
                      child: Text(
                        subtitle!,
                        style: const TextStyle(
                          fontSize: 12,
                          color: Color(0xFF6B7280),
                        ),
                      ),
                    ),
                  if (!isEditable) ...[
                    const SizedBox(height: 4),
                    Text(
                      status == 'present'
                          ? 'Present'
                          : status == 'absent'
                          ? 'Absent'
                          : 'Unmarked',
                      style: TextStyle(
                        fontSize: 12,
                        fontWeight: FontWeight.w600,
                        color:
                            status == 'present'
                                ? const Color(0xFF22C55E)
                                : status == 'absent'
                                ? const Color(0xFFEF4444)
                                : const Color(0xFFF59E0B),
                      ),
                    ),
                  ],
                ],
              ),
            ),
            const SizedBox(width: 10),
            if (isEditable) ...[
              _ToggleBtn(
                label: 'Present',
                selected: status == 'present',
                selectedColor: const Color(0xFF22C55E),
                onTap: onPresent!,
              ),
              const SizedBox(width: 8),
              _ToggleBtn(
                label: 'Absent',
                selected: status == 'absent',
                selectedColor: const Color(0xFFEF4444),
                onTap: onAbsent!,
              ),
            ] else
              _StatusChip(status: status),
          ],
        ),
      ),
    );
  }
}

class _ToggleBtn extends StatelessWidget {
  const _ToggleBtn({
    required this.label,
    required this.selected,
    required this.selectedColor,
    required this.onTap,
  });
  final String label;
  final bool selected;
  final Color selectedColor;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 180),
        curve: Curves.easeOut,
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
        decoration: BoxDecoration(
          color: selected ? selectedColor : const Color(0xFFF3F4F6),
          borderRadius: BorderRadius.circular(24),
        ),
        child: AnimatedDefaultTextStyle(
          duration: const Duration(milliseconds: 180),
          style: TextStyle(
            fontSize: 13,
            fontWeight: FontWeight.w700,
            color: selected ? Colors.white : const Color(0xFF374151),
          ),
          child: Text(label),
        ),
      ),
    );
  }
}

class _StatusChip extends StatelessWidget {
  const _StatusChip({required this.status});
  final String status;

  @override
  Widget build(BuildContext context) {
    final (label, color) = switch (status) {
      'present' => ('Present', const Color(0xFF22C55E)),
      'absent' => ('Absent', const Color(0xFFEF4444)),
      _ => ('Unmarked', const Color(0xFFF59E0B)),
    };
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.12),
        borderRadius: BorderRadius.circular(20),
      ),
      child: Text(
        label,
        style: TextStyle(
          color: color,
          fontWeight: FontWeight.w700,
          fontSize: 12,
        ),
      ),
    );
  }
}

class _PeriodChips extends StatelessWidget {
  const _PeriodChips({
    required this.periods,
    required this.selected,
    required this.isBusy,
    required this.onSelect,
  });
  final List<TeachingScheduleEntry> periods;
  final int? selected;
  final bool isBusy;
  final ValueChanged<int> onSelect;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'Select Period',
          style: TextStyle(
            fontWeight: FontWeight.w700,
            color: Color(0xFF374151),
          ),
        ),
        const SizedBox(height: 10),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children:
              periods.map((e) {
                final isSelected = selected == e.periodNumber;
                return GestureDetector(
                  onTap: isBusy ? null : () => onSelect(e.periodNumber),
                  child: AnimatedContainer(
                    duration: const Duration(milliseconds: 180),
                    padding: const EdgeInsets.symmetric(
                      horizontal: 14,
                      vertical: 10,
                    ),
                    decoration: BoxDecoration(
                      color:
                          isSelected
                              ? SaaSColors.primary
                              : const Color(0xFFF3F4F6),
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: Text(
                      'P${e.periodNumber} - ${e.subject}',
                      style: TextStyle(
                        fontSize: 13,
                        fontWeight: FontWeight.w600,
                        color:
                            isSelected ? Colors.white : const Color(0xFF374151),
                      ),
                    ),
                  ),
                );
              }).toList(),
        ),
      ],
    );
  }
}

class _SubmitButton extends StatelessWidget {
  const _SubmitButton({
    required this.label,
    required this.isLoading,
    this.onTap,
  });
  final String label;
  final bool isLoading;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
      decoration: BoxDecoration(
        color: Colors.white,
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.06),
            blurRadius: 12,
            offset: const Offset(0, -4),
          ),
        ],
      ),
      child: SafeArea(
        top: false,
        child: SizedBox(
          width: double.infinity,
          height: 52,
          child: ElevatedButton(
            onPressed: onTap,
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFF4F46E5),
              foregroundColor: Colors.white,
              disabledBackgroundColor:
                  isLoading ? const Color(0xFF4F46E5) : const Color(0xFFE5E7EB),
              disabledForegroundColor:
                  isLoading ? Colors.white : const Color(0xFF6B7280),
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(24),
              ),
              elevation: 2,
              shadowColor: const Color(0x334F46E5),
            ),
            child:
                isLoading
                    ? const Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        SizedBox(
                          width: 18,
                          height: 18,
                          child: CircularProgressIndicator(
                            strokeWidth: 2.4,
                            valueColor: AlwaysStoppedAnimation<Color>(
                              Colors.white,
                            ),
                          ),
                        ),
                        SizedBox(width: 10),
                        Text(
                          'Saving...',
                          style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.w700,
                          ),
                        ),
                      ],
                    )
                    : Text(
                      label,
                      style: const TextStyle(
                        fontSize: 16,
                        fontWeight: FontWeight.w700,
                      ),
                    ),
          ),
        ),
      ),
    );
  }
}
