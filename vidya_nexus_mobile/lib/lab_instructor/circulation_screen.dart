import 'package:flutter/material.dart';
import 'package:intl/intl.dart';

import '../models/circulation_record.dart';
import '../theme/colors.dart';
import '../widgets/glassmorphic_card.dart';

class LabCirculationScreen extends StatefulWidget {
  const LabCirculationScreen({super.key});

  @override
  State<LabCirculationScreen> createState() => _LabCirculationScreenState();
}

class _LabCirculationScreenState extends State<LabCirculationScreen>
    with SingleTickerProviderStateMixin {
  late final TabController _tabController;

  final List<CirculationRecord> _records = [
    CirculationRecord(
      id: '1',
      itemId: 'item-1',
      itemName: 'Digital Microscope',
      borrowerId: 'teacher-1',
      borrowerName: 'Ms. Priya Sharma',
      borrowDate: DateTime.now().subtract(const Duration(days: 3)),
      dueDate: DateTime.now().add(const Duration(days: 4)),
      status: CirculationStatus.borrowed,
    ),
    CirculationRecord(
      id: '2',
      itemId: 'item-3',
      itemName: 'Oscilloscope',
      borrowerId: 'student-1',
      borrowerName: 'Arjun Kumar (Grade 10)',
      borrowDate: DateTime.now().subtract(const Duration(days: 10)),
      dueDate: DateTime.now().subtract(const Duration(days: 3)),
      status: CirculationStatus.overdue,
    ),
    CirculationRecord(
      id: '3',
      itemId: 'item-4',
      itemName: 'Soldering Kit #5',
      borrowerId: 'teacher-2',
      borrowerName: 'Mr. Raj Patel',
      borrowDate: DateTime.now().subtract(const Duration(days: 7)),
      dueDate: DateTime.now().subtract(const Duration(days: 1)),
      returnDate: DateTime.now().subtract(const Duration(days: 1)),
      status: CirculationStatus.returned,
    ),
    CirculationRecord(
      id: '4',
      itemId: 'item-7',
      itemName: 'Arduino Uno Board #3',
      borrowerId: 'student-2',
      borrowerName: 'Sneha Reddy (Grade 11)',
      borrowDate: DateTime.now().subtract(const Duration(days: 14)),
      dueDate: DateTime.now().subtract(const Duration(days: 7)),
      returnDate: DateTime.now().subtract(const Duration(days: 5)),
      status: CirculationStatus.damaged,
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
    final theme = Theme.of(context);
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        title: const Text('Circulation'),
        actions: [
          IconButton(
            icon: const Icon(Icons.add_rounded),
            onPressed: _showNewBorrowingDialog,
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
              isActive ? Icons.inbox_rounded : Icons.history_rounded,
              size: 64,
              color: AppColors.mutedText.withOpacity(0.5),
            ),
            const SizedBox(height: 16),
            Text(
              isActive ? 'No active borrowings' : 'No history yet',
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
                    color: AppColors.primary.withOpacity(0.1),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: const Icon(Icons.inventory_2_rounded, color: AppColors.primary),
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
                        ),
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
                      label: const Text('Send Reminder'),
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
                  color: isWarning ? AppColors.negative : theme.textTheme.labelMedium?.color,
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

  void _showNewBorrowingDialog() {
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
                'New Borrowing',
                style: Theme.of(context).textTheme.titleLarge?.copyWith(
                      fontWeight: FontWeight.w700,
                    ),
              ),
              const SizedBox(height: 20),
              const TextField(
                decoration: InputDecoration(
                  labelText: 'Equipment',
                  prefixIcon: Icon(Icons.inventory_2_rounded),
                ),
              ),
              const SizedBox(height: 16),
              const TextField(
                decoration: InputDecoration(
                  labelText: 'Borrower Name',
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
                child: const Text('Log Borrowing'),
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
        title: const Text('Return Item'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Returning: ${record.itemName}'),
            const SizedBox(height: 16),
            const Text('What is the condition of the item?'),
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
                const SnackBar(content: Text('Item marked as damaged')),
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
                const SnackBar(content: Text('Item returned successfully')),
              );
            },
            child: const Text('Good'),
          ),
        ],
      ),
    );
  }
}
