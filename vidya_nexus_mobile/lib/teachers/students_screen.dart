import 'package:flutter/material.dart';

import '../theme/colors.dart';
import 'widgets/teacher_card.dart';

class TeacherStudentsScreen extends StatefulWidget {
  const TeacherStudentsScreen({super.key});

  @override
  State<TeacherStudentsScreen> createState() => _TeacherStudentsScreenState();
}

class _TeacherStudentsScreenState extends State<TeacherStudentsScreen> {
  final List<String> _grades = ['Grade 5', 'Grade 6', 'Grade 7'];
  final List<String> _sections = ['Section A', 'Section B'];
  final TextEditingController _searchController = TextEditingController();

  String _selectedGrade = 'Grade 5';
  String _selectedSection = 'Section A';

  final List<_StudentCardData> _students = const [
    _StudentCardData('Alice Johnson', 'Grade 5', 'Section A'),
    _StudentCardData('Bob Martinez', 'Grade 5', 'Section A'),
    _StudentCardData('Charlie Wu', 'Grade 5', 'Section A'),
    _StudentCardData('Disha Kapoor', 'Grade 6', 'Section B'),
  ];

  @override
  Widget build(BuildContext context) {
    final filtered = _students.where((student) {
      final matchesGrade = student.grade == _selectedGrade;
      final matchesSection = student.section == _selectedSection;
      final query = _searchController.text.trim().toLowerCase();
      final matchesQuery = query.isEmpty || student.name.toLowerCase().contains(query);
      return matchesGrade && matchesSection && matchesQuery;
    }).toList();

    return Scaffold(
      backgroundColor: AppColors.background,
      body: SafeArea(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 22),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    'Students',
                    style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                          color: AppColors.text,
                          fontWeight: FontWeight.w700,
                        ),
                  ),
                  const SizedBox(height: 16),
                  Wrap(
                    spacing: 12,
                    runSpacing: 12,
                    children: [
                      for (final grade in _grades)
                        _SelectablePill(
                          label: grade,
                          selected: _selectedGrade == grade,
                          onTap: () => setState(() => _selectedGrade = grade),
                        ),
                      for (final section in _sections)
                        _SelectablePill(
                          label: section,
                          selected: _selectedSection == section,
                          onTap: () => setState(() => _selectedSection = section),
                        ),
                    ],
                  ),
                  const SizedBox(height: 18),
                  TextField(
                    controller: _searchController,
                    onChanged: (_) => setState(() {}),
                    decoration: InputDecoration(
                      hintText: 'Search students',
                      suffixIcon: IconButton(
                        icon: const Icon(Icons.filter_list_rounded),
                        onPressed: () {},
                      ),
                    ),
                  ),
                ],
              ),
            ),
            Expanded(
              child: ListView.separated(
                padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 8),
                itemBuilder: (context, index) {
                  final student = filtered[index];
                  return TeacherCard(
                    padding: const EdgeInsets.all(18),
                    child: Row(
                      children: [
                        CircleAvatar(
                          radius: 26,
                          backgroundColor: AppColors.primary.withOpacity(0.12),
                          child: Text(
                            student.initials,
                            style: const TextStyle(
                              color: AppColors.primary,
                              fontWeight: FontWeight.w700,
                              fontSize: 20,
                            ),
                          ),
                        ),
                        const SizedBox(width: 16),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                student.name,
                                style: Theme.of(context).textTheme.titleMedium?.copyWith(
                                      color: AppColors.text,
                                      fontWeight: FontWeight.w700,
                                    ),
                              ),
                              const SizedBox(height: 4),
                              Text(
                                '${student.grade} · ${student.section}',
                                style: Theme.of(context).textTheme.bodySmall?.copyWith(
                                      color: AppColors.mutedText,
                                      fontWeight: FontWeight.w500,
                                    ),
                              ),
                            ],
                          ),
                        ),
                        IconButton(
                          icon: const Icon(Icons.message_rounded),
                          color: AppColors.secondary,
                          onPressed: () {},
                          tooltip: 'Quick parent message',
                        ),
                        const SizedBox(width: 8),
                        Container(
                          decoration: BoxDecoration(
                            color: AppColors.primary.withOpacity(0.1),
                            borderRadius: BorderRadius.circular(16),
                          ),
                          child: IconButton(
                            icon: const Icon(Icons.chevron_right_rounded),
                            color: AppColors.primary,
                            onPressed: () {},
                          ),
                        ),
                      ],
                    ),
                  );
                },
                separatorBuilder: (_, __) => const SizedBox(height: 14),
                itemCount: filtered.length,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _SelectablePill extends StatelessWidget {
  final String label;
  final bool selected;
  final VoidCallback onTap;

  const _SelectablePill({
    required this.label,
    required this.selected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 10),
        decoration: BoxDecoration(
          color: selected ? AppColors.primary : Colors.white,
          borderRadius: BorderRadius.circular(24),
          boxShadow: const [
            BoxShadow(
              color: Color(0x140B1A3C),
              blurRadius: 10,
              offset: Offset(0, 4),
            ),
          ],
        ),
        child: Text(
          label,
          style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                color: selected ? Colors.white : AppColors.mutedText,
                fontWeight: FontWeight.w600,
              ),
        ),
      ),
    );
  }
}

class _StudentCardData {
  final String name;
  final String grade;
  final String section;

  const _StudentCardData(this.name, this.grade, this.section);

  String get initials {
    final parts = name.split(' ');
    if (parts.length == 1) return name.substring(0, 1).toUpperCase();
    return (parts.first.substring(0, 1) + parts.last.substring(0, 1)).toUpperCase();
  }
}
