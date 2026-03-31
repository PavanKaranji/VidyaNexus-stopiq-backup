import 'package:flutter/material.dart';

class AppSpacing {
  static const double base = 16;
  static const double small = 8;
  static const double large = 24;

  static const double cardRadius = 16;
  static const double buttonRadius = 12;
  static const double minTouchTarget = 48;

  static EdgeInsets responsiveScreenPadding(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final horizontal = width > 840
        ? 32.0
        : width > 600
            ? 24.0
            : 16.0;
    return EdgeInsets.symmetric(horizontal: horizontal, vertical: base);
  }

  static double responsiveFontScale(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    if (width > 600) {
      return 1.1;
    }
    if (width > 420) {
      return 1.05;
    }
    return 1.0;
  }
}
