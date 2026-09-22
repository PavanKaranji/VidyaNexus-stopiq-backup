import 'package:flutter/material.dart';

class TextFieldsDialog extends StatefulWidget {
 const TextFieldsDialog({super.key,required this.title,required this.labels,required this.action,this.initial=const {}});
 final String title,action;
 final Map<String,String> labels,initial;
 @override
 State<TextFieldsDialog> createState()=>_TextFieldsDialogState();
}
class _TextFieldsDialogState extends State<TextFieldsDialog>{
 late final Map<String,TextEditingController> fields;
 @override
 void initState(){super.initState();fields={for(final key in widget.labels.keys)key:TextEditingController(text:widget.initial[key]??'')};}
 @override
 void dispose(){for(final field in fields.values){field.dispose();}super.dispose();}
 @override
 Widget build(BuildContext context)=>AlertDialog(title:Text(widget.title),content:SingleChildScrollView(child:Column(mainAxisSize:MainAxisSize.min,children:[for(final f in fields.entries)TextField(controller:f.value,decoration:InputDecoration(labelText:widget.labels[f.key]))])),actions:[TextButton(onPressed:()=>Navigator.pop(context),child:const Text('Cancel')),FilledButton(onPressed:()=>Navigator.pop(context,{for(final f in fields.entries)f.key:f.value.text.trim()}),child:Text(widget.action))]);
}
