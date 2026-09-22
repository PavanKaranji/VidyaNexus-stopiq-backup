import 'package:flutter/material.dart';
import '../../services/neon_api.dart';

class ParentCalendarTab extends StatelessWidget {
  const ParentCalendarTab({super.key});
  @override
  Widget build(BuildContext context)=>const NeonCalendarTab();
}
class TeacherCalendarTab extends StatelessWidget {
  const TeacherCalendarTab({super.key});
  @override
  Widget build(BuildContext context)=>const NeonCalendarTab();
}
class NeonCalendarTab extends StatefulWidget {
  const NeonCalendarTab({super.key});
  @override
  State<NeonCalendarTab> createState()=>_NeonCalendarTabState();
}
class _NeonCalendarTabState extends State<NeonCalendarTab> {
  Map<String,dynamic>? _data;
  String _year='';
  String? _error;
  bool _busy=false;
  int _sequence=0;
  @override
  void initState(){super.initState();_load();}
  Future<void> _load() async {
    final seq=++_sequence;setState((){_busy=true;_error=null;});
    try{
      final result=await NeonApi.instance.request('/api/calendar/workspace${_year.isEmpty?'':'?academicYearId=$_year'}');
      if(mounted&&seq==_sequence)setState((){_data=result;_year=result['academicYearId'] as String? ?? '';});
    }catch(e){if(mounted&&seq==_sequence)setState((){_error=e.toString();_data=null;});}
    finally{if(mounted&&seq==_sequence)setState(()=>_busy=false);}
  }
  @override
  Widget build(BuildContext context){
    final years=(_data?['years'] as List?)??[];
    final entries=(_data?['entries'] as List?)??[];
    final dates=(_data?['dates'] as List?)??[];
    return RefreshIndicator(onRefresh:_load,child:ListView(physics:const AlwaysScrollableScrollPhysics(),padding:const EdgeInsets.all(16),children:[
      if(_busy)const LinearProgressIndicator(),
      if(_error!=null)...[Text(_error!,style:TextStyle(color:Theme.of(context).colorScheme.error)),TextButton(onPressed:_load,child:const Text('Retry'))],
      DropdownButtonFormField<String>(key:ValueKey('$_year:${years.length}'),initialValue:years.any((y)=>y['id']==_year)?_year:null,isExpanded:true,decoration:const InputDecoration(labelText:'Academic year'),
        items:years.map((y)=>DropdownMenuItem(value:y['id'] as String,child:Text(y['name'] as String))).toList(),onChanged:_busy?null:(v){setState(()=>_year=v??'');_load();}),
      if(!_busy&&_data!=null&&dates.isEmpty)const Padding(padding:EdgeInsets.symmetric(vertical:24),child:Text('No published calendar entries.')),
      ...dates.map((d){
        final e=entries.firstWhere((e)=>e['id']==d['entryId']);
        final type={'holiday':'Holiday','half_day':'Half-day','activity':'Activity','exam':'Exam','ptm':'PTM'}[e['type']]??e['type'];
        return Padding(padding:const EdgeInsets.symmetric(vertical:12),child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[
          Text(e['title'] as String,style:Theme.of(context).textTheme.titleMedium),
          Text('${d['date']} · $type'),
          if(d['weight']!=null)Text('${d['weight']} working day'),
          if((e['description'] as String).isNotEmpty)Text(e['description'] as String),
          const Divider(),
        ]));
      }),
    ]));
  }
}
