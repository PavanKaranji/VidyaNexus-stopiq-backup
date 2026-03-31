import 'dart:convert';
import 'package:http/http.dart' as http;
import '../config/api_config.dart';
import 'auth_storage.dart';

/// HTTP API Client for communicating with the Vidya Nexus NestJS backend.
/// Handles JWT token injection and response parsing.
class ApiClient {
  final AuthStorage _authStorage;
  final http.Client _httpClient;

  ApiClient({
    required AuthStorage authStorage,
    http.Client? httpClient,
  })  : _authStorage = authStorage,
        _httpClient = httpClient ?? http.Client();

  /// GET request with optional query parameters
  Future<Map<String, dynamic>> get(
    String endpoint, {
    Map<String, String>? queryParams,
    bool requiresAuth = true,
  }) async {
    final uri = _buildUri(endpoint, queryParams);
    final headers = await _buildHeaders(requiresAuth);

    final response = await _httpClient
        .get(uri, headers: headers)
        .timeout(ApiConfig.timeout);

    return _handleResponse(response);
  }

  /// POST request with JSON body
  Future<Map<String, dynamic>> post(
    String endpoint, {
    Map<String, dynamic>? body,
    bool requiresAuth = true,
  }) async {
    final uri = _buildUri(endpoint, null);
    final headers = await _buildHeaders(requiresAuth);

    final response = await _httpClient
        .post(
          uri,
          headers: headers,
          body: body != null ? jsonEncode(body) : null,
        )
        .timeout(ApiConfig.timeout);

    return _handleResponse(response);
  }

  /// PATCH request with JSON body
  Future<Map<String, dynamic>> patch(
    String endpoint, {
    Map<String, dynamic>? body,
    bool requiresAuth = true,
  }) async {
    final uri = _buildUri(endpoint, null);
    final headers = await _buildHeaders(requiresAuth);

    final response = await _httpClient
        .patch(
          uri,
          headers: headers,
          body: body != null ? jsonEncode(body) : null,
        )
        .timeout(ApiConfig.timeout);

    return _handleResponse(response);
  }

  /// DELETE request
  Future<Map<String, dynamic>> delete(
    String endpoint, {
    bool requiresAuth = true,
  }) async {
    final uri = _buildUri(endpoint, null);
    final headers = await _buildHeaders(requiresAuth);

    final response = await _httpClient
        .delete(uri, headers: headers)
        .timeout(ApiConfig.timeout);

    return _handleResponse(response);
  }

  Uri _buildUri(String endpoint, Map<String, String>? queryParams) {
    final baseUri = Uri.parse(ApiConfig.baseUrl);
    return Uri(
      scheme: baseUri.scheme,
      host: baseUri.host,
      port: baseUri.port,
      path: '${baseUri.path}$endpoint',
      queryParameters: queryParams,
    );
  }

  Future<Map<String, String>> _buildHeaders(bool requiresAuth) async {
    final headers = <String, String>{
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    if (requiresAuth) {
      final token = await _authStorage.readToken();
      if (token != null && token.isNotEmpty) {
        headers['Authorization'] = 'Bearer $token';
      }
    }

    return headers;
  }

  Map<String, dynamic> _handleResponse(http.Response response) {
    final body = response.body.isNotEmpty
        ? jsonDecode(response.body) as Map<String, dynamic>
        : <String, dynamic>{};

    if (response.statusCode >= 200 && response.statusCode < 300) {
      return body;
    }

    final message = body['message'] ?? 'Unknown error occurred';
    throw ApiException(
      statusCode: response.statusCode,
      message: message is List ? message.join(', ') : message.toString(),
    );
  }

  void dispose() {
    _httpClient.close();
  }
}

/// Exception thrown when API request fails
class ApiException implements Exception {
  final int statusCode;
  final String message;

  ApiException({required this.statusCode, required this.message});

  @override
  String toString() => 'ApiException: [$statusCode] $message';

  bool get isUnauthorized => statusCode == 401;
  bool get isForbidden => statusCode == 403;
  bool get isNotFound => statusCode == 404;
  bool get isServerError => statusCode >= 500;
}
