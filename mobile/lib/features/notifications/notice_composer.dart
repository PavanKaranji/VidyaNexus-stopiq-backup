import 'dart:math';
import 'package:flutter/material.dart';
import '../../services/neon_api.dart';

class NoticeComposer extends StatefulWidget{
 const NoticeComposer({super.key});
 @override
 State<NoticeComposer> createState()=>_NoticeComposerState();
}
class _NoticeComposerState extends State<NoticeComposer>{
 final _title=TextEditingController(),_message=TextEditingController(),_url=TextEditingController();
 final _selected=<String>{};List<dynamic> _classes=[];String _type='memo';String? _error;bool _busy=false;
 late final String _requestKey;
 @override
 void initState(){super.initState();final r=Random.secure(),b=List.generate(16,(_)=>r.nextInt(256));b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;final h=b.map((n)=>n.toRadixString(16).padLeft(2,'0')).join();_requestKey='${h.substring(0,8)}-${h.substring(8,12)}-${h.substring(12,16)}-${h.substring(16,20)}-${h.substring(20)}';_load();}
 @override
 void dispose(){_title.dispose();_message.dispose();_url.dispose();super.dispose();}
 Future<void> _load()async{setState((){_busy=true;_error=null;});try{final d=await NeonApi.instance.request('/api/notices/audience');if(mounted)setState(()=>_classes=d['classes'] as List);}catch(e){if(mounted)setState(()=>_error=e.toString());}finally{if(mounted)setState(()=>_busy=false);}}
 Future<void> _send()async{setState((){_busy=true;_error=null;});try{final d=await NeonApi.instance.request('/api/notices',body:{'title':_title.text.trim(),'message':_message.text.trim(),'type':_type,'socialUrl':_url.text.trim(),'classIds':_selected.toList(),'requestKey':_requestKey});if(mounted){ScaffoldMessenger.of(context).showSnackBar(SnackBar(content:Text('Stored in ${d['inboxCount']} parent inboxes.')));Navigator.pop(context);}}catch(e){if(mounted)setState(()=>_error=e.toString());}finally{if(mounted)setState(()=>_busy=false);}}
 @override
 Widget build(BuildContext context)=>Scaffold(appBar:AppBar(title:const Text('Compose notice')),body:ListView(padding:const EdgeInsets.all(16),children:[
  if(_busy)const LinearProgressIndicator(),if(_error!=null)...[Text(_error!,style:TextStyle(color:Theme.of(context).colorScheme.error)),TextButton(onPressed:_busy?null:_load,child:const Text('Reload audience'))],
  DropdownButtonFormField<String>(initialValue:_type,decoration:const InputDecoration(labelText:'Type'),items:const ['memo','activity','school_feed'].map((t)=>DropdownMenuItem(value:t,child:Text(t.replaceAll('_',' ')))).toList(),onChanged:_busy?null:(t)=>setState(()=>_type=t!)),
  TextField(controller:_title,enabled:!_busy,decoration:const InputDecoration(labelText:'Title'),maxLength:160),TextField(controller:_message,enabled:!_busy,decoration:const InputDecoration(labelText:'Message'),minLines:3,maxLines:8,maxLength:5000),
  if(_type=='school_feed')TextField(controller:_url,enabled:!_busy,decoration:const InputDecoration(labelText:'HTTPS link')),
  if(!_busy&&_classes.isEmpty)const Text('No classes are available for notice composition.'),
  for(final c in _classes)CheckboxListTile(title:Text('${c['grade']}-${c['section']}'),value:_selected.contains(c['id']),onChanged:_busy?null:(v)=>setState((){if(v==true){_selected.add(c['id'] as String);}else{_selected.remove(c['id']);}})),
  FilledButton.icon(onPressed:_busy||_selected.isEmpty?null:_send,icon:const Icon(Icons.send),label:const Text('Send notice')),
 ]));
}
