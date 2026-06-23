import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:flutter/foundation.dart';
import 'dart:async';

import '../dataconnect_service/dataconnect_service.dart';

@pragma('vm:entry-point')
Future<void> _firebaseMessagingBackgroundHandler(RemoteMessage message) async {
  // Handle background notifications here
}

class FCMService {
  FCMService._();
  static final FCMService instance = FCMService._();

  bool _initialized = false;
  final StreamController<RemoteMessage> _messages =
      StreamController<RemoteMessage>.broadcast();
  StreamSubscription<RemoteMessage>? _foregroundMessageSubscription;
  StreamSubscription<RemoteMessage>? _messageOpenedSubscription;
  StreamSubscription<String>? _tokenRefreshSubscription;

  Stream<RemoteMessage> get messages => _messages.stream;

  Future<void> initialize({bool registerToken = false}) async {
    if (_initialized) {
      if (registerToken) {
        await registerCurrentToken();
      }
      return;
    }

    try {
      FirebaseMessaging messaging = FirebaseMessaging.instance;

      NotificationSettings settings = await messaging.requestPermission(
        alert: true,
        announcement: false,
        badge: true,
        carPlay: false,
        criticalAlert: false,
        provisional: false,
        sound: true,
      );

      if (settings.authorizationStatus == AuthorizationStatus.authorized) {
        if (kDebugMode) {
          print('User granted permission for notifications');
        }
      }

      FirebaseMessaging.onBackgroundMessage(
        _firebaseMessagingBackgroundHandler,
      );

      _foregroundMessageSubscription = FirebaseMessaging.onMessage.listen((
        RemoteMessage message,
      ) {
        _messages.add(message);
        if (kDebugMode) {
          print('Got a message whilst in the foreground!');
          print('Message data: \${message.data}');
        }

        if (message.notification != null) {
          if (kDebugMode) {
            print(
              'Message also contained a notification: \${message.notification}',
            );
          }
          // Optionally show a local notification snackbar here
        }
      });

      _messageOpenedSubscription = FirebaseMessaging.onMessageOpenedApp.listen(
        _messages.add,
      );

      if (registerToken) {
        await registerCurrentToken();
      }

      // Listen for token updates
      _tokenRefreshSubscription = messaging.onTokenRefresh.listen(_registerToken);

      _initialized = true;
    } catch (e) {
      if (kDebugMode) {
        print('FCM Service Initialization Failed: $e');
      }
    }
  }

  Future<void> registerCurrentToken() async {
    final token = await FirebaseMessaging.instance.getToken();
    if (token != null) {
      await _registerToken(token);
    }
  }

  Future<void> _registerToken(String token) async {
    try {
      await DataConnectService.instance.registerDeviceToken(
        token: token,
        platform: 'mobile',
        deviceId: token,
      );
      if (kDebugMode) {
        print('FCM token registered successfully');
      }
    } catch (e) {
      if (kDebugMode) {
        print('Failed to register FCM token: $e');
      }
    }
  }

  Future<void> disposeService() async {
    await _foregroundMessageSubscription?.cancel();
    await _messageOpenedSubscription?.cancel();
    await _tokenRefreshSubscription?.cancel();
    if (!_messages.isClosed) {
      await _messages.close();
    }
    _initialized = false;
  }
}
