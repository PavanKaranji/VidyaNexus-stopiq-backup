import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:firebase_auth/firebase_auth.dart' as fb;

import '../models/user_profile.dart';
import '../models/user_role.dart';
import '../services/firebase_service/auth_access_service.dart';
import '../services/firebase_service/auth_session_service.dart';
import '../services/dataconnect_service/dataconnect_service.dart';
import '../services/notification_service/fcm_service.dart';

enum AuthStatus {
  initializing,
  unauthenticated,
  authenticating,
  authenticated,
  failure,
}

class AuthState {
  const AuthState({
    required this.status,
    this.user,
    this.token,
    this.errorMessage,
    this.session,
    this.requiresPasswordSetup = false,
  });

  const AuthState.initializing()
    : this(
        status: AuthStatus.initializing,
        session: const AuthSession(isLoggedIn: false),
      );

  final AuthStatus status;
  final UserProfile? user;
  final String? token;
  final String? errorMessage;
  final AuthSession? session;
  final bool requiresPasswordSetup;

  bool get isInitialized => status != AuthStatus.initializing;
  bool get isAuthenticated => status == AuthStatus.authenticated;
  bool get isLoading =>
      status == AuthStatus.initializing || status == AuthStatus.authenticating;
  bool get needsPasswordSetup => isAuthenticated && requiresPasswordSetup;

  AuthState copyWith({
    AuthStatus? status,
    UserProfile? user,
    String? token,
    String? errorMessage,
    AuthSession? session,
    bool? requiresPasswordSetup,
  }) {
    return AuthState(
      status: status ?? this.status,
      user: user ?? this.user,
      token: token ?? this.token,
      errorMessage: errorMessage,
      session: session ?? this.session,
      requiresPasswordSetup:
          requiresPasswordSetup ?? this.requiresPasswordSetup,
    );
  }
}

class AuthController extends ChangeNotifier {
  AuthController({AuthSessionService? sessionService})
    : _sessionService = sessionService ?? AuthSessionService(),
      _state = const AuthState.initializing();

  final AuthSessionService _sessionService;
  final AuthAccessService _authAccessService = AuthAccessService.instance;
  fb.FirebaseAuth get _firebaseAuth => fb.FirebaseAuth.instance;
  String? _phoneVerificationId;
  int? _phoneResendToken;
  String? _pendingPhoneLogin;
  AuthState _state;

  AuthState get state => _state;

  UserProfile? get currentUser => _state.user;

  Future<void> initialize() async {
    try {
      // Listen for Firebase Auth state changes
      final currentUser = _firebaseAuth.currentUser;
      if (currentUser == null) {
        _state = AuthState(
          status: AuthStatus.unauthenticated,
          session: const AuthSession(isLoggedIn: false),
        );
        notifyListeners();
        return;
      }

      final persistedSession = await _sessionService.readSession();

      // User is signed in — resolve their profile from Data Connect
      final token = await currentUser.getIdToken();
      final profile = await DataConnectService.instance.getCurrentUserContext(
        roleHint: persistedSession.isLoggedIn ? persistedSession.role : null,
      );

      if (profile != null) {
        final accessState = await _safeLoadAccessState();
        _state = AuthState(
          status: AuthStatus.authenticated,
          user: profile,
          token: token,
          session:
              persistedSession.isLoggedIn
                  ? persistedSession
                  : AuthSession(isLoggedIn: true, role: profile.role),
          requiresPasswordSetup: accessState?.requiresPasswordSetup ?? false,
        );
      } else {
        _state = AuthState(
          status: AuthStatus.failure,
          errorMessage: 'Account not provisioned in VidyaNexus. Contact admin.',
        );
      }
    } catch (error) {
      debugPrint('Auth init error: $error');
      _state = AuthState(
        status: AuthStatus.failure,
        errorMessage: error.toString(),
      );
    }
    notifyListeners();
  }

  /// Login with email and password via Firebase Auth
  Future<void> login({
    required String identifier,
    required String secret,
    required UserRole role, // UI hint — actual role from Data Connect
  }) async {
    _state = AuthState(
      status: AuthStatus.authenticating,
      user: _state.user,
      token: _state.token,
      session: _state.session,
    );
    notifyListeners();

    try {
      // Authenticate with Firebase
      final credential = await _firebaseAuth.signInWithEmailAndPassword(
        email: identifier.trim(),
        password: secret.trim(),
      );

      final firebaseUser = credential.user;
      if (firebaseUser == null) {
        throw Exception('Firebase authentication failed.');
      }

      // Get ID token
      final token = await firebaseUser.getIdToken();
      if (token == null) {
        throw Exception('Firebase sign-in did not return an ID token.');
      }

      // Resolve user profile from Data Connect
      final profile = await DataConnectService.instance.getCurrentUserContext(
        roleHint: role,
      );
      if (profile == null) {
        await _firebaseAuth.signOut();
        throw Exception(
          'Account not provisioned in VidyaNexus. Contact admin.',
        );
      }
      await _completeAuthenticatedSession(profile, token, roleHint: role);
    } on fb.FirebaseAuthException catch (e) {
      final errorMessage = _mapAuthErrorCode(e.code, e.message);
      _state = AuthState(
        status: AuthStatus.failure,
        errorMessage: errorMessage,
        session: _state.session,
      );
    } catch (error) {
      _state = AuthState(
        status: AuthStatus.failure,
        errorMessage: _friendlyErrorMessage(error),
        session: _state.session,
      );
    }
    notifyListeners();
  }

  Future<void> sendPhoneOtp({
    required String phoneNumber,
    required UserRole role,
  }) async {
    _state = AuthState(
      status: AuthStatus.authenticating,
      user: _state.user,
      token: _state.token,
      session: _state.session,
    );
    notifyListeners();

    final normalizedPhone = _normalizePhone(phoneNumber);
    if (normalizedPhone.isEmpty) {
      _state = AuthState(
        status: AuthStatus.failure,
        errorMessage: 'Enter a valid mobile number with 10 digits.',
        session: _state.session,
      );
      notifyListeners();
      throw Exception('Enter a valid mobile number with 10 digits.');
    }
    _phoneVerificationId = null;
    _pendingPhoneLogin = normalizedPhone;
    final completer = Completer<void>();

    try {
      await _firebaseAuth.verifyPhoneNumber(
        phoneNumber: normalizedPhone,
        forceResendingToken: _phoneResendToken,
        verificationCompleted: (credential) async {
          try {
            await _signInWithPhoneCredential(credential, roleHint: role);
            if (!completer.isCompleted) completer.complete();
          } catch (error, stackTrace) {
            if (!completer.isCompleted) {
              completer.completeError(error, stackTrace);
            }
          }
        },
        verificationFailed: (error) {
          _state = AuthState(
            status: AuthStatus.failure,
            errorMessage: _friendlyPhoneAuthError(error.code, error.message),
            session: _state.session,
          );
          notifyListeners();
          if (!completer.isCompleted) completer.completeError(error);
        },
        codeSent: (verificationId, resendToken) {
          _phoneVerificationId = verificationId;
          _phoneResendToken = resendToken;
          _state = AuthState(
            status: AuthStatus.unauthenticated,
            session: _state.session,
          );
          notifyListeners();
          if (!completer.isCompleted) completer.complete();
        },
        codeAutoRetrievalTimeout: (verificationId) {
          _phoneVerificationId = verificationId;
        },
      );
    } catch (error) {
      _state = AuthState(
        status: AuthStatus.failure,
        errorMessage: error.toString().replaceAll('Exception: ', ''),
        session: _state.session,
      );
      notifyListeners();
      rethrow;
    }

    return completer.future;
  }

  Future<void> verifyPhoneOtp({
    required String smsCode,
    required UserRole role,
  }) async {
    final verificationId = _phoneVerificationId;
    if (verificationId == null || verificationId.isEmpty) {
      throw Exception('Please request an OTP before verifying.');
    }
    if (smsCode.trim().length < 6) {
      throw Exception('Enter the 6-digit OTP sent to your phone.');
    }

    _state = AuthState(
      status: AuthStatus.authenticating,
      user: _state.user,
      token: _state.token,
      session: _state.session,
    );
    notifyListeners();

    try {
      final credential = fb.PhoneAuthProvider.credential(
        verificationId: verificationId,
        smsCode: smsCode.trim(),
      );
      await _signInWithPhoneCredential(credential, roleHint: role);
    } catch (error) {
      _state = AuthState(
        status: AuthStatus.failure,
        errorMessage: _friendlyErrorMessage(error),
        session: _state.session,
      );
      notifyListeners();
      rethrow;
    }
  }

  /// Verify phone OTP token — Firebase Auth handles OTP, we just resolve profile
  Future<void> verifyServerOtpToken(String idToken) async {
    _state = AuthState(
      status: AuthStatus.authenticating,
      user: _state.user,
      token: _state.token,
      session: _state.session,
    );
    notifyListeners();

    try {
      // User is already authenticated via Firebase phone auth
      final currentUser = _firebaseAuth.currentUser;
      if (currentUser == null) {
        throw Exception('Firebase user not found after OTP verification.');
      }

      final token = await currentUser.getIdToken();
      if (token == null) {
        throw Exception('Firebase phone sign-in did not return an ID token.');
      }
      final profile = await DataConnectService.instance.getCurrentUserContext(
        phoneHint: _pendingPhoneLogin,
        roleHint: _state.session?.role,
      );

      if (profile == null) {
        throw Exception('Account not provisioned. Contact admin.');
      }

      await _completeAuthenticatedSession(profile, token);
    } catch (error) {
      _state = AuthState(
        status: AuthStatus.failure,
        errorMessage: 'OTP Verification Failed: ${error.toString()}',
        session: _state.session,
      );
    }
    notifyListeners();
  }

  Future<void> refreshProfile() async {
    try {
      final profile = await DataConnectService.instance.getCurrentUserContext(
        phoneHint: _pendingPhoneLogin,
        roleHint: _state.session?.role ?? _state.user?.role,
      );
      if (profile != null) {
        final accessState = await _safeLoadAccessState();
        _state = _state.copyWith(
          user: profile,
          status: AuthStatus.authenticated,
          requiresPasswordSetup: accessState?.requiresPasswordSetup ?? false,
        );
        notifyListeners();
      }
    } catch (error) {
      debugPrint('Profile refresh error: $error');
    }
  }

  Future<void> logout() async {
    await _firebaseAuth.signOut();
    await _sessionService.clearSession();
    _state = const AuthState(
      status: AuthStatus.unauthenticated,
      requiresPasswordSetup: false,
    );
    notifyListeners();
  }

  Future<AuthSession> readPersistedSession() {
    return _sessionService.readSession();
  }

  Future<void> sendPasswordReset(String email) async {
    final normalizedEmail = email.trim().toLowerCase();
    if (normalizedEmail.isEmpty) {
      throw Exception('Email is required to reset the password.');
    }
    await _firebaseAuth.sendPasswordResetEmail(email: normalizedEmail);
  }

  Future<void> completePasswordSetup({
    required String password,
    required String confirmPassword,
  }) async {
    final normalizedPassword = password.trim();
    if (normalizedPassword.isEmpty) {
      throw Exception('New password is required.');
    }
    if (normalizedPassword.length < 8) {
      throw Exception('Use at least 8 characters for the new password.');
    }
    if (normalizedPassword != confirmPassword.trim()) {
      throw Exception('Password confirmation does not match.');
    }

    final currentUser = _firebaseAuth.currentUser;
    if (currentUser == null) {
      throw Exception('Please sign in again to complete password setup.');
    }

    _state = _state.copyWith(
      status: AuthStatus.authenticating,
      errorMessage: null,
    );
    notifyListeners();

    try {
      await currentUser.updatePassword(normalizedPassword);
      await _authAccessService.completePasswordSetup();
      final refreshedProfile = await DataConnectService.instance
          .getCurrentUserContext(
            roleHint: _state.session?.role ?? _state.user?.role,
          );
      final session = await _sessionService.readSession();
      final token = await currentUser.getIdToken();
      _state = AuthState(
        status: AuthStatus.authenticated,
        user: refreshedProfile ?? _state.user,
        token: token,
        session: session,
        requiresPasswordSetup: false,
      );
    } catch (error) {
      _state = AuthState(
        status: AuthStatus.authenticated,
        user: _state.user,
        token: _state.token,
        session: _state.session,
        requiresPasswordSetup: true,
        errorMessage: _friendlyErrorMessage(error),
      );
      rethrow;
    } finally {
      notifyListeners();
    }
  }

  Future<void> _signInWithPhoneCredential(
    fb.PhoneAuthCredential credential, {
    required UserRole roleHint,
  }) async {
    final authResult = await _firebaseAuth.signInWithCredential(credential);
    final token = await authResult.user?.getIdToken();
    if (token == null) {
      throw Exception('Firebase phone sign-in did not return an ID token.');
    }

    final profile = await DataConnectService.instance.getCurrentUserContext(
      phoneHint: _pendingPhoneLogin ?? authResult.user?.phoneNumber,
      roleHint: roleHint,
    );
    if (profile == null) {
      await _firebaseAuth.signOut();
      throw Exception('Account not provisioned in VidyaNexus. Contact admin.');
    }

    await _completeAuthenticatedSession(profile, token, roleHint: roleHint);
    _pendingPhoneLogin = null;
  }

  Future<void> _completeAuthenticatedSession(
    UserProfile profile,
    String token, {
    UserRole? roleHint,
  }) async {
    if (roleHint != null && !_isAllowedLoginRole(profile.role, roleHint)) {
      await _firebaseAuth.signOut();
      throw Exception(
        'This account is registered as ${profile.role.label}. Please use the matching login tab.',
      );
    }

    final actualRole = profile.role;
    final isClassTeacher =
        actualRole == UserRole.teacher || actualRole == UserRole.principal;

    await _sessionService.persistSession(
      actualRole,
      isClassTeacher: isClassTeacher,
    );

    final updatedSession = await _sessionService.readSession();
    final accessState = await _safeLoadAccessState();
    _state = AuthState(
      status: AuthStatus.authenticated,
      user: profile,
      token: token,
      session: updatedSession,
      requiresPasswordSetup: accessState?.requiresPasswordSetup ?? false,
    );
    unawaited(FCMService.instance.initialize(registerToken: true));
    notifyListeners();
  }

  Future<AuthAccessState?> _safeLoadAccessState() async {
    try {
      return await _authAccessService.getUserAccessState();
    } catch (error) {
      debugPrint('Auth access state load failed: $error');
      return null;
    }
  }

  bool _isAllowedLoginRole(UserRole actualRole, UserRole hint) {
    if (hint == UserRole.parent) return actualRole == UserRole.parent;
    return actualRole == UserRole.teacher ||
        actualRole == UserRole.principal ||
        actualRole == UserRole.accountant ||
        actualRole == UserRole.librarian ||
        actualRole == UserRole.labInstructor ||
        actualRole == UserRole.admin;
  }

  String _normalizePhone(String rawPhone) {
    final trimmed = rawPhone.trim();
    final hasPlus = trimmed.startsWith('+');
    final digits = trimmed.replaceAll(RegExp(r'[^0-9]'), '');
    if (digits.isEmpty) return '';
    if (digits.length == 11 && digits.startsWith('0')) {
      return '+91${digits.substring(1)}';
    }
    if (digits.length == 10) return '+91$digits';
    if (digits.length == 12 && digits.startsWith('91')) return '+$digits';
    if (hasPlus) return '+$digits';
    return '';
  }

  /// Maps Firebase Auth error codes to user-friendly messages.
  /// Firebase v4+ uses 'invalid-credential' instead of 'user-not-found' / 'wrong-password'.
  static String _mapAuthErrorCode(String code, String? rawMessage) {
    switch (code) {
      case 'invalid-credential':
      case 'INVALID_LOGIN_CREDENTIALS':
        return 'Invalid email or password. Please check and try again.';
      case 'user-not-found':
        return 'No account found for this email.';
      case 'wrong-password':
        return 'Incorrect password. Please try again.';
      case 'invalid-email':
        return 'The email address is not valid.';
      case 'user-disabled':
        return 'This account has been disabled. Contact admin.';
      case 'too-many-requests':
        return 'Too many failed attempts. Please wait a moment and try again.';
      case 'network-request-failed':
        return 'Network error. Please check your connection.';
      case 'operation-not-allowed':
        return 'This sign-in method is not enabled. Contact admin.';
      case 'account-exists-with-different-credential':
        return 'An account already exists with the same email address.';
      case 'requires-recent-login':
        return 'Session expired. Please sign in again.';
      default:
        return rawMessage ?? 'Authentication failed. Please try again.';
    }
  }

  /// Strips raw exception formatting to produce a clean user-facing message.
  static String _friendlyErrorMessage(Object error) {
    if (error is LoginServiceUpdatingException) {
      return error.toString();
    }
    final raw = error.toString();
    if (raw.contains('operation "') && raw.contains('" not found') ||
        raw.contains('NOT_FOUND') && raw.contains('DataConnect')) {
      return 'Login service is updating. Please try again after a moment or contact admin.';
    }
    // Remove 'Exception: ', 'FormatException: ' etc.
    final cleaned = raw
        .replaceAll(RegExp(r'^[A-Za-z]*Exception:\s*'), '')
        .replaceAll(RegExp(r'^\[firebase_auth/[^\]]*\]\s*'), '');
    return cleaned.isNotEmpty
        ? cleaned
        : 'Something went wrong. Please try again.';
  }

  static String _friendlyPhoneAuthError(String code, String? rawMessage) {
    switch (code) {
      case 'invalid-phone-number':
        return 'Enter a valid mobile number with country code support.';
      case 'too-many-requests':
        return 'Too many OTP attempts. Please wait a little and try again.';
      case 'quota-exceeded':
        return 'OTP quota reached. Please try again later.';
      case 'captcha-check-failed':
        return 'Phone verification could not be completed. Please retry.';
      case 'session-expired':
        return 'OTP session expired. Request a new OTP and try again.';
      case 'network-request-failed':
        return 'Network error while sending OTP. Check your connection.';
      default:
        return rawMessage ?? 'Phone verification failed. Please try again.';
    }
  }
}
