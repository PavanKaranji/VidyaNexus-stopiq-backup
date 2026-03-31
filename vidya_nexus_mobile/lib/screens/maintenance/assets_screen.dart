import 'package:flutter/material.dart';

class AssetsScreen extends StatelessWidget {
  const AssetsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final textTheme = Theme.of(context).textTheme;
    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Asset register', style: textTheme.headlineSmall),
              const SizedBox(height: 12),
              _FilterBar(),
              const SizedBox(height: 16),
              Expanded(
                child: _AssetDataTable(),
              ),
            ],
          ),
        ),
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () {},
        icon: const Icon(Icons.add_rounded),
        label: const Text('Add asset'),
      ),
    );
  }
}

class _FilterBar extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Wrap(
      spacing: 12,
      runSpacing: 12,
      children: const [
        _FilterChip(label: 'All Departments'),
        _FilterChip(label: 'Category'),
        _FilterChip(label: 'Status'),
        _FilterChip(label: 'Warranty < 30d'),
      ],
    );
  }
}

class _FilterChip extends StatelessWidget {
  const _FilterChip({required this.label});

  final String label;

  @override
  Widget build(BuildContext context) {
    return FilterChip(
      label: Text(label),
      onSelected: (_) {},
      selected: false,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
    );
  }
}

class _AssetDataTable extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    final rows = _assets
        .map(
          (asset) => DataRow(
            cells: [
              DataCell(Text(asset.name)),
              DataCell(Text(asset.department)),
              DataCell(Text(asset.status)),
              DataCell(Text(asset.warrantyEnd)),
            ],
          ),
        )
        .toList();

    return ClipRRect(
      borderRadius: BorderRadius.circular(16),
      child: DataTable(
        columns: const [
          DataColumn(label: Text('Asset')),
          DataColumn(label: Text('Department')),
          DataColumn(label: Text('Status')),
          DataColumn(label: Text('Warranty')),
        ],
        rows: rows,
      ),
    );
  }
}

class _Asset {
  const _Asset({
    required this.name,
    required this.department,
    required this.status,
    required this.warrantyEnd,
  });

  final String name;
  final String department;
  final String status;
  final String warrantyEnd;
}

const _assets = <_Asset>[
  _Asset(
    name: 'Dell Latitude 5420',
    department: 'Computer Lab',
    status: 'Active',
    warrantyEnd: 'Oct 2025',
  ),
  _Asset(
    name: 'BenQ Projector DX882',
    department: 'Auditorium',
    status: 'Repair',
    warrantyEnd: 'Jan 2026',
  ),
  _Asset(
    name: 'HP LaserJet Pro',
    department: 'Admin Office',
    status: 'Active',
    warrantyEnd: 'Dec 2024',
  ),
];
