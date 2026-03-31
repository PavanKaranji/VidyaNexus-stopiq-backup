import 'package:flutter/material.dart';

import 'dashboard_screen.dart';
import 'attendance_screen.dart';
import 'students_screen.dart';
import 'memos_screen.dart';
import '../widgets/bottom_nav_bar.dart';
import '../theme/colors.dart';
import 'profile_screen.dart';

class TeacherHomeScreen extends StatefulWidget {
  const TeacherHomeScreen({super.key});

  @override
  State<TeacherHomeScreen> createState() => _TeacherHomeScreenState();
}

class _TeacherHomeScreenState extends State<TeacherHomeScreen> {
  int _currentIndex = 0;

  final List<Widget> _screens = const [
    TeacherDashboardScreen(),
    TeacherAttendanceScreen(),
    TeacherStudentsScreen(),
    TeacherMemosScreen(),
    TeacherProfileScreen(),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      body: _screens[_currentIndex],
      bottomNavigationBar: BottomNavBar(
        currentIndex: _currentIndex,
        onChanged: (index) => setState(() => _currentIndex = index),
        items: const [
          NavItem(icon: Icons.dashboard_rounded, label: 'Dashboard'),
          NavItem(icon: Icons.fact_check_rounded, label: 'Attendance'),
          NavItem(icon: Icons.people_outline_rounded, label: 'Students'),
          NavItem(icon: Icons.note_alt_rounded, label: 'Memos'),
          NavItem(icon: Icons.person_rounded, label: 'Profile'),
        ],
      ),
    );
  }
}
