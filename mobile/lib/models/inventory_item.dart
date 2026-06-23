/// Model representing an inventory item for labs or library.
class InventoryItem {
  const InventoryItem({
    required this.id,
    required this.name,
    required this.category,
    required this.status,
    required this.quantity,
    required this.location,
    this.description,
    this.imageUrl,
  });

  final String id;
  final String name;
  final String category;
  final InventoryStatus status;
  final int quantity;
  final String location;
  final String? description;
  final String? imageUrl;

  InventoryItem copyWith({
    String? id,
    String? name,
    String? category,
    InventoryStatus? status,
    int? quantity,
    String? location,
    String? description,
    String? imageUrl,
  }) {
    return InventoryItem(
      id: id ?? this.id,
      name: name ?? this.name,
      category: category ?? this.category,
      status: status ?? this.status,
      quantity: quantity ?? this.quantity,
      location: location ?? this.location,
      description: description ?? this.description,
      imageUrl: imageUrl ?? this.imageUrl,
    );
  }
}

enum InventoryStatus {
  available,
  borrowed,
  lowStock,
  outOfStock,
  damaged,
  lost,
}

extension InventoryStatusX on InventoryStatus {
  String get label {
    switch (this) {
      case InventoryStatus.available:
        return 'Available';
      case InventoryStatus.borrowed:
        return 'Borrowed';
      case InventoryStatus.lowStock:
        return 'Low Stock';
      case InventoryStatus.outOfStock:
        return 'Out of Stock';
      case InventoryStatus.damaged:
        return 'Damaged';
      case InventoryStatus.lost:
        return 'Lost';
    }
  }

  bool get isHealthy => this == InventoryStatus.available;
  bool get needsAttention =>
      this == InventoryStatus.lowStock || this == InventoryStatus.borrowed;
  bool get isCritical =>
      this == InventoryStatus.outOfStock ||
      this == InventoryStatus.damaged ||
      this == InventoryStatus.lost;
}
