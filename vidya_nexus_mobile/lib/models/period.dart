class Period {
  final int id;
  final String subject;
  final String className;
  final DateTime startsAt;
  final DateTime endsAt;

  Period({
    required this.id,
    required this.subject,
    required this.className,
    required this.startsAt,
    required this.endsAt,
  });

  factory Period.fromMap(Map<String, dynamic> map) {
    return Period(
      id: map['id'] as int,
      subject: map['subject'] ?? '',
      className: map['class_name'] ?? '',
      startsAt: DateTime.parse(map['starts_at']),
      endsAt: DateTime.parse(map['ends_at']),
    );
  }
}
