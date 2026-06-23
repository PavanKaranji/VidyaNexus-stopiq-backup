import 'dart:async';

import 'package:flutter/foundation.dart';

class CurrentPeriodService extends ChangeNotifier {
  CurrentPeriodService({DateTime? initialNow})
    : _now = initialNow ?? DateTime.now() {
    _timer = Timer.periodic(const Duration(minutes: 1), (_) {
      _now = DateTime.now();
      notifyListeners();
    });
  }

  late Timer _timer;
  DateTime _now;

  DateTime get now => _now;

  void refreshNow() {
    _now = DateTime.now();
    notifyListeners();
  }

  @override
  void dispose() {
    _timer.cancel();
    super.dispose();
  }
}
