import '../dataconnect_service/dataconnect_service.dart';
import '../../models/user_role.dart';

class AuthAccessState {
  const AuthAccessState({
    required this.userId,
    required this.role,
    required this.hasEmail,
    required this.hasPhone,
    required this.requiresPasswordSetup,
  });

  final String userId;
  final String role;
  final bool hasEmail;
  final bool hasPhone;
  final bool requiresPasswordSetup;

  factory AuthAccessState.fromJson(Map<String, dynamic> json) {
    return AuthAccessState(
      userId: json['userId'] as String? ?? '',
      role: json['role'] as String? ?? '',
      hasEmail: json['hasEmail'] as bool? ?? false,
      hasPhone: json['hasPhone'] as bool? ?? false,
      requiresPasswordSetup: json['requiresPasswordSetup'] as bool? ?? false,
    );
  }
}

class AuthAccessService {
  AuthAccessService._();

  static final AuthAccessService instance = AuthAccessService._();

  Future<AuthAccessState> getUserAccessState() async {
    final profile = await DataConnectService.instance.getCurrentUserContext();
    if (profile == null) {
      throw Exception('Account not provisioned in VidyaNexus.');
    }
    return AuthAccessState(
      userId: profile.id,
      role: profile.role.apiValue,
      hasEmail: profile.email.trim().isNotEmpty,
      hasPhone: profile.phone?.trim().isNotEmpty ?? false,
      requiresPasswordSetup:
          profile.metadata['requiresPasswordSetup'] as bool? ?? false,
    );
  }

  Future<void> completePasswordSetup() async {
    await DataConnectService.instance.updateCurrentUserPasswordSetupState(
      requiresPasswordSetup: false,
    );
  }
}
