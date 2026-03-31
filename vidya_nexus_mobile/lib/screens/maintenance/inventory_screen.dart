import 'package:flutter/material.dart';

class InventoryScreen extends StatelessWidget {
  const InventoryScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: ListView.separated(
          padding: const EdgeInsets.all(24),
          itemCount: _items.length,
          separatorBuilder: (_, __) => const SizedBox(height: 12),
          itemBuilder: (context, index) {
            final item = _items[index];
            final color = switch (item.state) {
              _InventoryState.healthy => Colors.green,
              _InventoryState.low => Colors.red,
              _InventoryState.near => Colors.orange,
            };
            return Card(
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
              child: ListTile(
                title: Text(item.name),
                subtitle: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const SizedBox(height: 4),
                    LinearProgressIndicator(
                      value: item.level,
                      color: color,
                      backgroundColor: color.withOpacity(0.2),
                    ),
                    const SizedBox(height: 8),
                    Text('Balance: ${item.quantity} · ${item.location}'),
                  ],
                ),
                trailing: FilledButton(
                  onPressed: () {},
                  child: const Text('Restock'),
                ),
              ),
            );
          },
        ),
      ),
    );
  }
}

enum _InventoryState { healthy, near, low }

class _InventoryItem {
  const _InventoryItem({
    required this.name,
    required this.quantity,
    required this.level,
    required this.location,
    required this.state,
  });

  final String name;
  final int quantity;
  final double level;
  final String location;
  final _InventoryState state;
}

const _items = <_InventoryItem>[
  _InventoryItem(
    name: 'Maker lab soldering kits',
    quantity: 42,
    level: 0.7,
    location: 'Innovation Lab',
    state: _InventoryState.healthy,
  ),
  _InventoryItem(
    name: '3D printer filament',
    quantity: 8,
    level: 0.2,
    location: 'Fab Lab',
    state: _InventoryState.low,
  ),
  _InventoryItem(
    name: 'Science lab gloves',
    quantity: 18,
    level: 0.45,
    location: 'Chemistry Lab',
    state: _InventoryState.near,
  ),
];
