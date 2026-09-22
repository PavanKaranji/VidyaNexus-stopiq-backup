import 'package:flutter/material.dart';

import '../core/theme/colors.dart';
import '../widgets/auth_scope.dart';
import '../widgets/glassmorphic_card.dart';
import '../widgets/neomorphic_button.dart';

class LibrarianProfileScreen extends StatelessWidget {
  const LibrarianProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(title: const Text('Profile')),
      body: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          _buildProfileHeader(context),
          const SizedBox(height: 24),
          _buildStatsCards(context),
          const SizedBox(height: 24),
          _buildInfoCard(context),
          const SizedBox(height: 24),
          _buildActionsSection(context),
          const SizedBox(height: 32),
          _buildLogoutButton(context),
        ],
      ),
    );
  }

  Widget _buildProfileHeader(BuildContext context) {
    final theme = Theme.of(context);
    return Center(
      child: Column(
        children: [
          Container(
            width: 100,
            height: 100,
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [Color(0xFFE91E63), Color(0xFFFF80AB)],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              shape: BoxShape.circle,
              boxShadow: [
                BoxShadow(
                  color: const Color(0xFFE91E63).withValues(alpha: 0.3),
                  blurRadius: 20,
                  offset: const Offset(0, 10),
                ),
              ],
            ),
            child: const Icon(
              Icons.library_books_rounded,
              size: 48,
              color: Colors.white,
            ),
          ),
          const SizedBox(height: 16),
          Text(
            'Mrs. Lakshmi Iyer',
            style: theme.textTheme.titleLarge?.copyWith(
              fontWeight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: 4),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
            decoration: BoxDecoration(
              color: const Color(0xFFE91E63).withValues(alpha: 0.1),
              borderRadius: BorderRadius.circular(20),
            ),
            child: Text(
              'Librarian',
              style: theme.textTheme.labelLarge?.copyWith(
                color: const Color(0xFFE91E63),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildStatsCards(BuildContext context) {
    return Row(
      children: [
        Expanded(
          child: _StatCard(
            label: 'Total Books',
            value: '0',
            icon: Icons.library_books_rounded,
            color: const Color(0xFFE91E63),
          ),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: _StatCard(
            label: 'Active Loans',
            value: '0',
            icon: Icons.swap_horiz_rounded,
            color: const Color(0xFFFFA000),
          ),
        ),
      ],
    );
  }

  Widget _buildInfoCard(BuildContext context) {
    return GlassmorphicCard(
      child: Column(
        children: [
          _buildInfoRow(
            context,
            Icons.email_rounded,
            'Email',
            'librarian@school.edu',
          ),
          const Divider(height: 24),
          _buildInfoRow(
            context,
            Icons.phone_rounded,
            'Phone',
            '+91 98765 67890',
          ),
          const Divider(height: 24),
          _buildInfoRow(context, Icons.badge_rounded, 'Employee ID', 'LIB-007'),
          const Divider(height: 24),
          _buildInfoRow(
            context,
            Icons.access_time_rounded,
            'Library Hours',
            '8:00 AM - 5:00 PM',
          ),
        ],
      ),
    );
  }

  Widget _buildInfoRow(
    BuildContext context,
    IconData icon,
    String label,
    String value,
  ) {
    final theme = Theme.of(context);
    return Row(
      children: [
        Container(
          width: 40,
          height: 40,
          decoration: BoxDecoration(
            color: const Color(0xFFE91E63).withValues(alpha: 0.1),
            borderRadius: BorderRadius.circular(10),
          ),
          child: Icon(icon, color: const Color(0xFFE91E63), size: 20),
        ),
        const SizedBox(width: 16),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                label,
                style: theme.textTheme.bodySmall?.copyWith(
                  color: AppColors.mutedText,
                ),
              ),
              Text(
                value,
                style: theme.textTheme.bodyLarge?.copyWith(
                  fontWeight: FontWeight.w500,
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildActionsSection(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Quick Actions',
          style: Theme.of(
            context,
          ).textTheme.titleMedium?.copyWith(fontWeight: FontWeight.w700),
        ),
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
              child: NeomorphicButton(
                onPressed: () {},
                child: const Column(
                  children: [
                    Icon(
                      Icons.qr_code_scanner_rounded,
                      color: Color(0xFFE91E63),
                    ),
                    SizedBox(height: 8),
                    Text('Scan ISBN', textAlign: TextAlign.center),
                  ],
                ),
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: NeomorphicButton(
                onPressed: () {},
                child: const Column(
                  children: [
                    Icon(Icons.analytics_rounded, color: Color(0xFFE91E63)),
                    SizedBox(height: 8),
                    Text('Reports', textAlign: TextAlign.center),
                  ],
                ),
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: NeomorphicButton(
                onPressed: () {},
                child: const Column(
                  children: [
                    Icon(Icons.settings_rounded, color: Color(0xFFE91E63)),
                    SizedBox(height: 8),
                    Text('Settings', textAlign: TextAlign.center),
                  ],
                ),
              ),
            ),
          ],
        ),
      ],
    );
  }

  Widget _buildLogoutButton(BuildContext context) {
    return ElevatedButton.icon(
      onPressed: () async {
        final controller = AuthScope.read(context);
        await controller.logout();
        if (context.mounted) {
          Navigator.of(
            context,
            rootNavigator: true,
          ).pushNamedAndRemoveUntil('/login', (route) => false);
        }
      },
      style: ElevatedButton.styleFrom(
        backgroundColor: AppColors.negative,
        foregroundColor: Colors.white,
        padding: const EdgeInsets.symmetric(vertical: 16),
      ),
      icon: const Icon(Icons.logout_rounded),
      label: const Text('Logout'),
    );
  }
}

class _StatCard extends StatelessWidget {
  const _StatCard({
    required this.label,
    required this.value,
    required this.icon,
    required this.color,
  });

  final String label;
  final String value;
  final IconData icon;
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(16),
        boxShadow: const [
          BoxShadow(
            color: Color(0x08000000),
            blurRadius: 12,
            offset: Offset(0, 4),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 40,
            height: 40,
            decoration: BoxDecoration(
              color: color.withValues(alpha: 0.15),
              borderRadius: BorderRadius.circular(10),
            ),
            child: Icon(icon, color: color, size: 20),
          ),
          const SizedBox(height: 12),
          Text(
            value,
            style: Theme.of(
              context,
            ).textTheme.headlineSmall?.copyWith(fontWeight: FontWeight.w800),
          ),
          const SizedBox(height: 2),
          Text(
            label,
            style: Theme.of(
              context,
            ).textTheme.bodySmall?.copyWith(color: AppColors.mutedText),
          ),
        ],
      ),
    );
  }
}
