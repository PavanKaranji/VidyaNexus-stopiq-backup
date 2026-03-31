import 'package:flutter/material.dart';

class MaintenanceDashboardScreen extends StatelessWidget {
  const MaintenanceDashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final textTheme = theme.textTheme;
    final colorScheme = theme.colorScheme;

    return Scaffold(
      backgroundColor: theme.scaffoldBackgroundColor,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Operations health', style: textTheme.headlineSmall),
              const SizedBox(height: 16),
              Wrap(
                spacing: 16,
                runSpacing: 16,
                children: const [
                  _StatCard(
                    title: 'Total Assets',
                    value: '482',
                    subtitle: 'Across 12 departments',
                    icon: Icons.inventory_2_rounded,
                  ),
                  _StatCard(
                    title: 'Under Repair',
                    value: '14',
                    subtitle: '5 critical',
                    icon: Icons.handyman_rounded,
                  ),
                  _StatCard(
                    title: 'Warranty expiring',
                    value: '9',
                    subtitle: 'Next 30 days',
                    icon: Icons.watch_later_outlined,
                  ),
                ],
              ),
              const SizedBox(height: 24),
              Expanded(
                child: Card(
                  elevation: 3,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
                  child: Padding(
                    padding: const EdgeInsets.all(24),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('Recent service requests', style: textTheme.titleMedium),
                        const SizedBox(height: 16),
                        Expanded(
                          child: ListView.separated(
                            itemCount: _requests.length,
                            separatorBuilder: (_, __) => const Divider(height: 1),
                            itemBuilder: (context, index) {
                              final request = _requests[index];
                              return ListTile(
                                leading: CircleAvatar(
                                  backgroundColor: colorScheme.secondaryContainer,
                                  child: Icon(request.icon, color: colorScheme.onSecondaryContainer),
                                ),
                                title: Text(request.title),
                                subtitle: Text(request.subtitle),
                                trailing: Chip(
                                  label: Text(request.status),
                                  backgroundColor: colorScheme.surfaceVariant,
                                ),
                              );
                            },
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _StatCard extends StatelessWidget {
  const _StatCard({
    required this.title,
    required this.value,
    required this.subtitle,
    required this.icon,
  });

  final String title;
  final String value;
  final String subtitle;
  final IconData icon;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;
    return Material(
      elevation: 2,
      borderRadius: BorderRadius.circular(20),
      color: colorScheme.surface,
      child: InkWell(
        onTap: () {},
        borderRadius: BorderRadius.circular(20),
        child: Container(
          width: 220,
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Icon(icon, color: colorScheme.primary),
              const SizedBox(height: 12),
              Text(value, style: theme.textTheme.headlineMedium),
              const SizedBox(height: 8),
              Text(title, style: theme.textTheme.titleSmall),
              const SizedBox(height: 4),
              Text(subtitle, style: theme.textTheme.bodySmall),
            ],
          ),
        ),
      ),
    );
  }
}

class _RequestItem {
  const _RequestItem({
    required this.title,
    required this.subtitle,
    required this.status,
    required this.icon,
  });

  final String title;
  final String subtitle;
  final String status;
  final IconData icon;
}

const _requests = <_RequestItem>[
  _RequestItem(
    title: 'Projector lamp replacement',
    subtitle: 'Physics Lab · Raised 20 mins ago',
    status: 'Pending',
    icon: Icons.lightbulb_outline,
  ),
  _RequestItem(
    title: 'AC servicing',
    subtitle: 'Library · Assigned to S. Patel',
    status: 'In Progress',
    icon: Icons.ac_unit_rounded,
  ),
  _RequestItem(
    title: 'Furniture repair',
    subtitle: 'Grade 8A · Completed yesterday',
    status: 'Closed',
    icon: Icons.chair_alt_rounded,
  ),
];
