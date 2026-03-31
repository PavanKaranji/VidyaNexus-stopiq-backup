import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../models/navigation_item.dart';
import '../widgets/auth_scope.dart';
import '../widgets/custom_app_bar.dart';

class MainScaffold extends StatelessWidget {
  MainScaffold({
    super.key,
    required this.navigationItems,
    required this.currentLocation,
    required this.child,
  });

  final List<NavigationItem> navigationItems;
  final String currentLocation;
  final Widget child;
  final GlobalKey<ScaffoldState> _scaffoldKey = GlobalKey<ScaffoldState>();

  @override
  Widget build(BuildContext context) {
    final controller = AuthScope.of(context);
    final profile = controller.state.user;
    final isAuthenticated = controller.state.isAuthenticated;

    if (!isAuthenticated) {
      return const SizedBox.shrink();
    }

    if (navigationItems.isEmpty) {
      return Scaffold(
        key: _scaffoldKey,
        appBar: CustomAppBar(profile: profile),
        body: const Center(child: Text('No modules assigned to your role yet.')),
      );
    }

    final selectedIndex = _resolveIndex();

    return LayoutBuilder(
      builder: (context, constraints) {
        final isWide = constraints.maxWidth > 900;
        return Scaffold(
          key: _scaffoldKey,
          drawer: isWide
              ? null
              : NavigationDrawer(
                  selectedIndex: selectedIndex,
                  onDestinationSelected: (index) {
                    Navigator.of(context).pop();
                    _goTo(context, navigationItems[index].route);
                  },
                  children: [
                    for (final item in navigationItems)
                      NavigationDrawerDestination(
                        icon: Icon(item.icon),
                        label: Text(item.label),
                      ),
                  ],
                ),
          appBar: CustomAppBar(
            profile: profile,
            onMenuTap: isWide
                ? null
                : () {
                    _scaffoldKey.currentState?.openDrawer();
                  },
          ),
          body: Row(
            children: [
              if (isWide)
                _NavigationRail(
                  navigationItems: navigationItems,
                  selectedIndex: selectedIndex,
                ),
              Expanded(
                child: AnimatedSwitcher(
                  duration: const Duration(milliseconds: 300),
                  switchInCurve: Curves.easeInOut,
                  switchOutCurve: Curves.easeInOut,
                  child: FocusTraversalGroup(
                    key: ValueKey<String>(currentLocation),
                    policy: OrderedTraversalPolicy(),
                    child: child,
                  ),
                ),
              ),
            ],
          ),
          bottomNavigationBar: isWide
              ? null
              : NavigationBar(
                  selectedIndex: selectedIndex,
                  onDestinationSelected: (index) {
                    _goTo(context, navigationItems[index].route);
                  },
                  destinations: [
                    for (final item in navigationItems)
                      NavigationDestination(
                        icon: Icon(item.icon),
                        label: item.label,
                      ),
                  ],
                ),
        );
      },
    );
  }

  int _resolveIndex() {
    final index = navigationItems.indexWhere(
      (item) => currentLocation.startsWith(item.route),
    );
    return index >= 0 ? index : 0;
  }

  void _goTo(BuildContext context, String route) {
    if (ModalRoute.of(context)?.settings.name == route) {
      return;
    }
    context.go(route);
  }
}

class _NavigationRail extends StatelessWidget {
  const _NavigationRail({
    required this.navigationItems,
    required this.selectedIndex,
  });

  final List<NavigationItem> navigationItems;
  final int selectedIndex;

  @override
  Widget build(BuildContext context) {
    return NavigationRail(
      selectedIndex: selectedIndex,
      onDestinationSelected: (index) {
        _handleSelection(context, navigationItems[index].route);
      },
      labelType: NavigationRailLabelType.all,
      leading: const SizedBox(height: 12),
      destinations: [
        for (final item in navigationItems)
          NavigationRailDestination(
            icon: Icon(item.icon),
            label: Text(item.label),
          ),
      ],
    );
  }

  void _handleSelection(BuildContext context, String route) {
    final router = GoRouter.of(context);
    router.go(route);
  }
}
