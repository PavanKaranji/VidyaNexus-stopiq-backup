import 'package:flutter/material.dart';
import '../../services/neon_api.dart';

class TeacherOverview extends StatefulWidget{
 const TeacherOverview({super.key});
 @override
 State<TeacherOverview> createState()=>_TeacherOverviewState();
}
class _TeacherOverviewState extends State<TeacherOverview>{
 Map<String,dynamic>? _data;String? _error;bool _busy=false;
 @override
 void initState(){super.initState();_load();}
 Future<void> _load()async{setState((){_busy=true;_error=null;});try{final d=await NeonApi.instance.request('/api/mobile/workspace');if(mounted)setState(()=>_data=d);}catch(e){if(mounted)setState(()=>_error=e.toString());}finally{if(mounted)setState(()=>_busy=false);}}
 @override
 Widget build(BuildContext context)=>RefreshIndicator(onRefresh:_load,child:ListView(padding:const EdgeInsets.all(16),children:[
  if(_busy)const LinearProgressIndicator(),if(_error!=null)...[Text(_error!,style:TextStyle(color:Theme.of(context).colorScheme.error)),TextButton(onPressed:_busy?null:_load,child:const Text('Retry'))],
  if(_data!=null)...[Text('${_data!['user']['name']}',style:Theme.of(context).textTheme.headlineSmall),Text('${(_data!['classes'] as List).length} classes'),const Divider(),for(final c in _data!['classes'] as List)ListTile(title:Text('${c['grade']}-${c['section']}'),subtitle:Text(c['classTeacherId']==_data!['user']['id']?'Class teacher':'Assigned class'))],
 ]));
}
