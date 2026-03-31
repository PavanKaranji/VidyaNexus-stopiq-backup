import 'package:flutter/material.dart';
import 'package:hive_flutter/hive_flutter.dart';

import '../widgets/auth_scope.dart';
import 'class_board_service.dart';
import 'report_service.dart';

class LogoutScope extends InheritedWidget {
  const LogoutScope({super.key, required super.child});

  static LogoutService of(BuildContext context) {
    final scope = context.dependOnInheritedWidgetOfExactType<LogoutScope>();
    assert(scope != null, 'LogoutScope not found');
    return LogoutService._instance;
  }

  @override
  bool updateShouldNotify(covariant InheritedWidget oldWidget) => false;
}

class LogoutService {
  LogoutService._();

  static final LogoutService _instance = LogoutService._();

  Future<void> logout(BuildContext context) async {
    final controller = AuthScope.read(context);
    await controller.logout();
    await _clearRuntimeCaches();
    if (!context.mounted) return;
    Navigator.of(context).pushNamedAndRemoveUntil('/login', (route) => false);
  }

  Future<void> _clearRuntimeCaches() async {
    final reads = Hive.isBoxOpen('reportReads') ? Hive.box('reportReads') : await Hive.openBox('reportReads');
    await reads.clear();
    final acks = Hive.isBoxOpen('classBoardAcks') ? Hive.box('classBoardAcks') : await Hive.openBox('classBoardAcks');
    await acks.clear();
    final pending = Hive.isBoxOpen('pendingReports') ? Hive.box('pendingReports') : await Hive.openBox('pendingReports');
    await pending.clear();
    final reportsCache = Hive.isBoxOpen('reportsCache') ? Hive.box('reportsCache') : await Hive.openBox('reportsCache');
    await reportsCache.clear();
    final feed = Hive.isBoxOpen('classBoardFeed') ? Hive.box('classBoardFeed') : await Hive.openBox('classBoardFeed');
    await feed.clear();
    await ReportService.instance.initialize();
    await ClassBoardService.instance.initialize();
  }
}
