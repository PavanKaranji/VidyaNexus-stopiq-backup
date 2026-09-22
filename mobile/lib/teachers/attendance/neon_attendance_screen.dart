import 'package:flutter/material.dart';
import 'dart:async';
import 'package:http/http.dart' as http;
import 'package:provider/provider.dart';
import '../../../services/neon_api.dart';
import '../../../services/attendance_queue.dart';
import '../../../providers/auth_controller.dart';
import '../../../widgets/text_fields_dialog.dart';

class NeonAttendanceScreen extends StatefulWidget {
  const NeonAttendanceScreen({super.key});
  @override
  State<NeonAttendanceScreen> createState() => _NeonAttendanceScreenState();
}
class _NeonAttendanceScreenState extends State<NeonAttendanceScreen> {
  Map<String, dynamic>? _workspace;
  String _year = '', _classId = '', _period = '';
  DateTime _date = DateTime.now();
  bool _busy = false;
  String? _error, _message;
  final Map<String, String> _statuses = {};
  List<Map<String,dynamic>> _pending=[];
  AttendanceQueue get queue=>AttendanceQueue(context.read<AuthController>().currentUser!.id);
  bool networkError(Object e)=>e is TimeoutException||e is http.ClientException;
  List<Map<String, dynamic>> rows(String key) => ((_workspace?[key] as List?) ?? []).cast<Map<String, dynamic>>();
  String get date => '${_date.year}-${_date.month.toString().padLeft(2, '0')}-${_date.day.toString().padLeft(2, '0')}';
  @override
  void initState() {super.initState(); _load();}
  Future<void> _load() async {
    setState(() {_busy = true; _error = null;});
    final query = Uri(queryParameters: {if (_year.isNotEmpty) 'academicYearId': _year, if (_classId.isNotEmpty) 'classId': _classId, 'date': date, if (_period.isNotEmpty) 'periodNumber': _period}).query;
    try {
      final data = await NeonApi.instance.request('/api/attendance/workspace?$query');
      await queue.cache(query,data);_pending=await queue.pending();
      if (!mounted) return;
      setState(() {
        _workspace = data; _year = data['academicYearId'] as String? ?? '';
        _statuses.clear();
        for (final record in rows('records')) {_statuses[record['studentId'] as String] = record['status'] as String;}
      });
    } catch (e) {final cached=networkError(e)?await queue.cached(query):null;_pending=await queue.pending();if (mounted) setState(() {_workspace = cached;_statuses.clear();for(final record in rows('records')){_statuses[record['studentId'] as String]=record['status'] as String;}_error = cached==null?e.toString():'Offline: showing cached attendance. Changes will be queued for server validation.';});}
    finally {if (mounted) setState(() => _busy = false);}
  }
  Future<String?> _reason() async {
    final values=await showDialog<Map<String,String>>(context:context,builder:(_)=>const TextFieldsDialog(title:'Correction reason',labels:{'reason':'Reason'},action:'Confirm correction'));
    return values?['reason'];
  }

  Future<void> _save(Map<String, dynamic> student, Map<String, dynamic>? record) async {
    final reason = record == null ? null : await _reason();
    if (record != null && reason == null) return;
    setState(() {_busy = true; _error = null; _message = null;});
    final path=record == null ? '/api/attendance/records' : '/api/attendance/records/${record['id']}/correct';
    final body=<String,dynamic>{
        'classId': _classId, 'studentId': student['id'], 'date': date, 'mode': _workspace?['mode'],
        'periodNumber': int.tryParse(_period), 'status': _statuses[student['id']], 'reason': reason, 'expectedVersion': record?['version'],
      };
    try {
      await NeonApi.instance.request(path,body:body);
      await _load();
      if (mounted) setState(() => _message = '${student['name']}: attendance saved.');
    } catch (e) {if(networkError(e)){await queue.add(path,body);_pending=await queue.pending();if(mounted)setState(()=>_message='Queued on this device. Not yet saved to the school server.');}else if (mounted) {setState(() => _error = e.toString());}}
    finally {if (mounted) setState(() => _busy = false);}
  }
  Future<void> _sync() async {
    setState(() {_busy=true; _message=null; _error=null;});
    try {
      await queue.sync();
      if(mounted) await _load();
      if(mounted) setState(()=>_message='Queued attendance changes saved to the school server.');
    } catch(e) {
      if(mounted) setState(()=>_error='Sync stopped: $e. Reload and review any conflicting change before discarding it.');
    } finally {if(mounted) setState(()=>_busy=false);}
  }
  @override
  Widget build(BuildContext context) {
    final configured = _workspace?['calendar']?['configured'] == true;
    return ListView(padding: const EdgeInsets.all(16), children: [
      if (_busy) const LinearProgressIndicator(),
      if (_error != null) ...[Text(_error!, style: const TextStyle(color: Colors.red)), TextButton(onPressed: _busy ? null : _load, child: const Text('Retry'))],
      if (_message != null) Text(_message!),
      if(_pending.isNotEmpty)...[Text('${_pending.length} queued changes'),TextButton(onPressed:_busy?null:_sync,child:const Text('Sync queued changes')),for(final item in _pending)ListTile(title:Text('${item['body']['date']} - ${item['body']['status']}'),trailing:IconButton(tooltip:'Discard queued change',icon:const Icon(Icons.delete_outline),onPressed:_busy?null:()async{await queue.discard(item['id'] as String);_pending=await queue.pending();if(mounted)setState((){});})),],
      DropdownButtonFormField<String>(key: ValueKey('year-$_year'), initialValue: _year.isEmpty || !rows('years').any((r) => r['id'] == _year) ? null : _year, decoration: const InputDecoration(labelText: 'Academic year'),
        items: rows('years').map((y) => DropdownMenuItem(value: y['id'] as String, child: Text(y['name'] as String))).toList(), onChanged: _busy ? null : (value) {_year = value!; _classId = ''; _period = ''; _load();}),
      DropdownButtonFormField<String>(key: ValueKey('class-$_year-$_classId'), initialValue: _classId.isEmpty || !rows('classes').any((r) => r['id'] == _classId) ? null : _classId, decoration: const InputDecoration(labelText: 'Class'),
        items: rows('classes').map((c) => DropdownMenuItem(value: c['id'] as String, child: Text('${c['grade']}-${c['section']}'))).toList(), onChanged: _busy ? null : (value) {_classId = value!; _period = ''; _load();}),
      TextButton.icon(icon: const Icon(Icons.calendar_today), label: Text(date), onPressed: _busy ? null : () async {
        final value = await showDatePicker(context: context, initialDate: _date, firstDate: DateTime(2020), lastDate: DateTime.now());
        if (value != null) {_date = value; _period = ''; _load();}
      }),
      if (_workspace?['mode'] == 'per_period') DropdownButtonFormField<String>(key: ValueKey('period-$_classId-$_period-$date'), initialValue: _period.isEmpty || !rows('periods').any((p) => '${p['periodNumber']}' == _period) ? null : _period, decoration: const InputDecoration(labelText: 'Period'),
        items: rows('periods').map((p) => DropdownMenuItem(value: '${p['periodNumber']}', child: Text('${p['periodNumber']}: ${p['subject']}'))).toList(), onChanged: _busy ? null : (value) {_period = value!; _load();}),
      if (_workspace != null && !configured) const Padding(padding: EdgeInsets.symmetric(vertical: 16), child: Text('Attendance unavailable: working calendar not configured.')),
      if (configured && _classId.isNotEmpty && _workspace?['mode'] == 'per_period')
        Padding(padding: const EdgeInsets.symmetric(vertical: 12), child: Text(
          _workspace?['periodSelection']?['configured'] != true
            ? 'Attendance unavailable: Principal has not confirmed periods for this date.'
            : rows('periods').isEmpty ? 'No confirmed periods assigned to you for this date.' : 'Confirmed periods for this date are available above.')),
      ...rows('students').map((student) {
        final matches = rows('records').where((r) => r['studentId'] == student['id']);
        final record = matches.isEmpty ? null : matches.first;
        return Padding(padding: const EdgeInsets.symmetric(vertical: 12), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(student['name'] as String, style: Theme.of(context).textTheme.titleMedium),
          Row(children: [Expanded(child: DropdownButton<String>(isExpanded: true, hint: const Text('Unmarked'), value: _statuses[student['id']],
            items: ['present','absent','leave'].map((s) => DropdownMenuItem(value: s, child: Text(s))).toList(),
            onChanged: _busy ? null : (s) => setState(() => _statuses[student['id'] as String] = s!))),
            TextButton(onPressed: _busy || !configured || _statuses[student['id']] == null ? null : () => _save(student, record), child: Text(record == null ? 'Mark' : 'Correct'))]),
          const Divider(),
        ]));
      }),
    ]);
  }
}
