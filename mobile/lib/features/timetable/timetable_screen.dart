import 'package:flutter/material.dart';
import '../../services/neon_api.dart';

class TimetableScreen extends StatefulWidget {
  const TimetableScreen({super.key});
  @override
  State<TimetableScreen> createState() => _TimetableScreenState();
}
class _TimetableScreenState extends State<TimetableScreen> {
  Map<String,dynamic>? _data;
  String? _error;
  String _year = '', _classId = '';
  DateTime _date = DateTime.now();
  bool _busy = false;
  int _sequence = 0;
  String get _dateText => '${_date.year}-${_date.month.toString().padLeft(2,'0')}-${_date.day.toString().padLeft(2,'0')}';
  @override
  void initState() {super.initState();_load();}
  Future<void> _load() async {
    final sequence = ++_sequence;
    setState(() {_busy=true;_error=null;});
    try {
      final query=Uri(queryParameters:{'date':_dateText,if(_year.isNotEmpty)'academicYearId':_year,if(_classId.isNotEmpty)'classId':_classId}).query;
      final result=await NeonApi.instance.request('/api/timetable/workspace?$query');
      if(!mounted || sequence!=_sequence)return;
      setState(() {_data=result;_year=result['academicYearId'] as String? ?? '';});
    } catch(e) {if(mounted && sequence==_sequence)setState(() {_error=e.toString();_data=null;});}
    finally {if(mounted && sequence==_sequence)setState(() {_busy=false;});}
  }
  @override
  Widget build(BuildContext context) {
    final years=(_data?['years'] as List?)??[];
    final classes=(_data?['classes'] as List?)??[];
    final slots=(_data?['effectiveSlots'] as List?)??[];
    final version=_data?['effectiveVersion'];
    return Scaffold(appBar:AppBar(title:const Text('Timetable')),body:RefreshIndicator(onRefresh:_load,child:ListView(padding:const EdgeInsets.all(16),children:[
      if(_busy)const LinearProgressIndicator(),
      if(_error!=null)Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Text(_error!,style:TextStyle(color:Theme.of(context).colorScheme.error)),TextButton(onPressed:_load,child:const Text('Retry'))]),
      DropdownButtonFormField<String>(key:ValueKey('year:$_year:${years.length}'),initialValue:years.any((y)=>y['id']==_year)?_year:null,decoration:const InputDecoration(labelText:'Academic year'),isExpanded:true,
        items:years.map((y)=>DropdownMenuItem(value:y['id'] as String,child:Text(y['name'] as String))).toList(),onChanged:_busy?null:(v){setState((){_year=v??'';_classId='';});_load();}),
      DropdownButtonFormField<String>(key:ValueKey('class:$_classId:${classes.length}'),initialValue:classes.any((c)=>c['id']==_classId)?_classId:null,decoration:const InputDecoration(labelText:'Class'),isExpanded:true,
        items:classes.map((c)=>DropdownMenuItem(value:c['id'] as String,child:Text('${c['grade']}-${c['section']}'))).toList(),onChanged:_busy?null:(v){setState(()=>_classId=v??'');_load();}),
      TextButton.icon(icon:const Icon(Icons.calendar_today),label:Text(_dateText),onPressed:_busy?null:()async{
        final selected=await showDatePicker(context:context,initialDate:_date,firstDate:DateTime(2000),lastDate:DateTime(2100));
        if(selected!=null && mounted){setState(()=>_date=selected);await _load();}
      }),
      if(_classId.isNotEmpty && !_busy && _data!=null)...[
        Text(version==null?'No published timetable for this date.':'Revision ${version['revision']} - ${version['kind']=='date'?'One-date override':'Weekly'}'),
        if(version?['legacy']==true)const Text('Legacy timetable: times and rooms not configured.'),
        if(version!=null && slots.isEmpty)const Text('No teaching periods scheduled.'),
        ...slots.map((s)=>ListTile(contentPadding:EdgeInsets.zero,leading:CircleAvatar(child:Text('${s['periodNumber']}')),title:Text(s['subject'] as String),subtitle:Text('${s['startTime']??'Time not configured'}${s['endTime']!=null?' - ${s['endTime']}':''}\n${s['teacherName']}\n${s['roomName']??'Room unassigned'}'),isThreeLine:true)),
      ],
    ])));
  }
}
