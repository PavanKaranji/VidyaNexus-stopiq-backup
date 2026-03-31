import 'package:flutter/material.dart';

class UsersScreen extends StatelessWidget {
  const UsersScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: ListView.separated(
          padding: const EdgeInsets.all(24),
          itemCount: _users.length,
          separatorBuilder: (_, __) => const SizedBox(height: 12),
          itemBuilder: (context, index) {
            final user = _users[index];
            return Card(
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
              child: ListTile(
                leading: CircleAvatar(child: Text(user.initials)),
                title: Text(user.name),
                subtitle: Text('${user.role} • ${user.email}'),
                trailing: IconButton(
                  icon: const Icon(Icons.more_vert_rounded),
                  onPressed: () {},
                ),
              ),
            );
          },
        ),
      ),
    );
  }
}

class _UserRow {
  const _UserRow({
    required this.name,
    required this.email,
    required this.role,
  });

  String get initials => name.isNotEmpty
      ? name
          .split(' ')
          .where((part) => part.isNotEmpty)
          .take(2)
          .map((part) => part[0])
          .join()
          .toUpperCase()
      : 'VN';

  final String name;
  final String email;
  final String role;
}

const _users = <_UserRow>[
  _UserRow(name: 'Pavan Sharma', email: 'pavan.sharma@vidyanexus.edu', role: 'Teacher'),
  _UserRow(name: 'Rahul Verma', email: 'rahul.verma@vidyanexus.edu', role: 'Maintenance'),
  _UserRow(name: 'Anita Rao', email: 'anita.rao@mail.com', role: 'Parent'),
];
