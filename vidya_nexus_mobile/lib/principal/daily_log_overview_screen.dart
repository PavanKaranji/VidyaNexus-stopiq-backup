import 'dart:ui';

import 'package:flutter/material.dart';
import 'package:intl/intl.dart';

import '../models/daily_work_log.dart';
import '../services/daily_work_log_service.dart';
import '../theme/colors.dart';
import '../widgets/glassmorphic_card.dart';

class PrincipalDailyLogOverviewScreen extends StatefulWidget {
  const PrincipalDailyLogOverviewScreen({super.key});

  @override
  State<PrincipalDailyLogOverviewScreen> createState() => _PrincipalDailyLogOverviewScreenState();
}

class _PrincipalDailyLogOverviewScreenState extends State<PrincipalDailyLogOverviewScreen> {
  final DailyWorkLogService _service = DailyWorkLogService.instance;
  
  late DateTime _selectedDate;
  String? _selectedGrade;
  String? _selectedSection;
  String? _selectedSubject;
  
  List<DailyWorkLog> _logs = [];
  List<String> _availableGrades = [];
  List<String> _availableSections = [];
  List<String> _availableSubjects = [];

  @override
  void initState() {
    super.initState();
    _selectedDate = DateTime.now();
    _service.initialize();
    _loadFilters();
    _loadLogs();
  }

  void _loadFilters() {
    _availableGrades = _service.getAvailableGrades();
    _availableSections = _service.getAvailableSections();
    _availableSubjects = _service.getAvailableSubjects();
  }

  void _loadLogs() {
    final dateStr = DateFormat('yyyy-MM-dd').format(_selectedDate);
    _logs = _service.getLogsForDate(
      dateStr,
      grade: _selectedGrade,
      section: _selectedSection,
      subject: _selectedSubject,
    );
    setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SafeArea(
        child: Column(
          children: [
            _buildFilterBar(theme),
            Expanded(
              child: _logs.isEmpty
                  ? _buildEmptyState(theme)
                  : _buildLogsList(theme),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildFilterBar(ThemeData theme) {
    return Container(
      margin: const EdgeInsets.all(20),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(22),
        child: BackdropFilter(
          filter: ImageFilter.blur(sigmaX: 22, sigmaY: 22),
          child: Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              gradient: LinearGradient(
                colors: [
                  Colors.white.withOpacity(0.45),
                  Colors.white.withOpacity(0.25),
                ],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              borderRadius: BorderRadius.circular(22),
              border: Border.all(
                color: Colors.black.withOpacity(0.10),
                width: 1.2,
              ),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withOpacity(0.10),
                  blurRadius: 28,
                  offset: const Offset(0, 12),
                ),
              ],
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'Daily Work Log Overview',
                  style: theme.textTheme.titleLarge?.copyWith(
                    fontWeight: FontWeight.w700,
                    color: AppColors.text,
                  ),
                ),
                const SizedBox(height: 16),
                
                // Date picker row
                Row(
                  children: [
                    Expanded(
                      child: InkWell(
                        onTap: _pickDate,
                        borderRadius: BorderRadius.circular(14),
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                          decoration: BoxDecoration(
                            color: AppColors.surface,
                            borderRadius: BorderRadius.circular(14),
                            border: Border.all(color: AppColors.border),
                          ),
                          child: Row(
                            children: [
                              const Icon(Icons.calendar_today, size: 20, color: AppColors.primary),
                              const SizedBox(width: 12),
                              Text(
                                DateFormat('dd MMM yyyy').format(_selectedDate),
                                style: theme.textTheme.bodyLarge?.copyWith(
                                  color: AppColors.text,
                                  fontWeight: FontWeight.w500,
                                ),
                              ),
                              const Spacer(),
                              Icon(Icons.arrow_drop_down, color: AppColors.mutedText),
                            ],
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                
                // Filter dropdowns row
                Row(
                  children: [
                    Expanded(
                      child: _buildFilterDropdown(
                        value: _selectedGrade,
                        hint: 'Grade',
                        items: _availableGrades,
                        onChanged: (value) {
                          setState(() => _selectedGrade = value);
                          _loadLogs();
                        },
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: _buildFilterDropdown(
                        value: _selectedSection,
                        hint: 'Section',
                        items: _availableSections,
                        onChanged: (value) {
                          setState(() => _selectedSection = value);
                          _loadLogs();
                        },
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: _buildFilterDropdown(
                        value: _selectedSubject,
                        hint: 'Subject',
                        items: _availableSubjects,
                        onChanged: (value) {
                          setState(() => _selectedSubject = value);
                          _loadLogs();
                        },
                      ),
                    ),
                  ],
                ),
                
                if (_selectedGrade != null || _selectedSection != null || _selectedSubject != null) ...[
                  const SizedBox(height: 12),
                  TextButton.icon(
                    onPressed: () {
                      setState(() {
                        _selectedGrade = null;
                        _selectedSection = null;
                        _selectedSubject = null;
                      });
                      _loadLogs();
                    },
                    icon: const Icon(Icons.clear, size: 18),
                    label: const Text('Clear Filters'),
                    style: TextButton.styleFrom(
                      foregroundColor: AppColors.primary,
                    ),
                  ),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildFilterDropdown({
    required String? value,
    required String hint,
    required List<String> items,
    required void Function(String?) onChanged,
  }) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12),
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppColors.border),
      ),
      child: DropdownButtonHideUnderline(
        child: DropdownButton<String>(
          value: value,
          hint: Text(hint, style: TextStyle(color: AppColors.mutedText)),
          isExpanded: true,
          icon: Icon(Icons.arrow_drop_down, color: AppColors.mutedText),
          items: [
            DropdownMenuItem<String>(
              value: null,
              child: Text('All $hint', style: TextStyle(color: AppColors.mutedText)),
            ),
            ...items.map((item) => DropdownMenuItem<String>(
              value: item,
              child: Text(item, style: TextStyle(color: AppColors.text)),
            )),
          ],
          onChanged: onChanged,
        ),
      ),
    );
  }

  Widget _buildEmptyState(ThemeData theme) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(
            Icons.assignment_outlined,
            size: 64,
            color: AppColors.mutedText,
          ),
          const SizedBox(height: 16),
          Text(
            'No logs found',
            style: theme.textTheme.titleMedium?.copyWith(
              color: AppColors.mutedText,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            'Try adjusting your filters or select a different date',
            style: theme.textTheme.bodyMedium?.copyWith(
              color: AppColors.subtleText,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildLogsList(ThemeData theme) {
    // Group logs by grade and section
    final grouped = <String, List<DailyWorkLog>>{};
    for (final log in _logs) {
      final key = 'Grade ${log.grade} – Section ${log.section}';
      grouped.putIfAbsent(key, () => []).add(log);
    }

    return ListView.builder(
      padding: const EdgeInsets.symmetric(horizontal: 20),
      itemCount: grouped.length,
      itemBuilder: (context, index) {
        final entry = grouped.entries.elementAt(index);
        return _buildClassSection(theme, entry.key, entry.value);
      },
    );
  }

  Widget _buildClassSection(ThemeData theme, String title, List<DailyWorkLog> logs) {
    final dateStr = DateFormat('dd MMM yyyy').format(_selectedDate);
    
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Class header
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
          decoration: BoxDecoration(
            gradient: LinearGradient(
              colors: [
                AppColors.neonPurple.withOpacity(0.1),
                AppColors.neonPink.withOpacity(0.05),
              ],
              begin: Alignment.centerLeft,
              end: Alignment.centerRight,
            ),
            borderRadius: BorderRadius.circular(12),
          ),
          child: Row(
            children: [
              Text(
                title,
                style: theme.textTheme.titleMedium?.copyWith(
                  fontWeight: FontWeight.w700,
                  color: AppColors.text,
                ),
              ),
              const Spacer(),
              Text(
                dateStr,
                style: theme.textTheme.bodySmall?.copyWith(
                  color: AppColors.mutedText,
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),
        
        // Period cards
        ...logs.map((log) => Padding(
          padding: const EdgeInsets.only(bottom: 12),
          child: _LogCard(log: log),
        )),
        
        const SizedBox(height: 16),
      ],
    );
  }

  Future<void> _pickDate() async {
    final picked = await showDatePicker(
      context: context,
      initialDate: _selectedDate,
      firstDate: DateTime.now().subtract(const Duration(days: 365)),
      lastDate: DateTime.now(),
      builder: (context, child) {
        return Theme(
          data: Theme.of(context).copyWith(
            colorScheme: ColorScheme.light(
              primary: AppColors.neonPurple,
              onPrimary: Colors.white,
              surface: AppColors.surface,
              onSurface: AppColors.text,
            ),
          ),
          child: child!,
        );
      },
    );
    
    if (picked != null) {
      setState(() => _selectedDate = picked);
      _loadLogs();
    }
  }
}

class _LogCard extends StatelessWidget {
  const _LogCard({required this.log});

  final DailyWorkLog log;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);

    return GlassmorphicCard(
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Header row
          Row(
            children: [
              // Period badge
              Container(
                width: 40,
                height: 40,
                decoration: BoxDecoration(
                  gradient: const LinearGradient(
                    colors: [AppColors.neonPurple, AppColors.neonPink],
                    begin: Alignment.topLeft,
                    end: Alignment.bottomRight,
                  ),
                  shape: BoxShape.circle,
                ),
                alignment: Alignment.center,
                child: Text(
                  '${log.period}',
                  style: const TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.w800,
                    fontSize: 16,
                  ),
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      log.subject,
                      style: theme.textTheme.titleSmall?.copyWith(
                        fontWeight: FontWeight.w700,
                        color: AppColors.text,
                      ),
                    ),
                    Row(
                      children: [
                        Text(
                          log.teacherName,
                          style: theme.textTheme.bodySmall?.copyWith(
                            color: AppColors.mutedText,
                          ),
                        ),
                        if (log.isSubstitution) ...[
                          const SizedBox(width: 8),
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                            decoration: BoxDecoration(
                              color: AppColors.neonOrange.withOpacity(0.12),
                              borderRadius: BorderRadius.circular(8),
                            ),
                            child: Text(
                              'Substitute',
                              style: theme.textTheme.labelSmall?.copyWith(
                                color: AppColors.neonOrange,
                                fontWeight: FontWeight.w600,
                              ),
                            ),
                          ),
                        ],
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          const Divider(height: 1),
          const SizedBox(height: 12),
          
          // Work done
          Text(
            'Work Done',
            style: theme.textTheme.labelMedium?.copyWith(
              color: AppColors.mutedText,
              fontWeight: FontWeight.w600,
            ),
          ),
          const SizedBox(height: 4),
          Text(
            log.workDone,
            style: theme.textTheme.bodyMedium?.copyWith(
              color: AppColors.text,
            ),
          ),
          
          // Homework (if present)
          if (log.homeWork != null && log.homeWork!.isNotEmpty) ...[
            const SizedBox(height: 12),
            Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: AppColors.neonPink.withOpacity(0.08),
                borderRadius: BorderRadius.circular(12),
                border: Border.all(
                  color: AppColors.neonPink.withOpacity(0.2),
                ),
              ),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Icon(
                    Icons.home_work_outlined,
                    size: 20,
                    color: AppColors.neonPink,
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Homework',
                          style: theme.textTheme.labelSmall?.copyWith(
                            color: AppColors.neonPink,
                            fontWeight: FontWeight.w600,
                          ),
                        ),
                        const SizedBox(height: 2),
                        Text(
                          log.homeWork!,
                          style: theme.textTheme.bodyMedium?.copyWith(
                            color: AppColors.text,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ],
        ],
      ),
    );
  }
}
