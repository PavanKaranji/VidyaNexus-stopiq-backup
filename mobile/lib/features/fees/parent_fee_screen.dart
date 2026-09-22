import 'dart:typed_data';
import 'package:flutter/material.dart';
import 'package:file_picker/file_picker.dart';
import '../../services/neon_api.dart';
import '../../services/fee_receipt_pdf_service.dart';

class ParentFeeScreen extends StatefulWidget{
 const ParentFeeScreen({super.key,required this.studentId});
 final String studentId;
 @override
 State<ParentFeeScreen> createState()=>_ParentFeeScreenState();
}
class _ParentFeeScreenState extends State<ParentFeeScreen>{
 Map<String,dynamic>? _data;List<dynamic> _proofs=[];bool _busy=false;String? _error;int _sequence=0;
 @override
 void initState(){super.initState();_load();}
 Future<void> _load()async{final n=++_sequence;setState((){_busy=true;_error=null;_data=null;_proofs=[];});try{final d=await NeonApi.instance.request('/api/parent/fees/workspace'),p=await NeonApi.instance.request('/fees/payment-submissions?studentId=${widget.studentId}');if(mounted&&n==_sequence)setState((){_data=d;_proofs=(p['feePaymentSubmissions'] as List).where((e)=>e['studentId']==widget.studentId).toList();});}catch(e){if(mounted&&n==_sequence)setState(()=>_error=e.toString());}finally{if(mounted&&n==_sequence)setState(()=>_busy=false);}}
 Future<void> _submit(Map<String,dynamic> due)async{
  final proof=await showDialog<_ProofUpload>(context:context,builder:(_)=>_ProofDialog(due:due));
  if(proof==null||!mounted)return;
  final nonAcademic=due['feeCategory']=='NON_ACADEMIC';
  final fields={'studentId':widget.studentId,'academicYearId':due['academicYearId'].toString(),'feeCategory':nonAcademic?'NON_ACADEMIC':'ACADEMIC',if(nonAcademic)'nonAcademicFeeAssignmentId':due['id'].toString() else 'academicFeeEntryId':due['id'].toString(),'amountClaimed':proof.amount,'upiTransactionId':proof.utr};
  setState(()=>_busy=true);try{await NeonApi.instance.submitProof(fields,proof.bytes,proof.filename);if(mounted)await _load();}catch(e){if(mounted)setState(()=>_error=e.toString());}finally{if(mounted)setState(()=>_busy=false);}
 }
 Future<void> _image(String id)async{try{final bytes=await NeonApi.instance.download('/fees/payment-submissions/$id/screenshot');if(!mounted)return;await showDialog<void>(context:context,builder:(c)=>Dialog(child:InteractiveViewer(child:Image.memory(bytes,errorBuilder:(_,error,stack)=>const Text('Screenshot could not be displayed.')))));}catch(e){if(mounted)setState(()=>_error=e.toString());}}
 @override
 Widget build(BuildContext context){final balances=((_data?['feeLedgerBalances'] as List?)??[]).where((e)=>e['studentId']==widget.studentId),dues=((_data?['academicFeeEntries'] as List?)??[]).where((e)=>e['studentId']==widget.studentId);return RefreshIndicator(onRefresh:_load,child:ListView(padding:const EdgeInsets.all(16),children:[
  if(_busy)const LinearProgressIndicator(),if(_error!=null)...[Text(_error!,style:TextStyle(color:Theme.of(context).colorScheme.error)),TextButton(onPressed:_load,child:const Text('Retry'))],
  ...balances.map((b)=>ListTile(title:Text('${b['feeCategory']}'),subtitle:Text('Outstanding: ${b['balanceAmount']} | Paid: ${b['paidAmount']}'))),
  ...dues.map((e)=>ListTile(title:Text('${e['name']}'),subtitle:Text('Outstanding: ${e['ledgerBalance']} | Due: ${e['dueDate']}'),trailing:(e['ledgerBalance'] as num? ?? 0)>0?IconButton(tooltip:'Submit payment proof',onPressed:_busy?null:()=>_submit(Map<String,dynamic>.from(e)),icon:const Icon(Icons.upload_file)):null)),
  ...((_data?['nonAcademicFeeDues'] as List?)??[]).where((e)=>e['studentId']==widget.studentId).map((e)=>ListTile(title:Text('${e['name']}'),subtitle:Text('Non-academic | Outstanding: ${e['ledgerBalance']} | Due: ${e['dueDate']}'),trailing:(e['ledgerBalance'] as num? ?? 0)>0?IconButton(tooltip:'Submit payment proof',onPressed:_busy?null:()=>_submit({...Map<String,dynamic>.from(e),'feeCategory':'NON_ACADEMIC'}),icon:const Icon(Icons.upload_file)):null)),
  const Divider(),Text('Payment submissions',style:Theme.of(context).textTheme.titleMedium),
  for(final receipt in ((_data?['feeReceipts'] as List?)??[]).where((r)=>r['studentId']==widget.studentId))ListTile(title:Text('${receipt['receiptNumber']}'),subtitle:Text('Paid: ${receipt['paidAmount']}'),trailing:IconButton(tooltip:'Download receipt',icon:const Icon(Icons.download),onPressed:()async{try{await FeeReceiptPdfService.saveReceipt(Map<String,dynamic>.from(receipt));}catch(e){if(mounted)setState(()=>_error=e.toString());}})),
  ..._proofs.map((p)=>ListTile(title:Text('${p['amountClaimed']} - ${p['status']}'),subtitle:Text('${p['upiTransactionId']}\n${p['rejectionReason']??''}'),trailing:IconButton(tooltip:'View screenshot',onPressed:()=>_image(p['id'] as String),icon:const Icon(Icons.image_outlined)))),
  if(_data!=null&&balances.isEmpty&&dues.isEmpty)const Text('No fee records for this child.'),
 ]));}
}

class _ProofUpload {
 final String amount,utr,filename;
 final Uint8List bytes;
 const _ProofUpload(this.amount,this.utr,this.filename,this.bytes);
}
class _ProofDialog extends StatefulWidget {
 final Map<String,dynamic> due;
 const _ProofDialog({required this.due});
 @override
 State<_ProofDialog> createState()=>_ProofDialogState();
}
class _ProofDialogState extends State<_ProofDialog> {
 final _utr=TextEditingController();
 late final _amount=TextEditingController(text:'${widget.due['ledgerBalance']??widget.due['amount']}');
 Uint8List? _bytes;String _filename='';String? _error;bool _picking=false;
 @override
 void dispose(){_utr.dispose();_amount.dispose();super.dispose();}
 Future<void> _pick()async {
  setState(()=>_picking=true);
  try {
   final picked=await FilePicker.platform.pickFiles(type:FileType.custom,allowedExtensions:['png','jpg','jpeg','webp'],withData:true);
   if(!mounted||picked==null)return;
   final file=picked.files.single;
   if(file.size>10*1024*1024)throw Exception('Maximum screenshot size is 10 MB.');
   if(file.bytes==null||file.bytes!.isEmpty)throw Exception('Screenshot could not be read.');
   setState((){_bytes=file.bytes;_filename=file.name;_error=null;});
  }catch(e){if(mounted)setState(()=>_error=e.toString());}
  finally{if(mounted)setState(()=>_picking=false);}
 }
 void _submit(){
  final amount=num.tryParse(_amount.text.trim());
  if(amount==null||!amount.isFinite||amount<=0||_utr.text.trim().isEmpty||_bytes==null){setState(()=>_error='Enter a positive amount, UTR and screenshot.');return;}
  Navigator.pop(context,_ProofUpload(_amount.text.trim(),_utr.text.trim(),_filename,_bytes!));
 }
 @override
 Widget build(BuildContext context)=>AlertDialog(title:const Text('Submit payment proof'),content:SingleChildScrollView(child:Column(mainAxisSize:MainAxisSize.min,children:[
  Text('${widget.due['name']}'),TextField(controller:_amount,keyboardType:const TextInputType.numberWithOptions(decimal:true),decoration:const InputDecoration(labelText:'Amount paid')),
  TextField(controller:_utr,decoration:const InputDecoration(labelText:'UPI transaction ID / UTR')),
  TextButton.icon(icon:const Icon(Icons.upload_file),label:Text(_filename.isEmpty?'Screenshot':_filename),onPressed:_picking?null:_pick),
  if(_error!=null)Text(_error!,style:TextStyle(color:Theme.of(context).colorScheme.error)),
 ])),actions:[TextButton(onPressed:()=>Navigator.pop(context),child:const Text('Cancel')),FilledButton(onPressed:_bytes==null||_picking?null:_submit,child:const Text('Submit'))]);
}
