import 'package:cross_file/cross_file.dart';
import 'package:file_picker/file_picker.dart';
import 'package:flutter/foundation.dart';

Future<void> saveDownloadedFile(String filename,Uint8List bytes,{String mimeType='application/octet-stream'})async {
 if(kIsWeb){
  await XFile.fromData(bytes,name:filename,mimeType:mimeType).saveTo(filename);
 }else{
  await FilePicker.platform.saveFile(fileName:filename,bytes:bytes);
 }
}
