library vidyanexus_mobileauth;
import 'package:firebase_data_connect/firebase_data_connect.dart';
import 'package:flutter/foundation.dart';
import 'dart:convert';

part 'get_current_user_context.dart';

part 'get_current_user_by_verified_phone.dart';

part 'get_current_user_by_phone.dart';

part 'get_user_by_id.dart';

part 'get_current_user_by_verified_email.dart';

part 'get_students_by_verified_parent_phone.dart';

part 'get_students_by_parent_phone.dart';

part 'get_students_by_parent_contact_token.dart';

part 'get_students_by_verified_parent_email.dart';

part 'link_current_parent_account.dart';

part 'create_parent_user_for_current_auth.dart';

part 'link_student_parent.dart';







class MobileauthConnector {
  
  
  GetCurrentUserContextVariablesBuilder getCurrentUserContext () {
    return GetCurrentUserContextVariablesBuilder(dataConnect, );
  }
  
  
  GetCurrentUserByVerifiedPhoneVariablesBuilder getCurrentUserByVerifiedPhone () {
    return GetCurrentUserByVerifiedPhoneVariablesBuilder(dataConnect, );
  }
  
  
  GetCurrentUserByPhoneVariablesBuilder getCurrentUserByPhone ({required String phone, }) {
    return GetCurrentUserByPhoneVariablesBuilder(dataConnect, phone: phone,);
  }
  
  
  GetUserByIdVariablesBuilder getUserById ({required String userId, }) {
    return GetUserByIdVariablesBuilder(dataConnect, userId: userId,);
  }
  
  
  GetCurrentUserByVerifiedEmailVariablesBuilder getCurrentUserByVerifiedEmail () {
    return GetCurrentUserByVerifiedEmailVariablesBuilder(dataConnect, );
  }
  
  
  GetStudentsByVerifiedParentPhoneVariablesBuilder getStudentsByVerifiedParentPhone () {
    return GetStudentsByVerifiedParentPhoneVariablesBuilder(dataConnect, );
  }
  
  
  GetStudentsByParentPhoneVariablesBuilder getStudentsByParentPhone ({required String phone, }) {
    return GetStudentsByParentPhoneVariablesBuilder(dataConnect, phone: phone,);
  }
  
  
  GetStudentsByParentContactTokenVariablesBuilder getStudentsByParentContactToken ({required String token, }) {
    return GetStudentsByParentContactTokenVariablesBuilder(dataConnect, token: token,);
  }
  
  
  GetStudentsByVerifiedParentEmailVariablesBuilder getStudentsByVerifiedParentEmail () {
    return GetStudentsByVerifiedParentEmailVariablesBuilder(dataConnect, );
  }
  
  
  LinkCurrentParentAccountVariablesBuilder linkCurrentParentAccount ({required String userId, }) {
    return LinkCurrentParentAccountVariablesBuilder(dataConnect, userId: userId,);
  }
  
  
  CreateParentUserForCurrentAuthVariablesBuilder createParentUserForCurrentAuth ({required String organizationId, required String branchId, required String name, required String email, }) {
    return CreateParentUserForCurrentAuthVariablesBuilder(dataConnect, organizationId: organizationId,branchId: branchId,name: name,email: email,);
  }
  
  
  LinkStudentParentVariablesBuilder linkStudentParent ({required String studentId, required String parentId, }) {
    return LinkStudentParentVariablesBuilder(dataConnect, studentId: studentId,parentId: parentId,);
  }
  

  static ConnectorConfig connectorConfig = ConnectorConfig(
    'us-east4',
    'mobileauth',
    'vidya-nexus-dev-2-service',
  );

  MobileauthConnector({required this.dataConnect});
  static MobileauthConnector get instance {
    return MobileauthConnector(
        dataConnect: FirebaseDataConnect.instanceFor(
            connectorConfig: connectorConfig,
            sdkType: CallerSDKType.generated));
  }

  FirebaseDataConnect dataConnect;
}
