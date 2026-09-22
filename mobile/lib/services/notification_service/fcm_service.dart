import 'dart:async';
import 'package:firebase_core/firebase_core.dart';
import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:flutter/foundation.dart';
import '../neon_api.dart';

@pragma('vm:entry-point')
Future<void> _firebaseMessagingBackgroundHandler(RemoteMessage message) async {
  // A background push is only a wake-up hint. Inbox content requires a JWT read.
}
class FCMService {
  FCMService._();
  static final instance=FCMService._();
  bool _initialized=false;
  final lastError=ValueNotifier<String?>(null);
  final _messages=StreamController<RemoteMessage>.broadcast();
  Stream<RemoteMessage> get messages=>_messages.stream;
  StreamSubscription<RemoteMessage>? _foreground,_opened;
  StreamSubscription<String>? _tokens;
  Future<void> initialize({bool registerToken=false}) async {
    if(!_initialized){
      if(Firebase.apps.isEmpty){
        if(kIsWeb){
          const apiKey=String.fromEnvironment('FCM_API_KEY'),appId=String.fromEnvironment('FCM_APP_ID'),sender=String.fromEnvironment('FCM_SENDER_ID'),project=String.fromEnvironment('FCM_PROJECT_ID');
          if([apiKey,appId,sender,project].any((v)=>v.isEmpty))throw StateError('Push is not configured for this build. Your Neon inbox still works.');
          await Firebase.initializeApp(options:const FirebaseOptions(apiKey:apiKey,appId:appId,messagingSenderId:sender,projectId:project));
        }else{await Firebase.initializeApp();}
      }
      final permission=await FirebaseMessaging.instance.requestPermission();
      if(![AuthorizationStatus.authorized,AuthorizationStatus.provisional].contains(permission.authorizationStatus))throw StateError('Push permission was not granted. Your inbox still works.');
      FirebaseMessaging.onBackgroundMessage(_firebaseMessagingBackgroundHandler);
      _foreground=FirebaseMessaging.onMessage.listen(_received);
      _opened=FirebaseMessaging.onMessageOpenedApp.listen(_received);
      _tokens=FirebaseMessaging.instance.onTokenRefresh.listen((token){_register(token).catchError((Object e){lastError.value=e.toString();});});
      _initialized=true;
      final initial=await FirebaseMessaging.instance.getInitialMessage();if(initial!=null)_received(initial);
    }
    if(registerToken)await registerCurrentToken();
  }
  void _received(RemoteMessage message){
    _messages.add(message);
    final id=message.data['notificationId'];if(id is String&&NeonApi.instance.accessToken!=null){
      NeonApi.instance.request('/api/notifications/$id/received',body:{}).catchError((Object e){lastError.value=e.toString();return <String,dynamic>{};});
    }
  }
  Future<void> registerCurrentToken()async{
    const vapid=String.fromEnvironment('FCM_VAPID_KEY');
    final token=await FirebaseMessaging.instance.getToken(vapidKey:kIsWeb?vapid:null);
    if(token==null)throw StateError('No push token is available. Your inbox still works.');
    await _register(token);
  }
  Future<void> _register(String token)async{
    if(NeonApi.instance.accessToken==null)return;
    await NeonApi.instance.request('/api/notification-devices',body:{'token':token,'platform':kIsWeb?'web':defaultTargetPlatform==TargetPlatform.iOS?'ios':'android'});
    lastError.value=null;
  }
  Future<void> disposeService()async{
    await _foreground?.cancel();await _opened?.cancel();await _tokens?.cancel();_initialized=false;
  }
}
