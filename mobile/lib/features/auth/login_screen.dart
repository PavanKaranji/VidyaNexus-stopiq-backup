import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import '../../providers/auth_controller.dart';
import '../../models/user_role.dart';
import '../../core/theme/saas_tokens.dart';
import '../../widgets/auth_scope.dart';

enum _LoginMode { staff, parent }

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen>
    with SingleTickerProviderStateMixin {
  // ── Separate GlobalKeys per tab to avoid duplicate-key crash ──
  final _staffFormKey = GlobalKey<FormState>();
  final _parentFormKey = GlobalKey<FormState>();

  final _identifierController = TextEditingController();
  final _passwordController = TextEditingController();
  final _otpController = TextEditingController();
  final _identifierFocus = FocusNode();

  late final TabController _tabController;
  _LoginMode _mode = _LoginMode.staff;
  bool _useOtp = false;
  bool _isOtpSent = false;
  bool _isSubmitting = false;
  bool _obscurePassword = true;
  String? _errorMessage;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 2, vsync: this)..addListener(() {
      if (_tabController.indexIsChanging) return;
      setState(() {
        _mode =
            _tabController.index == 0 ? _LoginMode.staff : _LoginMode.parent;
        _useOtp = false;
        _isOtpSent = false;
        // ── Clear ALL fields when switching tabs ──
        _identifierController.clear();
        _passwordController.clear();
        _otpController.clear();
        _errorMessage = null;
        _obscurePassword = true;
      });
    });
    // Auto-focus the first field
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _identifierFocus.requestFocus();
    });
  }

  @override
  void dispose() {
    _tabController.dispose();
    _identifierController.dispose();
    _passwordController.dispose();
    _otpController.dispose();
    _identifierFocus.dispose();
    super.dispose();
  }

  GlobalKey<FormState> get _activeFormKey =>
      _mode == _LoginMode.staff ? _staffFormKey : _parentFormKey;

  @override
  Widget build(BuildContext context) {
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
              constraints: const BoxConstraints(maxWidth: 420),
              // ── Scrollable so no overflow when keyboard opens ──
              child: LayoutBuilder(
                builder: (context, constraints) {
                  return SingleChildScrollView(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 24,
                      vertical: 16,
                    ),
                    child: ConstrainedBox(
                      constraints: BoxConstraints(
                        minHeight: constraints.maxHeight - 32,
                      ),
                      child: IntrinsicHeight(
                        child: Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            const SizedBox(height: 12),
                            _buildLogo(),
                            const SizedBox(height: 12),
                            Text(
                              'VidyaNexus',
                              style: GoogleFonts.inter(
                                fontSize: 26,
                                fontWeight: FontWeight.w800,
                                color: Colors.white,
                                letterSpacing: -0.5,
                              ),
                            ),
                            const SizedBox(height: 4),
                            Text(
                              'School ERP — Sign in to continue',
                              style: GoogleFonts.inter(
                                fontSize: 13,
                                color: Colors.white.withValues(alpha: 0.7),
                              ),
                            ),
                            const SizedBox(height: 20),
                            _buildLoginCard(),
                            const SizedBox(height: 20),
                            Text(
                              'Powered by VidyaNexus © 2025',
                              style: GoogleFonts.inter(
                                fontSize: 11,
                                color: Colors.white.withValues(alpha: 0.45),
                              ),
                            ),
                            const SizedBox(height: 12),
                          ],
                        ),
                      ),
                    ),
                  );
                },
              ),
            ),
          ),
        ),
      ),
    );
  }

  // ─────────────────────── Logo ───────────────────────
  Widget _buildLogo() {
    return Hero(
      tag: 'logo',
      child: Container(
        width: 72,
        height: 72,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(20),
          gradient: const LinearGradient(
            colors: [SaaSColors.gradientStart, SaaSColors.gradientEnd],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
          boxShadow: [
            BoxShadow(
              color: SaaSColors.primary.withValues(alpha: 0.4),
              blurRadius: 20,
              offset: const Offset(0, 8),
            ),
          ],
        ),
        child: Center(
          child: Text(
            'VN',
            style: GoogleFonts.inter(
              fontSize: 26,
              fontWeight: FontWeight.w800,
              color: Colors.white,
            ),
          ),
        ),
      ),
    );
  }

  // ─────────────────────── Card ───────────────────────
  Widget _buildLoginCard() {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(SaaSRadii.xl),
        boxShadow: [
          BoxShadow(
            blurRadius: 32,
            offset: const Offset(0, 12),
            color: const Color(0x1A1E3A8A),
          ),
        ],
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          _buildTabBar(),
          // ── NO fixed height — uses intrinsic height ──
          AnimatedSize(
            duration: const Duration(milliseconds: 250),
            curve: Curves.easeInOut,
            child:
                _mode == _LoginMode.staff
                    ? _buildStaffForm()
                    : _buildParentForm(),
          ),
        ],
      ),
    );
  }

  // ─────────────────────── Tabs (full-width highlight) ───────────────────────
  Widget _buildTabBar() {
    return Container(
      decoration: const BoxDecoration(
        color: SaaSColors.surfaceMutedLight,
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      child: Row(
        children: [
          _buildTabItem(
            label: 'Staff Login',
            isActive: _mode == _LoginMode.staff,
            isLeft: true,
            onTap: () => _tabController.animateTo(0),
          ),
          _buildTabItem(
            label: 'Parent Login',
            isActive: _mode == _LoginMode.parent,
            isLeft: false,
            onTap: () => _tabController.animateTo(1),
          ),
        ],
      ),
    );
  }

  Widget _buildTabItem({
    required String label,
    required bool isActive,
    required bool isLeft,
    required VoidCallback onTap,
  }) {
    return Expanded(
      child: GestureDetector(
        onTap: _isSubmitting ? null : onTap,
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 200),
          curve: Curves.easeInOut,
          padding: const EdgeInsets.symmetric(vertical: 14),
          decoration: BoxDecoration(
            gradient:
                isActive
                    ? const LinearGradient(
                      colors: [
                        SaaSColors.gradientStart,
                        SaaSColors.primaryLight,
                      ],
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                    )
                    : null,
            color: isActive ? null : Colors.transparent,
            borderRadius: BorderRadius.only(
              topLeft: isLeft ? const Radius.circular(20) : Radius.zero,
              topRight: isLeft ? Radius.zero : const Radius.circular(20),
            ),
            boxShadow:
                isActive
                    ? [
                      BoxShadow(
                        color: SaaSColors.primary.withValues(alpha: 0.25),
                        blurRadius: 8,
                        offset: const Offset(0, 2),
                      ),
                    ]
                    : null,
          ),
          child: Text(
            label,
            textAlign: TextAlign.center,
            style: GoogleFonts.inter(
              fontSize: 14,
              fontWeight: isActive ? FontWeight.w700 : FontWeight.w500,
              color: isActive ? Colors.white : SaaSColors.textMuted,
            ),
          ),
        ),
      ),
    );
  }

  // ─────────────────── Staff form ────────────────────
  Widget _buildStaffForm() {
    return Padding(
      padding: const EdgeInsets.fromLTRB(24, 20, 24, 20),
      child: Form(
        key: _staffFormKey,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              'Staff credentials',
              style: GoogleFonts.inter(
                fontSize: 16,
                fontWeight: FontWeight.w700,
                color: SaaSColors.textStrong,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              'Use your school-provisioned email and password.',
              style: GoogleFonts.inter(
                fontSize: 12,
                color: SaaSColors.textMuted,
              ),
            ),
            const SizedBox(height: 14),
            _buildIdentifierField(
              label: _useOtp ? 'Registered mobile number' : 'Institution email',
              icon:
                  _useOtp
                      ? Icons.phone_iphone_rounded
                      : Icons.person_outline_rounded,
            ),
            const SizedBox(height: 14),
            _buildCredentialField(),
            const SizedBox(height: 10),
            _buildAuthMethodToggle(),
            if (_isOtpSent) _buildOtpHint(),
            if (_errorMessage != null) _buildErrorBanner(),
            const SizedBox(height: 18),
            _buildSubmitButton(),
            _buildForgotLink(),
          ],
        ),
      ),
    );
  }

  // ─────────────────── Parent form ───────────────────
  Widget _buildParentForm() {
    return Padding(
      padding: const EdgeInsets.fromLTRB(24, 20, 24, 20),
      child: Form(
        key: _parentFormKey,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              'Parent access',
              style: GoogleFonts.inter(
                fontSize: 16,
                fontWeight: FontWeight.w700,
                color: SaaSColors.textStrong,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              'Securely access every child linked to your registered phone or email.',
              style: GoogleFonts.inter(
                fontSize: 12,
                color: SaaSColors.textMuted,
              ),
            ),
            const SizedBox(height: 14),
            _buildIdentifierField(
              label: _useOtp ? 'Registered mobile number' : 'Registered email',
              icon: Icons.phone_iphone_rounded,
            ),
            const SizedBox(height: 14),
            _buildCredentialField(),
            const SizedBox(height: 10),
            _buildAuthMethodToggle(),
            if (_isOtpSent) _buildOtpHint(),
            if (_errorMessage != null) _buildErrorBanner(),
            const SizedBox(height: 18),
            _buildSubmitButton(),
            _buildForgotLink(),
          ],
        ),
      ),
    );
  }

  // ──────────────── Shared widgets ───────────────────
  Widget _buildIdentifierField({
    required String label,
    required IconData icon,
  }) {
    return TextFormField(
      controller: _identifierController,
      focusNode: _identifierFocus,
      keyboardType: _useOtp ? TextInputType.phone : TextInputType.emailAddress,
      textInputAction: TextInputAction.next,
      decoration: _inputDecoration(label: label, icon: icon),
      validator: (value) {
        if (value == null || value.trim().isEmpty) {
          return 'Please enter your email or phone';
        }
        if (!_useOtp && !value.contains('@')) {
          return 'Enter a valid email address';
        }
        if (_useOtp && !_looksLikePhone(value)) {
          return 'Enter a valid phone number';
        }
        return null;
      },
    );
  }

  Widget _buildCredentialField() {
    return AnimatedSwitcher(
      duration: const Duration(milliseconds: 200),
      transitionBuilder:
          (child, anim) => FadeTransition(opacity: anim, child: child),
      child:
          _useOtp
              ? (!_isOtpSent
                  ? const SizedBox.shrink(key: ValueKey('otp-hidden'))
                  : TextFormField(
                    key: const ValueKey('otp'),
                    controller: _otpController,
                    keyboardType: TextInputType.number,
                    textInputAction: TextInputAction.done,
                    decoration: _inputDecoration(
                      label: 'One-time password',
                      icon: Icons.sms_rounded,
                    ),
                    enabled: _isOtpSent,
                    onFieldSubmitted: (_) => _isOtpSent ? _submit() : null,
                    validator: (value) {
                      if (!_isOtpSent) {
                        return null;
                      }
                      if (value == null || value.trim().isEmpty) {
                        return 'Enter the OTP';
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
                obscureText: _obscurePassword,
                textInputAction: TextInputAction.done,
                decoration: _inputDecoration(
                  label: 'Password',
                  icon: Icons.lock_outline_rounded,
                ).copyWith(
                  suffixIcon: IconButton(
                    icon: Icon(
                      _obscurePassword
                          ? Icons.visibility_off_rounded
                          : Icons.visibility_rounded,
                      color: SaaSColors.textMuted,
                      size: 20,
                    ),
                    onPressed:
                        () => setState(
                          () => _obscurePassword = !_obscurePassword,
                        ),
                  ),
                ),
                onFieldSubmitted: (_) => _submit(),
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
          ButtonSegment(value: true, label: Text('Phone OTP unavailable'), enabled: false),
        ],
        selected: {_useOtp},
        showSelectedIcon: false,
        style: ButtonStyle(
          visualDensity: VisualDensity.compact,
          backgroundColor: WidgetStateProperty.resolveWith((states) {
            if (states.contains(WidgetState.selected)) {
              return SaaSColors.primary;
            }
            return SaaSColors.surfaceMutedLight;
          }),
          foregroundColor: WidgetStateProperty.resolveWith((states) {
            if (states.contains(WidgetState.selected)) return Colors.white;
            return SaaSColors.textMuted;
          }),
          textStyle: WidgetStateProperty.all(
            GoogleFonts.inter(fontSize: 12, fontWeight: FontWeight.w600),
          ),
          side: WidgetStateProperty.all(
            const BorderSide(color: SaaSColors.borderLight, width: 1),
          ),
          shape: WidgetStateProperty.all(
            RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
          ),
        ),
        onSelectionChanged:
            _isSubmitting
                ? null
                : (selection) => setState(() {
                  _useOtp = selection.first;
                  _isOtpSent = false;
                  _otpController.clear();
                  _errorMessage = null;
                }),
      ),
    );
  }

  Widget _buildOtpHint() {
    return Padding(
      padding: const EdgeInsets.only(top: 8),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Icon(
            Icons.info_outline_rounded,
            size: 14,
            color: SaaSColors.primaryLight,
          ),
          const SizedBox(width: 6),
          Expanded(
            child: RichText(
              text: TextSpan(
                style: GoogleFonts.inter(
                  fontSize: 12,
                  height: 1.35,
                  color: SaaSColors.primaryLight,
                ),
                children: const [
                  TextSpan(
                    text:
                        'OTP sent to your registered mobile number. If you do not see it, check SMS Spam and mark it as ',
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

  // ── Inline error banner (replaces ugly snackbar) ──
  Widget _buildErrorBanner() {
    return Padding(
      padding: const EdgeInsets.only(top: 12),
      child: Container(
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: const Color(0xFFFEF2F2),
          borderRadius: BorderRadius.circular(SaaSRadii.md),
          border: Border.all(color: const Color(0xFFFECACA)),
        ),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Icon(
              Icons.error_outline_rounded,
              size: 18,
              color: SaaSColors.error,
            ),
            const SizedBox(width: 8),
            Expanded(
              child: Text(
                _errorMessage!,
                style: GoogleFonts.inter(
                  fontSize: 13,
                  color: SaaSColors.error,
                  fontWeight: FontWeight.w500,
                ),
              ),
            ),
            GestureDetector(
              onTap: () => setState(() => _errorMessage = null),
              child: const Icon(
                Icons.close_rounded,
                size: 16,
                color: SaaSColors.error,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildSubmitButton() {
    return Container(
      width: double.infinity,
      height: 48,
      decoration: BoxDecoration(
        gradient:
            _isSubmitting
                ? null
                : const LinearGradient(
                  colors: [SaaSColors.gradientStart, SaaSColors.primaryLight],
                  begin: Alignment.topLeft,
                  end: Alignment.bottomRight,
                ),
        color:
            _isSubmitting
                ? SaaSColors.primaryLight.withValues(alpha: 0.5)
                : null,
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
          foregroundColor: Colors.white,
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
                    strokeWidth: 2.5,
                    valueColor: AlwaysStoppedAnimation<Color>(Colors.white),
                  ),
                )
                : Text(
                  _submitLabel,
                  style: GoogleFonts.inter(
                    fontWeight: FontWeight.w600,
                    fontSize: 15,
                  ),
                ),
      ),
    );
  }

  Widget _buildForgotLink() {
    return Padding(
      padding: const EdgeInsets.only(top: 8, bottom: 4),
      child: TextButton(
        onPressed: _isSubmitting ? null : _showPasswordResetDialog,
        child: Text(
          'Forgot password?',
          style: GoogleFonts.inter(
            color: SaaSColors.primary,
            fontWeight: FontWeight.w600,
            fontSize: 13,
          ),
        ),
      ),
    );
  }

  InputDecoration _inputDecoration({
    required String label,
    required IconData icon,
  }) {
    return InputDecoration(
      labelText: label,
      prefixIcon: Icon(icon, color: SaaSColors.textMuted, size: 20),
      filled: true,
      fillColor: SaaSColors.surfaceMutedLight,
      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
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
        borderSide: BorderSide(color: SaaSColors.primaryLight, width: 1.5),
      ),
      errorBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(SaaSRadii.md),
        borderSide: BorderSide(color: SaaSColors.error),
      ),
      focusedErrorBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(SaaSRadii.md),
        borderSide: BorderSide(color: SaaSColors.error, width: 1.5),
      ),
      labelStyle: GoogleFonts.inter(fontSize: 13, color: SaaSColors.textMuted),
      errorStyle: GoogleFonts.inter(fontSize: 11),
    );
  }

  // ─────────────────── Submit ────────────────────────
  Future<void> _submit() async {
    // Clear previous error
    setState(() => _errorMessage = null);

    if (!_activeFormKey.currentState!.validate()) return;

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
          secret: _passwordController.text,
          role: role,
        );
      }
    } catch (e) {
      // Errors from OTP flow that rethrow
      if (mounted) {
        setState(() {
          _errorMessage = e.toString().replaceAll('Exception: ', '');
        });
      }
    } finally {
      if (mounted) setState(() => _isSubmitting = false);
    }

    if (!mounted) return;

    final state = controller.state;
    if (state.isAuthenticated) {
      if (state.needsPasswordSetup) {
        Navigator.of(context).pushReplacementNamed('/setupPassword');
        return;
      }
      final resolvedRole = state.user?.role ?? role;
      final route = _routeForRole(resolvedRole);
      if (route == null) {
        setState(() {
          _errorMessage = 'Your role is not yet supported in this build.';
        });
        await controller.logout();
        return;
      }
      Navigator.of(context).pushReplacementNamed(route);
      return;
    }

    if (state.status == AuthStatus.failure) {
      setState(() {
        _errorMessage =
            state.errorMessage ?? 'Unable to sign in. Please try again.';
      });
    }
  }

  String? _routeForRole(UserRole role) => role.dashboardRoute;

  String get _submitLabel {
    if (!_useOtp) return 'Sign in';
    return _isOtpSent ? 'Verify OTP' : 'Send OTP';
  }

  bool _looksLikePhone(String value) {
    final digits = value.replaceAll(RegExp(r'[^0-9]'), '');
    if (digits.length == 10) return true;
    if (digits.length == 11 && digits.startsWith('0')) return true;
    if (digits.length == 12 && digits.startsWith('91')) return true;
    return value.trim().startsWith('+') &&
        digits.length >= 10 &&
        digits.length <= 15;
  }

  Future<void> _showPasswordResetDialog() async {
    final emailController = TextEditingController(
      text:
          _identifierController.text.contains('@')
              ? _identifierController.text.trim()
              : '',
    );

    await showDialog<void>(
      context: context,
      builder: (dialogContext) {
        bool sending = false;
        String? dialogError;

        return StatefulBuilder(
          builder: (dialogContext, setDialogState) {
            return AlertDialog(
              title: const Text('Reset password'),
              content: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  TextField(
                    controller: emailController,
                    keyboardType: TextInputType.emailAddress,
                    decoration: const InputDecoration(
                      labelText: 'Registered email',
                      hintText: 'staff@school.com',
                    ),
                  ),
                  if (dialogError != null) ...[
                    const SizedBox(height: 12),
                    Text(
                      dialogError!,
                      style: GoogleFonts.inter(
                        fontSize: 12,
                        color: SaaSColors.error,
                        fontWeight: FontWeight.w500,
                      ),
                    ),
                  ],
                ],
              ),
              actions: [
                TextButton(
                  onPressed:
                      sending ? null : () => Navigator.of(dialogContext).pop(),
                  child: const Text('Cancel'),
                ),
                FilledButton(
                  onPressed:
                      sending
                          ? null
                          : () async {
                            try {
                              setDialogState(() {
                                sending = true;
                                dialogError = null;
                              });
                              await AuthScope.read(
                                context,
                              ).sendPasswordReset(emailController.text);
                              if (mounted) {
                                setState(() {
                                  _errorMessage = null;
                                });
                                ScaffoldMessenger.of(context).showSnackBar(
                                  const SnackBar(
                                    content: Text(
                                      'Password reset email sent successfully.',
                                    ),
                                  ),
                                );
                              }
                              if (dialogContext.mounted) {
                                Navigator.of(dialogContext).pop();
                              }
                            } catch (error) {
                              setDialogState(() {
                                sending = false;
                                dialogError = error.toString().replaceAll(
                                  'Exception: ',
                                  '',
                                );
                              });
                            }
                          },
                  child: Text(sending ? 'Sending...' : 'Send email'),
                ),
              ],
            );
          },
        );
      },
    );
  }
}
