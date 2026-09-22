import 'package:flutter/material.dart';
import '../../services/neon_api.dart';
import '../../widgets/text_fields_dialog.dart';

class ClassWindowScreen extends StatefulWidget {
 const ClassWindowScreen({super.key});
 @override
 State<ClassWindowScreen> createState()=>_ClassWindowScreenState();
}
class _ClassWindowScreenState extends State<ClassWindowScreen>{
 Map<String,dynamic>? _data;
 String _year='',_classId='';
 DateTime _date=DateTime.now();
 String? _error;
 bool _busy=false;
 int _sequence=0;
 String get date=>'${_date.year}-${_date.month.toString().padLeft(2,'0')}-${_date.day.toString().padLeft(2,'0')}';
 @override
 void initState(){super.initState();_load();}
 Future<void> _load()async{
  final n=++_sequence;setState((){_busy=true;_error=null;});
  try{final d=await NeonApi.instance.request('/api/class-window/workspace?${Uri(queryParameters:{'date':date,if(_year.isNotEmpty)'academicYearId':_year,if(_classId.isNotEmpty)'classId':_classId}).query}');if(mounted&&n==_sequence)setState((){_data=d;_year=d['academicYearId'] as String? ?? '';_classId=d['classId'] as String? ?? '';});}
  catch(e){if(mounted&&n==_sequence)setState((){_error=e.toString();_data=null;});}finally{if(mounted&&n==_sequence)setState(()=>_busy=false);}
 }
 Future<void> _edit(Map<String,dynamic> slot,Map<String,dynamic>? entry)async{
  final values=await showDialog<Map<String,String>>(context:context,builder:(_)=>TextFieldsDialog(title:'Period ${slot['periodNumber']} draft',labels:const {'topic':'Topic','homework':'Homework','syllabusReference':'Syllabus reference','reason':'Change reason'},initial:{for(final k in ['topic','homework','syllabusReference'])k:entry?[k]?.toString()??''},action:'Save draft'));
  if(values==null||!mounted)return;
  await _action(()=>NeonApi.instance.request('/api/class-window/drafts',body:{...values,'classId':_classId,'date':date,'periodNumber':slot['periodNumber'],'expectedVersion':entry?['version']??0}));
 }
 Future<void> _publish(Map<String,dynamic> entry)async{
  final values=await showDialog<Map<String,String>>(context:context,builder:(_)=>const TextFieldsDialog(title:'Publish to parents',labels:{'reason':'Publication reason'},action:'Publish'));if(values==null||!mounted)return;final text=values['reason']!;
  await _action(()=>NeonApi.instance.request('/api/class-window/${entry['id']}/publish',body:{'expectedVersion':entry['version'],'reason':text}));
 }
 Future<void> _action(Future<Object?> Function() work)async{setState((){_busy=true;_error=null;});try{await work();if(mounted)await _load();}catch(e){if(mounted)setState(()=>_error=e.toString());}finally{if(mounted)setState(()=>_busy=false);}}
 @override
 Widget build(BuildContext context){
  final years=(_data?['years'] as List?)??[],classes=(_data?['classes'] as List?)??[],entries=(_data?['entries'] as List?)??[],slots=(_data?['slots'] as List?)??[];
  return Scaffold(appBar:AppBar(title:const Text('Class Window')),body:RefreshIndicator(onRefresh:_load,child:ListView(padding:const EdgeInsets.all(16),children:[
   if(_busy)const LinearProgressIndicator(),if(_error!=null)...[Text(_error!,style:TextStyle(color:Theme.of(context).colorScheme.error)),TextButton(onPressed:_load,child:const Text('Retry'))],
   DropdownButtonFormField<String>(key:ValueKey('$_year:${years.length}'),initialValue:years.any((y)=>y['id']==_year)?_year:null,isExpanded:true,decoration:const InputDecoration(labelText:'Academic year'),items:years.map((y)=>DropdownMenuItem(value:y['id'] as String,child:Text(y['name'] as String))).toList(),onChanged:_busy?null:(v){setState((){_year=v??'';_classId='';});_load();}),
   DropdownButtonFormField<String>(key:ValueKey('$_classId:${classes.length}'),initialValue:classes.any((c)=>c['id']==_classId)?_classId:null,isExpanded:true,decoration:const InputDecoration(labelText:'Class'),items:classes.map((c)=>DropdownMenuItem(value:c['id'] as String,child:Text('${c['grade']}-${c['section']}'))).toList(),onChanged:_busy?null:(v){setState(()=>_classId=v??'');_load();}),
   TextButton.icon(icon:const Icon(Icons.calendar_today),label:Text(date),onPressed:_busy?null:()async{final d=await showDatePicker(context:context,initialDate:_date,firstDate:DateTime(2000),lastDate:DateTime(2100));if(d!=null&&mounted){setState(()=>_date=d);_load();}}),
   if(_data!=null&&slots.isEmpty&&!_busy)const Text('No teaching periods for this date.'),
   ...slots.map((raw){final slot=Map<String,dynamic>.from(raw),match=entries.where((e)=>e['periodNumber']==slot['periodNumber']).firstOrNull;final entry=match==null?null:Map<String,dynamic>.from(match);return Column(crossAxisAlignment:CrossAxisAlignment.start,children:[
    Text('Period ${slot['periodNumber']} - ${slot['subject']}',style:Theme.of(context).textTheme.titleMedium),
    Text(entry==null?'No draft':entry['publishedVersion']==entry['version']?'Published':'Private draft'),
    if(entry!=null)...[Text(entry['topic'] as String),Text('Homework: ${entry['homework']}'),Text('Syllabus: ${entry['syllabusReference']}')],
    Wrap(children:[if(slot['canEdit']==true)TextButton.icon(onPressed:_busy?null:()=>_edit(slot,entry),icon:const Icon(Icons.edit),label:const Text('Edit draft')),if(_data?['canPublish']==true&&entry!=null&&entry['publishedVersion']!=entry['version'])TextButton.icon(onPressed:_busy?null:()=>_publish(entry),icon:const Icon(Icons.publish),label:const Text('Publish'))]),const Divider(),
   ]);}),
  ])));
 }
}
