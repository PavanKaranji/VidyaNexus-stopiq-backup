/// Model for school holidays.
class Holiday {
  const Holiday({
    required this.id,
    required this.name,
    required this.date,
    this.endDate,
    this.description,
    this.type = HolidayType.general,
  });

  final String id;
  final String name;
  final DateTime date;
  final DateTime? endDate;
  final String? description;
  final HolidayType type;

  bool get isMultiDay => endDate != null && endDate!.isAfter(date);

  int get durationDays {
    if (endDate == null) return 1;
    return endDate!.difference(date).inDays + 1;
  }

  Holiday copyWith({
    String? id,
    String? name,
    DateTime? date,
    DateTime? endDate,
    String? description,
    HolidayType? type,
  }) {
    return Holiday(
      id: id ?? this.id,
      name: name ?? this.name,
      date: date ?? this.date,
      endDate: endDate ?? this.endDate,
      description: description ?? this.description,
      type: type ?? this.type,
    );
  }
}

enum HolidayType {
  general,
  national,
  religious,
  academic,
  emergency,
}

extension HolidayTypeX on HolidayType {
  String get label {
    switch (this) {
      case HolidayType.general:
        return 'General Holiday';
      case HolidayType.national:
        return 'National Holiday';
      case HolidayType.religious:
        return 'Religious Holiday';
      case HolidayType.academic:
        return 'Academic Break';
      case HolidayType.emergency:
        return 'Emergency Closure';
    }
  }
}
