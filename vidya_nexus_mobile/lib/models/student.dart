class Student {
  final String id;
  final String name;
  final String grade;
  final String section;

  Student({
    required this.id,
    required this.name,
    required this.grade,
    required this.section,
  });

  factory Student.fromMap(Map<String, dynamic> map) {
    return Student(
      id: map['id']?.toString() ?? '',
      name: map['name'] ?? '',
      grade: map['grade']?.toString() ?? '',
      section: map['section']?.toString() ?? '',
    );
  }
}
