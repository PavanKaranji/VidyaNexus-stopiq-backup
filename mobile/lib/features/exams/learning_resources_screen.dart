import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:file_picker/file_picker.dart';
import '../../services/neon_api.dart';
import '../../services/file_download.dart';
import '../../widgets/text_fields_dialog.dart';

class LearningResourcesScreen extends StatefulWidget{
 const LearningResourcesScreen({super.key,this.studentId});
 final String? studentId;
 @override
 State<LearningResourcesScreen> createState()=>_LearningResourcesScreenState();
}
class _LearningResourcesScreenState extends State<LearningResourcesScreen>{
 List<dynamic> _classes=[];Map<String,dynamic>? _data;String _classId='';String? _error;bool _busy=false;
 @override
 void initState(){super.initState();_load();}
 Future<void> _load()async{setState((){_busy=true;_error=null;});try{
  if(widget.studentId==null&&_classes.isEmpty){final w=await NeonApi.instance.request('/api/mobile/workspace');_classes=w['classes'] as List;_classId=_classes.firstOrNull?['id'] as String? ?? '';}
  final d=widget.studentId!=null?await NeonApi.instance.request('/api/mobile/students/${widget.studentId}/resources'):_classId.isEmpty?{'resources':[],'subjects':[]}:await NeonApi.instance.request('/api/learning-resources?classId=$_classId');if(mounted)setState(()=>_data=d);
 }catch(e){if(mounted)setState(()=>_error=e.toString());}finally{if(mounted)setState(()=>_busy=false);}}
 Future<void> _create()async{
  final subjects=(_data?['subjects'] as List?)??[];if(subjects.isEmpty){setState(()=>_error='Configure a subject before publishing learning resources.');return;}
  final subject=await showDialog<String>(context:context,builder:(c)=>SimpleDialog(title:const Text('Subject'),children:[for(final s in subjects)SimpleDialogOption(onPressed:()=>Navigator.pop(c,s['id']),child:Text(s['name'] as String))]));if(subject==null||!mounted)return;
  final fields=await showDialog<Map<String,String>>(context:context,builder:(_)=>const TextFieldsDialog(title:'Learning resource',labels:{'title':'Title','description':'Description','dueDate':'Due date (YYYY-MM-DD, optional)'},action:'Continue'));if(fields==null||!mounted)return;
  final attach=await showDialog<bool>(context:context,builder:(c)=>AlertDialog(title:const Text('Attachment'),actions:[TextButton(onPressed:()=>Navigator.pop(c,false),child:const Text('Publish without file')),FilledButton(onPressed:()=>Navigator.pop(c,true),child:const Text('Select file'))]));if(attach==null||!mounted)return;
  setState((){_busy=true;_error=null;});try{Map<String,dynamic>? file;if(attach){final picked=await FilePicker.platform.pickFiles(type:FileType.custom,allowedExtensions:['pdf','png','jpg','jpeg'],withData:true);if(picked==null)return;final f=picked.files.single;if(f.bytes==null||f.size>8*1024*1024)throw Exception('Choose a file no larger than 8 MB.');file={'filename':f.name,'base64':base64Encode(f.bytes!)};}
   await NeonApi.instance.request('/api/learning-resources',body:{...fields,'classId':_classId,'classSubjectId':subject,if(file!=null)'file':file});if(mounted)await _load();
  }catch(e){if(mounted)setState(()=>_error=e.toString());}finally{if(mounted)setState(()=>_busy=false);}
 }
 Future<void> _download(Map item)async{try{final bytes=await NeonApi.instance.download('/api/learning-resources/${item['id']}/file');await saveDownloadedFile(item['filename'] as String,bytes);}catch(e){if(mounted)setState(()=>_error=e.toString());}}
 @override
 Widget build(BuildContext context)=>Scaffold(appBar:AppBar(title:const Text('Materials & assignments'),actions:[if(widget.studentId==null)IconButton(tooltip:'Publish resource',icon:const Icon(Icons.add),onPressed:_busy||_classId.isEmpty?null:_create)]),body:RefreshIndicator(onRefresh:_load,child:ListView(padding:const EdgeInsets.all(16),children:[
  if(_busy)const LinearProgressIndicator(),if(_error!=null)...[Text(_error!,style:TextStyle(color:Theme.of(context).colorScheme.error)),TextButton(onPressed:_busy?null:_load,child:const Text('Retry'))],
  if(widget.studentId==null)DropdownButtonFormField<String>(key:ValueKey(_classId),initialValue:_classId.isEmpty?null:_classId,isExpanded:true,decoration:const InputDecoration(labelText:'Class'),items:_classes.map((c)=>DropdownMenuItem(value:c['id'] as String,child:Text('${c['grade']}-${c['section']}'))).toList(),onChanged:_busy?null:(v){setState(()=>_classId=v!);_load();}),
  if(_data!=null&&(_data!['resources'] as List).isEmpty)const Text('No learning resources.'),
  for(final r in (_data?['resources'] as List?)??[])ListTile(contentPadding:EdgeInsets.zero,title:Text('${r['title']} - ${r['subject']}'),subtitle:Text('${r['description']}\n${r['dueDate']==null?'Reference material':'Due: ${r['dueDate']}'}'),trailing:r['filename']==null?null:IconButton(tooltip:'Download attachment',icon:const Icon(Icons.download),onPressed:()=>_download(r))),
 ])));
}
