import 'dart:convert';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'neon_api.dart';

class AttendanceQueue {
 AttendanceQueue(this.userId);
 final String userId;
 final _storage=const FlutterSecureStorage();
 String get _prefix=>'attendance:${NeonApi.instance.baseUrl}:$userId';
 Future<List<Map<String,dynamic>>> pending()async{final raw=await _storage.read(key:'$_prefix:queue');return raw==null?[]:(jsonDecode(raw) as List).map((e)=>Map<String,dynamic>.from(e)).toList();}
 Future<void> _write(List<Map<String,dynamic>> rows)=>_storage.write(key:'$_prefix:queue',value:jsonEncode(rows));
 Future<void> add(String path,Map<String,dynamic> body)async{final rows=await pending();if(rows.any((r)=>r['path']==path&&jsonEncode(r['body'])==jsonEncode(body)))return;rows.add({'id':DateTime.now().microsecondsSinceEpoch.toString(),'path':path,'body':body});await _write(rows);}
 Future<void> discard(String id)async{await _write((await pending()).where((r)=>r['id']!=id).toList());}
 Future<void> sync()async{for(final row in await pending()){await NeonApi.instance.request(row['path'] as String,body:Map<String,dynamic>.from(row['body']));await discard(row['id'] as String);}}
 Future<void> cache(String query,Map<String,dynamic> data)=>_storage.write(key:'$_prefix:workspace:$query',value:jsonEncode(data));
 Future<Map<String,dynamic>?> cached(String query)async{final raw=await _storage.read(key:'$_prefix:workspace:$query');return raw==null?null:Map<String,dynamic>.from(jsonDecode(raw));}
}
