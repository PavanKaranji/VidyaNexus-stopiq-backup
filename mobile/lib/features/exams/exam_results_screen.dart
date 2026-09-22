import 'package:flutter/material.dart';
import '../../services/neon_api.dart';
import '../../widgets/text_fields_dialog.dart';

class ExamResultsScreen extends StatefulWidget {
 const ExamResultsScreen({super.key,required this.examId});
 final String examId;
 @override
 State<ExamResultsScreen> createState()=>_ExamResultsScreenState();
}
class _ExamResultsScreenState extends State<ExamResultsScreen>{
 Map<String,dynamic>? _data;String? _error;bool _busy=false;
 @override
 void initState(){super.initState();_load();}
 Future<void> _load()async{setState((){_busy=true;_error=null;});try{final d=await NeonApi.instance.request('/api/exams/${widget.examId}/results');if(mounted)setState(()=>_data=d);}catch(e){if(mounted)setState(()=>_error=e.toString());}finally{if(mounted)setState(()=>_busy=false);}}
 Future<void> _edit(Map student,Map? result)async{
  final values=await showDialog<Map<String,String>>(context:context,builder:(_)=>TextFieldsDialog(title:'${student['name']}',labels:{'score':'Score / ${_data!['exam']['maximumMarks']}','reason':'Change reason'},initial:{'score':result?['score']?.toString()??''},action:'Save result'));
  if(values==null||!mounted)return;final value=double.tryParse(values['score']!),why=values['reason']!;
  if(value==null||!value.isFinite||why.isEmpty){setState(()=>_error='Enter a valid score and a change reason.');return;}
  setState((){_busy=true;_error=null;});try{await NeonApi.instance.request('/api/exams/${widget.examId}/results',body:{'studentId':student['id'],'score':value,'reason':why,'expectedVersion':result?['version']??0});if(mounted)await _load();}catch(e){if(mounted)setState(()=>_error=e.toString());}finally{if(mounted)setState(()=>_busy=false);}
 }
 @override
 Widget build(BuildContext context){final d=_data,exam=d?['exam'];final allowed=exam!=null&&exam['status']=='scheduled'&&exam['maximumMarks']!=null;
  return Scaffold(appBar:AppBar(title:const Text('Exam results')),body:RefreshIndicator(onRefresh:_load,child:ListView(padding:const EdgeInsets.all(16),children:[
   if(_busy)const LinearProgressIndicator(),if(_error!=null)...[Text(_error!,style:TextStyle(color:Theme.of(context).colorScheme.error)),TextButton(onPressed:_busy?null:_load,child:const Text('Retry'))],
   if(exam!=null)...[Text('${exam['label']} - ${exam['subject']}',style:Theme.of(context).textTheme.titleLarge),Text('Maximum marks: ${exam['maximumMarks']??'Not configured'}'),if(!allowed)const Text('Grading unavailable until maximum marks are configured for a scheduled exam.')],
   for(final student in (d?['students'] as List?)??[])Builder(builder:(context){final result=((d?['results'] as List?)??[]).where((r)=>r['studentId']==student['id']).firstOrNull;return ListTile(contentPadding:EdgeInsets.zero,title:Text('${student['name']}'),subtitle:Text(result==null?'Not graded':'${result['score']} / ${result['maximumMarks']} | Version ${result['version']}'),trailing:allowed?IconButton(tooltip:'Edit result',icon:const Icon(Icons.edit),onPressed:_busy?null:()=>_edit(student,result)):null);}),
   if(d!=null)const Divider(),for(final h in (d?['history'] as List?)??[])ListTile(title:Text('${h['reason']}'),subtitle:Text('${h['createdAt']}\n${h['before']['score']??'-'} → ${h['after']['score']} | Actor ${h['actorId']}')),
  ])));
 }
}
