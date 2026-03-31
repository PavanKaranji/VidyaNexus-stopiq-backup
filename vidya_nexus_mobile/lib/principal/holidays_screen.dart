import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'package:table_calendar/table_calendar.dart';

import '../models/holiday.dart';
import '../theme/colors.dart';
import '../widgets/glassmorphic_card.dart';
import '../widgets/neomorphic_button.dart';

class HolidaysScreen extends StatefulWidget {
  const HolidaysScreen({super.key});

  @override
  State<HolidaysScreen> createState() => _HolidaysScreenState();
}

class _HolidaysScreenState extends State<HolidaysScreen> {
  DateTime _focusedDay = DateTime.now();
  DateTime? _selectedDay;
  CalendarFormat _calendarFormat = CalendarFormat.month;

  // Mock holidays data
  final List<Holiday> _holidays = [
    Holiday(
      id: '1',
      name: 'Republic Day',
      date: DateTime(2025, 1, 26),
      type: HolidayType.national,
      description: 'National holiday celebrating the constitution',
    ),
    Holiday(
      id: '2',
      name: 'Holi',
      date: DateTime(2025, 3, 14),
      type: HolidayType.religious,
    ),
    Holiday(
      id: '3',
      name: 'Summer Break',
      date: DateTime(2025, 5, 15),
      endDate: DateTime(2025, 6, 15),
      type: HolidayType.academic,
      description: 'Annual summer vacation',
    ),
    Holiday(
      id: '4',
      name: 'Independence Day',
      date: DateTime(2025, 8, 15),
      type: HolidayType.national,
    ),
    Holiday(
      id: '5',
      name: 'Diwali',
      date: DateTime(2025, 10, 20),
      endDate: DateTime(2025, 10, 24),
      type: HolidayType.religious,
    ),
    Holiday(
      id: '6',
      name: 'Christmas',
      date: DateTime(2025, 12, 25),
      type: HolidayType.religious,
    ),
  ];

  List<Holiday> _getHolidaysForDay(DateTime day) {
    return _holidays.where((h) {
      if (h.endDate != null) {
        return !day.isBefore(h.date) && !day.isAfter(h.endDate!);
      }
      return isSameDay(h.date, day);
    }).toList();
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        title: const Text('School Holidays'),
        actions: [
          IconButton(
            icon: const Icon(Icons.add_rounded),
            onPressed: _showAddHolidayDialog,
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          GlassmorphicCard(
            padding: const EdgeInsets.all(12),
            child: TableCalendar<Holiday>(
              firstDay: DateTime(2024, 1, 1),
              lastDay: DateTime(2026, 12, 31),
              focusedDay: _focusedDay,
              selectedDayPredicate: (day) => isSameDay(_selectedDay, day),
              calendarFormat: _calendarFormat,
              eventLoader: _getHolidaysForDay,
              onDaySelected: (selectedDay, focusedDay) {
                setState(() {
                  _selectedDay = selectedDay;
                  _focusedDay = focusedDay;
                });
              },
              onFormatChanged: (format) {
                setState(() => _calendarFormat = format);
              },
              onPageChanged: (focusedDay) {
                _focusedDay = focusedDay;
              },
              calendarStyle: CalendarStyle(
                markersMaxCount: 1,
                markerDecoration: const BoxDecoration(
                  color: AppColors.primary,
                  shape: BoxShape.circle,
                ),
                todayDecoration: BoxDecoration(
                  color: AppColors.primary.withOpacity(0.3),
                  shape: BoxShape.circle,
                ),
                selectedDecoration: const BoxDecoration(
                  color: AppColors.primary,
                  shape: BoxShape.circle,
                ),
              ),
              headerStyle: HeaderStyle(
                formatButtonDecoration: BoxDecoration(
                  border: Border.all(color: AppColors.primary),
                  borderRadius: BorderRadius.circular(12),
                ),
                formatButtonTextStyle: TextStyle(color: AppColors.primary),
              ),
            ),
          ),
          const SizedBox(height: 24),
          Text(
            'Upcoming Holidays',
            style: theme.textTheme.titleMedium?.copyWith(
              fontWeight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: 12),
          ..._holidays
              .where((h) => h.date.isAfter(DateTime.now()))
              .take(5)
              .map((h) => _buildHolidayCard(context, h)),
        ],
      ),
    );
  }

  Widget _buildHolidayCard(BuildContext context, Holiday holiday) {
    final theme = Theme.of(context);
    final dateFormat = DateFormat('MMM dd, yyyy');
    final color = _colorForType(holiday.type);

    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(16),
        boxShadow: const [
          BoxShadow(
            color: Color(0x08000000),
            blurRadius: 12,
            offset: Offset(0, 4),
          ),
        ],
      ),
      child: ListTile(
        contentPadding: const EdgeInsets.all(16),
        leading: Container(
          width: 48,
          height: 48,
          decoration: BoxDecoration(
            color: color.withOpacity(0.15),
            borderRadius: BorderRadius.circular(12),
          ),
          child: Icon(
            _iconForType(holiday.type),
            color: color,
          ),
        ),
        title: Text(
          holiday.name,
          style: theme.textTheme.titleMedium?.copyWith(
            fontWeight: FontWeight.w600,
          ),
        ),
        subtitle: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const SizedBox(height: 4),
            Text(
              holiday.isMultiDay
                  ? '${dateFormat.format(holiday.date)} - ${dateFormat.format(holiday.endDate!)}'
                  : dateFormat.format(holiday.date),
              style: theme.textTheme.bodySmall?.copyWith(
                color: AppColors.mutedText,
              ),
            ),
            if (holiday.description != null) ...[
              const SizedBox(height: 4),
              Text(
                holiday.description!,
                style: theme.textTheme.bodySmall,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
              ),
            ],
          ],
        ),
        trailing: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            IconButton(
              icon: const Icon(Icons.edit_rounded, size: 20),
              onPressed: () => _showEditHolidayDialog(holiday),
              color: AppColors.mutedText,
            ),
            IconButton(
              icon: const Icon(Icons.delete_rounded, size: 20),
              onPressed: () => _confirmDeleteHoliday(holiday),
              color: AppColors.negative,
            ),
          ],
        ),
      ),
    );
  }

  Color _colorForType(HolidayType type) {
    switch (type) {
      case HolidayType.national:
        return AppColors.primary;
      case HolidayType.religious:
        return const Color(0xFF9C27B0);
      case HolidayType.academic:
        return AppColors.secondary;
      case HolidayType.emergency:
        return AppColors.negative;
      case HolidayType.general:
        return AppColors.mutedText;
    }
  }

  IconData _iconForType(HolidayType type) {
    switch (type) {
      case HolidayType.national:
        return Icons.flag_rounded;
      case HolidayType.religious:
        return Icons.temple_hindu_rounded;
      case HolidayType.academic:
        return Icons.school_rounded;
      case HolidayType.emergency:
        return Icons.warning_rounded;
      case HolidayType.general:
        return Icons.event_rounded;
    }
  }

  void _showAddHolidayDialog() {
    _showHolidayFormDialog();
  }

  void _showEditHolidayDialog(Holiday holiday) {
    _showHolidayFormDialog(holiday: holiday);
  }

  void _showHolidayFormDialog({Holiday? holiday}) {
    final isEditing = holiday != null;
    final nameController = TextEditingController(text: holiday?.name ?? '');
    final descController = TextEditingController(text: holiday?.description ?? '');
    var selectedDate = holiday?.date ?? DateTime.now();
    var selectedEndDate = holiday?.endDate;
    var selectedType = holiday?.type ?? HolidayType.general;

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (context) => StatefulBuilder(
        builder: (context, setModalState) => Container(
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
                  isEditing ? 'Edit Holiday' : 'Add Holiday',
                  style: Theme.of(context).textTheme.titleLarge?.copyWith(
                        fontWeight: FontWeight.w700,
                      ),
                ),
                const SizedBox(height: 20),
                TextField(
                  controller: nameController,
                  decoration: const InputDecoration(
                    labelText: 'Holiday Name',
                    prefixIcon: Icon(Icons.event_rounded),
                  ),
                ),
                const SizedBox(height: 16),
                TextField(
                  controller: descController,
                  decoration: const InputDecoration(
                    labelText: 'Description (optional)',
                    prefixIcon: Icon(Icons.description_rounded),
                  ),
                ),
                const SizedBox(height: 16),
                NeomorphicButton(
                  onPressed: () async {
                    final date = await showDatePicker(
                      context: context,
                      initialDate: selectedDate,
                      firstDate: DateTime(2024),
                      lastDate: DateTime(2030),
                    );
                    if (date != null) {
                      setModalState(() => selectedDate = date);
                    }
                  },
                  child: Row(
                    children: [
                      const Icon(Icons.calendar_today_rounded),
                      const SizedBox(width: 12),
                      Text('Date: ${DateFormat('MMM dd, yyyy').format(selectedDate)}'),
                    ],
                  ),
                ),
                const SizedBox(height: 12),
                DropdownButtonFormField<HolidayType>(
                  value: selectedType,
                  decoration: const InputDecoration(
                    labelText: 'Type',
                  ),
                  items: HolidayType.values
                      .map((t) => DropdownMenuItem(
                            value: t,
                            child: Text(t.label),
                          ))
                      .toList(),
                  onChanged: (v) {
                    if (v != null) setModalState(() => selectedType = v);
                  },
                ),
                const SizedBox(height: 24),
                ElevatedButton(
                  onPressed: () {
                    if (nameController.text.isNotEmpty) {
                      setState(() {
                        if (isEditing) {
                          final idx = _holidays.indexWhere((h) => h.id == holiday.id);
                          if (idx >= 0) {
                            _holidays[idx] = Holiday(
                              id: holiday.id,
                              name: nameController.text,
                              date: selectedDate,
                              endDate: selectedEndDate,
                              description: descController.text.isNotEmpty ? descController.text : null,
                              type: selectedType,
                            );
                          }
                        } else {
                          _holidays.add(Holiday(
                            id: DateTime.now().millisecondsSinceEpoch.toString(),
                            name: nameController.text,
                            date: selectedDate,
                            endDate: selectedEndDate,
                            description: descController.text.isNotEmpty ? descController.text : null,
                            type: selectedType,
                          ));
                        }
                        _holidays.sort((a, b) => a.date.compareTo(b.date));
                      });
                      Navigator.pop(context);
                    }
                  },
                  child: Text(isEditing ? 'Update' : 'Add Holiday'),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  void _confirmDeleteHoliday(Holiday holiday) {
    showDialog(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Delete Holiday'),
        content: Text('Are you sure you want to delete "${holiday.name}"?'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context),
            child: const Text('Cancel'),
          ),
          FilledButton(
            onPressed: () {
              setState(() {
                _holidays.removeWhere((h) => h.id == holiday.id);
              });
              Navigator.pop(context);
            },
            style: FilledButton.styleFrom(
              backgroundColor: AppColors.negative,
            ),
            child: const Text('Delete'),
          ),
        ],
      ),
    );
  }
}
