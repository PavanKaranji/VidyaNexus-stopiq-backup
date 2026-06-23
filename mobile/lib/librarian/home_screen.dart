import 'package:flutter/material.dart';
import 'package:persistent_bottom_nav_bar/persistent_bottom_nav_bar.dart';

import '../services/logout_service.dart';
import '../core/theme/colors.dart';
import '../widgets/auth_scope.dart';
import 'book_inventory_screen.dart';
import 'circulation_screen.dart';
import 'profile_screen.dart';

class LibrarianHomeScreen extends StatefulWidget {
  const LibrarianHomeScreen({super.key});

  @override
  State<LibrarianHomeScreen> createState() => _LibrarianHomeScreenState();
}

class _LibrarianHomeScreenState extends State<LibrarianHomeScreen> {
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
      const BookInventoryScreen(),
      const LibraryCirculationScreen(),
      const LibrarianProfileScreen(),
    ];
  }

  List<PersistentBottomNavBarItem> _navBarItems() {
    return [
      PersistentBottomNavBarItem(
        icon: const Icon(Icons.library_books_rounded),
        title: 'Catalog',
        activeColorPrimary: AppColors.primary,
        inactiveColorPrimary: AppColors.mutedText,
      ),
      PersistentBottomNavBarItem(
        icon: const Icon(Icons.swap_horiz_rounded),
        title: 'Lending',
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
