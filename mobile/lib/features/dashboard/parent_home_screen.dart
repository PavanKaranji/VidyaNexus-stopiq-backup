import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../../providers/auth_controller.dart';
import '../../services/neon_api.dart';
import '../notifications/notification_inbox.dart';
import '../leave/leave_requests_screen.dart';
import '../fees/parent_fee_screen.dart';
import '../exams/learning_resources_screen.dart';
import 'parent_neon_view.dart';

class ParentHomeScreen extends StatefulWidget{
 const ParentHomeScreen({super.key});
 @override
 State<ParentHomeScreen> createState()=>_ParentHomeScreenState();
}
class _ParentHomeScreenState extends State<ParentHomeScreen>{
 List<Map<String,dynamic>> _children=[];String _child='',_view='profile';String? _error;bool _busy=true;
 String get _key=>'child:${NeonApi.instance.baseUrl}:${context.read<AuthController>().currentUser?.id}';
 static const views={'profile':'Profile & results','attendance':'Attendance','fees':'Fees','calendar':'Calendar','timetable':'Timetable','exams':'Exams','class-window':'Class Window','resources':'Materials & assignments'};
 @override
 void initState(){super.initState();_load();}
 Future<void> _load()async{
  setState((){_busy=true;_error=null;});
  try{final d=await NeonApi.instance.request('/api/mobile/workspace'),prefs=await SharedPreferences.getInstance();final children=(d['children'] as List).map((e)=>Map<String,dynamic>.from(e)).toList();if(!mounted)return;final previous=_child.isEmpty?prefs.getString(_key):_child;setState((){_children=children;_child=children.any((c)=>c['id']==previous)?previous!:children.firstOrNull?['id'] as String? ?? '';});}
  catch(e){if(mounted)setState(()=>_error=e.toString());}finally{if(mounted)setState(()=>_busy=false);}
 }
 @override
 Widget build(BuildContext context)=>Scaffold(appBar:AppBar(title:Text(views[_view]!),actions:[
  IconButton(tooltip:'Notifications',icon:const Icon(Icons.notifications_outlined),onPressed:()=>Navigator.push(context,MaterialPageRoute(builder:(_)=>const NotificationInbox()))),
  IconButton(tooltip:'Leave requests',icon:const Icon(Icons.event_note),onPressed:()=>Navigator.push(context,MaterialPageRoute(builder:(_)=>const LeaveRequestsScreen()))),
  IconButton(tooltip:'Logout',icon:const Icon(Icons.logout),onPressed:()async{try{await context.read<AuthController>().logout();}finally{if(context.mounted)Navigator.pushReplacementNamed(context,'/login');}}),
 ]),body:Column(children:[
  if(_busy)const LinearProgressIndicator(),
  if(_error!=null)Padding(padding:const EdgeInsets.all(16),child:Column(children:[Text(_error!),TextButton(onPressed:_load,child:const Text('Retry'))])),
  if(_children.isNotEmpty)Padding(padding:const EdgeInsets.symmetric(horizontal:16),child:DropdownButtonFormField<String>(key:ValueKey(_child),initialValue:_child,isExpanded:true,decoration:const InputDecoration(labelText:'Child'),items:_children.map((c)=>DropdownMenuItem(value:c['id'] as String,child:Text('${c['name']} - ${c['branchName']}',overflow:TextOverflow.ellipsis))).toList(),onChanged:(v)async{setState(()=>_child=v!);final prefs=await SharedPreferences.getInstance();if(mounted)await prefs.setString(_key,_child);})),
  Padding(padding:const EdgeInsets.symmetric(horizontal:16),child:DropdownButtonFormField<String>(initialValue:_view,isExpanded:true,decoration:const InputDecoration(labelText:'View'),items:views.entries.map((e)=>DropdownMenuItem(value:e.key,child:Text(e.value))).toList(),onChanged:(v)=>setState(()=>_view=v!))),
  if(!_busy&&_children.isEmpty&&_error==null)const Padding(padding:EdgeInsets.all(24),child:Text('No child is linked to this account in an active school.')),
  if(_child.isNotEmpty)Expanded(child:_view=='fees'?ParentFeeScreen(key:ValueKey('$_child:fees'),studentId:_child):_view=='resources'?LearningResourcesScreen(key:ValueKey('$_child:resources'),studentId:_child):ParentNeonView(key:ValueKey('$_child:$_view'),studentId:_child,view:_view)),
 ]));
}
