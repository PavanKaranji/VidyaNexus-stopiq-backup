import 'package:flutter/material.dart';

import '../models/report.dart';
import '../theme/colors.dart';
import '../theme/layout.dart';
import '../widgets/auth_scope.dart';
import '../models/student.dart';
import '../services/report_service.dart';

class ClassRosterScreen extends StatelessWidget {
  const ClassRosterScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final controller = AuthScope.of(context);
    final profile = controller.state.user;
    final classId = profile?.metadata['classId'] as String? ?? '5A';
    final teacherId = profile?.id ?? 'teacher-temp';
    final students = _sampleStudents(classId);

    return Scaffold(
      appBar: AppBar(
        title: Text('Class $classId Roster', style: Theme.of(context).textTheme.titleLarge?.copyWith(color: AppColors.text)),
      ),
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            colors: [AppColors.background, AppColors.backgroundAlt],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
        ),
        child: ListView.separated(
          padding: AppSpacing.responsiveScreenPadding(context),
          itemCount: students.length,
          separatorBuilder: (_, __) => const SizedBox(height: AppSpacing.small),
          itemBuilder: (context, index) {
            final student = students[index];
            return _StudentTile(
              student: student,
              teacherId: teacherId,
              classId: classId,
            );
          },
        ),
      ),
    );
  }

  List<Student> _sampleStudents(String classId) {
    final grade = classId.isNotEmpty ? classId.substring(0, 1) : '5';
    final section = classId.length > 1 ? classId.substring(1) : 'A';
    return [
      Student(id: 'student-001', name: 'Vihaan Rao', grade: grade, section: section),
      Student(id: 'student-002', name: 'Aanya Mehta', grade: grade, section: section),
      Student(id: 'student-003', name: 'Kabir Sharma', grade: grade, section: section),
    ];
  }
}

class _StudentTile extends StatelessWidget {
  const _StudentTile({required this.student, required this.teacherId, required this.classId});

  final Student student;
  final String teacherId;
  final String classId;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: AppSpacing.base, vertical: AppSpacing.small),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(AppSpacing.cardRadius),
        border: Border.all(color: AppColors.border),
      ),
      child: Row(
        children: [
          CircleAvatar(
            backgroundColor: AppColors.primary.withOpacity(0.18),
            child: Text(student.name.characters.first, style: theme.textTheme.titleMedium?.copyWith(color: AppColors.primary)),
          ),
          const SizedBox(width: AppSpacing.base),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(student.name, style: theme.textTheme.titleMedium?.copyWith(color: AppColors.text), maxLines: 1, overflow: TextOverflow.ellipsis),
                const SizedBox(height: 4),
                Text('ID: ${student.id}', style: theme.textTheme.bodySmall?.copyWith(color: AppColors.mutedText)),
              ],
            ),
          ),
          const SizedBox(width: AppSpacing.small),
          ElevatedButton.icon(
            onPressed: () => _openReportSheet(context),
            icon: const Icon(Icons.flag_rounded, size: 20),
            label: const Text('Log report'),
          ),
        ],
      ),
    );
  }

  void _openReportSheet(BuildContext context) {
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (context) {
        return _ReportComposer(
          student: student,
          teacherId: teacherId,
          classId: classId,
        );
      },
    );
  }
}

class _ReportComposer extends StatefulWidget {
  const _ReportComposer({required this.student, required this.teacherId, required this.classId});

  final Student student;
  final String teacherId;
  final String classId;

  @override
  State<_ReportComposer> createState() => _ReportComposerState();
}

class _ReportComposerState extends State<_ReportComposer> {
  final _formKey = GlobalKey<FormState>();
  String _type = 'appreciation';
  final TextEditingController _titleController = TextEditingController();
  final TextEditingController _messageController = TextEditingController();
  bool _submitting = false;

  @override
  void dispose() {
    _titleController.dispose();
    _messageController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final padding = MediaQuery.of(context).viewInsets + const EdgeInsets.symmetric(horizontal: 24, vertical: 16);
    return ConstrainedBox(
      constraints: BoxConstraints(maxHeight: MediaQuery.of(context).size.height * 0.88),
      child: Container(
        padding: padding,
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: const BorderRadius.vertical(top: Radius.circular(24)),
          boxShadow: const [BoxShadow(color: Color(0x33000000), blurRadius: 24, offset: Offset(0, -8))],
        ),
        child: Form(
          key: _formKey,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Expanded(
                    child: Text('Log a report for ${widget.student.name}', style: Theme.of(context).textTheme.titleLarge?.copyWith(color: AppColors.text)),
                  ),
                  IconButton(
                    onPressed: () => Navigator.of(context).maybePop(),
                    icon: const Icon(Icons.close_rounded),
                  ),
                ],
              ),
              const SizedBox(height: AppSpacing.base),
              SegmentedButton<String>(
                segments: const [
                  ButtonSegment(value: 'appreciation', label: Text('Appreciation'), icon: Icon(Icons.thumb_up_alt_outlined)),
                  ButtonSegment(value: 'complaint', label: Text('Complaint'), icon: Icon(Icons.report_problem_outlined)),
                ],
                selected: {_type},
                onSelectionChanged: (value) => setState(() => _type = value.first),
              ),
              const SizedBox(height: AppSpacing.base),
              TextFormField(
                controller: _titleController,
                decoration: const InputDecoration(labelText: 'Title'),
                maxLength: 60,
                validator: (value) => value == null || value.trim().isEmpty ? 'Please enter a title' : null,
              ),
              const SizedBox(height: AppSpacing.small),
              TextFormField(
                controller: _messageController,
                decoration: const InputDecoration(labelText: 'Message', alignLabelWithHint: true),
                maxLines: 5,
                maxLength: 260,
                validator: (value) => value == null || value.trim().isEmpty ? 'Please enter details' : null,
              ),
              const SizedBox(height: AppSpacing.base),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  onPressed: _submitting ? null : _submit,
                  child: _submitting ? const SizedBox(height: 20, width: 20, child: CircularProgressIndicator(strokeWidth: 2, valueColor: AlwaysStoppedAnimation<Color>(Colors.white))) : const Text('Submit report'),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Future<void> _submit() async {
    if (!_formKey.currentState!.validate()) {
      return;
    }
    setState(() => _submitting = true);
    final now = DateTime.now();
    final report = Report(
      id: 'local-${now.millisecondsSinceEpoch}',
      studentId: widget.student.id,
      teacherId: widget.teacherId,
      classId: widget.classId,
      type: _type,
      title: _titleController.text.trim(),
      message: _messageController.text.trim(),
      createdAt: now,
      expiresAt: now.add(const Duration(days: 3)),
    );
    await ReportService.instance.submitReport(report);
    if (!mounted) return;
    setState(() => _submitting = false);
    Navigator.of(context).pop();
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text('Report shared with parents of ${widget.student.name}', maxLines: 2, overflow: TextOverflow.ellipsis),
        behavior: SnackBarBehavior.floating,
      ),
    );
  }
}
