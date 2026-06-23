import 'package:intl/intl.dart';

import '../../models/period.dart';

class DateTimeUtils {
  static String formatDate(DateTime date) =>
      DateFormat('dd MMM yyyy').format(date);

  static String formatTime(DateTime date) => DateFormat('hh:mm a').format(date);

  static String formatTimeRange(DateTime start, DateTime end) =>
      '${formatTime(start)} - ${formatTime(end)}';

  static Period? currentPeriod(List<Period> periods, DateTime now) {
    for (final p in periods) {
      if (now.isAfter(p.startsAt) && now.isBefore(p.endsAt)) {
        return p;
      }
    }
    return null;
  }

  static Period? nextPeriod(List<Period> periods, DateTime now) {
    final sorted = [...periods]
      ..sort((a, b) => a.startsAt.compareTo(b.startsAt));
    for (final p in sorted) {
      if (now.isBefore(p.startsAt)) return p;
    }
    return null;
  }

  static String attendanceLabel(String status) {
    switch (status) {
      case 'P':
        return 'Present';
      case 'A':
        return 'Absent';
      case 'L':
        return 'Late';
      default:
        return 'Unknown';
    }
  }
}
