import '../config/api_config.dart';
import 'api_client.dart';

/// Invoice API Service - Handles fees/invoices from NestJS backend
class InvoiceApiService {
  final ApiClient _apiClient;

  InvoiceApiService({required ApiClient apiClient}) : _apiClient = apiClient;

  /// Fetch invoices for an academic year
  Future<List<Map<String, dynamic>>> fetchInvoices({
    required String academicYearId,
    String? type,
    String? status,
  }) async {
    final queryParams = <String, String>{
      'academicYearId': academicYearId,
      if (type != null) 'type': type,
      if (status != null) 'status': status,
    };

    final response = await _apiClient.get(
      ApiConfig.invoices,
      queryParams: queryParams,
    );

    if (response is List) {
      return (response as List).cast<Map<String, dynamic>>();
    }
    return [];
  }

  /// Fetch invoices for a specific student
  Future<List<Map<String, dynamic>>> fetchStudentInvoices({
    required String studentId,
    String? academicYearId,
  }) async {
    final response = await _apiClient.get(
      '${ApiConfig.invoices}/student/$studentId',
      queryParams: academicYearId != null ? {'academicYearId': academicYearId} : null,
    );

    if (response is List) {
      return (response as List).cast<Map<String, dynamic>>();
    }
    return [];
  }

  /// Fetch a single invoice by ID
  Future<Map<String, dynamic>> fetchInvoice(String invoiceId) async {
    return await _apiClient.get('${ApiConfig.invoices}/$invoiceId');
  }

  /// Get financial summary for an academic year
  Future<Map<String, dynamic>> getFinancialSummary({
    required String academicYearId,
  }) async {
    return await _apiClient.get(
      '${ApiConfig.invoices}/summary',
      queryParams: {'academicYearId': academicYearId},
    );
  }

  /// Record a payment for an invoice
  Future<Map<String, dynamic>> recordPayment({
    required String invoiceId,
    required double amount,
    required String method, // 'CASH', 'UPI', 'CARD', 'BANK_TRANSFER'
    String? reference,
    String? notes,
  }) async {
    return await _apiClient.post(
      '${ApiConfig.invoices}/payment',
      body: {
        'invoiceId': invoiceId,
        'amount': amount,
        'method': method.toUpperCase(),
        if (reference != null) 'reference': reference,
        if (notes != null) 'notes': notes,
      },
    );
  }

  /// Create a new invoice
  Future<Map<String, dynamic>> createInvoice({
    required String academicYearId,
    required String type, // 'RECEIVABLE' or 'PAYABLE'
    required double amount,
    required String dueDate,
    String? description,
    String? studentId,
  }) async {
    return await _apiClient.post(
      ApiConfig.invoices,
      body: {
        'academicYearId': academicYearId,
        'type': type.toUpperCase(),
        'amount': amount,
        'dueDate': dueDate,
        if (description != null) 'description': description,
        if (studentId != null) 'studentId': studentId,
      },
    );
  }
}
