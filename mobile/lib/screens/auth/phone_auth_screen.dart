import 'package:flutter/material.dart';
import 'package:firebase_auth/firebase_auth.dart';
import '../../models/user_role.dart';
import '../../core/theme/colors.dart';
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
  String _verificationId = '';
  String? _errorMessage;

  void _sendOtp() async {
    setState(() {
      _isLoading = true;
      _errorMessage = null;
    });

    try {
      String phone = _phoneController.text.trim();
      if (!phone.startsWith('+')) {
        phone =
            '+91$phone'; // Defaulting to India code for ease, you can change this
      }

      await FirebaseAuth.instance.verifyPhoneNumber(
        phoneNumber: phone,
        verificationCompleted: (PhoneAuthCredential credential) async {
          // Auto-resolution (on Android)
          await _signInWithCredential(credential);
        },
        verificationFailed: (FirebaseAuthException e) {
          setState(() {
            _isLoading = false;
            _errorMessage = e.message ?? 'Verification failed';
          });
        },
        codeSent: (String verificationId, int? resendToken) {
          setState(() {
            _isLoading = false;
            _isOtpSent = true;
            _verificationId = verificationId;
          });
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(content: Text('OTP sent successfully!')),
          );
        },
        codeAutoRetrievalTimeout: (String verificationId) {
          _verificationId = verificationId;
        },
      );
    } catch (e) {
      setState(() {
        _isLoading = false;
        _errorMessage = e.toString();
      });
    }
  }

  void _verifyOtp() async {
    setState(() {
      _isLoading = true;
      _errorMessage = null;
    });

    try {
      final credential = PhoneAuthProvider.credential(
        verificationId: _verificationId,
        smsCode: _otpController.text.trim(),
      );
      await _signInWithCredential(credential);
    } catch (e) {
      setState(() {
        _isLoading = false;
        _errorMessage = 'Invalid OTP. Please try again.';
      });
    }
  }

  Future<void> _signInWithCredential(PhoneAuthCredential credential) async {
    try {
      final authController = AuthScope.read(context);
      final authResult = await FirebaseAuth.instance.signInWithCredential(
        credential,
      );
      final idToken = await authResult.user?.getIdToken();

      if (idToken != null) {
        await authController.verifyServerOtpToken(idToken);

        if (!mounted) return;
        _routeToDashboard(authController.currentUser?.role);
      } else {
        throw Exception("Failed to get Firebase ID token");
      }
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
      backgroundColor: AppColors.background,
      appBar: AppBar(
        title: const Text('Mobile Sign In'),
        backgroundColor: Colors.transparent,
        elevation: 0,
        iconTheme: const IconThemeData(color: AppColors.text),
      ),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const Icon(
                Icons.school_rounded,
                size: 80,
                color: AppColors.primary,
              ),
              const SizedBox(height: 32),
              Text(
                _isOtpSent ? 'Enter OTP' : 'Enter mobile number',
                style: const TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.bold,
                ),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 24),
              if (_errorMessage != null)
                Padding(
                  padding: const EdgeInsets.only(bottom: 16),
                  child: Text(
                    _errorMessage!,
                    style: const TextStyle(color: AppColors.error),
                    textAlign: TextAlign.center,
                  ),
                ),
              if (!_isOtpSent)
                TextField(
                  controller: _phoneController,
                  keyboardType: TextInputType.phone,
                  decoration: const InputDecoration(
                    labelText: 'Phone Number',
                    hintText: '9876543210',
                    prefixText: '+91 ',
                    border: OutlineInputBorder(),
                  ),
                  enabled: !_isLoading,
                )
              else
                TextField(
                  controller: _otpController,
                  keyboardType: TextInputType.number,
                  decoration: const InputDecoration(
                    labelText: 'OTP',
                    hintText: '123456',
                    border: OutlineInputBorder(),
                  ),
                  enabled: !_isLoading,
                ),
              const SizedBox(height: 24),
              ElevatedButton(
                onPressed:
                    _isLoading ? null : (_isOtpSent ? _verifyOtp : _sendOtp),
                style: ElevatedButton.styleFrom(
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  backgroundColor: AppColors.primary,
                  foregroundColor: Colors.white,
                ),
                child:
                    _isLoading
                        ? const CircularProgressIndicator(color: Colors.white)
                        : Text(_isOtpSent ? 'Verify & Login' : 'Send OTP'),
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
                  child: const Text('Change Phone Number'),
                ),
            ],
          ),
        ),
      ),
    );
  }
}
