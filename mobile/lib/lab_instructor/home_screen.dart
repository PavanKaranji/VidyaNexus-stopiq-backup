import 'package:flutter/material.dart';
import 'package:persistent_bottom_nav_bar/persistent_bottom_nav_bar.dart';

import '../services/logout_service.dart';
import '../core/theme/colors.dart';
import '../widgets/auth_scope.dart';
import 'circulation_screen.dart';
import 'inventory_screen.dart';
import 'profile_screen.dart';

class LabInstructorHomeScreen extends StatefulWidget {
  const LabInstructorHomeScreen({super.key});

  @override
  State<LabInstructorHomeScreen> createState() =>
      _LabInstructorHomeScreenState();
}

class _LabInstructorHomeScreenState extends State<LabInstructorHomeScreen> {
  late final PersistentTabController _tabController;

  @override
  void initState() {
    super.initState();
    _tabController = PersistentTabController(initialIndex: 0);
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  List<Widget> _buildScreens() {
    return [
      const LabInventoryScreen(),
      const LabCirculationScreen(),
      const LabProfileScreen(),
    ];
  }

  List<PersistentBottomNavBarItem> _navBarItems() {
    return [
      PersistentBottomNavBarItem(
        icon: const Icon(Icons.inventory_2_rounded),
        title: 'Inventory',
        activeColorPrimary: AppColors.primary,
        inactiveColorPrimary: AppColors.mutedText,
      ),
      PersistentBottomNavBarItem(
        icon: const Icon(Icons.swap_horiz_rounded),
        title: 'Circulation',
        activeColorPrimary: AppColors.primary,
        inactiveColorPrimary: AppColors.mutedText,
      ),
      PersistentBottomNavBarItem(
        icon: const Icon(Icons.person_rounded),
        title: 'Profile',
        activeColorPrimary: AppColors.primary,
        inactiveColorPrimary: AppColors.mutedText,
      ),
    ];
  }

  @override
  Widget build(BuildContext context) {
    return AuthScope(
      controller: AuthScope.read(context),
      child: LogoutScope(
        child: PersistentTabView(
          context,
          controller: _tabController,
          screens: _buildScreens(),
          items: _navBarItems(),
          backgroundColor: Theme.of(context).colorScheme.surface,
          handleAndroidBackButtonPress: true,
          resizeToAvoidBottomInset: true,
          stateManagement: true,
          navBarStyle: NavBarStyle.style6,
          decoration: NavBarDecoration(
            borderRadius: BorderRadius.circular(20),
            boxShadow: const [
              BoxShadow(
                color: Color(0x14000000),
                blurRadius: 20,
                offset: Offset(0, -4),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
