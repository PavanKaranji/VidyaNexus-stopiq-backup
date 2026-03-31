import 'package:flutter/material.dart';

import '../theme/colors.dart';
import 'widgets/teacher_card.dart';

class TeacherMemosScreen extends StatefulWidget {
  const TeacherMemosScreen({super.key});

  @override
  State<TeacherMemosScreen> createState() => _TeacherMemosScreenState();
}

class _TeacherMemosScreenState extends State<TeacherMemosScreen> {
  final TextEditingController _titleController = TextEditingController();
  final TextEditingController _bodyController = TextEditingController();
  AudienceSelection _selection = const AudienceSelection.all();
  bool _sending = false;

  final List<_MemoHistory> _history = const [
    _MemoHistory(
      title: 'Science Lab Update',
      audience: 'Grade 5 · Section A',
      sentOn: 'Today • 08:30 AM',
      status: 'Delivered to 28 students',
    ),
    _MemoHistory(
      title: 'PTM Reminder',
      audience: 'All Students',
      sentOn: 'Yesterday • 05:15 PM',
      status: 'Sent to 420 recipients',
    ),
  ];

  @override
  Widget build(BuildContext context) {
    return DefaultTabController(
      length: 2,
      child: Scaffold(
        backgroundColor: AppColors.background,
        body: SafeArea(
          child: Column(
            children: [
              Padding(
                padding:
                    const EdgeInsets.symmetric(horizontal: 20, vertical: 22),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Memos',
                      style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                            color: AppColors.text,
                            fontWeight: FontWeight.w700,
                          ),
                    ),
                    const SizedBox(height: 16),
                    Container(
                      decoration: BoxDecoration(
                        color: AppColors.surface,
                        borderRadius: BorderRadius.circular(18),
                        boxShadow: const [
                          BoxShadow(
                            color: Color(0x140B1A3C),
                            blurRadius: 12,
                            offset: Offset(0, 6),
                          ),
                        ],
                      ),
                      child: const TabBar(
                        labelColor: Colors.white,
                        unselectedLabelColor: AppColors.mutedText,
                        indicator: BoxDecoration(
                          color: AppColors.primary,
                          borderRadius: BorderRadius.all(Radius.circular(16)),
                        ),
                        padding: EdgeInsets.all(6),
                        labelStyle: TextStyle(fontWeight: FontWeight.w700),
                        tabs: [
                          Tab(text: 'Compose Memo'),
                          Tab(text: 'Sent History'),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
              Expanded(
                child: TabBarView(
                  children: [
                    _ComposeMemoView(
                      titleController: _titleController,
                      bodyController: _bodyController,
                      selection: _selection,
                      sending: _sending,
                      onSelectAudience: () async {
                        final selection = await _showAudienceSelector(context);
                        if (selection != null) {
                          setState(() => _selection = selection);
                        }
                      },
                      onSend: _sendMemo,
                    ),
                    _SentHistoryView(history: _history),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Future<void> _sendMemo() async {
    if (_titleController.text.isEmpty || _bodyController.text.isEmpty) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Please complete the memo before sending.')),
      );
      return;
    }

    setState(() => _sending = true);
    await Future.delayed(const Duration(seconds: 2));
    if (!mounted) return;
    setState(() {
      _sending = false;
      _titleController.clear();
      _bodyController.clear();
      _selection = const AudienceSelection.all();
    });

    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Memo sent successfully.')),
    );
  }

  Future<AudienceSelection?> _showAudienceSelector(BuildContext context) async {
    final grades = ['Grade 5', 'Grade 6', 'Grade 7'];
    final sections = ['Section A', 'Section B', 'Section C'];
    final students = ['Alice Johnson', 'Bob Martinez', 'Charlie Wu'];

    return showModalBottomSheet<AudienceSelection>(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (context) {
        AudienceSelection temp = _selection;
        return DraggableScrollableSheet(
          expand: false,
          initialChildSize: 0.6,
          maxChildSize: 0.9,
          builder: (context, controller) {
            return Container(
              decoration: const BoxDecoration(
                color: AppColors.surface,
                borderRadius: BorderRadius.vertical(top: Radius.circular(28)),
              ),
              padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 18),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Center(
                    child: Container(
                      width: 40,
                      height: 4,
                      decoration: BoxDecoration(
                        color: AppColors.mutedText.withOpacity(0.2),
                        borderRadius: BorderRadius.circular(4),
                      ),
                    ),
                  ),
                  const SizedBox(height: 18),
                  Text(
                    'Select Audience',
                    style: Theme.of(context).textTheme.titleLarge?.copyWith(
                          color: AppColors.text,
                          fontWeight: FontWeight.w700,
                        ),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    'Choose who should receive this memo.',
                    style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                          color: AppColors.mutedText,
                        ),
                  ),
                  const SizedBox(height: 18),
                  Expanded(
                    child: ListView(
                      controller: controller,
                      children: [
                        _AudienceOptionTile(
                          title: 'All Students',
                          subtitle: 'Send to every student on your roster.',
                          selected: temp.type == AudienceType.all,
                          onTap: () => temp = const AudienceSelection.all(),
                        ),
                        _AudienceOptionTile(
                          title: 'Specific Grade',
                          subtitle: 'Target one of your grades.',
                          selected: temp.type == AudienceType.grade,
                          onTap: () => temp = AudienceSelection.grade(grades.first),
                        ),
                        if (temp.type == AudienceType.grade)
                          Wrap(
                            spacing: 12,
                            runSpacing: 12,
                            children: [
                              for (final grade in grades)
                                _AudienceChip(
                                  label: grade,
                                  selected: temp.detail == grade,
                                  onTap: () => temp = AudienceSelection.grade(grade),
                                ),
                            ],
                          ),
                        const SizedBox(height: 12),
                        _AudienceOptionTile(
                          title: 'Specific Section',
                          subtitle: 'Deliver to a particular section.',
                          selected: temp.type == AudienceType.section,
                          onTap: () => temp = AudienceSelection.section(sections.first),
                        ),
                        if (temp.type == AudienceType.section)
                          Wrap(
                            spacing: 12,
                            runSpacing: 12,
                            children: [
                              for (final section in sections)
                                _AudienceChip(
                                  label: section,
                                  selected: temp.detail == section,
                                  onTap: () => temp = AudienceSelection.section(section),
                                ),
                            ],
                          ),
                        const SizedBox(height: 12),
                        _AudienceOptionTile(
                          title: 'Individual Students',
                          subtitle: 'Select specific students who should receive this memo.',
                          selected: temp.type == AudienceType.individuals,
                          onTap: () => temp = AudienceSelection.individuals([students.first]),
                        ),
                        if (temp.type == AudienceType.individuals)
                          Wrap(
                            spacing: 12,
                            runSpacing: 12,
                            children: [
                              for (final student in students)
                                _AudienceChip(
                                  label: student,
                                  selected: temp.individuals?.contains(student) ?? false,
                                  onTap: () {
                                    final list = [...?temp.individuals];
                                    if (list.contains(student)) {
                                      list.remove(student);
                                    } else {
                                      list.add(student);
                                    }
                                    temp = AudienceSelection.individuals(list);
                                  },
                                ),
                            ],
                          ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 12),
                  SizedBox(
                    width: double.infinity,
                    child: ElevatedButton(
                      onPressed: () => Navigator.pop(context, temp),
                      style: ElevatedButton.styleFrom(
                        backgroundColor: AppColors.secondary,
                        foregroundColor: AppColors.text,
                        padding: const EdgeInsets.symmetric(vertical: 16),
                        shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(16),
                        ),
                      ),
                      child: const Text('Confirm Audience'),
                    ),
                  ),
                ],
              ),
            );
          },
        );
      },
    );
  }
}

class _ComposeMemoView extends StatelessWidget {
  final TextEditingController titleController;
  final TextEditingController bodyController;
  final AudienceSelection selection;
  final VoidCallback onSelectAudience;
  final Future<void> Function() onSend;
  final bool sending;

  const _ComposeMemoView({
    required this.titleController,
    required this.bodyController,
    required this.selection,
    required this.onSelectAudience,
    required this.onSend,
    required this.sending,
  });

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          TeacherCard(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                TextField(
                  controller: titleController,
                  decoration: const InputDecoration(
                    labelText: 'Memo Title',
                    hintText: 'Enter a clear subject',
                  ),
                ),
                const SizedBox(height: 16),
                TextField(
                  controller: bodyController,
                  decoration: const InputDecoration(
                    labelText: 'Description / Body',
                    hintText: 'Share important information with your students',
                  ),
                  maxLines: 6,
                ),
                const SizedBox(height: 16),
                Text(
                  'Audience',
                  style: Theme.of(context).textTheme.titleMedium?.copyWith(
                        color: AppColors.text,
                        fontWeight: FontWeight.w700,
                      ),
                ),
                const SizedBox(height: 12),
                ListTile(
                  contentPadding: EdgeInsets.zero,
                  tileColor: AppColors.secondary.withOpacity(0.08),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(16),
                  ),
                  title: Text(
                    selection.label,
                    style: Theme.of(context).textTheme.titleMedium?.copyWith(
                          color: AppColors.text,
                          fontWeight: FontWeight.w700,
                        ),
                  ),
                  subtitle: Text(
                    selection.description,
                    style: Theme.of(context).textTheme.bodySmall?.copyWith(
                          color: AppColors.mutedText,
                        ),
                  ),
                  trailing: const Icon(Icons.keyboard_arrow_down_rounded),
                  onTap: onSelectAudience,
                ),
                const SizedBox(height: 16),
                Row(
                  children: [
                    _AttachmentButton(
                      icon: Icons.camera_alt_rounded,
                      label: 'Images',
                      onTap: () {},
                    ),
                    const SizedBox(width: 12),
                    _AttachmentButton(
                      icon: Icons.attach_file_rounded,
                      label: 'Documents',
                      onTap: () {},
                    ),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(height: 24),
          SizedBox(
            width: double.infinity,
            child: ElevatedButton(
              onPressed: sending ? null : onSend,
              style: ElevatedButton.styleFrom(
                backgroundColor: AppColors.secondary,
                foregroundColor: AppColors.text,
                padding: const EdgeInsets.symmetric(vertical: 18),
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(18),
                ),
                elevation: 0,
              ),
              child: sending
                  ? const SizedBox(
                      width: 22,
                      height: 22,
                      child: CircularProgressIndicator(strokeWidth: 3),
                    )
                  : const Text(
                      'Send Memo',
                      style: TextStyle(fontWeight: FontWeight.w700),
                    ),
            ),
          ),
        ],
      ),
    );
  }
}

class _SentHistoryView extends StatelessWidget {
  final List<_MemoHistory> history;

  const _SentHistoryView({required this.history});

  @override
  Widget build(BuildContext context) {
    return ListView.separated(
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
      itemBuilder: (context, index) {
        final memo = history[index];
        return TeacherCard(
          padding: const EdgeInsets.all(18),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Expanded(
                    child: Text(
                      memo.title,
                      style: Theme.of(context).textTheme.titleMedium?.copyWith(
                            color: AppColors.text,
                            fontWeight: FontWeight.w700,
                          ),
                    ),
                  ),
                  Container(
                    padding:
                        const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                    decoration: BoxDecoration(
                      color: AppColors.primary.withOpacity(0.12),
                      borderRadius: BorderRadius.circular(16),
                    ),
                    child: Text(
                      memo.audience,
                      style: const TextStyle(
                        color: AppColors.primary,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 10),
              Row(
                children: [
                  const Icon(Icons.access_time_rounded, size: 18, color: AppColors.mutedText),
                  const SizedBox(width: 6),
                  Text(
                    memo.sentOn,
                    style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                          color: AppColors.mutedText,
                        ),
                  ),
                ],
              ),
              const SizedBox(height: 10),
              Text(
                memo.status,
                style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                      color: AppColors.text,
                    ),
              ),
              const SizedBox(height: 12),
              Align(
                alignment: Alignment.centerRight,
                child: TextButton.icon(
                  onPressed: () {},
                  icon: const Icon(Icons.remove_red_eye_rounded),
                  label: const Text('View Memo'),
                ),
              ),
            ],
          ),
        );
      },
      separatorBuilder: (_, __) => const SizedBox(height: 14),
      itemCount: history.length,
    );
  }
}

class _AttachmentButton extends StatelessWidget {
  final IconData icon;
  final String label;
  final VoidCallback onTap;

  const _AttachmentButton({
    required this.icon,
    required this.label,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: GestureDetector(
        onTap: onTap,
        child: Container(
          padding: const EdgeInsets.symmetric(vertical: 14),
          decoration: BoxDecoration(
            color: AppColors.surface,
            borderRadius: BorderRadius.circular(16),
            boxShadow: const [
              BoxShadow(
                color: Color(0x0F0B1A3C),
                blurRadius: 10,
                offset: Offset(0, 6),
              ),
            ],
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(icon, color: AppColors.secondary),
              const SizedBox(height: 6),
              Text(
                label,
                style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                      color: AppColors.mutedText,
                      fontWeight: FontWeight.w600,
                    ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class AudienceSelection {
  final AudienceType type;
  final String? detail;
  final List<String>? individuals;

  const AudienceSelection._(this.type, {this.detail, this.individuals});

  const AudienceSelection.all() : this._(AudienceType.all);
  const AudienceSelection.grade(String grade)
      : this._(AudienceType.grade, detail: grade);
  const AudienceSelection.section(String section)
      : this._(AudienceType.section, detail: section);
  const AudienceSelection.individuals(List<String> students)
      : this._(AudienceType.individuals, individuals: students);

  String get label {
    switch (type) {
      case AudienceType.all:
        return 'All Students';
      case AudienceType.grade:
        return detail ?? 'Specific Grade';
      case AudienceType.section:
        return detail ?? 'Specific Section';
      case AudienceType.individuals:
        final count = individuals?.length ?? 0;
        return count > 0 ? '$count Selected Students' : 'Individual Students';
    }
  }

  String get description {
    switch (type) {
      case AudienceType.all:
        return 'Every student enrolled in your classes will receive this memo.';
      case AudienceType.grade:
        return detail != null
            ? 'Students in $detail will receive this memo.'
            : 'Choose a grade to target.';
      case AudienceType.section:
        return detail != null
            ? 'Students in $detail will receive this memo.'
            : 'Choose a section to target.';
      case AudienceType.individuals:
        final count = individuals?.length ?? 0;
        if (count == 0) {
          return 'Select one or more students to notify.';
        }
        return 'Memo will be delivered to $count selected student${count > 1 ? 's' : ''}.';
    }
  }
}

enum AudienceType { all, grade, section, individuals }

class _AudienceOptionTile extends StatelessWidget {
  final String title;
  final String subtitle;
  final bool selected;
  final VoidCallback onTap;

  const _AudienceOptionTile({
    required this.title,
    required this.subtitle,
    required this.selected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6),
      child: ListTile(
        onTap: onTap,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(18)),
        tileColor: selected
            ? AppColors.primary.withOpacity(0.12)
            : AppColors.surface,
        title: Text(
          title,
          style: Theme.of(context).textTheme.titleMedium?.copyWith(
                color: AppColors.text,
                fontWeight: FontWeight.w700,
              ),
        ),
        subtitle: Text(
          subtitle,
          style: Theme.of(context).textTheme.bodySmall?.copyWith(
                color: AppColors.mutedText,
              ),
        ),
        trailing: Icon(
          selected ? Icons.check_circle_rounded : Icons.circle_outlined,
          color: selected ? AppColors.primary : AppColors.mutedText,
        ),
      ),
    );
  }
}

class _AudienceChip extends StatelessWidget {
  final String label;
  final bool selected;
  final VoidCallback onTap;

  const _AudienceChip({
    required this.label,
    required this.selected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return ChoiceChip(
      label: Text(label),
      selected: selected,
      onSelected: (_) => onTap(),
      selectedColor: AppColors.secondary,
      labelStyle: TextStyle(
        color: selected ? AppColors.text : AppColors.mutedText,
        fontWeight: FontWeight.w600,
      ),
    );
  }
}

class _MemoHistory {
  final String title;
  final String audience;
  final String sentOn;
  final String status;

  const _MemoHistory({
    required this.title,
    required this.audience,
    required this.sentOn,
    required this.status,
  });
}
