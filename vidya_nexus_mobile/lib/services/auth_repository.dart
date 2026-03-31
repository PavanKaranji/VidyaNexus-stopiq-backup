import '../models/user_profile.dart';
import 'auth_api_service.dart';
import 'auth_storage.dart';
import 'api_client.dart';

/// AuthRepository - Bridge between AuthController and AuthApiService
/// Uses real API calls to NestJS backend
class AuthRepository {
  AuthRepository({
    required AuthStorage storage,
    AuthApiService? apiService,
    ApiClient? apiClient,
  })  : _storage = storage,
        _apiService = apiService ??
            AuthApiService(
              apiClient: apiClient ?? ApiClient(authStorage: storage),
              authStorage: storage,
            );

  final AuthStorage _storage;
  final AuthApiService _apiService;

  Future<void> initialize() async {
    await _storage.init();
  }

  /// Login with email and password - calls real API
  Future<({String token, UserProfile profile})> login({
    required String identifier,
    required String secret,
  }) async {
    final response = await _apiService.login(
      email: identifier,
      password: secret,
    );
    
    return (
      token: response.accessToken,
      profile: response.profile,
    );
  }

  /// Refresh user profile from API
  Future<UserProfile> refreshProfile(String token) async {
    try {
      final profile = await _apiService.fetchCurrentUser();
      await _storage.persistProfile(profile);
      return profile;
    } catch (e) {
      // If API fails, try to return cached profile
      final cached = readCachedProfile();
      if (cached != null) return cached;
      rethrow;
    }
  }

  Future<String?> readToken() async {
    return _storage.readToken();
  }

  UserProfile? readCachedProfile() {
    return _storage.readProfile();
  }

  Future<void> clear() async {
    await _apiService.logout();
    await _storage.clearAll();
  }
}
