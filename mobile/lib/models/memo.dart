class Memo {
  final int id;
  final String title;
  final String body;

  Memo({required this.id, required this.title, required this.body});

  factory Memo.fromMap(Map<String, dynamic> map) {
    return Memo(
      id: map['id'] as int,
      title: map['title'] ?? '',
      body: map['body'] ?? '',
    );
  }
}
