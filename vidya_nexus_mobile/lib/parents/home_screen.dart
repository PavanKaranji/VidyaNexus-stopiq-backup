import 'package:flutter/material.dart';

import '../theme/colors.dart';
import '../widgets/bottom_nav_bar.dart';
import 'class_board_screen.dart';
import 'dashboard_screen.dart';
import 'fees_screen.dart';
import 'profile_screen.dart';
import 'reports_screen.dart';

class ParentHomeScreen extends StatefulWidget {
  const ParentHomeScreen({super.key});

  @override
  State<ParentHomeScreen> createState() => _ParentHomeScreenState();
}

class _ParentHomeScreenState extends State<ParentHomeScreen> {
  int _currentIndex = 0;

  late final List<Widget> _screens;

  @override
  void initState() {
    super.initState();
    _screens = const [
      ParentDashboardScreen(),
      ParentClassBoardScreen(),
      ParentReportsScreen(),
      ParentFeesScreen(),
      ParentProfileScreen(),
    ];
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      resizeToAvoidBottomInset: true,
      backgroundColor: AppColors.background,
      body: SafeArea(
        child: AnimatedSwitcher(
          duration: const Duration(milliseconds: 250),
          transitionBuilder: (child, animation) => FadeTransition(opacity: animation, child: child),
          child: _screens[_currentIndex],
        ),
      ),
      bottomNavigationBar: BottomNavBar(
        currentIndex: _currentIndex,
        onChanged: (index) => setState(() => _currentIndex = index),
        items: const [
          NavItem(icon: Icons.dashboard_rounded, label: 'Dashboard'),
          NavItem(icon: Icons.view_agenda_rounded, label: 'ClassBoard'),
          NavItem(icon: Icons.fact_check_rounded, label: 'Reports'),
          NavItem(icon: Icons.payments_rounded, label: 'Fees'),
          NavItem(icon: Icons.person_rounded, label: 'Profile'),
        ],
      ),
    );
  }
}
