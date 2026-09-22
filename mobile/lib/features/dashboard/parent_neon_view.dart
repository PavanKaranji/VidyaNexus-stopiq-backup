import 'package:flutter/material.dart';
import '../../services/neon_api.dart';

class ParentNeonView extends StatefulWidget {
 const ParentNeonView({super.key,required this.studentId,required this.view});
 final String studentId,view;
 @override
 State<ParentNeonView> createState()=>_ParentNeonViewState();
}
class _ParentNeonViewState extends State<ParentNeonView>{
 Map<String,dynamic>? _data;String? _error;bool _busy=false;DateTime _date=DateTime.now();int _sequence=0;
 String get date=>'${_date.year}-${_date.month.toString().padLeft(2,'0')}-${_date.day.toString().padLeft(2,'0')}';
 @override
 void initState(){super.initState();_load();}
 Future<void> _load()async{final n=++_sequence;setState((){_busy=true;_error=null;_data=null;});try{final d=await NeonApi.instance.request('/api/mobile/students/${widget.studentId}/${widget.view}?date=$date');if(mounted&&n==_sequence)setState(()=>_data=d);}catch(e){if(mounted&&n==_sequence)setState(()=>_error=e.toString());}finally{if(mounted&&n==_sequence)setState(()=>_busy=false);}}
 List<Widget> _content(){final d=_data!;
  if(widget.view=='attendance'){final s=d['summary'] as Map? ?? {};return [Text(s['unavailableReason']?.toString()??s['unavailable']?.toString()??'Attendance: ${s['percentage']??'unavailable'}%'),Text('Present: ${s['presentDays']??'-'} / Working days: ${s['workingDays']??'-'}'),...((d['records'] as List?)??[]).map((r)=>ListTile(title:Text('${r['date']}'),subtitle:Text('${r['status']}')))];}
  if(widget.view=='profile'){final s=d['student'];return [Text('${s['name']}',style:Theme.of(context).textTheme.titleLarge),Text('${s['grade']}-${s['section']} | ${s['status']}'),Text('Admission: ${s['admissionNumber']??'-'}'),const Divider(),...((d['results'] as List?)??[]).map((m)=>ListTile(title:Text('${m['subject']} - ${m['examLabel']}'),subtitle:Text('${m['score']} / ${m['maximumMarks']??'-'}')))];}
  if(widget.view=='calendar')return [...((d['entries'] as List?)??[]).map((e)=>ListTile(title:Text('${e['title']}'),subtitle:Text('${e['startDate']} - ${e['endDate']}\n${e['description']}')))];
  if(widget.view=='timetable')return [...((d['effectiveSlots'] as List?)??[]).map((s)=>ListTile(title:Text('Period ${s['periodNumber']} - ${s['subject']}'),subtitle:Text('${s['startTime']??'-'} - ${s['endTime']??'-'}\n${s['teacherName']}')))];
  if(widget.view=='exams')return [...((d['exams'] as List?)??[]).map((e)=>ListTile(title:Text('${e['label']} - ${e['subject']}'),subtitle:Text('${e['date']} ${e['startTime']}-${e['endTime']}\n${e['status']}\n${e['syllabus']}')))];
  return [...((d['entries'] as List?)??[]).map((e)=>ListTile(title:Text('Period ${e['periodNumber']} - ${e['subject']}'),subtitle:Text('${e['topic']}\nHomework: ${e['homework']}\nSyllabus: ${e['syllabusReference']}')))];
 }
 @override
 Widget build(BuildContext context)=>RefreshIndicator(onRefresh:_load,child:ListView(padding:const EdgeInsets.all(16),children:[
  if(['timetable','class-window'].contains(widget.view))TextButton.icon(icon:const Icon(Icons.calendar_today),label:Text(date),onPressed:_busy?null:()async{final d=await showDatePicker(context:context,initialDate:_date,firstDate:DateTime(2000),lastDate:DateTime(2100));if(d!=null&&mounted){setState(()=>_date=d);_load();}}),
  if(_busy)const LinearProgressIndicator(),if(_error!=null)...[Text(_error!,style:TextStyle(color:Theme.of(context).colorScheme.error)),TextButton(onPressed:_load,child:const Text('Retry'))],
  if(_data!=null)...[if(_content().isEmpty)const Text('No published records.'),..._content()],
 ]));
}
