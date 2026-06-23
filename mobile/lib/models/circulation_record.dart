/// Model for tracking borrowing/lending of items.
class CirculationRecord {
  const CirculationRecord({
    required this.id,
    required this.itemId,
    required this.itemName,
    required this.borrowerId,
    required this.borrowerName,
    required this.borrowDate,
    required this.dueDate,
    this.returnDate,
    required this.status,
  });

  final String id;
  final String itemId;
  final String itemName;
  final String borrowerId;
  final String borrowerName;
  final DateTime borrowDate;
  final DateTime dueDate;
  final DateTime? returnDate;
  final CirculationStatus status;

  bool get isOverdue =>
      status == CirculationStatus.borrowed && DateTime.now().isAfter(dueDate);

  CirculationRecord copyWith({
    String? id,
    String? itemId,
    String? itemName,
    String? borrowerId,
    String? borrowerName,
    DateTime? borrowDate,
    DateTime? dueDate,
    DateTime? returnDate,
    CirculationStatus? status,
  }) {
    return CirculationRecord(
      id: id ?? this.id,
      itemId: itemId ?? this.itemId,
      itemName: itemName ?? this.itemName,
      borrowerId: borrowerId ?? this.borrowerId,
      borrowerName: borrowerName ?? this.borrowerName,
      borrowDate: borrowDate ?? this.borrowDate,
      dueDate: dueDate ?? this.dueDate,
      returnDate: returnDate ?? this.returnDate,
      status: status ?? this.status,
    );
  }
}

enum CirculationStatus { borrowed, returned, overdue, damaged, lost }

extension CirculationStatusX on CirculationStatus {
  String get label {
    switch (this) {
      case CirculationStatus.borrowed:
        return 'Borrowed';
      case CirculationStatus.returned:
        return 'Returned';
      case CirculationStatus.overdue:
        return 'Overdue';
      case CirculationStatus.damaged:
        return 'Returned Damaged';
      case CirculationStatus.lost:
        return 'Lost';
    }
  }

  bool get isActive =>
      this == CirculationStatus.borrowed || this == CirculationStatus.overdue;
}
