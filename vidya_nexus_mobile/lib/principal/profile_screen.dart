import 'package:flutter/material.dart';

import '../services/logout_service.dart';
import '../theme/colors.dart';
import '../widgets/auth_scope.dart';
import '../widgets/glassmorphic_card.dart';
import '../widgets/neomorphic_button.dart';

class PrincipalProfileScreen extends StatelessWidget {
  const PrincipalProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        title: const Text('Profile'),
      ),
      body: ListView(
        padding: const EdgeInsets.all(20),
        children: [
          _buildProfileHeader(context),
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
                colors: [AppColors.primary, AppColors.gradientEnd],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              shape: BoxShape.circle,
              boxShadow: [
                BoxShadow(
                  color: AppColors.primary.withOpacity(0.3),
                  blurRadius: 20,
                  offset: const Offset(0, 10),
                ),
              ],
            ),
            child: const Icon(
              Icons.person_rounded,
              size: 48,
              color: Colors.white,
            ),
          ),
          const SizedBox(height: 16),
          Text(
            'Dr. Rajesh Kumar',
            style: theme.textTheme.titleLarge?.copyWith(
              fontWeight: FontWeight.w700,
            ),
          ),
          const SizedBox(height: 4),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 6),
            decoration: BoxDecoration(
              color: AppColors.primary.withOpacity(0.1),
              borderRadius: BorderRadius.circular(20),
            ),
            child: Text(
              'Principal',
              style: theme.textTheme.labelLarge?.copyWith(
                color: AppColors.primary,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildInfoCard(BuildContext context) {
    return GlassmorphicCard(
      child: Column(
        children: [
          _buildInfoRow(context, Icons.email_rounded, 'Email', 'principal@school.edu'),
          const Divider(height: 24),
          _buildInfoRow(context, Icons.phone_rounded, 'Phone', '+91 98765 43210'),
          const Divider(height: 24),
          _buildInfoRow(context, Icons.badge_rounded, 'Employee ID', 'PRIN-001'),
          const Divider(height: 24),
          _buildInfoRow(context, Icons.calendar_today_rounded, 'Joined', 'Aug 15, 2018'),
        ],
      ),
    );
  }

  Widget _buildInfoRow(BuildContext context, IconData icon, String label, String value) {
    final theme = Theme.of(context);
    return Row(
      children: [
        Container(
          width: 40,
          height: 40,
          decoration: BoxDecoration(
            color: AppColors.primary.withOpacity(0.1),
            borderRadius: BorderRadius.circular(10),
          ),
          child: Icon(icon, color: AppColors.primary, size: 20),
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
          style: Theme.of(context).textTheme.titleMedium?.copyWith(
                fontWeight: FontWeight.w700,
              ),
        ),
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
              child: NeomorphicButton(
                onPressed: () {},
                child: Column(
                  children: [
                    Icon(Icons.settings_rounded, color: AppColors.neonPurple),
                    SizedBox(height: 8),
                    Text('Settings', textAlign: TextAlign.center, style: TextStyle(color: AppColors.text)),
                  ],
                ),
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: NeomorphicButton(
                onPressed: () {},
                child: Column(
                  children: [
                    Icon(Icons.help_rounded, color: AppColors.neonPurple),
                    SizedBox(height: 8),
                    Text('Help', textAlign: TextAlign.center, style: TextStyle(color: AppColors.text)),
                  ],
                ),
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: NeomorphicButton(
                onPressed: () {},
                child: Column(
                  children: [
                    Icon(Icons.info_rounded, color: AppColors.neonPurple),
                    SizedBox(height: 8),
                    Text('About', textAlign: TextAlign.center, style: TextStyle(color: AppColors.text)),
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
          Navigator.of(context, rootNavigator: true).pushNamedAndRemoveUntil('/login', (route) => false);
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
