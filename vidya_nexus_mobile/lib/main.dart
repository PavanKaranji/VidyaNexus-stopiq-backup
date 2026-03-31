import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:hive_flutter/hive_flutter.dart';

import 'controllers/auth_controller.dart';
import 'lab_instructor/home_screen.dart';
import 'librarian/home_screen.dart';
import 'login_screen.dart';
import 'parents/home_screen.dart';
import 'principal/home_screen.dart';
import 'screens/loading_screen.dart';
import 'screens/maintenance/dashboard_screen.dart';
import 'services/auth_repository.dart';
import 'services/auth_session_service.dart';
import 'services/auth_storage.dart';
import 'services/class_board_service.dart';
import 'services/logout_service.dart';
import 'services/report_service.dart';
import 'teachers/home_screen.dart';
import 'theme/app_theme.dart';
import 'widgets/auth_scope.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Hive.initFlutter();
  await ReportService.instance.initialize();
  await ClassBoardService.instance.initialize();
  final repository = AuthRepository(storage: AuthStorage());
  final sessionService = AuthSessionService();
  final controller = AuthController(
    repository,
    sessionService: sessionService,
  );
  await controller.initialize();
  runApp(VidyaNexusApp(controller: controller));
}

class VidyaNexusApp extends StatelessWidget {
  const VidyaNexusApp({super.key, required this.controller});

  final AuthController controller;

  @override
  Widget build(BuildContext context) {
    return AuthScope(
      controller: controller,
      child: LogoutScope(
        child: MaterialApp(
          title: 'VidyaNexus',
          debugShowCheckedModeBanner: false,
          theme: AppTheme.light(),
          darkTheme: AppTheme.dark(),
          themeMode: ThemeMode.light, // Force light theme for consistent UI
          localizationsDelegates: const [
            GlobalMaterialLocalizations.delegate,
            GlobalWidgetsLocalizations.delegate,
            GlobalCupertinoLocalizations.delegate,
          ],
          supportedLocales: const [
            Locale('en'),
            Locale('hi'),
          ],
          initialRoute: '/',
          routes: {
            '/': (context) => const LoadingScreen(),
            '/login': (context) => const LoginScreen(),
            '/teacherDashboard': (context) => const TeacherHomeScreen(),
            '/nonTeachingDashboard': (context) => const MaintenanceDashboardScreen(),
            '/parentDashboard': (context) => const ParentHomeScreen(),
            '/principalDashboard': (context) => const PrincipalHomeScreen(),
            '/labDashboard': (context) => const LabInstructorHomeScreen(),
            '/libraryDashboard': (context) => const LibrarianHomeScreen(),
          },
          onUnknownRoute: (settings) => MaterialPageRoute<void>(
            builder: (context) => const LoadingScreen(),
          ),
        ),
      ),
    );
  }
}
