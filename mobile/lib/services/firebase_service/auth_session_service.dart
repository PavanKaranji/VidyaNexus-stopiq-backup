import 'package:shared_preferences/shared_preferences.dart';

import '../../models/user_role.dart';

class AuthSession {
  const AuthSession({
    required this.isLoggedIn,
    this.role,
    this.isClassTeacher = false,
    this.classId,
    this.sectionId,
  });

  final bool isLoggedIn;
  final UserRole? role;
  final bool isClassTeacher;
  final String? classId;
  final String? sectionId;
}

class AuthSessionService {
  static const _isLoggedInKey = 'isLoggedIn';
  static const _roleKey = 'role';
  static const _classTeacherKey = 'isClassTeacher';
  static const _classIdKey = 'classId';
  static const _sectionIdKey = 'sectionId';

  Future<AuthSession> readSession() async {
    final prefs = await SharedPreferences.getInstance();
    final isLoggedIn = prefs.getBool(_isLoggedInKey) ?? false;
    final roleValue = prefs.getString(_roleKey);
    final role = _decodeRole(roleValue);

    if (isLoggedIn && role == null) {
      await clearSession();
      return const AuthSession(isLoggedIn: false);
    }

    final isClassTeacher = prefs.getBool(_classTeacherKey) ?? false;
    final classId = prefs.getString(_classIdKey);
    final sectionId = prefs.getString(_sectionIdKey);

    return AuthSession(
      isLoggedIn: isLoggedIn && role != null,
      role: role,
      isClassTeacher: isClassTeacher,
      classId: classId,
      sectionId: sectionId,
    );
  }

  Future<void> persistSession(
    UserRole role, {
    bool isClassTeacher = false,
    String? classId,
    String? sectionId,
  }) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setBool(_isLoggedInKey, true);
    await prefs.setString(_roleKey, role.name);
    await prefs.setBool(_classTeacherKey, isClassTeacher);
    if (classId != null) {
      await prefs.setString(_classIdKey, classId);
    } else {
      await prefs.remove(_classIdKey);
    }
    if (sectionId != null) {
      await prefs.setString(_sectionIdKey, sectionId);
    } else {
      await prefs.remove(_sectionIdKey);
    }
  }

  Future<void> clearSession() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_isLoggedInKey);
    await prefs.remove(_roleKey);
    await prefs.remove(_classTeacherKey);
    await prefs.remove(_classIdKey);
    await prefs.remove(_sectionIdKey);
  }

  UserRole? _decodeRole(String? value) {
    if (value == null) {
      return null;
    }
    try {
      return UserRole.values.firstWhere((role) => role.name == value);
    } catch (_) {
      return null;
    }
  }
}
