import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:hive_flutter/hive_flutter.dart';

import '../models/user_profile.dart';

class AuthStorage {
  AuthStorage({
    FlutterSecureStorage? secureStorage,
  }) : _secureStorage = secureStorage ?? const FlutterSecureStorage();

  static const _tokenKey = 'auth_token';
  static const _refreshTokenKey = 'refresh_token';
  static const _profileBoxName = 'user_profile_box';
  static const _profileKey = 'profile';

  final FlutterSecureStorage _secureStorage;
  Box<String>? _profileBox;

  Future<void> init() async {
    await Hive.initFlutter();
    _profileBox = await Hive.openBox<String>(_profileBoxName);
  }

  Future<void> persistToken(String token) async {
    await _secureStorage.write(key: _tokenKey, value: token);
  }

  Future<String?> readToken() async {
    return _secureStorage.read(key: _tokenKey);
  }

  Future<void> clearToken() async {
    await _secureStorage.delete(key: _tokenKey);
  }

  Future<void> persistRefreshToken(String token) async {
    await _secureStorage.write(key: _refreshTokenKey, value: token);
  }

  Future<String?> readRefreshToken() async {
    return _secureStorage.read(key: _refreshTokenKey);
  }

  Future<void> clearRefreshToken() async {
    await _secureStorage.delete(key: _refreshTokenKey);
  }

  Future<void> persistProfile(UserProfile profile) async {
    await _profileBox?.put(_profileKey, profile.toEncodedJson());
  }

  UserProfile? readProfile() {
    final encoded = _profileBox?.get(_profileKey);
    if (encoded == null) {
      return null;
    }
    return UserProfile.fromEncodedJson(encoded);
  }

  Future<void> clearProfile() async {
    await _profileBox?.delete(_profileKey);
  }

  Future<void> clearAll() async {
    await clearToken();
    await clearRefreshToken();
    await clearProfile();
  }
}

