import 'dart:async';
import 'dart:convert';
import 'package:http_parser/http_parser.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:http/http.dart' as http;

class NeonApiException implements Exception {
  NeonApiException(this.message, this.status);
  final String message;
  final int status;
  @override
  String toString() => message;
}

class NeonApi {
  static final instance = NeonApi();
  static const _environment = String.fromEnvironment('APP_ENV', defaultValue: 'development');
  static const _devUrl = String.fromEnvironment('DEV_API_BASE_URL', defaultValue: 'http://127.0.0.1:4000');
  static const _prodUrl = String.fromEnvironment('PROD_API_BASE_URL');
  final _storage = const FlutterSecureStorage();
  String? accessToken;
  Future<Map<String, dynamic>>? _refreshing;
  String get baseUrl {
    if (!['development', 'production'].contains(_environment) || (kReleaseMode && _environment != 'production')) {
      throw NeonApiException('Select production explicitly for a release build.', 0);
    }
    final url = _environment == 'production' ? _prodUrl : _devUrl;
    if (url.isEmpty || (kReleaseMode && !url.startsWith('https://'))) {
      throw NeonApiException('A secure API base URL must be configured for this build.', 0);
    }
    return url;
  }
  Future<Map<String, dynamic>> request(String path, {Map<String, dynamic>? body, bool authenticated = true, bool retry = true}) async {
    final headers = {'Content-Type': 'application/json', 'X-Vidya-Client': 'mobile', if (authenticated && accessToken != null) 'Authorization': 'Bearer $accessToken'};
    final uri = Uri.parse('$baseUrl$path');
    final response = await (body == null ? http.get(uri, headers: headers) : http.post(uri, headers: headers, body: jsonEncode(body))).timeout(const Duration(seconds: 25));
    if (response.statusCode == 401 && authenticated && retry) {
      await refresh();
      return request(path, body: body, retry: false);
    }
    final data = jsonDecode(response.body) as Map<String, dynamic>;
    if (response.statusCode >= 400) throw NeonApiException(data['error']?['message'] as String? ?? 'Request failed (${response.statusCode}).', response.statusCode);
    return data;
  }
  Future<Map<String, dynamic>> login(String email, String password) async {
    final data = await request('/auth/login', body: {'email': email.trim(), 'password': password}, authenticated: false);
    await _storePair(data);
    return data;
  }
  Future<void> _storePair(Map<String, dynamic> data) async {
    await _storage.write(key: 'neon.$_environment.refreshToken', value: data['refreshToken'] as String);
    accessToken = data['accessToken'] as String;
  }
  Future<Map<String, dynamic>> refresh() {
    return _refreshing ??= _rotate().whenComplete(() => _refreshing = null);
  }
  Future<Map<String, dynamic>> _rotate() async {
    final token = await _storage.read(key: 'neon.$_environment.refreshToken');
    if (token == null) throw NeonApiException('Please sign in.', 401);
    try {
      final data = await request('/auth/refresh', body: {'refreshToken': token}, authenticated: false);
      await _storePair(data);
      return data;
    } catch (_) {
      // A timed-out rotation may already have succeeded. Never replay the old token.
      accessToken = null;
      await _storage.delete(key: 'neon.$_environment.refreshToken');
      rethrow;
    }
  }
  Future<void> logout() async {
    final token = await _storage.read(key: 'neon.$_environment.refreshToken');
    try {
      if (token != null) await request('/auth/logout', body: {'refreshToken': token}, authenticated: false);
    } finally {
      accessToken = null;
      await _storage.delete(key: 'neon.$_environment.refreshToken');
    }
  }
  Future<Uint8List> download(String path,{bool retry=true})async{
    final response=await http.get(Uri.parse('$baseUrl$path'),headers:{'Authorization':'Bearer $accessToken','X-Vidya-Client':'mobile'}).timeout(const Duration(seconds:25));
    if(response.statusCode==401&&retry){await refresh();return download(path,retry:false);}
    if(response.statusCode>=400)throw NeonApiException('Download failed (${response.statusCode}).',response.statusCode);
    return response.bodyBytes;
  }
  Future<Map<String,dynamic>> submitProof(Map<String,String> fields,Uint8List bytes,String filename)async{
    final request=http.MultipartRequest('POST',Uri.parse('$baseUrl/fees/payment-submissions'));
    request.headers.addAll({'Authorization':'Bearer $accessToken','X-Vidya-Client':'mobile'});request.fields.addAll(fields);
    final extension=filename.split('.').last.toLowerCase();
    request.files.add(http.MultipartFile.fromBytes('screenshot',bytes,filename:filename,contentType:MediaType('image',extension=='png'?'png':extension=='webp'?'webp':'jpeg')));
    final response=await http.Response.fromStream(await request.send().timeout(const Duration(seconds:30)));
    final data=jsonDecode(response.body) as Map<String,dynamic>;
    if(response.statusCode>=400)throw NeonApiException(data['error']?['message'] as String? ?? 'Submission failed.',response.statusCode);
    return data;
  }
}
