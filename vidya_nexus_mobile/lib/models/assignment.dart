class Assignment {
  final int id;
  final String title;
  final String description;
  final DateTime dueDate;

  Assignment({
    required this.id,
    required this.title,
    required this.description,
    required this.dueDate,
  });

  factory Assignment.fromMap(Map<String, dynamic> map) {
    return Assignment(
      id: map['id'] as int,
      title: map['title'] ?? '',
      description: map['description'] ?? '',
      dueDate: DateTime.parse(map['due_date']),
    );
  }
}
