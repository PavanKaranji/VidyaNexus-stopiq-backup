import 'package:flutter/material.dart';

enum AppToastType { success, error, warning, info }

final GlobalKey<ScaffoldMessengerState> appScaffoldMessengerKey =
    GlobalKey<ScaffoldMessengerState>();

class AppToast {
  const AppToast._();

  static void show(
    String message, {
    AppToastType type = AppToastType.info,
    Duration duration = const Duration(seconds: 4),
  }) {
    final messenger = appScaffoldMessengerKey.currentState;
    if (messenger == null || message.trim().isEmpty) return;

    messenger
      ..hideCurrentSnackBar()
      ..showSnackBar(
        SnackBar(
          content: Text(message),
          behavior: SnackBarBehavior.floating,
          duration: duration,
          backgroundColor: switch (type) {
            AppToastType.success => const Color(0xFF047857),
            AppToastType.error => const Color(0xFFB91C1C),
            AppToastType.warning => const Color(0xFFB45309),
            AppToastType.info => const Color(0xFF1D4ED8),
          },
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(14),
          ),
          margin: const EdgeInsets.fromLTRB(16, 0, 16, 18),
        ),
      );
  }

  static void success(String message) =>
      show(message, type: AppToastType.success);

  static void error(String message) => show(message, type: AppToastType.error);

  static void warning(String message) =>
      show(message, type: AppToastType.warning);
}
