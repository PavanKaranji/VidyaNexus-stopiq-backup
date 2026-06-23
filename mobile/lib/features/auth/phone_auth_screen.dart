import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import '../../models/user_role.dart';
import '../../core/theme/saas_tokens.dart';
import '../../widgets/auth_scope.dart';

class PhoneAuthScreen extends StatefulWidget {
  const PhoneAuthScreen({super.key});

  @override
  State<PhoneAuthScreen> createState() => _PhoneAuthScreenState();
}

class _PhoneAuthScreenState extends State<PhoneAuthScreen> {
  final _phoneController = TextEditingController();
  final _otpController = TextEditingController();

  bool _isLoading = false;
  bool _isOtpSent = false;
  String? _errorMessage;
  UserRole _selectedRole = UserRole.teacher;

  void _sendOtp() async {
    setState(() {
      _isLoading = true;
      _errorMessage = null;
    });

    try {
      final authController = AuthScope.read(context);
      await authController.sendPhoneOtp(
        phoneNumber: _phoneController.text.trim(),
        role: _selectedRole,
      );
      setState(() {
        _isLoading = false;
        _isOtpSent = true;
      });
    } catch (e) {
      setState(() {
        _isLoading = false;
        _errorMessage = e.toString().replaceAll('Exception: ', '');
      });
    }
  }

  void _verifyOtp() async {
    setState(() {
      _isLoading = true;
      _errorMessage = null;
    });

    try {
      final authController = AuthScope.read(context);
      await authController.verifyPhoneOtp(
        smsCode: _otpController.text.trim(),
        role: _selectedRole,
      );
      if (!mounted) return;
      _routeToDashboard(authController.currentUser?.role);
    } catch (e) {
      setState(() {
        _isLoading = false;
        _errorMessage = e.toString().replaceAll('Exception: ', '');
      });
    }
  }

  void _routeToDashboard(UserRole? role) {
    if (role == null) return;

    switch (role) {
      case UserRole.teacher:
      case UserRole.principal:
        Navigator.of(context).pushReplacementNamed('/teacherDashboard');
        break;
      case UserRole.parent:
        Navigator.of(context).pushReplacementNamed('/parentDashboard');
        break;
      case UserRole.admin:
        Navigator.of(context).pushReplacementNamed('/principalDashboard');
        break;
      case UserRole.accountant:
      case UserRole.maintenance:
        Navigator.of(context).pushReplacementNamed('/nonTeachingDashboard');
        break;
      case UserRole.librarian:
        Navigator.of(context).pushReplacementNamed('/libraryDashboard');
        break;
      case UserRole.labInstructor:
        Navigator.of(context).pushReplacementNamed('/labDashboard');
        break;
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: SaaSColors.backgroundLight,
      appBar: AppBar(
        title: Text(
          'Mobile Sign In',
          style: GoogleFonts.inter(fontWeight: FontWeight.w700),
        ),
        backgroundColor: SaaSColors.primary,
        foregroundColor: Colors.white,
        elevation: 0,
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const SizedBox(height: 32),
              Icon(Icons.school_rounded, size: 72, color: SaaSColors.primary),
              const SizedBox(height: 24),
              Text(
                _isOtpSent ? 'Enter OTP' : 'Enter mobile number',
                style: GoogleFonts.inter(
                  fontSize: 22,
                  fontWeight: FontWeight.w700,
                  color: SaaSColors.textStrong,
                ),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 24),
              SegmentedButton<UserRole>(
                segments: const [
                  ButtonSegment<UserRole>(
                    value: UserRole.teacher,
                    label: Text('Teacher'),
                  ),
                  ButtonSegment<UserRole>(
                    value: UserRole.parent,
                    label: Text('Parent'),
                  ),
                ],
                selected: {_selectedRole},
                showSelectedIcon: false,
                onSelectionChanged:
                    _isLoading
                        ? null
                        : (selection) => setState(() {
                          _selectedRole = selection.first;
                          _errorMessage = null;
                        }),
              ),
              const SizedBox(height: 16),
              if (_errorMessage != null)
                Container(
                  margin: const EdgeInsets.only(bottom: 16),
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: const Color(0xFFFEF2F2),
                    borderRadius: BorderRadius.circular(SaaSRadii.md),
                    border: Border.all(color: const Color(0xFFFECACA)),
                  ),
                  child: Row(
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
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              if (!_isOtpSent)
                TextField(
                  controller: _phoneController,
                  keyboardType: TextInputType.phone,
                  decoration: InputDecoration(
                    labelText: 'Phone Number',
                    hintText: '9876543210',
                    prefixText: '+91 ',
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
                  enabled: !_isLoading,
                )
              else
                TextField(
                  controller: _otpController,
                  keyboardType: TextInputType.number,
                  decoration: InputDecoration(
                    labelText: 'OTP',
                    hintText: '123456',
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
                  enabled: !_isLoading,
                ),
              if (_isOtpSent) ...[const SizedBox(height: 10), _OtpSpamNote()],
              const SizedBox(height: 24),
              SizedBox(
                height: 48,
                child: ElevatedButton(
                  onPressed:
                      _isLoading ? null : (_isOtpSent ? _verifyOtp : _sendOtp),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: SaaSColors.primary,
                    foregroundColor: Colors.white,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(SaaSRadii.md),
                    ),
                  ),
                  child:
                      _isLoading
                          ? const SizedBox(
                            height: 20,
                            width: 20,
                            child: CircularProgressIndicator(
                              strokeWidth: 2.5,
                              color: Colors.white,
                            ),
                          )
                          : Text(
                            _isOtpSent ? 'Verify & Login' : 'Send OTP',
                            style: GoogleFonts.inter(
                              fontWeight: FontWeight.w600,
                              fontSize: 15,
                            ),
                          ),
                ),
              ),
              if (_isOtpSent)
                TextButton(
                  onPressed:
                      _isLoading
                          ? null
                          : () {
                            setState(() {
                              _isOtpSent = false;
                              _otpController.clear();
                            });
                          },
                  child: Text(
                    'Change Phone Number',
                    style: GoogleFonts.inter(
                      color: SaaSColors.primary,
                      fontWeight: FontWeight.w600,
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

class _OtpSpamNote extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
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
                        'If the Firebase OTP is not visible, check your SMS Spam folder and mark the message as ',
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
}
