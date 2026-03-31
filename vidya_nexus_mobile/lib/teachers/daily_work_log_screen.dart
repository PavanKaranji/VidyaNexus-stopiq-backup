import 'dart:ui';

import 'package:flutter/material.dart';
import 'package:intl/intl.dart';

import '../models/daily_work_log.dart';
import '../models/teacher_assignment.dart';
import '../services/daily_work_log_service.dart';
import '../theme/colors.dart';
import '../widgets/auth_scope.dart';
import '../widgets/glassmorphic_card.dart';

class TeacherDailyWorkLogScreen extends StatefulWidget {
  const TeacherDailyWorkLogScreen({super.key});

  @override
  State<TeacherDailyWorkLogScreen> createState() => _TeacherDailyWorkLogScreenState();
}

class _TeacherDailyWorkLogScreenState extends State<TeacherDailyWorkLogScreen> {
  final DailyWorkLogService _service = DailyWorkLogService.instance;
  late List<TeacherAssignment> _assignments;
  late List<DailyWorkLog> _todayLogs;
  late String _teacherId;
  late String _teacherName;
  late String _grade;
  late String _section;

  @override
  void initState() {
    super.initState();
    _service.initialize();
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _loadTeacherData();
  }

  void _loadTeacherData() {
    final auth = AuthScope.of(context);
    final user = auth.state.user;
    _teacherId = user?.id ?? 'teacher-001';
    _teacherName = user?.displayName ?? 'Teacher';
    
    // Get grade/section from metadata or default
    final metadata = user?.metadata ?? {};
    _grade = metadata['classId']?.toString().replaceAll(RegExp(r'[A-Za-z]'), '') ?? '5';
    _section = metadata['sectionId']?.toString() ?? 'A';

    _assignments = _service.getTeacherAssignments(_teacherId);
    _loadTodayLogs();
  }

  void _loadTodayLogs() {
    final today = DateTime.now();
    final todayStr = DateFormat('yyyy-MM-dd').format(today);
    _todayLogs = _service.getLogsForDate(
      todayStr,
      grade: _grade,
      section: _section,
      teacherId: _teacherId,
    );
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final today = DateTime.now();
    final dayName = DateFormat('EEEE').format(today);
    final dateStr = DateFormat('dd MMM yyyy').format(today);

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
          children: [
            _buildHeader(theme, dayName, dateStr),
            const SizedBox(height: 24),
            Text(
              'Period-wise Work Log',
              style: theme.textTheme.titleMedium?.copyWith(
                fontWeight: FontWeight.w700,
                color: AppColors.text,
              ),
            ),
            const SizedBox(height: 16),
            ..._buildPeriodCards(theme),
          ],
        ),
      ),
    );
  }

  Widget _buildHeader(ThemeData theme, String dayName, String dateStr) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(22),
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: 22, sigmaY: 22),
        child: Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            gradient: LinearGradient(
              colors: [
                AppColors.neonPurple.withOpacity(0.85),
                AppColors.neonPink.withOpacity(0.75),
              ],
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            borderRadius: BorderRadius.circular(22),
            boxShadow: [
              BoxShadow(
                color: AppColors.neonPurple.withOpacity(0.3),
                blurRadius: 20,
                offset: const Offset(0, 8),
              ),
            ],
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                    decoration: BoxDecoration(
                      color: Colors.white.withOpacity(0.2),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Text(
                      dayName,
                      style: const TextStyle(
                        color: Colors.white,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Text(
                    dateStr,
                    style: theme.textTheme.titleMedium?.copyWith(
                      color: Colors.white.withOpacity(0.9),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 16),
              Text(
                'Grade $_grade · Section $_section',
                style: theme.textTheme.headlineSmall?.copyWith(
                  color: Colors.white,
                  fontWeight: FontWeight.w800,
                ),
              ),
              const SizedBox(height: 4),
              Text(
                _teacherName,
                style: theme.textTheme.bodyMedium?.copyWith(
                  color: Colors.white.withOpacity(0.85),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  List<Widget> _buildPeriodCards(ThemeData theme) {
    // Get unique periods from assignments
    final periodsSet = <int>{};
    for (final assignment in _assignments) {
      if (assignment.grade == _grade && assignment.section == _section) {
        periodsSet.addAll(assignment.periods);
      }
    }
    final periods = periodsSet.toList()..sort();

    if (periods.isEmpty) {
      return [
        GlassmorphicCard(
          child: Center(
            child: Padding(
              padding: const EdgeInsets.all(32),
              child: Column(
                children: [
                  Icon(
                    Icons.assignment_late_rounded,
                    size: 48,
                    color: AppColors.mutedText,
                  ),
                  const SizedBox(height: 16),
                  Text(
                    'No periods assigned for this class',
                    style: theme.textTheme.bodyLarge?.copyWith(
                      color: AppColors.mutedText,
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ];
    }

    return periods.map((period) {
      final subject = _service.getSubjectForPeriod(_teacherId, _grade, _section, period);
      final existingLog = _todayLogs.firstWhere(
        (log) => log.period == period,
        orElse: () => DailyWorkLog(
          logId: '',
          date: '',
          day: '',
          schoolId: '',
          grade: '',
          section: '',
          period: period,
          subject: subject ?? '',
          teacherId: '',
          teacherName: '',
          workDone: '',
          createdAt: DateTime.now(),
        ),
      );

      return Padding(
        padding: const EdgeInsets.only(bottom: 16),
        child: _PeriodLogCard(
          period: period,
          subject: subject ?? 'Unknown Subject',
          teacherName: _teacherName,
          existingLog: existingLog.logId.isNotEmpty ? existingLog : null,
          onSave: (workDone, homeWork, isSubstitution) async {
            await _saveLog(period, subject ?? '', workDone, homeWork, isSubstitution);
          },
        ),
      );
    }).toList();
  }

  Future<void> _saveLog(
    int period,
    String subject,
    String workDone,
    String? homeWork,
    bool isSubstitution,
  ) async {
    final today = DateTime.now();
    final todayStr = DateFormat('yyyy-MM-dd').format(today);
    final dayName = DateFormat('EEEE').format(today);

    final existingLog = _todayLogs.firstWhere(
      (log) => log.period == period,
      orElse: () => DailyWorkLog(
        logId: '',
        date: '',
        day: '',
        schoolId: '',
        grade: '',
        section: '',
        period: period,
        subject: subject,
        teacherId: '',
        teacherName: '',
        workDone: '',
        createdAt: DateTime.now(),
      ),
    );

    if (existingLog.logId.isNotEmpty) {
      // Update existing log
      await _service.updateLog(
        existingLog.logId,
        workDone: workDone,
        homeWork: homeWork,
        isSubstitution: isSubstitution,
      );
    } else {
      // Create new log
      await _service.createLog(DailyWorkLog(
        logId: '',
        date: todayStr,
        day: dayName,
        schoolId: 'school_001',
        grade: _grade,
        section: _section,
        period: period,
        subject: subject,
        teacherId: _teacherId,
        teacherName: _teacherName,
        isSubstitution: isSubstitution,
        workDone: workDone,
        homeWork: homeWork,
        createdAt: DateTime.now(),
      ));
    }

    setState(() {
      _loadTodayLogs();
    });

    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text('Period $period log saved'),
        backgroundColor: AppColors.success,
        duration: const Duration(seconds: 2),
      ),
    );
  }
}

class _PeriodLogCard extends StatefulWidget {
  const _PeriodLogCard({
    required this.period,
    required this.subject,
    required this.teacherName,
    required this.onSave,
    this.existingLog,
  });

  final int period;
  final String subject;
  final String teacherName;
  final DailyWorkLog? existingLog;
  final Future<void> Function(String workDone, String? homeWork, bool isSubstitution) onSave;

  @override
  State<_PeriodLogCard> createState() => _PeriodLogCardState();
}

class _PeriodLogCardState extends State<_PeriodLogCard> {
  late TextEditingController _workDoneController;
  late TextEditingController _homeWorkController;
  bool _isSubstitution = false;
  bool _isExpanded = false;
  bool _isSaving = false;

  @override
  void initState() {
    super.initState();
    _workDoneController = TextEditingController(text: widget.existingLog?.workDone ?? '');
    _homeWorkController = TextEditingController(text: widget.existingLog?.homeWork ?? '');
    _isSubstitution = widget.existingLog?.isSubstitution ?? false;
    _isExpanded = widget.existingLog == null;
  }

  @override
  void dispose() {
    _workDoneController.dispose();
    _homeWorkController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final hasExistingLog = widget.existingLog != null;

    return GlassmorphicCard(
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Header
          Row(
            children: [
              // Period Badge
              Container(
                width: 44,
                height: 44,
                decoration: BoxDecoration(
                  gradient: const LinearGradient(
                    colors: [AppColors.neonPurple, AppColors.neonPink],
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                  ),
                  shape: BoxShape.circle,
                  boxShadow: [
                    BoxShadow(
                      color: AppColors.neonPurple.withOpacity(0.3),
                      blurRadius: 8,
                      offset: const Offset(0, 4),
                    ),
                  ],
                ),
                alignment: Alignment.center,
                child: Text(
                  '${widget.period}',
                  style: const TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.w800,
                    fontSize: 18,
                  ),
                ),
              ),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      widget.subject,
                      style: theme.textTheme.titleMedium?.copyWith(
                        fontWeight: FontWeight.w700,
                        color: AppColors.text,
                      ),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      widget.teacherName,
                      style: theme.textTheme.bodySmall?.copyWith(
                        color: AppColors.mutedText,
                      ),
                    ),
                  ],
                ),
              ),
              if (hasExistingLog)
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                  decoration: BoxDecoration(
                    color: AppColors.success.withOpacity(0.12),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Icon(Icons.check_circle, size: 16, color: AppColors.success),
                      const SizedBox(width: 4),
                      Text(
                        'Logged',
                        style: theme.textTheme.labelSmall?.copyWith(
                          color: AppColors.success,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ],
                  ),
                ),
              IconButton(
                icon: Icon(
                  _isExpanded ? Icons.expand_less : Icons.expand_more,
                  color: AppColors.primary,
                ),
                onPressed: () => setState(() => _isExpanded = !_isExpanded),
              ),
            ],
          ),
          
          // Expandable content
          if (_isExpanded) ...[
            const SizedBox(height: 16),
            const Divider(height: 1),
            const SizedBox(height: 16),
            
            // Substitution toggle
            Row(
              children: [
                Switch(
                  value: _isSubstitution,
                  onChanged: (value) => setState(() => _isSubstitution = value),
                  activeColor: AppColors.neonPink,
                ),
                const SizedBox(width: 8),
                Text(
                  'Substitution',
                  style: theme.textTheme.bodyMedium?.copyWith(
                    color: AppColors.text,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            
            // Work Done field
            Text(
              'Work Done *',
              style: theme.textTheme.labelLarge?.copyWith(
                color: AppColors.text,
                fontWeight: FontWeight.w600,
              ),
            ),
            const SizedBox(height: 8),
            TextField(
              controller: _workDoneController,
              maxLines: 3,
              style: TextStyle(color: AppColors.text),
              decoration: InputDecoration(
                hintText: 'Describe what was covered in this period...',
                hintStyle: TextStyle(color: AppColors.mutedText),
                filled: true,
                fillColor: AppColors.surface,
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(14),
                  borderSide: BorderSide(color: AppColors.border),
                ),
                enabledBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(14),
                  borderSide: BorderSide(color: AppColors.border),
                ),
                focusedBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(14),
                  borderSide: const BorderSide(color: AppColors.neonPurple, width: 2),
                ),
              ),
            ),
            const SizedBox(height: 16),
            
            // Homework field
            Text(
              'Homework (Optional)',
              style: theme.textTheme.labelLarge?.copyWith(
                color: AppColors.text,
                fontWeight: FontWeight.w600,
              ),
            ),
            const SizedBox(height: 8),
            TextField(
              controller: _homeWorkController,
              maxLines: 2,
              style: TextStyle(color: AppColors.text),
              decoration: InputDecoration(
                hintText: 'Any homework assigned...',
                hintStyle: TextStyle(color: AppColors.mutedText),
                filled: true,
                fillColor: AppColors.surface,
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(14),
                  borderSide: BorderSide(color: AppColors.border),
                ),
                enabledBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(14),
                  borderSide: BorderSide(color: AppColors.border),
                ),
                focusedBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(14),
                  borderSide: const BorderSide(color: AppColors.neonPurple, width: 2),
                ),
              ),
            ),
            const SizedBox(height: 20),
            
            // Save button
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: _isSaving || _workDoneController.text.trim().isEmpty
                    ? null
                    : _handleSave,
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.neonPurple,
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(14),
                  ),
                  elevation: 0,
                ),
                child: _isSaving
                    ? const SizedBox(
                        width: 20,
                        height: 20,
                        child: CircularProgressIndicator(
                          strokeWidth: 2,
                          valueColor: AlwaysStoppedAnimation<Color>(Colors.white),
                        ),
                      )
                    : Text(hasExistingLog ? 'Update Log' : 'Save Log'),
              ),
            ),
          ],
        ],
      ),
    );
  }

  Future<void> _handleSave() async {
    if (_workDoneController.text.trim().isEmpty) return;
    
    setState(() => _isSaving = true);
    
    try {
      await widget.onSave(
        _workDoneController.text.trim(),
        _homeWorkController.text.trim().isEmpty ? null : _homeWorkController.text.trim(),
        _isSubstitution,
      );
      setState(() => _isExpanded = false);
    } finally {
      if (mounted) {
        setState(() => _isSaving = false);
      }
    }
  }
}
