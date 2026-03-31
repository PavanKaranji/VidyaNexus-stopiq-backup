import 'package:flutter/material.dart';

class ServiceRequestsScreen extends StatelessWidget {
  const ServiceRequestsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final colorScheme = Theme.of(context).colorScheme;
    return DefaultTabController(
      length: 2,
      child: Scaffold(
        appBar: AppBar(
          title: const Text('Service requests'),
          bottom: const TabBar(
            tabs: [
              Tab(text: 'List'),
              Tab(text: 'Board'),
            ],
          ),
        ),
        body: TabBarView(
          children: [
            ListView.separated(
              padding: const EdgeInsets.all(16),
              itemCount: _requests.length,
              separatorBuilder: (_, __) => const SizedBox(height: 12),
              itemBuilder: (context, index) {
                final request = _requests[index];
                return Material(
                  elevation: 2,
                  borderRadius: BorderRadius.circular(16),
                  child: ListTile(
                    title: Text(request.title),
                    subtitle: Text('${request.asset} • ${request.priority}'),
                    trailing: Chip(label: Text(request.status)),
                    onTap: () {},
                  ),
                );
              },
            ),
            Padding(
              padding: const EdgeInsets.all(16),
              child: Row(
                children: _columns.map((column) {
                  final items = _requests.where((req) => req.status == column).toList();
                  return Expanded(
                    child: Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 8),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(column, style: Theme.of(context).textTheme.titleMedium),
                          const SizedBox(height: 8),
                          Expanded(
                            child: DecoratedBox(
                              decoration: BoxDecoration(
                                color: colorScheme.surfaceVariant,
                                borderRadius: BorderRadius.circular(16),
                              ),
                              child: ListView.builder(
                                itemCount: items.length,
                                itemBuilder: (context, index) {
                                  final item = items[index];
                                  return Card(
                                    margin: const EdgeInsets.all(8),
                                    child: ListTile(
                                      title: Text(item.title),
                                      subtitle: Text(item.asset),
                                    ),
                                  );
                                },
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  );
                }).toList(),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _Request {
  const _Request({
    required this.title,
    required this.asset,
    required this.priority,
    required this.status,
  });

  final String title;
  final String asset;
  final String priority;
  final String status;
}

const _requests = <_Request>[
  _Request(
    title: 'Replace HDMI cable',
    asset: 'AV Cart · Block B',
    priority: 'Medium priority',
    status: 'Pending',
  ),
  _Request(
    title: 'Fix lab sink leakage',
    asset: 'Chemistry Lab',
    priority: 'High priority',
    status: 'In Progress',
  ),
  _Request(
    title: 'Clean air filters',
    asset: 'Server Room',
    priority: 'Low priority',
    status: 'Completed',
  ),
];

const _columns = ['Pending', 'In Progress', 'Completed'];
