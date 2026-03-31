import 'package:flutter/material.dart';
import 'package:intl/intl.dart';

import '../models/circulation_record.dart';
import '../theme/colors.dart';

class LibraryCirculationScreen extends StatefulWidget {
  const LibraryCirculationScreen({super.key});

  @override
  State<LibraryCirculationScreen> createState() => _LibraryCirculationScreenState();
}

class _LibraryCirculationScreenState extends State<LibraryCirculationScreen>
    with SingleTickerProviderStateMixin {
  late final TabController _tabController;

  final List<CirculationRecord> _records = [
    CirculationRecord(
      id: '1',
      itemId: 'book-1',
      itemName: 'To Kill a Mockingbird',
      borrowerId: 'student-1',
      borrowerName: 'Arjun Kumar (Grade 10)',
      borrowDate: DateTime.now().subtract(const Duration(days: 5)),
      dueDate: DateTime.now().add(const Duration(days: 9)),
      status: CirculationStatus.borrowed,
    ),
    CirculationRecord(
      id: '2',
      itemId: 'book-3',
      itemName: 'The Great Gatsby',
      borrowerId: 'student-2',
      borrowerName: 'Sneha Reddy (Grade 11)',
      borrowDate: DateTime.now().subtract(const Duration(days: 18)),
      dueDate: DateTime.now().subtract(const Duration(days: 4)),
      status: CirculationStatus.overdue,
    ),
    CirculationRecord(
      id: '3',
      itemId: 'book-4',
      itemName: 'Sapiens',
      borrowerId: 'teacher-1',
      borrowerName: 'Ms. Priya Sharma',
      borrowDate: DateTime.now().subtract(const Duration(days: 3)),
      dueDate: DateTime.now().add(const Duration(days: 11)),
      status: CirculationStatus.borrowed,
    ),
    CirculationRecord(
      id: '4',
      itemId: 'book-8',
      itemName: '1984',
      borrowerId: 'student-3',
      borrowerName: 'Rahul Verma (Grade 12)',
      borrowDate: DateTime.now().subtract(const Duration(days: 21)),
      dueDate: DateTime.now().subtract(const Duration(days: 7)),
      returnDate: DateTime.now().subtract(const Duration(days: 6)),
      status: CirculationStatus.returned,
    ),
    CirculationRecord(
      id: '5',
      itemId: 'book-2',
      itemName: 'A Brief History of Time',
      borrowerId: 'student-4',
      borrowerName: 'Anita Desai (Grade 9)',
      borrowDate: DateTime.now().subtract(const Duration(days: 30)),
      dueDate: DateTime.now().subtract(const Duration(days: 16)),
      status: CirculationStatus.lost,
    ),
  ];

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 2, vsync: this);
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  List<CirculationRecord> get _activeRecords =>
      _records.where((r) => r.status.isActive).toList();

  List<CirculationRecord> get _historyRecords =>
      _records.where((r) => !r.status.isActive).toList();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        title: const Text('Book Lending'),
        actions: [
          IconButton(
            icon: const Icon(Icons.add_rounded),
            onPressed: _showNewLendingDialog,
          ),
        ],
        bottom: TabBar(
          controller: _tabController,
          tabs: [
            Tab(text: 'Active (${_activeRecords.length})'),
            const Tab(text: 'History'),
          ],
        ),
      ),
      body: TabBarView(
        controller: _tabController,
        children: [
          _buildRecordsList(_activeRecords, isActive: true),
          _buildRecordsList(_historyRecords, isActive: false),
        ],
      ),
    );
  }

  Widget _buildRecordsList(List<CirculationRecord> records, {required bool isActive}) {
    if (records.isEmpty) {
      return Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              isActive ? Icons.menu_book_rounded : Icons.history_rounded,
              size: 64,
              color: AppColors.mutedText.withOpacity(0.5),
            ),
            const SizedBox(height: 16),
            Text(
              isActive ? 'No active lendings' : 'No history yet',
              style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                    color: AppColors.mutedText,
                  ),
            ),
          ],
        ),
      );
    }

    return ListView.separated(
      padding: const EdgeInsets.all(20),
      itemCount: records.length,
      separatorBuilder: (_, __) => const SizedBox(height: 12),
      itemBuilder: (context, index) => _buildRecordCard(records[index], isActive),
    );
  }

  Widget _buildRecordCard(CirculationRecord record, bool isActive) {
    final theme = Theme.of(context);
    final dateFormat = DateFormat('MMM dd, yyyy');
    final statusColor = _colorForStatus(record.status);

    return Container(
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(20),
        border: record.isOverdue
            ? Border.all(color: AppColors.negative.withOpacity(0.5), width: 1.5)
            : null,
        boxShadow: const [
          BoxShadow(
            color: Color(0x08000000),
            blurRadius: 16,
            offset: Offset(0, 6),
          ),
        ],
      ),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Container(
                  width: 44,
                  height: 44,
                  decoration: BoxDecoration(
                    color: const Color(0xFFE91E63).withOpacity(0.1),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: const Icon(Icons.book_rounded, color: Color(0xFFE91E63)),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        record.itemName,
                        style: theme.textTheme.titleMedium?.copyWith(
                          fontWeight: FontWeight.w600,
                          color: AppColors.text,
                        ),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                      const SizedBox(height: 2),
                      Text(
                        record.borrowerName,
                        style: theme.textTheme.bodySmall?.copyWith(
                          color: AppColors.mutedText,
                        ),
                      ),
                    ],
                  ),
                ),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                  decoration: BoxDecoration(
                    color: statusColor.withOpacity(0.15),
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Text(
                    record.status.label,
                    style: theme.textTheme.labelSmall?.copyWith(
                      color: statusColor,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                _buildDateChip(
                  context,
                  'Borrowed',
                  dateFormat.format(record.borrowDate),
                  Icons.calendar_today_rounded,
                ),
                const SizedBox(width: 12),
                _buildDateChip(
                  context,
                  record.returnDate != null ? 'Returned' : 'Due',
                  dateFormat.format(record.returnDate ?? record.dueDate),
                  record.returnDate != null
                      ? Icons.check_circle_rounded
                      : Icons.event_rounded,
                  isWarning: record.isOverdue,
                ),
              ],
            ),
            if (isActive) ...[
              const SizedBox(height: 12),
              Row(
                mainAxisAlignment: MainAxisAlignment.end,
                children: [
                  if (record.status == CirculationStatus.overdue)
                    OutlinedButton.icon(
                      onPressed: () {},
                      icon: const Icon(Icons.notification_important_rounded, size: 16),
                      label: const Text('Remind'),
                      style: OutlinedButton.styleFrom(
                        foregroundColor: AppColors.negative,
                        side: const BorderSide(color: AppColors.negative),
                      ),
                    ),
                  const SizedBox(width: 8),
                  FilledButton.icon(
                    onPressed: () => _showReturnDialog(record),
                    icon: const Icon(Icons.keyboard_return_rounded, size: 16),
                    label: const Text('Return'),
                  ),
                ],
              ),
            ],
          ],
        ),
      ),
    );
  }

  Widget _buildDateChip(
    BuildContext context,
    String label,
    String date,
    IconData icon, {
    bool isWarning = false,
  }) {
    final theme = Theme.of(context);
    final color = isWarning ? AppColors.negative : AppColors.mutedText;

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
      decoration: BoxDecoration(
        color: color.withOpacity(0.08),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 14, color: color),
          const SizedBox(width: 6),
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                label,
                style: theme.textTheme.labelSmall?.copyWith(
                  color: color,
                  fontSize: 10,
                ),
              ),
              Text(
                date,
                style: theme.textTheme.labelMedium?.copyWith(
                  color: isWarning ? AppColors.negative : AppColors.text,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Color _colorForStatus(CirculationStatus status) {
    switch (status) {
      case CirculationStatus.borrowed:
        return AppColors.primary;
      case CirculationStatus.overdue:
        return AppColors.negative;
      case CirculationStatus.returned:
        return AppColors.positive;
      case CirculationStatus.damaged:
        return const Color(0xFFFFA000);
      case CirculationStatus.lost:
        return AppColors.negative;
    }
  }

  void _showNewLendingDialog() {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (context) => Container(
        padding: EdgeInsets.only(
          bottom: MediaQuery.of(context).viewInsets.bottom,
        ),
        decoration: BoxDecoration(
          color: Theme.of(context).colorScheme.surface,
          borderRadius: const BorderRadiusDirectional.vertical(
            top: Radius.circular(24),
          ),
        ),
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(
                'New Book Lending',
                style: Theme.of(context).textTheme.titleLarge?.copyWith(
                      fontWeight: FontWeight.w700,
                    ),
              ),
              const SizedBox(height: 20),
              const TextField(
                decoration: InputDecoration(
                  labelText: 'Book Title / ISBN',
                  prefixIcon: Icon(Icons.book_rounded),
                ),
              ),
              const SizedBox(height: 16),
              const TextField(
                decoration: InputDecoration(
                  labelText: 'Borrower Name / ID',
                  prefixIcon: Icon(Icons.person_rounded),
                ),
              ),
              const SizedBox(height: 16),
              const TextField(
                decoration: InputDecoration(
                  labelText: 'Due Date',
                  prefixIcon: Icon(Icons.event_rounded),
                ),
              ),
              const SizedBox(height: 24),
              ElevatedButton(
                onPressed: () => Navigator.pop(context),
                child: const Text('Issue Book'),
              ),
            ],
          ),
        ),
      ),
    );
  }

  void _showReturnDialog(CirculationRecord record) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Return Book'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Returning: ${record.itemName}'),
            const SizedBox(height: 8),
            Text('Borrowed by: ${record.borrowerName}'),
            const SizedBox(height: 16),
            const Text('What is the condition of the book?'),
          ],
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
          OutlinedButton(
            onPressed: () {
              Navigator.pop(context);
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Book marked as damaged')),
              );
            },
            style: OutlinedButton.styleFrom(
              foregroundColor: AppColors.negative,
            ),
            child: const Text('Damaged'),
          ),
          FilledButton(
            onPressed: () {
              Navigator.pop(context);
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Book returned successfully')),
              );
            },
            child: const Text('Good'),
          ),
        ],
      ),
    );
  }
}
