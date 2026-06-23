import 'package:flutter/widgets.dart';

class ResponsiveTimetable {
  const ResponsiveTimetable._();

  static EdgeInsets screenPadding(BuildContext context) {
    final width = MediaQuery.sizeOf(context).width;
    final horizontal = width < 360 ? 12.0 : 16.0;
    return EdgeInsets.fromLTRB(horizontal, 12, horizontal, 24);
  }

  static double cardRadius(BuildContext context) =>
      MediaQuery.sizeOf(context).width < 360 ? 16 : 20;

  static double subjectSize(BuildContext context) {
    final width = MediaQuery.sizeOf(context).width;
    if (width < 340) return 18;
    if (width < 390) return 20;
    return 22;
  }
}
