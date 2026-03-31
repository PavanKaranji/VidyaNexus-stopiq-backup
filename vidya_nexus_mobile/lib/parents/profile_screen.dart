import 'dart:ui';

import 'package:flutter/material.dart';

import '../theme/colors.dart';
import '../theme/layout.dart';
import '../services/logout_service.dart';

class ParentProfileScreen extends StatefulWidget {
  const ParentProfileScreen({super.key});

  @override
  State<ParentProfileScreen> createState() => _ParentProfileScreenState();
}

class _ParentProfileScreenState extends State<ParentProfileScreen> {
  final _formKey = GlobalKey<FormState>();
  final List<String> _ids = ['Aadhaar • 1234 5678 9012', 'School ID • VN-0042'];
  bool _notifications = true;

  @override
  Widget build(BuildContext context) {
    final padding = AppSpacing.responsiveScreenPadding(context);
    final theme = Theme.of(context);
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            colors: [AppColors.background, AppColors.backgroundAlt],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
        ),
        child: Form(
          key: _formKey,
          child: ListView(
            padding: padding.copyWith(bottom: AppSpacing.large),
            children: [
              Text(
                'Profile & Settings',
                style: theme.textTheme.headlineMedium?.copyWith(
                  color: AppColors.text,
                ),
              ),
              const SizedBox(height: AppSpacing.base),
              _buildTextField(label: 'Full name', hint: 'Parent name'),
              const SizedBox(height: AppSpacing.base),
              _buildTextField(
                label: 'Email',
                hint: 'parent@example.com',
                keyboardType: TextInputType.emailAddress,
              ),
              const SizedBox(height: AppSpacing.base),
              _buildTextField(
                label: 'Phone number',
                hint: '+91 98765 43210',
                keyboardType: TextInputType.phone,
              ),
              const SizedBox(height: AppSpacing.large),
              Text(
                'Identifiers',
                style: theme.textTheme.titleMedium?.copyWith(
                  color: AppColors.text,
                ),
              ),
              const SizedBox(height: AppSpacing.small),
              Wrap(
                spacing: AppSpacing.small,
                runSpacing: AppSpacing.small,
                children:
                    _ids
                        .map(
                          (id) => _GlassChip(
                            label: id,
                            onDeleted: () => setState(() => _ids.remove(id)),
                          ),
                        )
                        .toList(),
              ),
              const SizedBox(height: AppSpacing.large),
              Semantics(
                label: 'Notifications toggle',
                child: SwitchListTile(
                  title: Text('Notifications', style: TextStyle(color: AppColors.text, fontWeight: FontWeight.w500)),
                  subtitle: Text('Receive homework, fee and memo alerts', style: TextStyle(color: AppColors.mutedText)),
                  value: _notifications,
                  onChanged: (value) => setState(() => _notifications = value),
                  activeColor: AppColors.neonPurple,
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(AppSpacing.cardRadius),
                  ),
                ),
              ),
              const SizedBox(height: AppSpacing.large),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  onPressed: _save,
                  child: const Text('Save changes'),
                ),
              ),
              const SizedBox(height: AppSpacing.base),
              SizedBox(
                width: double.infinity,
                child: OutlinedButton(
                  style: OutlinedButton.styleFrom(
                    foregroundColor: AppColors.negative,
                    side: const BorderSide(color: AppColors.negative),
                  ),
                  onPressed: _confirmLogout,
                  child: const Text('Logout'),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildTextField({
    required String label,
    required String hint,
    TextInputType? keyboardType,
  }) {
    return TextFormField(
      keyboardType: keyboardType,
      style: const TextStyle(color: AppColors.text),
      decoration: InputDecoration(
        labelText: label,
        hintText: hint,
        floatingLabelBehavior: FloatingLabelBehavior.auto,
        labelStyle: const TextStyle(color: AppColors.mutedText, fontWeight: FontWeight.w500),
        hintStyle: TextStyle(color: AppColors.mutedText.withOpacity(0.6)),
      ),
      validator:
          (value) => (value == null || value.isEmpty) ? 'Required field' : null,
    );
  }

  void _save() {
    if (_formKey.currentState?.validate() ?? false) {
      ScaffoldMessenger.of(
        context,
      ).showSnackBar(const SnackBar(content: Text('Profile updated')));
    }
  }

  Future<void> _confirmLogout() async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (context) {
        return Center(
          child: TweenAnimationBuilder<double>(
            tween: Tween(begin: 0.85, end: 1),
            duration: const Duration(milliseconds: 220),
            curve: Curves.easeOutBack,
            builder:
                (context, value, child) =>
                    Transform.scale(scale: value, child: child),
            child: AlertDialog(
              title: const Text('Ready to logout?'),
              content: const Text(
                'You will need to sign in again to access your child’s updates.',
              ),
              actions: [
                TextButton(
                  onPressed: () => Navigator.of(context).pop(false),
                  child: const Text('Cancel'),
                ),
                FilledButton(
                  onPressed: () => Navigator.of(context).pop(true),
                  child: const Text('Logout'),
                ),
              ],
            ),
          ),
        );
      },
    );
    if (confirmed == true && mounted) {
      await LogoutScope.of(context).logout(context);
    }
  }
}

class _GlassChip extends StatelessWidget {
  const _GlassChip({required this.label, required this.onDeleted});

  final String label;
  final VoidCallback onDeleted;

  @override
  Widget build(BuildContext context) {
    return Semantics(
      label: label,
      child: ClipRRect(
        borderRadius: BorderRadius.circular(20),
        child: BackdropFilter(
          filter: ImageFilter.blur(sigmaX: 12, sigmaY: 12),
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(20),
              color: Colors.white.withOpacity(0.7),
              border: Border.all(
                color: Colors.white.withOpacity(0.4),
                width: 0.6,
              ),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  label,
                  style: Theme.of(
                    context,
                  ).textTheme.bodySmall?.copyWith(color: AppColors.text),
                ),
                const SizedBox(width: 8),
                IconButton(
                  icon: const Icon(Icons.close_rounded, size: 16),
                  padding: EdgeInsets.zero,
                  constraints: const BoxConstraints(
                    minWidth: 24,
                    minHeight: 24,
                  ),
                  onPressed: onDeleted,
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
