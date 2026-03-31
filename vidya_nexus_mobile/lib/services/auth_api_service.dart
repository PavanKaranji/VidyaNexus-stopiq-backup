import '../config/api_config.dart';
import '../models/user_profile.dart';
import '../models/user_role.dart';
import 'api_client.dart';
import 'auth_storage.dart';

/// Auth API Service - Handles authentication with the NestJS backend
class AuthApiService {
  final ApiClient _apiClient;
  final AuthStorage _authStorage;

  AuthApiService({
    required ApiClient apiClient,
    required AuthStorage authStorage,
  })  : _apiClient = apiClient,
        _authStorage = authStorage;

  /// Login with email and password
  Future<({String accessToken, String refreshToken, UserProfile profile})> login({
    required String email,
    required String password,
  }) async {
    final response = await _apiClient.post(
      ApiConfig.login,
      body: {
        'email': email,
        'password': password,
      },
      requiresAuth: false,
    );

    final accessToken = response['accessToken'] as String;
    final refreshToken = response['refreshToken'] as String;
    final userJson = response['user'] as Map<String, dynamic>;

    // Map API response to UserProfile
    final profile = UserProfile.fromJson({
      'id': userJson['id'],
      'displayName': userJson['name'],
      'email': userJson['email'] ?? '',
      'avatarUrl': '',
      'role': (userJson['role'] as String).toLowerCase(),
      'permissions': <String>[],
      'metadata': {
        'branchId': userJson['branchId'],
        'branchName': userJson['branchName'],
        'organizationName': userJson['organizationName'],
      },
    });

    // Persist tokens and profile
    await _authStorage.persistToken(accessToken);
    await _authStorage.persistRefreshToken(refreshToken);
    await _authStorage.persistProfile(profile);

    return (
      accessToken: accessToken,
      refreshToken: refreshToken,
      profile: profile,
    );
  }

  /// Register a new user
  Future<({String accessToken, String refreshToken, UserProfile profile})> register({
    required String name,
    required String email,
    required String password,
    required String branchId,
    required UserRole role,
    String? phone,
  }) async {
    final response = await _apiClient.post(
      ApiConfig.register,
      body: {
        'name': name,
        'email': email,
        'password': password,
        'branchId': branchId,
        'role': role.apiValue.toUpperCase(),
        if (phone != null) 'phone': phone,
      },
      requiresAuth: false,
    );

    final accessToken = response['accessToken'] as String;
    final refreshToken = response['refreshToken'] as String;
    final userJson = response['user'] as Map<String, dynamic>;

    final profile = UserProfile.fromJson({
      'id': userJson['id'],
      'displayName': userJson['name'],
      'email': userJson['email'] ?? '',
      'avatarUrl': '',
      'role': (userJson['role'] as String).toLowerCase(),
      'permissions': <String>[],
      'metadata': {
        'branchId': userJson['branchId'],
        'branchName': userJson['branchName'],
        'organizationName': userJson['organizationName'],
      },
    });

    await _authStorage.persistToken(accessToken);
    await _authStorage.persistRefreshToken(refreshToken);
    await _authStorage.persistProfile(profile);

    return (
      accessToken: accessToken,
      refreshToken: refreshToken,
      profile: profile,
    );
  }

  /// Refresh access token using refresh token
  Future<String> refreshAccessToken() async {
    final refreshToken = await _authStorage.readRefreshToken();
    if (refreshToken == null) {
      throw Exception('No refresh token available');
    }

    final response = await _apiClient.post(
      ApiConfig.refreshToken,
      body: {'refreshToken': refreshToken},
      requiresAuth: false,
    );

    final newAccessToken = response['accessToken'] as String;
    final newRefreshToken = response['refreshToken'] as String;

    await _authStorage.persistToken(newAccessToken);
    await _authStorage.persistRefreshToken(newRefreshToken);

    return newAccessToken;
  }

  /// Get current user profile from API
  Future<UserProfile> fetchCurrentUser() async {
    final response = await _apiClient.get(ApiConfig.me);

    return UserProfile.fromJson({
      'id': response['id'],
      'displayName': response['name'],
      'email': response['email'] ?? '',
      'avatarUrl': '',
      'role': (response['role'] as String).toLowerCase(),
      'permissions': <String>[],
      'metadata': {
        'branchId': response['branchId'],
        'branchName': response['branch']?['name'] ?? '',
      },
    });
  }

  /// Logout - clear tokens and notify backend
  Future<void> logout() async {
    try {
      final refreshToken = await _authStorage.readRefreshToken();
      if (refreshToken != null) {
        await _apiClient.post(
          ApiConfig.logout,
          body: {'refreshToken': refreshToken},
        );
      }
    } catch (e) {
      // Ignore errors during logout API call
    } finally {
      await _authStorage.clearAll();
    }
  }

  UserRole _mapApiRoleToUserRole(String apiRole) {
    switch (apiRole.toUpperCase()) {
      case 'SUPER_ADMIN':
      case 'ADMIN':
        return UserRole.admin;
      case 'PRINCIPAL':
        return UserRole.principal;
      case 'TEACHER':
        return UserRole.teacher;
      case 'PARENT':
        return UserRole.parent;
      case 'LIBRARIAN':
        return UserRole.librarian;
      case 'LAB_INSTRUCTOR':
        return UserRole.labInstructor;
      case 'MAINTENANCE':
        return UserRole.maintenance;
      default:
        return UserRole.parent;
    }
  }
}
