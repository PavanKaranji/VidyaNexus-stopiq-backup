import 'package:intl/intl.dart';

class PeriodSlotWindow {
  const PeriodSlotWindow({
    required this.periodNumber,
    required this.label,
    required this.startHour,
    required this.startMinute,
    required this.endHour,
    required this.endMinute,
  });

  final int periodNumber;
  final String label;
  final int startHour;
  final int startMinute;
  final int endHour;
  final int endMinute;

  DateTime startsAt(DateTime day) =>
      DateTime(day.year, day.month, day.day, startHour, startMinute);

  DateTime endsAt(DateTime day) =>
      DateTime(day.year, day.month, day.day, endHour, endMinute);

  bool contains(DateTime instant) {
    final start = startsAt(instant);
    final end = endsAt(instant);
    return !instant.isBefore(start) && instant.isBefore(end);
  }

  bool isUpcoming(DateTime instant) => instant.isBefore(startsAt(instant));

  String formatRange(DateTime day) {
    final formatter = DateFormat('h:mm a');
    return '${formatter.format(startsAt(day))} - ${formatter.format(endsAt(day))}';
  }
}

/// Fallback branch-wide slot template used until period timing is modeled in
/// Firebase Data Connect. It keeps mobile schedule logic deterministic without
/// inventing per-class timings in the UI layer.
class PeriodScheduleService {
  PeriodScheduleService._();

  static final PeriodScheduleService instance = PeriodScheduleService._();

  static const List<PeriodSlotWindow> _defaultTemplate = [
    PeriodSlotWindow(
      periodNumber: 1,
      label: 'Period 1',
      startHour: 8,
      startMinute: 30,
      endHour: 9,
      endMinute: 10,
    ),
    PeriodSlotWindow(
      periodNumber: 2,
      label: 'Period 2',
      startHour: 9,
      startMinute: 10,
      endHour: 9,
      endMinute: 50,
    ),
    PeriodSlotWindow(
      periodNumber: 3,
      label: 'Period 3',
      startHour: 9,
      startMinute: 50,
      endHour: 10,
      endMinute: 30,
    ),
    PeriodSlotWindow(
      periodNumber: 4,
      label: 'Period 4',
      startHour: 10,
      startMinute: 45,
      endHour: 11,
      endMinute: 25,
    ),
    PeriodSlotWindow(
      periodNumber: 5,
      label: 'Period 5',
      startHour: 11,
      startMinute: 25,
      endHour: 12,
      endMinute: 5,
    ),
    PeriodSlotWindow(
      periodNumber: 6,
      label: 'Period 6',
      startHour: 12,
      startMinute: 5,
      endHour: 12,
      endMinute: 45,
    ),
    PeriodSlotWindow(
      periodNumber: 7,
      label: 'Period 7',
      startHour: 13,
      startMinute: 15,
      endHour: 13,
      endMinute: 55,
    ),
    PeriodSlotWindow(
      periodNumber: 8,
      label: 'Period 8',
      startHour: 13,
      startMinute: 55,
      endHour: 14,
      endMinute: 35,
    ),
  ];

  List<PeriodSlotWindow> get template => _defaultTemplate;

  PeriodSlotWindow forPeriod(int periodNumber) {
    return _defaultTemplate.firstWhere(
      (slot) => slot.periodNumber == periodNumber,
      orElse: () {
        final startMinutes = (periodNumber - 1) * 45;
        final absoluteStart = 8 * 60 + 30 + startMinutes;
        final absoluteEnd = absoluteStart + 40;
        return PeriodSlotWindow(
          periodNumber: periodNumber,
          label: 'Period $periodNumber',
          startHour: absoluteStart ~/ 60,
          startMinute: absoluteStart % 60,
          endHour: absoluteEnd ~/ 60,
          endMinute: absoluteEnd % 60,
        );
      },
    );
  }
}
