import 'package:flutter/foundation.dart';
import '../models/user_profile.dart';
import '../models/user_role.dart';
import '../services/firebase_service/auth_session_service.dart';
import '../services/neon_api.dart';

enum AuthStatus {initializing, unauthenticated, authenticating, authenticated, failure}
class AuthState {
  const AuthState({required this.status, this.user, this.token, this.errorMessage, this.session, this.requiresPasswordSetup = false});
  const AuthState.initializing() : this(status: AuthStatus.initializing);
  final AuthStatus status;
  final UserProfile? user;
  final String? token;
  final String? errorMessage;
  final AuthSession? session;
  final bool requiresPasswordSetup;
  bool get isInitialized => status != AuthStatus.initializing;
  bool get isAuthenticated => status == AuthStatus.authenticated;
  bool get isLoading => status == AuthStatus.initializing || status == AuthStatus.authenticating;
  bool get needsPasswordSetup => isAuthenticated && requiresPasswordSetup;
}
class AuthController extends ChangeNotifier {
  AuthController({AuthSessionService? sessionService}) : _sessionService = sessionService ?? AuthSessionService();
  final AuthSessionService _sessionService;
  final api = NeonApi.instance;
  AuthState _state = const AuthState.initializing();
  AuthState get state => _state;
  UserProfile? get currentUser => _state.user;
  Future<void> initialize() async {
    try {await _accept(await api.refresh());}
    on NeonApiException catch (e) {
      _state = AuthState(status: AuthStatus.unauthenticated, errorMessage: e.status == 401 ? null : e.message);
    } catch (e) {_state = AuthState(status: AuthStatus.unauthenticated, errorMessage: 'Session restore failed: $e');}
    notifyListeners();
  }
  Future<void> _accept(Map<String, dynamic> data) async {
    final json = data['user'] as Map<String, dynamic>;
    if (!['teacher', 'principal', 'parent'].contains(json['role'])) throw NeonApiException('This role has no mobile access.', 403);
    final user = UserProfile.fromJson(json);
    await _sessionService.persistSession(user.role);
    _state = AuthState(status: AuthStatus.authenticated, user: user, token: api.accessToken,
      session: AuthSession(isLoggedIn: true, role: user.role), requiresPasswordSetup: json['requiresPasswordSetup'] == true || json['passwordResetRequired'] == true);
  }
  Future<void> login({required String identifier, required String secret, required UserRole role}) async {
    _state = const AuthState(status: AuthStatus.authenticating); notifyListeners();
    try {await _accept(await api.login(identifier, secret));}
    catch (e) {_state = AuthState(status: AuthStatus.failure, errorMessage: e.toString());}
    notifyListeners();
  }
  Future<void> refreshProfile() async {
    await _accept(await api.request('/auth/me')); notifyListeners();
  }
  Future<void> logout() async {
    try {await api.logout();}
    finally {
      await _sessionService.clearSession(); _state = const AuthState(status: AuthStatus.unauthenticated); notifyListeners();
    }
  }
  Future<AuthSession> readPersistedSession() => _sessionService.readSession();
  Future<void> sendPasswordReset(String email) async {
    await api.request('/auth/password-reset/request', body: {'email': email.trim()}, authenticated: false);
  }
  Future<void> completePasswordSetup({required String password, required String confirmPassword}) async {
    throw NeonApiException('Set your password using the secure setup/reset link supplied by your school, then sign in.', 400);
  }
  Future<void> sendPhoneOtp({required String phoneNumber, required UserRole role}) async {
    throw NeonApiException('Phone OTP is unavailable. Use your school-provisioned email and password.', 400);
  }
  Future<void> verifyPhoneOtp({required String smsCode, required UserRole role}) async {
    throw NeonApiException('Phone OTP is unavailable. Use email and password.', 400);
  }
  Future<void> verifyServerOtpToken(String idToken) async {
    throw NeonApiException('Firebase sign-in is no longer supported. Use email and password.', 400);
  }
}
