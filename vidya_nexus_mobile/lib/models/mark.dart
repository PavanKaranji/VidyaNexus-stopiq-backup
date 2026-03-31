class Mark {
  final String studentId;
  final double score;

  Mark({required this.studentId, required this.score});

  Map<String, dynamic> toMap() => {
        'student_id': studentId,
        'score': score,
      };
}
