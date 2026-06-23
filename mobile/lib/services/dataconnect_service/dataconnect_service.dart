import 'package:firebase_auth/firebase_auth.dart' as fb;
import 'package:flutter/foundation.dart';
import 'dart:async';

import '../../dataconnect-auth-sdk/mobileauth.dart' as auth_sdk;
import '../../dataconnect-sdk/schoolerp.dart';
import '../../models/user_profile.dart';
import '../../models/user_role.dart';
import 'workspace_cache_service.dart';

class LoginServiceUpdatingException implements Exception {
  const LoginServiceUpdatingException();

  @override
  String toString() =>
      'Login service is updating. Please try again after a moment or contact admin.';
}

/// Generated Firebase Data Connect facade for app-level mobile flows.
///
/// This replaces the hand-written Data Connect REST calls so teacher and
/// parent features use the same generated connector contract as the web app.
class DataConnectService {
  DataConnectService._();

  static final DataConnectService instance = DataConnectService._();

  SchoolerpConnector get _connector => SchoolerpConnector.instance;
  auth_sdk.MobileauthConnector get _authConnector =>
      auth_sdk.MobileauthConnector.instance;
  final WorkspaceCacheService _workspaceCache = WorkspaceCacheService.instance;
  final StreamController<void> _mutationController =
      StreamController<void>.broadcast();

  Stream<void> get mutationEvents => _mutationController.stream;

  Future<T> _runMutation<T>(Future<T> Function() action) async {
    final result = await action();
    await _workspaceCache.clear();
    if (!_mutationController.isClosed) {
      _mutationController.add(null);
    }
    return result;
  }

  String? _normalizeIndianPhoneOrNull(String? phone) {
    final normalized = _normalizeIndianPhone(phone ?? '');
    return normalized.isEmpty ? null : normalized;
  }

  String _normalizeIndianPhone(String phone) {
    final trimmed = phone.trim();
    if (trimmed.isEmpty) {
      return '';
    }
    final hasPlus = trimmed.startsWith('+');
    final digits = trimmed.replaceAll(RegExp(r'[^0-9]'), '');
    if (digits.isEmpty) {
      return '';
    }
    if (digits.length == 10) {
      return '+91$digits';
    }
    if (digits.length == 12 && digits.startsWith('91')) {
      return '+$digits';
    }
    if (hasPlus) {
      return '+$digits';
    }
    return digits;
  }

  List<String> _phoneLookupCandidates(String? phone) {
    final normalized = _normalizeIndianPhoneOrNull(phone);
    if (normalized == null) return const [];
    final digits = normalized.replaceAll(RegExp(r'[^0-9]'), '');
    final candidates = <String>[normalized];
    if (digits.length == 12 && digits.startsWith('91')) {
      candidates.add(digits.substring(2));
      candidates.add(digits);
    } else if (digits.length == 10) {
      candidates.add('+91$digits');
      candidates.add('91$digits');
    }
    return candidates.where((item) => item.isNotEmpty).toSet().toList();
  }

  List<String> _mergedPhoneLookupCandidates(String? phoneHint) {
    final firebasePhone = fb.FirebaseAuth.instance.currentUser?.phoneNumber;
    return <String>[
      ..._phoneLookupCandidates(phoneHint),
      ..._phoneLookupCandidates(firebasePhone),
    ].where((item) => item.isNotEmpty).toSet().toList();
  }

  List<String> _contactSearchTokens(List<String> phones) {
    final tokens = <String>{};
    for (final phone in phones) {
      final normalized = _normalizeIndianPhoneOrNull(phone);
      if (normalized != null) tokens.add(normalized);
      final digits = phone.replaceAll(RegExp(r'[^0-9]'), '');
      if (digits.isNotEmpty) tokens.add(digits);
      if (digits.length == 12 && digits.startsWith('91')) {
        tokens.add(digits.substring(2));
      }
    }
    return tokens.where((item) => item.isNotEmpty).toList();
  }

  bool _isMissingDataConnectOperation(Object error) {
    final message = error.toString();
    return message.contains('code: 5') ||
        message.contains('NOT_FOUND') ||
        message.contains('operation "') && message.contains('" not found');
  }

  void _debugAuthStep(String step, [Object? value]) {
    if (!kDebugMode) return;
    final suffix = value == null ? '' : ': $value';
    debugPrint('VN_AUTH $step$suffix');
  }

  LoginServiceUpdatingException _loginServiceUpdatingError() =>
      const LoginServiceUpdatingException();

  Future<UserProfile> _requireCurrentUser() async {
    final profile = await getCurrentUserContext();
    if (profile == null) {
      throw Exception('Authenticated user is not provisioned in this branch.');
    }
    return profile;
  }

  Future<UserProfile> _assertBranchAccess(String branchId) async {
    final profile = await _requireCurrentUser();
    if (profile.role == UserRole.admin) return profile;
    if (profile.branchId == null || profile.branchId != branchId) {
      throw Exception('Access denied: this data belongs to another branch.');
    }
    return profile;
  }

  Future<UserProfile> _assertTenantAccess({
    required String organizationId,
    required String branchId,
  }) async {
    final profile = await _assertBranchAccess(branchId);
    if (profile.role != UserRole.admin &&
        profile.organizationId != null &&
        profile.organizationId != organizationId) {
      throw Exception(
        'Access denied: this data belongs to another organization.',
      );
    }
    return profile;
  }

  /// Get the current user's profile from Data Connect.
  Future<UserProfile?> getCurrentUserContext({
    String? phoneHint,
    UserRole? roleHint,
  }) async {
    try {
      final result = await _authConnector.getCurrentUserContext().execute();
      _debugAuthStep(
        'current-user-context',
        'users=${result.data.users.length}',
      );
      if (result.data.users.isNotEmpty) {
        final user = result.data.users.first;
        final profile = _profileFromUser(
          id: user.id,
          firebaseUid: user.firebaseUid,
          name: user.name,
          email: user.email,
          phone: _normalizeIndianPhoneOrNull(user.phone),
          role: user.role,
          branchId: user.branchId,
          organizationId: user.organizationId,
          branchName: user.branch?.name,
          organizationName: user.organization?.name,
          requiresPasswordSetup: user.requiresPasswordSetup,
        );
        return _profileForRequestedRole(
          profile,
          roleHint: roleHint,
          phoneHint: phoneHint,
        );
      }

      final phoneCandidates = _mergedPhoneLookupCandidates(phoneHint);
      _debugAuthStep(
        'phone-candidates',
        phoneCandidates.isEmpty ? 'none' : phoneCandidates.join(','),
      );
      var phoneUsers = const <Map<String, dynamic>>[];
      for (final phone in phoneCandidates) {
        final result =
            await _authConnector.getCurrentUserByPhone(phone: phone).execute();
        if (result.data.users.isNotEmpty) {
          phoneUsers = result.data.users.map((user) => user.toJson()).toList();
          _debugAuthStep(
            'phone-user-by-app-phone',
            'phone=$phone users=${phoneUsers.length}',
          );
          break;
        }
      }
      if (phoneUsers.isEmpty) {
        final phoneResult =
            await _authConnector.getCurrentUserByVerifiedPhone().execute();
        phoneUsers =
            phoneResult.data.users.map((user) => user.toJson()).toList();
        _debugAuthStep(
          'verified-phone-user',
          'users=${phoneResult.data.users.length}',
        );
      }
      if (phoneUsers.isNotEmpty) {
        final phoneUser = phoneUsers.first;
        await _authConnector
            .linkCurrentParentAccount(userId: phoneUser['id'] as String)
            .execute();
        final profile = _profileFromUser(
          id: phoneUser['id'] as String,
          firebaseUid:
              fb.FirebaseAuth.instance.currentUser?.uid ??
              phoneUser['firebaseUid'] as String,
          name: phoneUser['name'] as String,
          email: phoneUser['email'] as String,
          phone: _normalizeIndianPhoneOrNull(phoneUser['phone'] as String?),
          role: phoneUser['role'] as String,
          branchId: phoneUser['branchId'] as String?,
          organizationId: phoneUser['organizationId'] as String?,
          branchName: (phoneUser['branch'] as Map?)?['name'] as String?,
          organizationName:
              (phoneUser['organization'] as Map?)?['name'] as String?,
          requiresPasswordSetup: phoneUser['requiresPasswordSetup'] as bool,
        );
        return _profileForRequestedRole(
          profile,
          roleHint: roleHint,
          phoneHint: phoneHint,
        );
      }

      final verifiedEmail = fb.FirebaseAuth.instance.currentUser?.email?.trim();
      if (verifiedEmail != null && verifiedEmail.isNotEmpty) {
        try {
          final emailResult =
              await _authConnector.getCurrentUserByVerifiedEmail().execute();
          if (emailResult.data.users.isNotEmpty) {
            final emailUser = emailResult.data.users.first;
            await _authConnector
                .linkCurrentParentAccount(userId: emailUser.id)
                .execute();
            final profile = _profileFromUser(
              id: emailUser.id,
              firebaseUid:
                  fb.FirebaseAuth.instance.currentUser?.uid ??
                  emailUser.firebaseUid,
              name: emailUser.name,
              email: emailUser.email,
              phone: _normalizeIndianPhoneOrNull(emailUser.phone),
              role: emailUser.role,
              branchId: emailUser.branchId,
              organizationId: emailUser.organizationId,
              branchName: emailUser.branch?.name,
              organizationName: emailUser.organization?.name,
              requiresPasswordSetup: emailUser.requiresPasswordSetup,
            );
            return _profileForRequestedRole(
              profile,
              roleHint: roleHint,
              phoneHint: phoneHint,
            );
          }
        } catch (error) {
          if (_isMissingDataConnectOperation(error)) {
            debugPrint(
              'Skipping verified-email account lookup because the deployed Data Connect connector does not expose it yet: $error',
            );
          } else {
            rethrow;
          }
        }
      }
      _debugAuthStep('claim-parent-from-student-contact');

      return _claimParentFromVerifiedStudentContact(phoneHint: phoneHint);
    } catch (error) {
      if (error is LoginServiceUpdatingException) rethrow;
      debugPrint('getCurrentUserContext error: $error');
      return null;
    }
  }

  UserProfile _profileFromUser({
    required String id,
    required String firebaseUid,
    required String name,
    required String email,
    String? phone,
    required String role,
    String? branchId,
    String? organizationId,
    String? branchName,
    String? organizationName,
    required bool requiresPasswordSetup,
  }) {
    return UserProfile(
      id: id,
      name: name,
      email: email,
      phone: _normalizeIndianPhoneOrNull(phone),
      role: _mapRole(role),
      branchId: branchId,
      organizationId: organizationId,
      tenantId: organizationId,
      branchName: branchName,
      organizationName: organizationName,
      metadata: {
        'firebaseUid': firebaseUid,
        'requiresPasswordSetup': requiresPasswordSetup,
      },
    );
  }

  Future<UserProfile> _profileForRequestedRole(
    UserProfile profile, {
    UserRole? roleHint,
    String? phoneHint,
  }) async {
    if (roleHint != UserRole.parent) {
      if (profile.role == UserRole.parent) {
        await _linkVerifiedStudentRowsToParent(profile, phoneHint: phoneHint);
      }
      return profile;
    }

    if (profile.role == UserRole.parent) {
      await _linkVerifiedStudentRowsToParent(profile, phoneHint: phoneHint);
      return profile;
    }

    final matches = await _verifiedParentStudentRows(phoneHint: phoneHint);
    if (matches.isEmpty) return profile;

    final first = matches.first;
    final parentOrganizationId = first['organizationId'] as String?;
    final parentBranchId = first['branchId'] as String?;
    if ((parentOrganizationId ?? '').isEmpty ||
        (parentBranchId ?? '').isEmpty) {
      return profile;
    }
    if ((profile.organizationId ?? '').isNotEmpty &&
        profile.organizationId != parentOrganizationId) {
      return profile;
    }

    final parentProfile = profile.copyWith(
      role: UserRole.parent,
      branchId: parentBranchId,
      organizationId: parentOrganizationId,
      tenantId: parentOrganizationId,
      phone: _normalizeIndianPhoneOrNull(
        (first['parentPhone'] as String?) ?? phoneHint ?? profile.phone,
      ),
      metadata: {
        ...profile.metadata,
        'actualUserRole': profile.role.apiValue,
        'parentAccessViaStudentContact': true,
      },
    );

    await _ensureParentProfileForExistingUser(parentProfile, matches);
    await _linkVerifiedStudentRowsToParent(
      parentProfile,
      matches: matches,
      phoneHint: phoneHint,
    );
    return parentProfile;
  }

  Future<void> _ensureParentProfileForExistingUser(
    UserProfile parent,
    List<Map<String, dynamic>> matches,
  ) async {
    if (parent.organizationId == null || parent.branchId == null) return;
    final first = matches.isNotEmpty ? matches.first : <String, dynamic>{};
    final name =
        _parentDisplayName(first).trim().isNotEmpty
            ? _parentDisplayName(first)
            : parent.name;
    try {
      await _runMutation(
        () =>
            _connector
                .createParentProfile(
                  organizationId: parent.organizationId!,
                  branchId: parent.branchId!,
                  userId: parent.id,
                  name: name,
                  createdBy: parent.id,
                )
                .phone(parent.phone)
                .email(parent.email.trim().isEmpty ? null : parent.email)
                .execute(),
      );
    } catch (error) {
      final message = error.toString();
      if (!message.contains('ALREADY_EXISTS') &&
          !message.contains('violates SQL unique constraint')) {
        rethrow;
      }
    }
  }

  Future<UserProfile?> _claimParentFromVerifiedStudentContact({
    String? phoneHint,
  }) async {
    final matches = <Map<String, dynamic>>[];
    try {
      final phoneCandidates = _mergedPhoneLookupCandidates(phoneHint);
      for (final phone in phoneCandidates) {
        final phoneMatches =
            await _authConnector
                .getStudentsByParentPhone(phone: phone)
                .execute();
        if (phoneMatches.data.students.isNotEmpty) {
          matches.addAll(
            phoneMatches.data.students.map((student) => student.toJson()),
          );
          _debugAuthStep(
            'parent-phone-students-by-app-phone',
            'phone=$phone matches=${phoneMatches.data.students.length}',
          );
          break;
        }
      }
      if (matches.isEmpty) {
        for (final token in _contactSearchTokens(phoneCandidates)) {
          final tokenMatches =
              await _authConnector
                  .getStudentsByParentContactToken(token: token)
                  .execute();
          if (tokenMatches.data.students.isNotEmpty) {
            matches.addAll(
              tokenMatches.data.students.map((student) => student.toJson()),
            );
            _debugAuthStep(
              'parent-contact-token-students',
              'token=$token matches=${tokenMatches.data.students.length}',
            );
            break;
          }
        }
      }
      if (matches.isEmpty) {
        final phoneMatches =
            await _authConnector.getStudentsByVerifiedParentPhone().execute();
        matches.addAll(
          phoneMatches.data.students.map((student) => student.toJson()),
        );
        _debugAuthStep(
          'verified-parent-phone-students',
          'matches=${phoneMatches.data.students.length}',
        );
      }
    } catch (error) {
      if (_isMissingDataConnectOperation(error)) {
        debugPrint(
          'Verified parent phone lookup is missing from the deployed Data Connect connector: $error',
        );
        throw _loginServiceUpdatingError();
      }
      rethrow;
    }

    final verifiedEmail = fb.FirebaseAuth.instance.currentUser?.email?.trim();
    if (verifiedEmail != null && verifiedEmail.isNotEmpty) {
      try {
        final emailMatches =
            await _authConnector.getStudentsByVerifiedParentEmail().execute();
        for (final student in emailMatches.data.students) {
          if (!matches.any((item) => item['id'] == student.id)) {
            matches.add(student.toJson());
          }
        }
      } catch (error) {
        if (_isMissingDataConnectOperation(error)) {
          debugPrint(
            'Skipping verified parent email lookup because the deployed Data Connect connector does not expose it yet: $error',
          );
        } else {
          rethrow;
        }
      }
    }

    if (matches.isEmpty) return null;
    String? existingParentId;
    for (final student in matches) {
      final parentId = student['parentId'] as String?;
      if ((parentId ?? '').isNotEmpty) {
        existingParentId = parentId;
        break;
      }
    }
    if (existingParentId != null) {
      return _claimExistingLinkedParent(
        parentId: existingParentId,
        matches: matches,
        phoneHint: phoneHint,
      );
    }

    final first = matches.first;
    final organizationId = first['organizationId'] as String?;
    final branchId = first['branchId'] as String?;
    if (organizationId == null || branchId == null) {
      throw Exception('Student record is missing organization or branch.');
    }

    final firebaseUser = fb.FirebaseAuth.instance.currentUser;
    final phone = _normalizeIndianPhoneOrNull(
      (first['parentPhone'] as String?)?.trim().isNotEmpty == true
          ? (first['parentPhone'] as String).trim()
          : firebaseUser?.phoneNumber,
    );
    final email =
        (first['parentEmail'] as String?)?.trim().isNotEmpty == true
            ? (first['parentEmail'] as String).trim().toLowerCase()
            : (firebaseUser?.email?.trim().toLowerCase().isNotEmpty == true
                ? firebaseUser!.email!.trim().toLowerCase()
                : _syntheticParentEmail(phone, first['id'] as String));
    final name = _parentDisplayName(first);

    final firebaseUid = firebaseUser?.uid;
    if (firebaseUid == null || firebaseUid.isEmpty) {
      throw Exception(
        'Firebase user was not available after OTP verification.',
      );
    }

    late final String parentUserId;
    try {
      final created = await _runMutation(
        () =>
            _authConnector
                .createParentUserForCurrentAuth(
                  organizationId: organizationId,
                  branchId: branchId,
                  name: name,
                  email: email,
                )
                .phone(phone)
                .execute(),
      );
      parentUserId = created.data.user_insert.id;
      _debugAuthStep('created-parent-user', parentUserId);
    } catch (error) {
      debugPrint('Parent claim user insert failed: $error');
      rethrow;
    }

    final profile = _profileFromUser(
      id: parentUserId,
      firebaseUid: firebaseUid,
      name: name,
      email: email,
      phone: phone,
      role: 'parent',
      branchId: branchId,
      organizationId: organizationId,
      requiresPasswordSetup: false,
    );

    try {
      await _runMutation(
        () =>
            _connector
                .createParentProfile(
                  organizationId: organizationId,
                  branchId: branchId,
                  userId: profile.id,
                  name: name,
                  createdBy: profile.id,
                )
                .phone(phone)
                .email(email)
                .execute(),
      );
    } catch (error) {
      debugPrint(
        'Parent profile already exists or could not be created: $error',
      );
    }

    await _linkVerifiedStudentRowsToParent(
      profile,
      matches: matches,
      phoneHint: phoneHint,
    );
    return profile;
  }

  Future<UserProfile?> _claimExistingLinkedParent({
    required String parentId,
    required List<Map<String, dynamic>> matches,
    String? phoneHint,
  }) async {
    final result = await _authConnector.getUserById(userId: parentId).execute();
    if (result.data.users.isEmpty) return null;
    final user = result.data.users.first;
    await _authConnector.linkCurrentParentAccount(userId: user.id).execute();
    final profile = _profileFromUser(
      id: user.id,
      firebaseUid:
          fb.FirebaseAuth.instance.currentUser?.uid ?? user.firebaseUid,
      name: user.name,
      email: user.email,
      phone: _normalizeIndianPhoneOrNull(user.phone ?? phoneHint),
      role: user.role,
      branchId: user.branchId,
      organizationId: user.organizationId,
      branchName: user.branch?.name,
      organizationName: user.organization?.name,
      requiresPasswordSetup: user.requiresPasswordSetup,
    );
    await _linkVerifiedStudentRowsToParent(
      profile,
      matches: matches,
      phoneHint: phoneHint,
    );
    return profile;
  }

  Future<void> _linkVerifiedStudentRowsToParent(
    UserProfile parent, {
    List<Map<String, dynamic>>? matches,
    String? phoneHint,
  }) async {
    if (parent.role != UserRole.parent) return;
    final rows =
        matches ?? await _verifiedParentStudentRows(phoneHint: phoneHint);
    final seen = <String>{};
    for (final student in rows) {
      final studentId = student['id'] as String?;
      if (studentId == null || !seen.add(studentId)) continue;
      final existingParentId = student['parentId'] as String?;
      if (existingParentId == parent.id) continue;
      if ((existingParentId ?? '').isNotEmpty) continue;
      await _runMutation(
        () =>
            _authConnector
                .linkStudentParent(studentId: studentId, parentId: parent.id)
                .execute(),
      );
    }
  }

  Future<List<Map<String, dynamic>>> _verifiedParentStudentRows({
    String? phoneHint,
  }) async {
    final rows = <Map<String, dynamic>>[];
    try {
      final phoneCandidates = _mergedPhoneLookupCandidates(phoneHint);
      for (final phone in phoneCandidates) {
        final phoneRows =
            await _authConnector
                .getStudentsByParentPhone(phone: phone)
                .execute();
        if (phoneRows.data.students.isNotEmpty) {
          rows.addAll(
            phoneRows.data.students.map((student) => student.toJson()),
          );
          break;
        }
      }
      if (rows.isEmpty) {
        for (final token in _contactSearchTokens(phoneCandidates)) {
          final tokenRows =
              await _authConnector
                  .getStudentsByParentContactToken(token: token)
                  .execute();
          if (tokenRows.data.students.isNotEmpty) {
            rows.addAll(
              tokenRows.data.students.map((student) => student.toJson()),
            );
            break;
          }
        }
      }
      if (rows.isEmpty) {
        rows.addAll(
          (await _authConnector.getStudentsByVerifiedParentPhone().execute())
              .data
              .students
              .map((student) => student.toJson()),
        );
      }
    } catch (error) {
      if (_isMissingDataConnectOperation(error)) {
        debugPrint(
          'Verified parent phone row lookup is missing from the deployed Data Connect connector: $error',
        );
        throw _loginServiceUpdatingError();
      }
      rethrow;
    }
    final verifiedEmail = fb.FirebaseAuth.instance.currentUser?.email?.trim();
    if (verifiedEmail != null && verifiedEmail.isNotEmpty) {
      try {
        rows.addAll(
          (await _authConnector.getStudentsByVerifiedParentEmail().execute())
              .data
              .students
              .map((student) => student.toJson()),
        );
      } catch (error) {
        if (_isMissingDataConnectOperation(error)) {
          debugPrint(
            'Skipping verified parent email row lookup because the deployed Data Connect connector does not expose it yet: $error',
          );
        } else {
          rethrow;
        }
      }
    }
    return rows;
  }

  String _parentDisplayName(Map<String, dynamic> student) {
    final motherName = (student['motherName'] as String?)?.trim();
    if ((motherName ?? '').isNotEmpty) return motherName!;
    final fatherName = (student['fatherName'] as String?)?.trim();
    if ((fatherName ?? '').isNotEmpty) return fatherName!;
    return 'Parent of ${student['name'] ?? 'Student'}';
  }

  String _syntheticParentEmail(String? phone, String studentId) {
    final normalizedPhone = (phone ?? '').replaceAll(RegExp(r'[^0-9]'), '');
    final key = normalizedPhone.isNotEmpty ? normalizedPhone : studentId;
    return 'parent-$key@parents.vidyanexus.local';
  }

  Future<Map<String, dynamic>> getTeacherWorkspace(String date) async {
    final result =
        await _connector
            .getTeacherWorkspace(date: DateTime.parse(date))
            .execute();
    return result.data.toJson();
  }

  Future<Map<String, dynamic>> getParentWorkspace(String date) async {
    final result =
        await _connector
            .getParentWorkspace(date: DateTime.parse(date))
            .execute();
    return result.data.toJson();
  }

  Future<Map<String, dynamic>> getLeaveWorkspace(String branchId) async {
    await _assertBranchAccess(branchId);
    final result =
        await _connector.getLeaveWorkspace(branchId: branchId).execute();
    return result.data.toJson();
  }

  Future<void> registerDeviceToken({
    required String token,
    String platform = 'mobile',
    String? deviceId,
  }) async {
    final profile = await _requireCurrentUser();

    var mutation = _connector
        .registerDeviceToken(userId: profile.id, token: token)
        .platform(platform);
    if (deviceId != null) mutation = mutation.deviceId(deviceId);
    await _runMutation(() => mutation.execute());
  }

  Future<void> updateCurrentUserPasswordSetupState({
    required bool requiresPasswordSetup,
  }) async {
    final profile = await _requireCurrentUser();
    await _runMutation(
      () =>
          _connector
              .updateUserPasswordSetupState(
                userId: profile.id,
                requiresPasswordSetup: requiresPasswordSetup,
              )
              .execute(),
    );
  }

  Future<void> createNotification({
    required String userId,
    required String title,
    required String message,
    required String type,
    String? classId,
    String? studentId,
    String? clickAction,
    String? metadata,
  }) async {
    final profile = await _requireCurrentUser();
    final organizationId = profile.organizationId;
    final branchId = profile.branchId;
    if (organizationId == null || branchId == null) {
      throw Exception('Could not resolve tenant context for notification.');
    }
    var mutation = _connector.createNotification(
      organizationId: organizationId,
      branchId: branchId,
      userId: userId,
      title: title,
      message: message,
      type: type,
      createdBy: profile.id,
    );
    if (classId != null) mutation = mutation.classId(classId);
    if (studentId != null) mutation = mutation.studentId(studentId);
    if (clickAction != null) mutation = mutation.clickAction(clickAction);
    if (metadata != null) mutation = mutation.metadata(metadata);
    await _runMutation(() => mutation.execute());
  }

  Future<void> createLeaveRequest({
    required String organizationId,
    required String branchId,
    String? studentId,
    String? classId,
    required String requesterId,
    String leaveType = 'student',
    required String fromDate,
    required String toDate,
    required String reason,
  }) async {
    final profile = await _assertTenantAccess(
      organizationId: organizationId,
      branchId: branchId,
    );
    if (requesterId != profile.id) {
      throw Exception(
        'Access denied: leave requester must be the signed-in user.',
      );
    }
    if (DateTime.parse(toDate).isBefore(DateTime.parse(fromDate))) {
      throw Exception('Leave end date cannot be before start date.');
    }

    var mutation = _connector
        .createLeaveRequest(
          organizationId: organizationId,
          branchId: branchId,
          requesterId: requesterId,
          fromDate: DateTime.parse(fromDate),
          toDate: DateTime.parse(toDate),
          reason: reason,
        )
        .leaveType(leaveType);
    if (studentId != null) mutation = mutation.studentId(studentId);
    if (classId != null) mutation = mutation.classId(classId);
    await _runMutation(() => mutation.execute());
  }

  Future<void> updateLeaveRequestStatus({
    required String leaveRequestId,
    required String status,
    required String approverId,
    String? approverComment,
  }) async {
    final profile = await _requireCurrentUser();
    if (approverId != profile.id) {
      throw Exception('Access denied: approver must be the signed-in user.');
    }
    var mutation = _connector.updateLeaveRequestStatus(
      leaveRequestId: leaveRequestId,
      status: status,
      approverId: approverId,
    );
    if (approverComment != null) {
      mutation = mutation.approverComment(approverComment);
    }
    await _runMutation(() => mutation.execute());
  }

  Future<void> recordLeaveAttendance({
    required String studentId,
    required String classId,
    required String date,
  }) async {
    await _runMutation(
      () =>
          _connector
              .recordLeaveAttendance(
                studentId: studentId,
                classId: classId,
                date: DateTime.parse(date),
              )
              .execute(),
    );
  }

  Future<void> updateLeaveAttendance({required String attendanceId}) async {
    await _runMutation(
      () => _connector.updateLeaveAttendance(id: attendanceId).execute(),
    );
  }

  Future<List<Map<String, dynamic>>> getClassStudents(String classId) async {
    final result =
        await _connector.getClassStudents(classId: classId).execute();
    return result.data.students.map((student) => student.toJson()).toList();
  }

  Future<List<Map<String, dynamic>>> getClassAttendance(
    String classId,
    String date,
  ) async {
    final result =
        await _connector
            .getClassAttendanceByDate(
              classId: classId,
              date: DateTime.parse(date),
            )
            .execute();
    return result.data.attendance.map((record) => record.toJson()).toList();
  }

  Future<List<Map<String, dynamic>>> getPeriodAttendance(
    String classId,
    String date,
  ) async {
    final result =
        await _connector
            .getPeriodAttendanceByDate(
              classId: classId,
              date: DateTime.parse(date),
            )
            .execute();
    return result.data.periodAttendanceRecords
        .map((record) => record.toJson())
        .toList();
  }

  Future<void> recordAttendance(
    String studentId,
    String classId,
    String date,
    String status,
  ) async {
    await _runMutation(
      () =>
          _connector
              .recordAttendance(
                studentId: studentId,
                classId: classId,
                date: DateTime.parse(date),
                status: status,
              )
              .execute(),
    );
  }

  Future<void> updateAttendance(String id, String status) async {
    await _runMutation(
      () => _connector.updateAttendance(id: id, status: status).execute(),
    );
  }

  Future<void> recordPeriodAttendance({
    required String studentId,
    required String classId,
    required String date,
    required int periodNumber,
    required String status,
    String? teacherId,
  }) async {
    final profile = await _requireCurrentUser();
    final organizationId = profile.organizationId;
    final branchId = profile.branchId;
    if (organizationId == null || branchId == null) {
      throw Exception('Could not resolve tenant context for attendance.');
    }
    var mutation = _connector.recordPeriodAttendance(
      organizationId: organizationId,
      branchId: branchId,
      studentId: studentId,
      classId: classId,
      date: DateTime.parse(date),
      periodNumber: periodNumber,
      status: status,
    );
    if (teacherId != null) mutation = mutation.teacherId(teacherId);
    await _runMutation(() => mutation.execute());
  }

  Future<void> updatePeriodAttendance({
    required String id,
    required String status,
    String? teacherId,
  }) async {
    var mutation = _connector.updatePeriodAttendance(id: id, status: status);
    if (teacherId != null) mutation = mutation.teacherId(teacherId);
    await _runMutation(() => mutation.execute());
  }

  Future<void> createAssignment({
    required String classId,
    required String title,
    String? description,
    String? fileUrl,
    String? dueDate,
    String? classSubjectId,
    String? subjectId,
  }) async {
    final profile = await _requireCurrentUser();
    final organizationId = profile.organizationId;
    final branchId = profile.branchId;
    if (organizationId == null || branchId == null) {
      throw Exception('Could not resolve tenant context for assignment.');
    }
    var mutation = _connector.createAssignment(
      organizationId: organizationId,
      branchId: branchId,
      classId: classId,
      title: title,
      createdBy: profile.id,
    );
    if (classSubjectId != null) {
      mutation = mutation.classSubjectId(classSubjectId);
    }
    if (subjectId != null) mutation = mutation.subjectId(subjectId);
    if (description != null) mutation = mutation.description(description);
    if (fileUrl != null) mutation = mutation.fileUrl(fileUrl);
    if (dueDate != null) mutation = mutation.dueDate(DateTime.parse(dueDate));
    await _runMutation(() => mutation.execute());
  }

  Future<void> createMaterial({
    required String classId,
    required String title,
    required String fileUrl,
    String? description,
    String? classSubjectId,
    String? subjectId,
  }) async {
    final profile = await _requireCurrentUser();
    final organizationId = profile.organizationId;
    final branchId = profile.branchId;
    if (organizationId == null || branchId == null) {
      throw Exception('Could not resolve tenant context for material.');
    }
    var mutation = _connector.createMaterial(
      organizationId: organizationId,
      branchId: branchId,
      classId: classId,
      title: title,
      fileUrl: fileUrl,
      createdBy: profile.id,
    );
    if (classSubjectId != null) {
      mutation = mutation.classSubjectId(classSubjectId);
    }
    if (subjectId != null) mutation = mutation.subjectId(subjectId);
    if (description != null) mutation = mutation.description(description);
    await _runMutation(() => mutation.execute());
  }

  Future<void> enterMark({
    required String classId,
    required String studentId,
    required String subject,
    required String examType,
    required double marks,
    double? maxMarks,
    String? classSubjectId,
    String? subjectId,
  }) async {
    final profile = await _requireCurrentUser();
    final organizationId = profile.organizationId;
    final branchId = profile.branchId;
    if (organizationId == null || branchId == null) {
      throw Exception('Could not resolve tenant context for marks.');
    }
    var mutation = _connector.enterMark(
      organizationId: organizationId,
      branchId: branchId,
      classId: classId,
      studentId: studentId,
      subject: subject,
      examType: examType,
      marks: marks,
      createdBy: profile.id,
    );
    if (classSubjectId != null) {
      mutation = mutation.classSubjectId(classSubjectId);
    }
    if (subjectId != null) mutation = mutation.subjectId(subjectId);
    if (maxMarks != null) mutation = mutation.maxMarks(maxMarks);
    await _runMutation(() => mutation.execute());
  }

  Future<void> updateMark({
    required String markId,
    required String subject,
    required String examType,
    required double marks,
    double? maxMarks,
    String? classSubjectId,
    String? subjectId,
  }) async {
    var mutation = _connector.updateMark(
      markId: markId,
      subject: subject,
      examType: examType,
      marks: marks,
    );
    if (classSubjectId != null) {
      mutation = mutation.classSubjectId(classSubjectId);
    }
    if (subjectId != null) mutation = mutation.subjectId(subjectId);
    if (maxMarks != null) mutation = mutation.maxMarks(maxMarks);
    await _runMutation(() => mutation.execute());
  }

  Future<List<GetClassExamSchedulesExamSchedules>> getClassExamSchedules({
    required String classId,
  }) async {
    final result =
        await _connector.getClassExamSchedules(classId: classId).execute();
    return result.data.examSchedules;
  }

  Future<void> createExamSchedule({
    required String academicYearId,
    required String classId,
    String? classSubjectId,
    String? subjectId,
    required String subject,
    required String examType,
    required String examLabel,
    required DateTime examDate,
    required String startTime,
    required String endTime,
    double? maxMarks,
    String? syllabus,
    String? instructions,
  }) async {
    final profile = await _requireCurrentUser();
    final organizationId = profile.organizationId;
    final branchId = profile.branchId;
    if (organizationId == null || branchId == null) {
      throw Exception('Could not resolve tenant context for exam schedule.');
    }
    var mutation = _connector.createExamSchedule(
      organizationId: organizationId,
      branchId: branchId,
      academicYearId: academicYearId,
      classId: classId,
      subject: subject,
      examType: examType,
      examLabel: examLabel,
      examDate: examDate,
      startTime: startTime,
      endTime: endTime,
      createdBy: profile.id,
    );
    mutation = mutation.classSubjectId(classSubjectId);
    mutation = mutation.subjectId(subjectId);
    mutation = mutation.maxMarks(maxMarks);
    mutation = mutation.syllabus(syllabus);
    mutation = mutation.instructions(instructions);
    await _runMutation(() => mutation.execute());
  }

  Future<void> updateExamSchedule({
    required String examScheduleId,
    String? classSubjectId,
    String? subjectId,
    required String subject,
    required String examType,
    required String examLabel,
    required DateTime examDate,
    required String startTime,
    required String endTime,
    double? maxMarks,
    String? syllabus,
    String? instructions,
  }) async {
    final profile = await _requireCurrentUser();
    var mutation = _connector.updateExamSchedule(
      examScheduleId: examScheduleId,
      subject: subject,
      examType: examType,
      examLabel: examLabel,
      examDate: examDate,
      startTime: startTime,
      endTime: endTime,
      updatedBy: profile.id,
    );
    mutation = mutation.classSubjectId(classSubjectId);
    mutation = mutation.subjectId(subjectId);
    mutation = mutation.maxMarks(maxMarks);
    mutation = mutation.syllabus(syllabus);
    mutation = mutation.instructions(instructions);
    await _runMutation(() => mutation.execute());
  }

  Future<void> createClassWindowEntry({
    required String classId,
    required String date,
    required int periodNumber,
    required String subject,
    required String description,
    String? createdBy,
    String? subjectId,
    String? classSubjectId,
  }) async {
    final profile = await _requireCurrentUser();
    final entryDate = _normalizeDate(DateTime.parse(date));
    if (entryDate.isAfter(_normalizeDate(DateTime.now()))) {
      throw Exception(
        'Class window logs can only be created for today or an earlier date.',
      );
    }
    final authorId = createdBy ?? profile.id;
    if (authorId != profile.id) {
      throw Exception(
        'Access denied: class window author must be the signed-in user.',
      );
    }

    final canWrite = await _canWriteClassWindowPeriod(
      profile: profile,
      classId: classId,
      date: entryDate,
      periodNumber: periodNumber,
    );
    if (!canWrite) {
      throw Exception(
        'Only the subject teacher, class teacher, or principal can update this class window period.',
      );
    }
    final organizationId = profile.organizationId;
    final branchId = profile.branchId;
    if (organizationId == null || branchId == null) {
      throw Exception('Could not resolve tenant context for class window.');
    }

    var mutation = _connector.createClassWindowEntry(
      organizationId: organizationId,
      branchId: branchId,
      classId: classId,
      date: entryDate,
      periodNumber: periodNumber,
      subject: subject,
      description: description,
      createdBy: authorId,
    );
    if (subjectId != null) mutation = mutation.subjectId(subjectId);
    if (classSubjectId != null) {
      mutation = mutation.classSubjectId(classSubjectId);
    }
    await _runMutation(() => mutation.execute());
  }

  Future<void> updateClassWindowEntry({
    required String classWindowEntryId,
    required String classId,
    required String date,
    required int periodNumber,
    required String subject,
    required String description,
    String? subjectId,
    String? classSubjectId,
  }) async {
    final profile = await _requireCurrentUser();
    final entryDate = _normalizeDate(DateTime.parse(date));
    if (entryDate.isAfter(_normalizeDate(DateTime.now()))) {
      throw Exception(
        'Class window logs can only be updated for today or an earlier date.',
      );
    }
    final classFeed = await _loadAuthorizedClassDailyFeed(
      profile: profile,
      classId: classId,
      date: entryDate,
    );
    final canWrite = await _canWriteClassWindowPeriod(
      profile: profile,
      classId: classId,
      date: entryDate,
      periodNumber: periodNumber,
      authorizedClassFeed: classFeed,
    );
    if (!canWrite) {
      throw Exception(
        'Only the subject teacher, class teacher, or principal can update this class window period.',
      );
    }
    final targetEntryExists = classFeed.classWindowEntries.any(
      (entry) =>
          entry.id == classWindowEntryId &&
          entry.classId == classId &&
          entry.periodNumber == periodNumber,
    );
    if (!targetEntryExists) {
      throw Exception('Class window entry does not match this class period.');
    }

    var mutation = _connector.updateClassWindowEntry(
      classWindowEntryId: classWindowEntryId,
      subject: subject,
      description: description,
    );
    if (subjectId != null) mutation = mutation.subjectId(subjectId);
    if (classSubjectId != null) {
      mutation = mutation.classSubjectId(classSubjectId);
    }
    await _runMutation(() => mutation.execute());
  }

  Future<bool> _canWriteClassWindowPeriod({
    required UserProfile profile,
    required String classId,
    required DateTime date,
    required int periodNumber,
    GetClassDailyFeedData? authorizedClassFeed,
  }) async {
    if (_normalizeDate(date).isAfter(_normalizeDate(DateTime.now()))) {
      return false;
    }
    final classFeed =
        authorizedClassFeed ??
        await _loadAuthorizedClassDailyFeed(
          profile: profile,
          classId: classId,
          date: date,
        );

    if (profile.role == UserRole.principal) {
      return true;
    }

    final workspace =
        await _connector.getTeacherWorkspace(date: date).execute();
    final isSubjectTeacher = workspace.data.timetable.any(
      (entry) => entry.classId == classId && entry.periodNumber == periodNumber,
    );
    if (isSubjectTeacher) {
      return true;
    }

    return classFeed.classes.any(
      (schoolClass) => schoolClass.classTeacherId == profile.id,
    );
  }

  Future<GetClassDailyFeedData> _loadAuthorizedClassDailyFeed({
    required UserProfile profile,
    required String classId,
    required DateTime date,
  }) async {
    final result =
        await _connector
            .getClassDailyFeed(
              classId: classId,
              date: date,
              dayOfWeek: date.weekday,
            )
            .execute();
    final classInfo =
        result.data.classes.isNotEmpty ? result.data.classes.first : null;
    if (classInfo == null) {
      throw Exception('Class not found for class window update.');
    }
    if (profile.role != UserRole.admin &&
        classInfo.branchId != profile.branchId) {
      throw Exception('Access denied: this class belongs to another branch.');
    }
    return result.data;
  }

  DateTime _normalizeDate(DateTime value) =>
      DateTime(value.year, value.month, value.day);

  Future<void> markNotificationRead(String notificationId) async {
    await _runMutation(
      () =>
          _connector
              .markNotificationRead(notificationId: notificationId)
              .execute(),
    );
  }

  Future<void> markFeeReceiptDownloaded(String feeReceiptId) async {
    await _runMutation(
      () =>
          _connector
              .markFeeReceiptDownloaded(feeReceiptId: feeReceiptId)
              .execute(),
    );
  }

  UserRole _mapRole(String role) {
    switch (role.toLowerCase()) {
      case 'platform_admin':
      case 'admin':
      case 'super_admin':
        return UserRole.admin;
      case 'principal':
        return UserRole.principal;
      case 'teacher':
        return UserRole.teacher;
      case 'parent':
        return UserRole.parent;
      case 'accountant':
        return UserRole.accountant;
      case 'librarian':
        return UserRole.librarian;
      case 'lab_instructor':
        return UserRole.labInstructor;
      default:
        return UserRole.parent;
    }
  }
}
