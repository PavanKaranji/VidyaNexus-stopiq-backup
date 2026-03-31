import 'dart:ui';

import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import 'controllers/auth_controller.dart';
import 'models/user_role.dart';
import 'theme/colors.dart';
import 'widgets/auth_scope.dart';

enum _LoginMode { staff, parent }

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> with TickerProviderStateMixin {
  final _formKey = GlobalKey<FormState>();
  final _identifierController = TextEditingController();
  final _passwordController = TextEditingController();
  final _otpController = TextEditingController();
  late final TabController _tabController;
  _LoginMode _mode = _LoginMode.staff;
  bool _useOtp = false;
  bool _isSubmitting = false;
  String _selectedLanguage = 'en';

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 2, vsync: this)
      ..addListener(() {
        if (_tabController.indexIsChanging) {
          return;
        }
        setState(() {
          _mode = _tabController.index == 0 ? _LoginMode.staff : _LoginMode.parent;
          _useOtp = false;
        });
      });
  }

  @override
  void dispose() {
    _tabController.dispose();
    _identifierController.dispose();
    _passwordController.dispose();
    _otpController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Scaffold(
      backgroundColor: AppColors.background,
      body: SafeArea(
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 520),
            child: SingleChildScrollView(
              padding: const EdgeInsets.all(24),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  _buildHero(),
                  ShaderMask(
                    shaderCallback: (bounds) => AppColors.primaryGradient.createShader(bounds),
                    child: Text(
                      'VidyaNexus',
                      style: GoogleFonts.poppins(
                        fontSize: 28,
                        fontWeight: FontWeight.w700,
                        color: Colors.white,
                      ),
                    ),
                  ),
                  const SizedBox(height: 24),
                  Container(
                    decoration: _glassDecoration(theme),
                    child: Column(
                      children: [
                        _buildTabs(theme),
                        SizedBox(
                          height: 360,
                          child: TabBarView(
                            controller: _tabController,
                            physics: const NeverScrollableScrollPhysics(),
                            children: [
                              _buildStaffForm(theme),
                              _buildParentForm(theme),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 24),
                  DropdownButtonFormField<String>(
                    value: _selectedLanguage,
                    decoration: const InputDecoration(labelText: 'Language'),
                    items: const [
                      DropdownMenuItem(value: 'en', child: Text('English')),
                      DropdownMenuItem(value: 'hi', child: Text('Hindi')),
                    ],
                    onChanged: (value) => setState(() => _selectedLanguage = value ?? 'en'),
                  ),
                  const SizedBox(height: 24),
                  Text('Powered by VidyaNexus © 2025', style: theme.textTheme.bodySmall?.copyWith(color: AppColors.mutedText)),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  BoxDecoration _glassDecoration(ThemeData theme) {
    final colorScheme = theme.colorScheme;
    return BoxDecoration(
      gradient: LinearGradient(
        colors: [
          colorScheme.surface.withOpacity(0.85),
          colorScheme.surface.withOpacity(0.65),
        ],
        begin: Alignment.topLeft,
        end: Alignment.bottomRight,
      ),
      borderRadius: BorderRadius.circular(28),
      border: Border.all(color: Colors.white.withOpacity(0.3), width: 0.6),
      boxShadow: const [
        BoxShadow(blurRadius: 12, offset: Offset(0, 12), color: Color(0x1A000000)),
      ],
    );
  }

  Widget _buildTabs(ThemeData theme) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(28),
      child: BackdropFilter(
        filter: ImageFilter.blur(sigmaX: 18, sigmaY: 18),
        child: Column(
          children: [
            TabBar(
              controller: _tabController,
              indicatorPadding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
              indicator: BoxDecoration(
                borderRadius: BorderRadius.circular(18),
                gradient: const LinearGradient(
                  colors: [AppColors.primary, AppColors.gradientEnd],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
              ),
              labelColor: Colors.white,
              unselectedLabelColor: theme.textTheme.titleMedium?.color?.withOpacity(0.6),
              tabs: const [
                Tab(text: 'Staff Login'),
                Tab(text: 'Parent Login'),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildStaffForm(ThemeData theme) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(24, 20, 24, 24),
      child: Form(
        key: _formKey,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text('Staff credentials', style: theme.textTheme.titleMedium),
            const SizedBox(height: 12),
            TextFormField(
              controller: _identifierController,
              decoration: const InputDecoration(
                labelText: 'Institution email',
                prefixIcon: Icon(Icons.person_outline_rounded),
              ),
              validator: (value) {
                if (value == null || value.trim().isEmpty) {
                  return 'Please enter your email';
                }
                if (!value.contains('@')) {
                  return 'Enter a valid email';
                }
                return null;
              },
            ),
            const SizedBox(height: 16),
            TextFormField(
              controller: _passwordController,
              obscureText: true,
              decoration: const InputDecoration(
                labelText: 'Password',
                prefixIcon: Icon(Icons.lock_outline_rounded),
              ),
              validator: (value) {
                if (value == null || value.isEmpty) {
                  return 'Enter your password';
                }
                return null;
              },
            ),
            const Spacer(),
            _buildSubmitBar(),
          ],
        ),
      ),
    );
  }

  Widget _buildParentForm(ThemeData theme) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(24, 20, 24, 24),
      child: Form(
        key: _formKey,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text('Parent access', style: theme.textTheme.titleMedium),
            const SizedBox(height: 12),
            Text(
              'Securely access your child’s dashboard with your registered phone or email. You may use an OTP when sent by the school.',
              style: theme.textTheme.bodySmall,
            ),
            const SizedBox(height: 16),
            TextFormField(
              controller: _identifierController,
              decoration: const InputDecoration(
                labelText: 'Phone or email',
                prefixIcon: Icon(Icons.phone_iphone_rounded),
              ),
              validator: (value) {
                if (value == null || value.trim().isEmpty) {
                  return 'Enter your registered phone or email';
                }
                return null;
              },
            ),
            const SizedBox(height: 16),
            AnimatedSwitcher(
              duration: const Duration(milliseconds: 250),
              transitionBuilder: (child, animation) => FadeTransition(opacity: animation, child: child),
              child: _useOtp
                  ? TextFormField(
                      key: const ValueKey('otp'),
                      controller: _otpController,
                      keyboardType: TextInputType.number,
                      decoration: const InputDecoration(
                        labelText: 'One time password',
                        prefixIcon: Icon(Icons.sms_rounded),
                      ),
                      validator: (value) {
                        if (value == null || value.trim().isEmpty) {
                          return 'Enter the OTP shared with you';
                        }
                        if (value.trim().length < 4) {
                          return 'Enter a valid OTP';
                        }
                        return null;
                      },
                    )
                  : TextFormField(
                      key: const ValueKey('password'),
                      controller: _passwordController,
                      obscureText: true,
                      decoration: const InputDecoration(
                        labelText: 'Password',
                        prefixIcon: Icon(Icons.lock_outline_rounded),
                      ),
                      validator: (value) {
                        if (value == null || value.isEmpty) {
                          return 'Enter your password';
                        }
                        return null;
                      },
                    ),
            ),
            const SizedBox(height: 12),
            Align(
              alignment: Alignment.centerLeft,
              child: SegmentedButton<bool>(
                segments: const [
                  ButtonSegment(value: false, label: Text('Password')),
                  ButtonSegment(value: true, label: Text('OTP')),
                ],
                selected: {_useOtp},
                onSelectionChanged: (selection) => setState(() => _useOtp = selection.first),
              ),
            ),
            const Spacer(),
            _buildSubmitBar(),
          ],
        ),
      ),
    );
  }

  Widget _buildSubmitBar() {
    return Column(
      children: [
        ElevatedButton(
          onPressed: _isSubmitting ? null : _submit,
          child: _isSubmitting
              ? const SizedBox(
                  height: 20,
                  width: 20,
                  child: CircularProgressIndicator(strokeWidth: 2, valueColor: AlwaysStoppedAnimation<Color>(Colors.white)),
                )
              : const Text('Sign in'),
        ),
        const SizedBox(height: 12),
        TextButton(
          onPressed: _isSubmitting ? null : () {},
          child: const Text('Forgot credentials?'),
        ),
      ],
    );
  }

  Widget _buildHero() {
    return Hero(
      tag: 'logo',
      child: Container(
        width: 96,
        height: 96,
        decoration: const BoxDecoration(
          shape: BoxShape.circle,
          gradient: LinearGradient(
            colors: [AppColors.primary, AppColors.gradientEnd],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
        ),
      ),
    );
  }

  Future<void> _submit() async {
    if (!_formKey.currentState!.validate()) {
      return;
    }
    final controller = AuthScope.read(context);
    final role = _mode == _LoginMode.parent ? UserRole.parent : UserRole.teacher;
    final secret = role == UserRole.parent && _useOtp ? _otpController.text.trim() : _passwordController.text.trim();

    setState(() => _isSubmitting = true);
    try {
      await controller.login(
        identifier: _identifierController.text.trim(),
        secret: secret,
        role: role,
      );
    } finally {
      if (mounted) {
        setState(() => _isSubmitting = false);
      }
    }
    if (!mounted) {
      return;
    }

    final state = controller.state;
    if (state.isAuthenticated) {
      final resolvedRole = state.user?.role ?? role;
      final route = _routeForRole(resolvedRole);
      if (route == null) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Your role is not yet supported in this build.')),
        );
        await controller.logout();
        return;
      }
      Navigator.of(context).pushReplacementNamed(route);
      return;
    }
    if (state.status == AuthStatus.failure) {
      final message = state.errorMessage ?? 'Unable to sign in. Please try again.';
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(message)),
      );
    }
  }

  String? _routeForRole(UserRole role) {
    // Use the dashboardRoute defined on the role itself
    return role.dashboardRoute;
  }
}
