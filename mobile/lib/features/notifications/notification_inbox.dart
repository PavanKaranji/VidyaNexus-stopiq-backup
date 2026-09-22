import 'dart:async';
import 'package:flutter/material.dart';
import '../../services/neon_api.dart';
import '../../services/notification_service/fcm_service.dart';
import 'notice_composer.dart';

class NotificationInbox extends StatefulWidget {
 const NotificationInbox({super.key,this.canCompose=false});
 final bool canCompose;
 @override
 State<NotificationInbox> createState()=>_NotificationInboxState();
}
class _NotificationInboxState extends State<NotificationInbox> {
 List<Map<String,dynamic>> _items=[];
 String? _error;
 bool _busy=false;
 int? _next;
 int _sequence=0;
 Timer? _timer;
 StreamSubscription<dynamic>? _push;
 @override
 void initState(){super.initState();_load();_timer=Timer.periodic(const Duration(seconds:30),(_){if(!_busy)_load();});_push=FCMService.instance.messages.listen((_){if(!_busy)_load();});}
 @override
 void dispose(){_timer?.cancel();_push?.cancel();super.dispose();}
 Future<void> _load({bool more=false})async{
  final n=++_sequence;setState((){_busy=true;_error=null;});
  try{final d=await NeonApi.instance.request('/api/notifications?offset=${more?_next??0:0}');if(mounted&&n==_sequence)setState((){final rows=(d['notifications'] as List).map((e)=>Map<String,dynamic>.from(e)).toList();_items=more?[..._items,...rows]:rows;_next=d['nextOffset'] as int?;});}
  catch(e){if(mounted&&n==_sequence)setState(()=>_error=e.toString());}
  finally{if(mounted&&n==_sequence)setState(()=>_busy=false);}
 }
 Future<void> _read(Map<String,dynamic> item)async{
  setState(()=>_busy=true);try{await NeonApi.instance.request('/api/notifications/${item['id']}/read',body:{});if(!mounted)return;setState(()=>item['isRead']=true);await showDialog<void>(context:context,builder:(c)=>AlertDialog(title:Text(item['title'] as String),content:SingleChildScrollView(child:SelectableText(item['message'] as String)),actions:[TextButton(onPressed:()=>Navigator.pop(c),child:const Text('Close'))]));}
  catch(e){if(mounted)setState(()=>_error=e.toString());}finally{if(mounted)setState(()=>_busy=false);}
 }
 Future<void> _enablePush()async{try{await FCMService.instance.initialize(registerToken:true);if(mounted)setState(()=>_error=null);}catch(e){if(mounted)setState(()=>_error=e.toString());}}
 @override
 Widget build(BuildContext context)=>Scaffold(appBar:AppBar(title:const Text('Notifications'),actions:[if(widget.canCompose)IconButton(tooltip:'Compose notice',icon:const Icon(Icons.edit_note),onPressed:()=>Navigator.push(context,MaterialPageRoute(builder:(_)=>const NoticeComposer()))),IconButton(tooltip:'Enable push notifications',onPressed:_enablePush,icon:const Icon(Icons.notifications_active_outlined))]),body:RefreshIndicator(onRefresh:_load,child:ListView(padding:const EdgeInsets.all(16),children:[
  if(_busy)const LinearProgressIndicator(),
  if(_error!=null)...[Text(_error!,style:TextStyle(color:Theme.of(context).colorScheme.error)),TextButton(onPressed:_busy?null:_load,child:const Text('Retry'))],
  ValueListenableBuilder<String?>(valueListenable:FCMService.instance.lastError,builder:(_,error,child)=>error==null?const SizedBox.shrink():Text(error,style:TextStyle(color:Theme.of(context).colorScheme.error))),
  if(!_busy&&_items.isEmpty&&_error==null)const Text('No notifications.'),
  ..._items.map((n)=>ListTile(contentPadding:EdgeInsets.zero,leading:Icon(n['isRead']==true?Icons.mark_email_read_outlined:Icons.mark_email_unread_outlined),title:Text(n['title'] as String,style:TextStyle(fontWeight:n['isRead']==true?FontWeight.normal:FontWeight.bold)),subtitle:Text(n['message'] as String,maxLines:2,overflow:TextOverflow.ellipsis),onTap:_busy?null:()=>_read(n))),
  if(_next!=null)TextButton(onPressed:_busy?null:()=>_load(more:true),child:const Text('Load more')),
 ])));
}
