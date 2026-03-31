import 'dart:ui';

import 'package:flutter/material.dart';
import 'package:intl/intl.dart';

import '../theme/colors.dart';
import '../widgets/glassmorphic_card.dart';
import '../widgets/neomorphic_button.dart';

enum AttendanceStatus { present, absent }

class TeacherAttendanceScreen extends StatefulWidget {
  const TeacherAttendanceScreen({super.key});

  @override
  State<TeacherAttendanceScreen> createState() =>
      _TeacherAttendanceScreenState();
}

class _TeacherAttendanceScreenState extends State<TeacherAttendanceScreen> {
  final List<String> _grades = ['Grade 5', 'Grade 6', 'Grade 7'];
  final List<String> _sections = ['Section A', 'Section B'];
  final List<String> _students = ['Alice Johnson', 'Bob Martinez', 'Charlie Wu'];

  DateTime _selectedDate = DateTime.now();
  String _selectedGrade = 'Grade 5';
  String _selectedSection = 'Section A';
  final Map<String, AttendanceStatus> _statuses = {};

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isDark = theme.brightness == Brightness.dark;
    final summary = _summary();
    
    return Scaffold(
      backgroundColor: isDark ? AppColors.backgroundDark : AppColors.background,
      floatingActionButton: _buildFAB(),
      body: Container(
        decoration: BoxDecoration(
          gradient: LinearGradient(
            colors: isDark
                ? [AppColors.backgroundDark, AppColors.backgroundDarkAlt]
                : [AppColors.background, AppColors.backgroundAlt],
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
          ),
        ),
        child: SafeArea(
          child: Column(
            children: [
              _buildHeader(theme, isDark),
              Expanded(
                child: ListView.separated(
                  padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
                  itemCount: _students.length,
                  separatorBuilder: (_, __) => const SizedBox(height: 14),
                  itemBuilder: (context, index) => _buildStudentCard(
                    context,
                    _students[index],
                    isDark,
                  ),
                ),
              ),
              _buildSummaryBar(summary, isDark),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildFAB() {
    return Container(
      decoration: BoxDecoration(
        gradient: AppColors.neonGradient,
        borderRadius: BorderRadius.circular(16),
        boxShadow: [
          BoxShadow(
            color: AppColors.neonPink.withOpacity(0.4),
            blurRadius: 16,
            offset: const Offset(0, 6),
          ),
        ],
      ),
      child: FloatingActionButton.extended(
        onPressed: () {},
        backgroundColor: Colors.transparent,
        elevation: 0,
        icon: const Icon(Icons.save_rounded, color: Colors.white),
        label: const Text('Save & Finish', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w600)),
      ),
    );
  }

  Widget _buildHeader(ThemeData theme, bool isDark) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 18),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Attendance',
            style: theme.textTheme.headlineSmall?.copyWith(
              color: isDark ? AppColors.textDark : AppColors.text,
              fontWeight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: 16),
          // Date picker with glassmorphic style
          _buildDatePicker(context, isDark),
          const SizedBox(height: 16),
          // Grade and Section dropdowns side by side
          Row(
            children: [
              Expanded(child: _buildGlassDropdown(
                context,
                label: 'Grade',
                value: _selectedGrade,
                items: _grades,
                onChanged: (value) => setState(() => _selectedGrade = value!),
                isDark: isDark,
              )),
              const SizedBox(width: 12),
              Expanded(child: _buildGlassDropdown(
                context,
                label: 'Section',
                value: _selectedSection,
                items: _sections,
                onChanged: (value) => setState(() => _selectedSection = value!),
                isDark: isDark,
              )),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildDatePicker(BuildContext context, bool isDark) {
    final theme = Theme.of(context);
    
    return GestureDetector(
      onTap: () async {
        final picked = await showDatePicker(
          context: context,
          initialDate: _selectedDate,
          firstDate: DateTime(2024),
          lastDate: DateTime.now().add(const Duration(days: 30)),
          builder: (context, child) {
            return Theme(
              data: theme.copyWith(
                colorScheme: theme.colorScheme.copyWith(
                  primary: AppColors.neonPurple,
                  onPrimary: Colors.white,
                ),
              ),
              child: child!,
            );
          },
        );
        if (picked != null) {
          setState(() => _selectedDate = picked);
        }
      },
      child: GlassmorphicDropdown(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        child: Row(
          children: [
            ShaderMask(
              shaderCallback: (bounds) => AppColors.neonGradient.createShader(bounds),
              child: const Icon(Icons.calendar_today_rounded, color: Colors.white, size: 22),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Date',
                    style: theme.textTheme.bodySmall?.copyWith(
                      color: isDark ? AppColors.mutedTextDark : AppColors.mutedText,
                    ),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    DateFormat('EEEE, MMMM d, yyyy').format(_selectedDate),
                    style: theme.textTheme.titleMedium?.copyWith(
                      color: isDark ? AppColors.textDark : AppColors.text,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ],
              ),
            ),
            Icon(
              Icons.keyboard_arrow_down_rounded,
              color: isDark ? AppColors.mutedTextDark : AppColors.mutedText,
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildGlassDropdown(
    BuildContext context, {
    required String label,
    required String value,
    required List<String> items,
    required ValueChanged<String?> onChanged,
    required bool isDark,
  }) {
    return GlassmorphicDropdown(
      child: DropdownButtonFormField<String>(
        value: value,
        decoration: InputDecoration(
          labelText: label,
          border: InputBorder.none,
          contentPadding: EdgeInsets.zero,
          labelStyle: TextStyle(
            color: isDark ? AppColors.mutedTextDark : AppColors.mutedText,
          ),
        ),
        dropdownColor: isDark ? AppColors.surfaceDark : AppColors.surface,
        style: TextStyle(
          color: isDark ? AppColors.textDark : AppColors.text,
          fontWeight: FontWeight.w500,
        ),
        items: items.map((item) => DropdownMenuItem(value: item, child: Text(item))).toList(),
        onChanged: onChanged,
      ),
    );
  }

  Widget _buildStudentCard(BuildContext context, String name, bool isDark) {
    final theme = Theme.of(context);
    final status = _statuses[name] ?? AttendanceStatus.present;
    
    return GlassmorphicCard(
      padding: const EdgeInsets.all(16),
      child: Row(
        children: [
          // Avatar with gradient border
          Container(
            padding: const EdgeInsets.all(2),
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              gradient: AppColors.primaryGradient,
            ),
            child: CircleAvatar(
              radius: 22,
              backgroundColor: isDark ? AppColors.surfaceDark : AppColors.surface,
              child: Text(
                name.substring(0, 1),
                style: TextStyle(
                  color: AppColors.neonPurple,
                  fontWeight: FontWeight.w700,
                  fontSize: 18,
                ),
              ),
            ),
          ),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  name,
                  style: theme.textTheme.titleMedium?.copyWith(
                    color: isDark ? AppColors.textDark : AppColors.text,
                    fontWeight: FontWeight.w700,
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  '$_selectedGrade · $_selectedSection',
                  style: theme.textTheme.bodySmall?.copyWith(
                    color: isDark ? AppColors.subtleTextDark : AppColors.subtleText,
                  ),
                ),
              ],
            ),
          ),
          AttendanceStatusButton(
            label: 'Present',
            isSelected: status == AttendanceStatus.present,
            selectedColor: AppColors.success,
            onTap: () => _updateStatus(name, AttendanceStatus.present),
          ),
          const SizedBox(width: 8),
          AttendanceStatusButton(
            label: 'Absent',
            isSelected: status == AttendanceStatus.absent,
            selectedColor: AppColors.error,
            onTap: () => _updateStatus(name, AttendanceStatus.absent),
          ),
        ],
      ),
    );
  }

  Widget _buildSummaryBar(_AttendanceSummary summary, bool isDark) {
    return ClipRRect(
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: 22, sigmaY: 22),
        child: Container(
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
          decoration: BoxDecoration(
            color: isDark
                ? Colors.white.withOpacity(0.08)
                : Colors.white.withOpacity(0.45),
            border: Border(
              top: BorderSide(
                color: isDark
                    ? Colors.white.withOpacity(0.12)
                    : Colors.black.withOpacity(0.06),
                width: 1,
              ),
            ),
          ),
          child: SafeArea(
            top: false,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceAround,
              children: [
                _SummaryChip(
                  label: 'Total',
                  value: summary.total.toString(),
                  color: AppColors.neonPurple,
                  isDark: isDark,
                ),
                _SummaryChip(
                  label: 'Present',
                  value: summary.present.toString(),
                  color: AppColors.success,
                  isDark: isDark,
                ),
                _SummaryChip(
                  label: 'Absent',
                  value: summary.absent.toString(),
                  color: AppColors.error,
                  isDark: isDark,
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  _AttendanceSummary _summary() {
    final statuses = _students
        .map((name) => _statuses[name] ?? AttendanceStatus.present)
        .toList();
    final present =
        statuses.where((status) => status == AttendanceStatus.present).length;
    final absent =
        statuses.where((status) => status == AttendanceStatus.absent).length;
    return _AttendanceSummary(
      total: statuses.length,
      present: present,
      absent: absent,
    );
  }

  void _updateStatus(String name, AttendanceStatus status) {
    setState(() => _statuses[name] = status);
  }
}

class _AttendanceSummary {
  final int total;
  final int present;
  final int absent;

  const _AttendanceSummary({
    required this.total,
    required this.present,
    required this.absent,
  });
}

class _SummaryChip extends StatelessWidget {
  final String label;
  final String value;
  final Color color;
  final bool isDark;

  const _SummaryChip({
    required this.label,
    required this.value,
    required this.color,
    required this.isDark,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Text(
          value,
          style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                color: color,
                fontWeight: FontWeight.w800,
              ),
        ),
        const SizedBox(height: 4),
        Text(
          label,
          style: Theme.of(context).textTheme.bodySmall?.copyWith(
                color: isDark ? AppColors.mutedTextDark : AppColors.mutedText,
                fontWeight: FontWeight.w600,
              ),
        ),
      ],
    );
  }
}
