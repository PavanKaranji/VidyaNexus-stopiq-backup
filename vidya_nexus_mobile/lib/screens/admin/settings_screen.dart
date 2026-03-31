import 'package:flutter/material.dart';

class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.all(24),
          children: const [
            _SettingsSection(
              title: 'Branding',
              children: [
                SwitchListTile.adaptive(
                  value: true,
                  onChanged: null,
                  title: Text('Enable dark mode auto-switch'),
                ),
                ListTile(
                  title: Text('Primary color'),
                  trailing: CircleAvatar(backgroundColor: Colors.blue),
                ),
              ],
            ),
            _SettingsSection(
              title: 'Security',
              children: [
                SwitchListTile.adaptive(
                  value: false,
                  onChanged: null,
                  title: Text('Require 2FA for staff'),
                ),
                ListTile(
                  title: Text('Reset maintenance PINs'),
                  trailing: Icon(Icons.arrow_forward_ios_rounded),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _SettingsSection extends StatelessWidget {
  const _SettingsSection({required this.title, required this.children});

  final String title;
  final List<Widget> children;

  @override
  Widget build(BuildContext context) {
    return Card(
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title, style: Theme.of(context).textTheme.titleMedium),
            const SizedBox(height: 12),
            ...children,
          ],
        ),
      ),
    );
  }
}
