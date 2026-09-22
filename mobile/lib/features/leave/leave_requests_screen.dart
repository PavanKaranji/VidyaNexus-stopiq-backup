import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../../providers/auth_controller.dart';
import '../../models/user_role.dart';
import '../../services/neon_api.dart';
import '../../widgets/text_fields_dialog.dart';

class LeaveRequestsScreen extends StatefulWidget {
  const LeaveRequestsScreen({super.key});
  @override
  State<LeaveRequestsScreen> createState()=>_LeaveRequestsScreenState();
}
class _LeaveRequestsScreenState extends State<LeaveRequestsScreen> {
  Map<String,dynamic>? _data;
  bool _busy=false;
  String? _error,_message;
  String _student='',_year='';
  DateTime _from=DateTime.now(),_to=DateTime.now();
  final _reason=TextEditingController();
  List<Map<String,dynamic>> rows(String key)=>((_data?[key] as List?)??[]).cast<Map<String,dynamic>>();
  String date(DateTime d)=>'${d.year}-${d.month.toString().padLeft(2,'0')}-${d.day.toString().padLeft(2,'0')}';
  @override
  void initState(){super.initState();_load();}
  @override
  void dispose(){_reason.dispose();super.dispose();}
  Future<void> _load() async {
    setState((){_busy=true;_error=null;});
    try {final data=await NeonApi.instance.request('/api/leave/workspace');if(mounted)setState(()=>_data=data);}
    catch(e){if(mounted)setState((){_data=null;_error=e.toString();});}
    finally{if(mounted)setState(()=>_busy=false);}
  }
  Future<void> _submit(bool parent) async {
    if(parent&&_student.isEmpty){setState(()=>_error='Select a child.');return;}
    setState((){_busy=true;_error=null;_message=null;});
    try{await NeonApi.instance.request('/api/leave/requests',body:{'studentId':_student,'academicYearId':_year,'leaveType':_student.isEmpty?'staff':'student','fromDate':date(_from),'toDate':date(_to),'reason':_reason.text});
      _reason.clear();await _load();if(mounted)setState(()=>_message='Leave request submitted.');}
    catch(e){if(mounted)setState(()=>_error=e.toString());}
    finally{if(mounted)setState(()=>_busy=false);}
  }
  Future<void> _decide(Map<String,dynamic> r,String action) async {
    String comment='';
    if(action=='rejected'){
      final values=await showDialog<Map<String,String>>(context:context,builder:(_)=>const TextFieldsDialog(title:'Reject leave',labels:{'reason':'Reason'},action:'Reject'));
      if(values==null||!mounted)return;
      comment=values['reason']??'';
      if(comment.isEmpty){setState(()=>_error='A rejection reason is required.');return;}
    }
    if(!mounted)return;
    setState((){_busy=true;_error=null;_message=null;});
    try{await NeonApi.instance.request('/api/leave/requests/${r['id']}/${action=='finalize'?'finalize-attendance':'decision'}',body:{'status':action,'expectedVersion':r['version'],'comment':comment});
      await _load();if(mounted)setState(()=>_message=action=='finalize'?'Attendance effects refreshed.':'Leave $action.');}
    catch(e){if(mounted)setState(()=>_error=e.toString());}
    finally{if(mounted)setState(()=>_busy=false);}
  }
  String effectLabel(String state)=>const {'pending_manager':'Awaiting Principal/Administrator','waiting_periods':'Waiting for confirmed periods','waiting_calendar':'Working calendar not configured','deferred_date':'Waiting for leave date','applied':'Attendance applied','non_working_day':'Non-working day','not_applicable':'No student attendance effect'}[state]??state;
  @override
  Widget build(BuildContext context){
    final parent=context.watch<AuthController>().currentUser?.role==UserRole.parent;
    return Scaffold(appBar:AppBar(title:const Text('Leave Requests')),body:RefreshIndicator(onRefresh:_load,child:ListView(padding:const EdgeInsets.all(16),children:[
      if(_busy)const LinearProgressIndicator(),
      if(_error!=null)...[Text(_error!,style:const TextStyle(color:Colors.red)),TextButton(onPressed:_busy?null:_load,child:const Text('Retry'))],
      if(_message!=null)Text(_message!),
      DropdownButtonFormField<String>(key:ValueKey('student-$_student'),initialValue:_student.isEmpty?null:_student,decoration:const InputDecoration(labelText:'Student'),
        items:[if(!parent)const DropdownMenuItem(value:'',child:Text('My staff leave')),...rows('students').map((s)=>DropdownMenuItem(value:s['id'] as String,child:Text(s['name'] as String)))],
        onChanged:_busy?null:(v)=>setState(()=>_student=v??'')),
      if(_student.isEmpty&&!parent)DropdownButtonFormField<String>(key:ValueKey('year-$_year'),initialValue:_year.isEmpty?null:_year,decoration:const InputDecoration(labelText:'Academic year'),
        items:rows('years').map((y)=>DropdownMenuItem(value:y['id'] as String,child:Text(y['name'] as String))).toList(),onChanged:_busy?null:(v)=>setState(()=>_year=v??'')),
      for(final start in [true,false])TextButton.icon(icon:const Icon(Icons.calendar_today),label:Text('${start?'From':'To'}: ${date(start?_from:_to)}'),onPressed:_busy?null:()async{
        final value=await showDatePicker(context:context,initialDate:start?_from:_to,firstDate:DateTime(2020),lastDate:DateTime(2100));
        if(value!=null&&mounted)setState((){if(start){_from=value;if(_to.isBefore(value))_to=value;}else{_to=value;}});
      }),
      TextField(controller:_reason,enabled:!_busy,decoration:const InputDecoration(labelText:'Reason'),maxLength:2000),
      FilledButton(onPressed:_busy?null:()=>_submit(parent),child:const Text('Submit leave request')),
      const SizedBox(height:24),
      ...rows('requests').map((r){
        final effects=((r['effects'] as List?)??[]).cast<Map<String,dynamic>>();
        return Padding(padding:const EdgeInsets.symmetric(vertical:12),child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[
          Text(r['studentName'] as String? ?? r['requesterName'] as String,style:Theme.of(context).textTheme.titleMedium),
          Text("${r['fromDate']} to ${r['toDate']} | ${r['status']}"),Text(r['reason'] as String),
          if((r['comment'] as String? ?? '').trim().isNotEmpty)Text("School response: ${r['comment']}"),
          if(r['canDecide']==true&&r['status']=='pending')Row(children:[
            TextButton(onPressed:_busy?null:()=>_decide(r,'approved'),child:const Text('Approve')),
            TextButton(onPressed:_busy?null:()=>_decide(r,'rejected'),child:const Text('Reject')),
          ]),
          ...effects.map((e)=>Text("${e['date']}: ${effectLabel(e['state'] as String)}")),
          ...effects.expand((e)=>((e['details'] as List?)??[]).map((d)=>Text("${d['periodNumber']==null?'Daily':'Period ${d['periodNumber']}'}: ${effectLabel(d['state'] as String)}"))),
          if(_data?['canFinalize']==true&&r['status']=='approved'&&effects.any((e)=>!['applied','non_working_day','not_applicable'].contains(e['state'])))
            TextButton(onPressed:_busy?null:()=>_decide(r,'finalize'),child:const Text('Finalize attendance')),
          const Divider(),
        ]));
      }),
      if(_data!=null&&rows('requests').isEmpty)const Text('No leave requests.'),
    ])));
  }
}
