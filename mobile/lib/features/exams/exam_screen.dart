import 'package:flutter/material.dart';
import '../../services/neon_api.dart';
import '../../widgets/text_fields_dialog.dart';
import 'exam_results_screen.dart';

class ExamScreen extends StatefulWidget {
  const ExamScreen({super.key});
  @override
  State<ExamScreen> createState() => _ExamScreenState();
}
class _ExamScreenState extends State<ExamScreen> {
  Map<String,dynamic>? _data;
  String _year='',_status='scheduled';
  String? _error;
  bool _busy=false;
  int _sequence=0;
  @override
  void initState(){super.initState();_load();}
  Future<void> _load() async {
    final n=++_sequence;setState((){_busy=true;_error=null;});
    try {
      final d=await NeonApi.instance.request('/api/exams/workspace?${Uri(queryParameters:{if(_year.isNotEmpty)'academicYearId':_year}).query}');
      if(mounted&&n==_sequence)setState((){_data=d;_year=d['academicYearId'] as String? ?? '';});
    } catch(e){if(mounted&&n==_sequence)setState((){_error=e.toString();_data=null;});}
    finally {if(mounted&&n==_sequence)setState(()=>_busy=false);}
  }
  Future<void> _edit([Map<String,dynamic>? exam]) async {
    final saved=await showDialog<bool>(context:context,builder:(_)=>_ExamEditor(data:_data!,exam:exam));
    if(saved==true&&mounted)await _load();
  }
  Future<void> _cancel(Map<String,dynamic> exam) async {
    final values=await showDialog<Map<String,String>>(context:context,builder:(_)=>const TextFieldsDialog(title:'Cancel exam',labels:{'reason':'Reason'},action:'Cancel exam'));
    if(values==null||!mounted)return;
    final reason=values['reason']??'';
    if(reason.isEmpty){setState(()=>_error='A cancellation reason is required.');return;}
    setState((){_busy=true;_error=null;});
    try {await NeonApi.instance.request('/api/exams/${exam['id']}/cancel',body:{'expectedVersion':exam['version'],'reason':reason});if(mounted)await _load();}
    catch(e){if(mounted)setState(()=>_error=e.toString());}
    finally{if(mounted)setState(()=>_busy=false);}
  }
  @override
  Widget build(BuildContext context){
    final years=(_data?['years'] as List?)??[],classes=(_data?['classes'] as List?)??[],manageable=(_data?['manageableClassIds'] as List?)??[];
    final exams=((_data?['exams'] as List?)??[]).where((e)=>e['status']==_status).toList();
    return Scaffold(appBar:AppBar(title:const Text('Exams'),actions:[if(manageable.isNotEmpty)IconButton(tooltip:'New exam',onPressed:_busy?null:()=>_edit(),icon:const Icon(Icons.add))]),body:RefreshIndicator(onRefresh:_load,child:ListView(padding:const EdgeInsets.all(16),children:[
      if(_busy)const LinearProgressIndicator(),
      if(_error!=null)...[Text(_error!,style:TextStyle(color:Theme.of(context).colorScheme.error)),TextButton(onPressed:_busy?null:_load,child:const Text('Retry'))],
      DropdownButtonFormField<String>(key:ValueKey('$_year:${years.length}'),initialValue:years.any((y)=>y['id']==_year)?_year:null,isExpanded:true,decoration:const InputDecoration(labelText:'Academic year'),items:years.map((y)=>DropdownMenuItem(value:y['id'] as String,child:Text(y['name'] as String))).toList(),onChanged:_busy?null:(v){setState(()=>_year=v??'');_load();}),
      SegmentedButton<String>(segments:const [ButtonSegment(value:'scheduled',label:Text('Scheduled')),ButtonSegment(value:'cancelled',label:Text('Cancelled'))],selected:{_status},onSelectionChanged:(v)=>setState(()=>_status=v.first)),
      if(_data!=null&&!_busy&&exams.isEmpty)Text('No $_status exams.'),
      ...exams.map((raw){final e=Map<String,dynamic>.from(raw);final c=classes.where((c)=>c['id']==e['classId']).firstOrNull;return Column(crossAxisAlignment:CrossAxisAlignment.start,children:[
        ListTile(contentPadding:EdgeInsets.zero,title:Text('${e['label']} - ${e['subject']}'),subtitle:Text('${c?['grade']??''}-${c?['section']??''}\n${e['date']} ${e['startTime']} - ${e['endTime']}\nMaximum marks: ${e['maxMarks']??'-'}\n${e['syllabus']}\n${e['instructions']}')),
        TextButton.icon(onPressed:_busy?null:()=>Navigator.push(context,MaterialPageRoute(builder:(_)=>ExamResultsScreen(examId:e['id'] as String))),icon:const Icon(Icons.grading),label:const Text('Results')),
        if(_status=='scheduled')Wrap(children:[if(manageable.contains(e['classId']))TextButton.icon(onPressed:_busy?null:()=>_edit(e),icon:const Icon(Icons.edit),label:const Text('Edit')),if(_data?['canCancel']==true)TextButton.icon(onPressed:_busy?null:()=>_cancel(e),icon:const Icon(Icons.cancel_outlined),label:const Text('Cancel exam'))]),const Divider(),
      ]);}),
    ])));
  }
}

class _ExamEditor extends StatefulWidget {
  const _ExamEditor({required this.data,this.exam});
  final Map<String,dynamic> data;
  final Map<String,dynamic>? exam;
  @override
  State<_ExamEditor> createState()=>_ExamEditorState();
}
class _ExamEditorState extends State<_ExamEditor> {
  final _key=GlobalKey<FormState>();
  late final Map<String,TextEditingController> _fields;
  late String _classId,_subjectId,_type;
  bool _busy=false;
  String? _error;
  @override
  void initState(){super.initState();final e=widget.exam;_classId=e?['classId'] as String? ?? '';_subjectId=e?['classSubjectId'] as String? ?? '';_type=e?['type'] as String? ?? 'unit_test';
    _fields={for(final k in ['label','date','startTime','endTime','maxMarks','syllabus','instructions','reason']) k:TextEditingController(text:e?[k]?.toString()??(k=='startTime'?'09:00':k=='endTime'?'10:00':''))};
  }
  @override
  void dispose(){for(final c in _fields.values){c.dispose();}super.dispose();}
  Future<void> _save()async{
    if(!_key.currentState!.validate())return;setState((){_busy=true;_error=null;});
    try{
      await NeonApi.instance.request('/api/exams${widget.exam==null?'':'/${widget.exam!['id']}'}',body:{'classId':_classId,'classSubjectId':_subjectId,'type':_type,for(final e in _fields.entries)e.key:e.value.text.trim(),'maxMarks':_fields['maxMarks']!.text.trim().isEmpty?null:double.parse(_fields['maxMarks']!.text),'expectedVersion':widget.exam?['version']});
      if(mounted)Navigator.pop(context,true);
    }catch(e){if(mounted)setState(()=>_error=e.toString());}finally{if(mounted)setState(()=>_busy=false);}
  }
  @override
  Widget build(BuildContext context){
    final classes=(widget.data['classes'] as List).where((c)=>(widget.data['manageableClassIds'] as List).contains(c['id']));
    final subjects=(widget.data['subjects'] as List).where((s)=>s['classId']==_classId);
    return AlertDialog(title:Text(widget.exam==null?'New exam':'Edit exam'),content:SingleChildScrollView(child:Form(key:_key,child:Column(mainAxisSize:MainAxisSize.min,children:[
      if(_error!=null)Text(_error!,style:TextStyle(color:Theme.of(context).colorScheme.error)),
      DropdownButtonFormField<String>(initialValue:_classId.isEmpty?null:_classId,isExpanded:true,decoration:const InputDecoration(labelText:'Class'),items:classes.map((c)=>DropdownMenuItem(value:c['id'] as String,child:Text('${c['grade']}-${c['section']}'))).toList(),validator:(v)=>v==null?'Select class':null,onChanged:_busy||widget.exam!=null?null:(v)=>setState((){_classId=v??'';_subjectId='';})),
      DropdownButtonFormField<String>(key:ValueKey(_classId),initialValue:_subjectId.isEmpty?null:_subjectId,isExpanded:true,decoration:const InputDecoration(labelText:'Subject'),items:subjects.map((s)=>DropdownMenuItem(value:s['id'] as String,child:Text(s['name'] as String))).toList(),validator:(v)=>v==null?'Select subject':null,onChanged:_busy?null:(v)=>setState(()=>_subjectId=v??'')),
      DropdownButtonFormField<String>(initialValue:_type,decoration:const InputDecoration(labelText:'Type'),items:const ['unit_test','test','mid_term','final'].map((v)=>DropdownMenuItem(value:v,child:Text(v.replaceAll('_',' ')))).toList(),onChanged:_busy?null:(v)=>setState(()=>_type=v!)),
      for(final entry in {'label':'Label','date':'Date (YYYY-MM-DD)','startTime':'Start (HH:MM)','endTime':'End (HH:MM)','maxMarks':'Maximum marks','syllabus':'Syllabus','instructions':'Instructions','reason':'Reason'}.entries)TextFormField(controller:_fields[entry.key],enabled:!_busy,decoration:InputDecoration(labelText:entry.value),validator:(v){if(['label','date','startTime','endTime','reason'].contains(entry.key)&&(v??'').trim().isEmpty)return 'Required';if(entry.key=='maxMarks'&&(v??'').isNotEmpty&&(double.tryParse(v!)==null||double.parse(v)<=0))return 'Enter positive marks';return null;}),
    ]))),actions:[TextButton(onPressed:_busy?null:()=>Navigator.pop(context),child:const Text('Back')),FilledButton(onPressed:_busy?null:_save,child:Text(_busy?'Saving...':'Save exam'))]);
  }
}
