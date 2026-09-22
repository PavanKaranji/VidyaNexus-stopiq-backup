import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:hive_flutter/hive_flutter.dart';

import 'package:provider/provider.dart';

import 'core/constants/app_constants.dart';
import 'providers/auth_controller.dart';
import 'features/auth/login_screen.dart';
import 'features/auth/phone_auth_screen.dart';
import 'features/auth/password_setup_screen.dart';
import 'features/dashboard/parent_home_screen.dart';
import 'features/dashboard/principal_home_screen.dart';
import 'features/dashboard/teacher_home_screen.dart';
import 'lab_instructor/home_screen.dart';
import 'librarian/home_screen.dart';
import 'screens/loading_screen.dart';
import 'screens/maintenance/dashboard_screen.dart';
import 'services/firebase_service/auth_session_service.dart';
import 'core/theme/app_theme.dart';
import 'widgets/auth_scope.dart';
import 'widgets/app_toast.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await Hive.initFlutter();

  final sessionService = AuthSessionService();
  final controller = AuthController(sessionService: sessionService);
  await controller.initialize().timeout(
    AppConstants.authBootstrapTimeout,
    onTimeout: () {},
  );
  runApp(VidyaNexusApp(controller: controller));
}


class VidyaNexusApp extends StatelessWidget {
  const VidyaNexusApp({super.key, required this.controller});

  final AuthController controller;

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider<AuthController>.value(
      value: controller,
      child: AuthScope(
        controller: controller,
        child: MaterialApp(
          title: AppConstants.appName,
          scaffoldMessengerKey: appScaffoldMessengerKey,
          debugShowCheckedModeBanner: false,
          theme: AppTheme.light(),
          darkTheme: AppTheme.dark(),
          themeMode: ThemeMode.light,
          localizationsDelegates: const [
            GlobalMaterialLocalizations.delegate,
            GlobalWidgetsLocalizations.delegate,
            GlobalCupertinoLocalizations.delegate,
          ],
          supportedLocales: const [Locale('en'), Locale('hi')],
          initialRoute: '/',
          routes: {
            '/': (context) => const LoadingScreen(),
            '/login': (context) => const LoginScreen(),
            '/phoneAuth': (context) => const PhoneAuthScreen(),
            '/setupPassword': (context) => const PasswordSetupScreen(),
            '/teacherDashboard': (context) => const TeacherHomeScreen(),
            '/nonTeachingDashboard':
                (context) => const MaintenanceDashboardScreen(),
            '/parentDashboard': (context) => const ParentHomeScreen(),
            '/principalDashboard': (context) => const PrincipalHomeScreen(),
            '/labDashboard': (context) => const LabInstructorHomeScreen(),
            '/libraryDashboard': (context) => const LibrarianHomeScreen(),
          },
          onUnknownRoute:
              (settings) => MaterialPageRoute<void>(
                builder: (context) => const LoadingScreen(),
              ),
        ),
      ),
    );
  }
}
