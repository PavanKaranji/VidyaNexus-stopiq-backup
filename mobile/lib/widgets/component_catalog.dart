import 'package:flutter/material.dart';

class ComponentCatalog extends StatelessWidget {
  const ComponentCatalog({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Component samples')),
      body: ListView(
        padding: const EdgeInsets.all(24),
        children: const [
          _CatalogSection(title: 'Cards', child: _CardShowcase()),
          _CatalogSection(title: 'Data table', child: _TableShowcase()),
          _CatalogSection(title: 'Form controls', child: _FormShowcase()),
        ],
      ),
    );
  }
}

class _CatalogSection extends StatelessWidget {
  const _CatalogSection({required this.title, required this.child});

  final String title;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: Theme.of(context).textTheme.titleMedium),
          const SizedBox(height: 12),
          child,
        ],
      ),
    );
  }
}

class _CardShowcase extends StatelessWidget {
  const _CardShowcase();

  @override
  Widget build(BuildContext context) {
    return Wrap(
      spacing: 16,
      runSpacing: 16,
      children: [
        _buildCard(context, 'Default card'),
        _buildCard(
          context,
          'Gradient card',
          gradient: const LinearGradient(
            colors: [Color(0xFF007BFF), Color(0xFF4DABF7)],
          ),
        ),
      ],
    );
  }

  Widget _buildCard(BuildContext context, String title, {Gradient? gradient}) {
    final textColor =
        gradient == null
            ? Theme.of(context).colorScheme.onSurface
            : Colors.white;
    return Container(
      width: 200,
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(16),
        gradient: gradient,
        color: gradient == null ? Theme.of(context).colorScheme.surface : null,
        boxShadow: const [
          BoxShadow(
            color: Color(0x11000000),
            blurRadius: 12,
            offset: Offset(0, 6),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            title,
            style: Theme.of(
              context,
            ).textTheme.titleMedium?.copyWith(color: textColor),
          ),
          const SizedBox(height: 8),
          Text(
            'Reusable component sample',
            style: Theme.of(context).textTheme.bodyMedium?.copyWith(
              color: gradient == null ? null : Colors.white70,
            ),
          ),
        ],
      ),
    );
  }
}

class _TableShowcase extends StatelessWidget {
  const _TableShowcase();

  @override
  Widget build(BuildContext context) {
    return DataTable(
      columns: const [
        DataColumn(label: Text('Column A')),
        DataColumn(label: Text('Column B')),
      ],
      rows: const [
        DataRow(cells: [DataCell(Text('Row 1')), DataCell(Text('Details'))]),
        DataRow(cells: [DataCell(Text('Row 2')), DataCell(Text('Details'))]),
      ],
    );
  }
}

class _FormShowcase extends StatelessWidget {
  const _FormShowcase();

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: const [
        TextField(
          decoration: InputDecoration(
            labelText: 'Name',
            prefixIcon: Icon(Icons.person),
          ),
        ),
        SizedBox(height: 12),
        TextField(
          decoration: InputDecoration(
            labelText: 'Email',
            prefixIcon: Icon(Icons.mail),
          ),
        ),
        SizedBox(height: 12),
        ElevatedButton(onPressed: null, child: Text('Submit')),
      ],
    );
  }
}
