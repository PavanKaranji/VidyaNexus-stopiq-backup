import 'package:flutter/foundation.dart';

import '../models/navigation_item.dart';
import '../models/navigation_registry.dart';
import '../models/user_profile.dart';
import '../models/user_role.dart';
import '../services/auth_repository.dart';
import '../services/auth_session_service.dart';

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
  });

  const AuthState.initializing()
      : this(status: AuthStatus.initializing, session: const AuthSession(isLoggedIn: false));

  final AuthStatus status;
  final UserProfile? user;
  final String? token;
  final String? errorMessage;
  final AuthSession? session;

  bool get isInitialized => status != AuthStatus.initializing;
  bool get isAuthenticated => status == AuthStatus.authenticated;
  bool get isLoading => status == AuthStatus.initializing || status == AuthStatus.authenticating;

  AuthState copyWith({
    AuthStatus? status,
    UserProfile? user,
    String? token,
    String? errorMessage,
    AuthSession? session,
  }) {
    return AuthState(
      status: status ?? this.status,
      user: user ?? this.user,
      token: token ?? this.token,
      errorMessage: errorMessage,
      session: session ?? this.session,
    );
  }
}

class AuthController extends ChangeNotifier {
  AuthController(
    this._repository, {
    AuthSessionService? sessionService,
  })  : _sessionService = sessionService ?? AuthSessionService(),
        _state = const AuthState.initializing();

  final AuthRepository _repository;
  final AuthSessionService _sessionService;
  AuthState _state;

  AuthState get state => _state;

  List<NavigationItem> get navigationItems => NavigationRegistry.itemsFor(_state.user);

  bool canAccess(String location) => NavigationRegistry.canAccess(_state.user, location);

  Future<void> initialize() async {
    try {
      await _repository.initialize();
      final session = await _sessionService.readSession();
      if (!session.isLoggedIn) {
        _state = AuthState(status: AuthStatus.unauthenticated, session: session);
        notifyListeners();
        return;
      }

      final token = await _repository.readToken();
      final cachedProfile = _repository.readCachedProfile();
      if (token != null) {
        final profile = cachedProfile ?? await _repository.refreshProfile(token);
        _state = AuthState(
          status: AuthStatus.authenticated,
          user: profile,
          token: token,
          session: session,
        );
      } else {
        await _sessionService.clearSession();
        _state = const AuthState(status: AuthStatus.unauthenticated);
      }
    } catch (error) {
      await _sessionService.clearSession();
      _state = AuthState(status: AuthStatus.failure, errorMessage: error.toString());
    }
    notifyListeners();
  }

  /// Login with email and password - API determines role
  Future<void> login({
    required String identifier,
    required String secret,
    required UserRole role, // Hint for UI, actual role from API
  }) async {
    _state = AuthState(
      status: AuthStatus.authenticating,
      user: _state.user,
      token: _state.token,
      session: _state.session,
    );
    notifyListeners();

    try {
      // Call real API - no mock checks!
      final response = await _repository.login(
        identifier: identifier.trim(),
        secret: secret.trim(),
      );

      // Get the actual role from the API response
      final actualRole = response.profile.role;
      final isClassTeacher = actualRole == UserRole.teacher || actualRole == UserRole.principal;

      await _sessionService.persistSession(
        actualRole,
        isClassTeacher: isClassTeacher,
      );
      
      final updatedSession = await _sessionService.readSession();
      _state = AuthState(
        status: AuthStatus.authenticated,
        user: response.profile,
        token: response.token,
        session: updatedSession,
      );
    } catch (error) {
      String errorMessage = 'Login failed. Please check your credentials.';
      
      // Parse error message if available
      final errorString = error.toString();
      if (errorString.contains('Invalid credentials')) {
        errorMessage = 'Invalid email or password';
      } else if (errorString.contains('Connection')) {
        errorMessage = 'Cannot connect to server. Check your network.';
      }
      
      _state = AuthState(
        status: AuthStatus.failure,
        errorMessage: errorMessage,
        session: _state.session,
      );
    }
    notifyListeners();
  }

  Future<void> refreshProfile() async {
    final token = _state.token;
    if (token == null) {
      return;
    }
    try {
      final profile = await _repository.refreshProfile(token);
      _state = _state.copyWith(user: profile, status: AuthStatus.authenticated);
      notifyListeners();
    } catch (error) {
      _state = AuthState(
        status: AuthStatus.failure,
        errorMessage: error.toString(),
        session: _state.session,
      );
      notifyListeners();
    }
  }

  Future<void> logout() async {
    await _repository.clear();
    await _sessionService.clearSession();
    _state = const AuthState(status: AuthStatus.unauthenticated);
    notifyListeners();
  }

  Future<AuthSession> readPersistedSession() {
    return _sessionService.readSession();
  }
}
