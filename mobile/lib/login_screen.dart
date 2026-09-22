import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import 'providers/auth_controller.dart';
import 'models/user_role.dart';
import 'core/theme/saas_tokens.dart';
import 'widgets/auth_scope.dart';

enum _LoginMode { staff, parent }

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen>
    with TickerProviderStateMixin {
  final _formKey = GlobalKey<FormState>();
  final _identifierController = TextEditingController();
  final _passwordController = TextEditingController();
  final _otpController = TextEditingController();
  late final TabController _tabController;
  _LoginMode _mode = _LoginMode.staff;
  bool _useOtp = false;
  bool _isOtpSent = false;
  bool _isSubmitting = false;
  String _selectedLanguage = 'en';

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 2, vsync: this)..addListener(() {
      if (_tabController.indexIsChanging) {
        return;
      }
      setState(() {
        _mode =
            _tabController.index == 0 ? _LoginMode.staff : _LoginMode.parent;
        _useOtp = false;
        _isOtpSent = false;
        _otpController.clear();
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
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            colors: [
              SaaSColors.gradientStart,
              SaaSColors.primaryLight,
              SaaSColors.gradientEnd,
            ],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
        ),
        child: SafeArea(
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 520),
              child: SingleChildScrollView(
                padding: const EdgeInsets.all(24),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.center,
                  children: [
                    _buildHero(),
                    const SizedBox(height: 8),
                    Text(
                      'VidyaNexus',
                      style: GoogleFonts.inter(
                        fontSize: 28,
                        fontWeight: FontWeight.w800,
                        color: Colors.white,
                        letterSpacing: -0.5,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      'School ERP — Sign in to continue',
                      style: GoogleFonts.inter(
                        fontSize: 14,
                        color: Colors.white.withValues(alpha: 0.7),
                      ),
                    ),
                    const SizedBox(height: 28),
                    Container(
                      decoration: _glassDecoration(theme),
                      child: Column(
                        children: [
                          _buildTabs(theme),
                          SizedBox(
                            height: 420,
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
                    Container(
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(SaaSRadii.md),
                        border: Border.all(color: SaaSColors.borderLight),
                      ),
                      child: DropdownButtonFormField<String>(
                        initialValue: _selectedLanguage,
                        decoration: InputDecoration(
                          labelText: 'Language',
                          labelStyle: TextStyle(color: SaaSColors.textMuted),
                          border: InputBorder.none,
                          contentPadding: const EdgeInsets.symmetric(
                            horizontal: 16,
                            vertical: 8,
                          ),
                        ),
                        dropdownColor: Colors.white,
                        items: const [
                          DropdownMenuItem(value: 'en', child: Text('English')),
                          DropdownMenuItem(value: 'hi', child: Text('Hindi')),
                        ],
                        onChanged:
                            (value) => setState(
                              () => _selectedLanguage = value ?? 'en',
                            ),
                      ),
                    ),
                    const SizedBox(height: 24),
                    Text(
                      'Powered by VidyaNexus © 2025',
                      style: GoogleFonts.inter(
                        fontSize: 12,
                        color: Colors.white.withValues(alpha: 0.5),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }

  BoxDecoration _glassDecoration(ThemeData theme) {
    return BoxDecoration(
      color: Colors.white,
      borderRadius: BorderRadius.circular(SaaSRadii.xl),
      boxShadow: [
        BoxShadow(
          blurRadius: 32,
          offset: const Offset(0, 12),
          color: const Color(0x1A1E3A8A),
        ),
      ],
    );
  }

  Widget _buildTabs(ThemeData theme) {
    return Container(
      decoration: BoxDecoration(
        color: SaaSColors.surfaceMutedLight,
        borderRadius: const BorderRadius.vertical(top: Radius.circular(20)),
      ),
      child: TabBar(
        controller: _tabController,
        indicatorPadding: const EdgeInsets.symmetric(
          horizontal: 16,
          vertical: 8,
        ),
        indicator: BoxDecoration(
          borderRadius: BorderRadius.circular(SaaSRadii.md),
          gradient: const LinearGradient(
            colors: [SaaSColors.gradientStart, SaaSColors.primaryLight],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
          boxShadow: [
            BoxShadow(
              color: SaaSColors.primary.withValues(alpha: 0.3),
              blurRadius: 8,
              offset: const Offset(0, 2),
            ),
          ],
        ),
        labelColor: Colors.white,
        unselectedLabelColor: SaaSColors.textMuted,
        labelStyle: GoogleFonts.inter(
          fontWeight: FontWeight.w600,
          fontSize: 14,
        ),
        unselectedLabelStyle: GoogleFonts.inter(
          fontWeight: FontWeight.w500,
          fontSize: 14,
        ),
        tabs: const [Tab(text: 'Staff Login'), Tab(text: 'Parent Login')],
      ),
    );
  }

  Widget _buildStaffForm(ThemeData theme) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(24, 24, 24, 24),
      child: Form(
        key: _formKey,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              'Staff credentials',
              style: GoogleFonts.inter(
                fontSize: 16,
                fontWeight: FontWeight.w700,
                color: SaaSColors.textStrong,
              ),
            ),
            const SizedBox(height: 16),
            TextFormField(
              controller: _identifierController,
              decoration: InputDecoration(
                labelText: 'Institution email or phone',
                prefixIcon: Icon(
                  Icons.person_outline_rounded,
                  color: SaaSColors.textMuted,
                ),
                filled: true,
                fillColor: SaaSColors.surfaceMutedLight,
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(SaaSRadii.md),
                  borderSide: BorderSide(color: SaaSColors.borderLight),
                ),
                enabledBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(SaaSRadii.md),
                  borderSide: BorderSide(color: SaaSColors.borderLight),
                ),
                focusedBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(SaaSRadii.md),
                  borderSide: BorderSide(
                    color: SaaSColors.primaryLight,
                    width: 1.5,
                  ),
                ),
              ),
              validator: (value) {
                if (value == null || value.trim().isEmpty) {
                  return 'Please enter your email or phone';
                }
                if (!_useOtp && !value.contains('@')) {
                  return 'Enter a valid email';
                }
                if (_useOtp && !_looksLikePhone(value)) {
                  return 'Enter a valid phone number';
                }
                return null;
              },
            ),
            const SizedBox(height: 16),
            _buildCredentialField(),
            const SizedBox(height: 12),
            _buildAuthMethodToggle(),
            if (_isOtpSent) ...[const SizedBox(height: 8), _buildOtpSpamNote()],
            const Spacer(),
            _buildSubmitBar(),
          ],
        ),
      ),
    );
  }

  Widget _buildCredentialField() {
    return AnimatedSwitcher(
      duration: const Duration(milliseconds: 250),
      transitionBuilder:
          (child, animation) =>
              FadeTransition(opacity: animation, child: child),
      child:
          _useOtp
              ? (!_isOtpSent
                  ? const SizedBox.shrink(key: ValueKey('otp-hidden'))
                  : TextFormField(
                    key: const ValueKey('otp'),
                    controller: _otpController,
                    keyboardType: TextInputType.number,
                    decoration: InputDecoration(
                      labelText: 'One time password',
                      prefixIcon: Icon(
                        Icons.sms_rounded,
                        color: SaaSColors.textMuted,
                      ),
                      filled: true,
                      fillColor: SaaSColors.surfaceMutedLight,
                      border: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(SaaSRadii.md),
                        borderSide: BorderSide(color: SaaSColors.borderLight),
                      ),
                      enabledBorder: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(SaaSRadii.md),
                        borderSide: BorderSide(color: SaaSColors.borderLight),
                      ),
                      focusedBorder: OutlineInputBorder(
                        borderRadius: BorderRadius.circular(SaaSRadii.md),
                        borderSide: BorderSide(
                          color: SaaSColors.primaryLight,
                          width: 1.5,
                        ),
                      ),
                    ),
                    enabled: _isOtpSent,
                    validator: (value) {
                      if (!_isOtpSent) return null;
                      if (value == null || value.trim().isEmpty) {
                        return 'Enter the OTP sent to your phone';
                      }
                      if (value.trim().length < 4) {
                        return 'Enter a valid OTP';
                      }
                      return null;
                    },
                  ))
              : TextFormField(
                key: const ValueKey('password'),
                controller: _passwordController,
                obscureText: true,
                decoration: InputDecoration(
                  labelText: 'Password',
                  prefixIcon: Icon(
                    Icons.lock_outline_rounded,
                    color: SaaSColors.textMuted,
                  ),
                  filled: true,
                  fillColor: SaaSColors.surfaceMutedLight,
                  border: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(SaaSRadii.md),
                    borderSide: BorderSide(color: SaaSColors.borderLight),
                  ),
                  enabledBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(SaaSRadii.md),
                    borderSide: BorderSide(color: SaaSColors.borderLight),
                  ),
                  focusedBorder: OutlineInputBorder(
                    borderRadius: BorderRadius.circular(SaaSRadii.md),
                    borderSide: BorderSide(
                      color: SaaSColors.primaryLight,
                      width: 1.5,
                    ),
                  ),
                ),
                validator: (value) {
                  if (value == null || value.isEmpty) {
                    return 'Enter your password';
                  }
                  return null;
                },
              ),
    );
  }

  Widget _buildAuthMethodToggle() {
    return Align(
      alignment: Alignment.centerLeft,
      child: SegmentedButton<bool>(
        segments: const [
          ButtonSegment(value: false, label: Text('Password')),
          ButtonSegment(value: true, label: Text('Phone OTP')),
        ],
        selected: {_useOtp},
        style: ButtonStyle(
          backgroundColor: WidgetStateProperty.resolveWith((states) {
            if (states.contains(WidgetState.selected)) {
              return SaaSColors.primary;
            }
            return SaaSColors.surfaceMutedLight;
          }),
          foregroundColor: WidgetStateProperty.resolveWith((states) {
            if (states.contains(WidgetState.selected)) {
              return Colors.white;
            }
            return SaaSColors.textMuted;
          }),
        ),
        onSelectionChanged:
            _isSubmitting
                ? null
                : (selection) => setState(() {
                  _useOtp = selection.first;
                  _isOtpSent = false;
                  _otpController.clear();
                }),
      ),
    );
  }

  Widget _buildParentForm(ThemeData theme) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(24, 24, 24, 24),
      child: Form(
        key: _formKey,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              'Parent access',
              style: GoogleFonts.inter(
                fontSize: 16,
                fontWeight: FontWeight.w700,
                color: SaaSColors.textStrong,
              ),
            ),
            const SizedBox(height: 8),
            Text(
              'Securely access every child linked to your registered phone or email.',
              style: GoogleFonts.inter(
                fontSize: 13,
                color: SaaSColors.textMuted,
              ),
            ),
            const SizedBox(height: 16),
            TextFormField(
              controller: _identifierController,
              decoration: InputDecoration(
                labelText: 'Phone or email',
                prefixIcon: Icon(
                  Icons.phone_iphone_rounded,
                  color: SaaSColors.textMuted,
                ),
                filled: true,
                fillColor: SaaSColors.surfaceMutedLight,
                border: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(SaaSRadii.md),
                  borderSide: BorderSide(color: SaaSColors.borderLight),
                ),
                enabledBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(SaaSRadii.md),
                  borderSide: BorderSide(color: SaaSColors.borderLight),
                ),
                focusedBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(SaaSRadii.md),
                  borderSide: BorderSide(
                    color: SaaSColors.primaryLight,
                    width: 1.5,
                  ),
                ),
              ),
              validator: (value) {
                if (value == null || value.trim().isEmpty) {
                  return 'Enter your registered phone or email';
                }
                if (!_useOtp && !value.contains('@')) {
                  return 'Enter a valid email';
                }
                if (_useOtp && !_looksLikePhone(value)) {
                  return 'Enter a valid phone number';
                }
                return null;
              },
            ),
            const SizedBox(height: 16),
            _buildCredentialField(),
            const SizedBox(height: 12),
            _buildAuthMethodToggle(),
            if (_isOtpSent) ...[const SizedBox(height: 8), _buildOtpSpamNote()],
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
        Container(
          width: double.infinity,
          height: 50,
          decoration: BoxDecoration(
            gradient:
                _isSubmitting
                    ? null
                    : const LinearGradient(
                      colors: [
                        SaaSColors.gradientStart,
                        SaaSColors.primaryLight,
                      ],
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                    ),
            color:
                _isSubmitting ? SaaSColors.primaryLight.withValues(alpha: 0.5) : null,
            borderRadius: BorderRadius.circular(SaaSRadii.md),
            boxShadow:
                _isSubmitting
                    ? null
                    : [
                      BoxShadow(
                        color: SaaSColors.primary.withValues(alpha: 0.3),
                        blurRadius: 12,
                        offset: const Offset(0, 4),
                      ),
                    ],
          ),
          child: ElevatedButton(
            onPressed: _isSubmitting ? null : _submit,
            style: ElevatedButton.styleFrom(
              backgroundColor: Colors.transparent,
              shadowColor: Colors.transparent,
              shape: RoundedRectangleBorder(
                borderRadius: BorderRadius.circular(SaaSRadii.md),
              ),
            ),
            child:
                _isSubmitting
                    ? const SizedBox(
                      height: 20,
                      width: 20,
                      child: CircularProgressIndicator(
                        strokeWidth: 2,
                        valueColor: AlwaysStoppedAnimation<Color>(Colors.white),
                      ),
                    )
                    : Text(
                      _submitLabel,
                      style: GoogleFonts.inter(
                        fontWeight: FontWeight.w600,
                        fontSize: 15,
                        color: Colors.white,
                      ),
                    ),
          ),
        ),
        const SizedBox(height: 12),
        TextButton(
          onPressed: _isSubmitting ? null : () {},
          child: Text(
            'Forgot credentials?',
            style: GoogleFonts.inter(
              color: SaaSColors.primary,
              fontWeight: FontWeight.w600,
            ),
          ),
        ),
        const SizedBox(height: 12),
      ],
    );
  }

  Widget _buildOtpSpamNote() {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: const Color(0xFFFFFBEB),
        borderRadius: BorderRadius.circular(SaaSRadii.md),
        border: Border.all(color: const Color(0xFFFDE68A)),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Icon(
            Icons.sms_failed_outlined,
            size: 18,
            color: Color(0xFFD97706),
          ),
          const SizedBox(width: 8),
          Expanded(
            child: RichText(
              text: TextSpan(
                style: GoogleFonts.inter(
                  fontSize: 12,
                  height: 1.35,
                  color: const Color(0xFF92400E),
                ),
                children: const [
                  TextSpan(
                    text:
                        'OTP sent to the registered phone. If it is not visible, check SMS Spam and mark it as ',
                  ),
                  TextSpan(
                    text: 'not spam',
                    style: TextStyle(
                      color: Color(0xFFDC2626),
                      fontWeight: FontWeight.w800,
                    ),
                  ),
                  TextSpan(text: '.'),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildHero() {
    return Hero(
      tag: 'logo',
      child: Container(
        width: 80,
        height: 80,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(22),
          gradient: const LinearGradient(
            colors: [SaaSColors.gradientStart, SaaSColors.gradientEnd],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
          boxShadow: [
            BoxShadow(
              color: SaaSColors.primary.withValues(alpha: 0.4),
              blurRadius: 24,
              offset: const Offset(0, 8),
            ),
          ],
        ),
        child: Center(
          child: Text(
            'VN',
            style: GoogleFonts.inter(
              fontSize: 28,
              fontWeight: FontWeight.w800,
              color: Colors.white,
            ),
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
    final role =
        _mode == _LoginMode.parent ? UserRole.parent : UserRole.teacher;
    setState(() => _isSubmitting = true);
    try {
      if (_useOtp && !_isOtpSent) {
        await controller.sendPhoneOtp(
          phoneNumber: _identifierController.text.trim(),
          role: role,
        );
        if (mounted) {
          setState(() => _isOtpSent = true);
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
              content: Text('OTP sent. Please check the registered phone.'),
            ),
          );
        }
        return;
      }

      if (_useOtp) {
        await controller.verifyPhoneOtp(
          smsCode: _otpController.text.trim(),
          role: role,
        );
      } else {
        await controller.login(
          identifier: _identifierController.text.trim(),
          secret: _passwordController.text.trim(),
          role: role,
        );
      }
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
          const SnackBar(
            content: Text('Your role is not yet supported in this build.'),
          ),
        );
        await controller.logout();
        return;
      }
      Navigator.of(context).pushReplacementNamed(route);
      return;
    }
    if (state.status == AuthStatus.failure) {
      final message =
          state.errorMessage ?? 'Unable to sign in. Please try again.';
      ScaffoldMessenger.of(
        context,
      ).showSnackBar(SnackBar(content: Text(message)));
    }
  }

  String? _routeForRole(UserRole role) {
    // Use the dashboardRoute defined on the role itself
    return role.dashboardRoute;
  }

  String get _submitLabel {
    if (!_useOtp) return 'Sign in';
    return _isOtpSent ? 'Verify OTP' : 'Send OTP';
  }

  bool _looksLikePhone(String value) {
    final normalized = value.trim().replaceAll(RegExp(r'[\s()-]'), '');
    return RegExp(r'^\+?[0-9]{10,15}$').hasMatch(normalized);
  }
}
