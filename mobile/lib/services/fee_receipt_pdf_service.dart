import 'dart:convert';
import 'dart:typed_data';

import 'package:intl/intl.dart';
import 'file_download.dart';


class FeeReceiptPdfService {
  static final _dateFormat = DateFormat('dd MMM yyyy');

  static Future<void> saveReceipt(Map<String,dynamic> receipt) async {
    await saveDownloadedFile('${receipt['receiptNumber']}.pdf',_buildPdf(receipt),mimeType:'application/pdf');
  }

  static Uint8List _buildPdf(Map<String,dynamic> receipt) {
    final student = receipt['student'] as Map;
    final schoolClass = student['schoolClass'] as Map;
    final rows = <List<String>>[
      ['Receipt No.', receipt['receiptNumber']],
      ['Student', '${student['name']} (${student['admissionNumber'] ?? 'No admission no.'})'],
      ['Class', 'Grade ${schoolClass['grade']}-${schoolClass['section']}'],
      ['Fee', '${receipt['feeTitle']} - ${receipt['feeCategory']}'],
      ['Payment Date', _dateFormat.format(DateTime.parse(receipt['feePayment']?['paymentDate']??receipt['issuedAt']))],
      ['Payment Mode', receipt['paymentMode']],
      ['Reference', receipt['paymentReference'] ?? receipt['feePayment']?['reference'] ?? 'Not provided'],
      ['Issued On', _dateFormat.format(DateTime.parse(receipt['issuedAt']))],
      ['Issued By', receipt['issuer']?['name']??'School office'],
    ];
    final moneyRows = <List<String>>[
      ['Subtotal', _money(receipt['subtotalAmount'])],
      ['Discount', _money(receipt['discountAmount'])],
      ['Paid', _money(receipt['paidAmount'])],
      ['Balance After Payment', _money(receipt['balanceAfterPayment'])],
    ];

    final content = <String>[
      _line('VidyaNexus School ERP', 52, 790, 18, 'F2'),
      _line('Official Fee Receipt', 52, 764, 14, 'F2'),
      _line('This computer-generated receipt is valid without signature.', 52, 744, 9),
      _line('Receipt Details', 52, 704, 12, 'F2'),
      for (var i = 0; i < rows.length; i++)
        _line('${rows[i][0]}: ${rows[i][1]}', 64, 682 - i * 20, 10),
      _line('Payment Summary', 52, 466, 12, 'F2'),
      for (var i = 0; i < moneyRows.length; i++)
        _line(
          '${moneyRows[i][0]}: ${moneyRows[i][1]}',
          64,
          444 - i * 22,
          11,
          i == 2 ? 'F2' : 'F1',
        ),
      _line('Status: ${receipt['status'].toString().toUpperCase()}', 64, 342, 11, 'F2'),
      _line('For finance queries, contact the school office with the receipt number.', 52, 96, 9),
    ].join('\n');

    final stream = '<< /Length ${content.length} >>\nstream\n$content\nendstream';
    final objects = <String>[
      '<< /Type /Catalog /Pages 2 0 R >>',
      '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
      stream,
    ];

    final buffer = StringBuffer('%PDF-1.4\n');
    final offsets = <int>[0];
    for (var i = 0; i < objects.length; i++) {
      offsets.add(buffer.length);
      buffer
        ..write('${i + 1} 0 obj\n')
        ..write(objects[i])
        ..write('\nendobj\n');
    }
    final xrefOffset = buffer.length;
    buffer
      ..write('xref\n0 ${objects.length + 1}\n')
      ..write('0000000000 65535 f \n');
    for (final offset in offsets.skip(1)) {
      buffer.write('${offset.toString().padLeft(10, '0')} 00000 n \n');
    }
    buffer.write(
      'trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n$xrefOffset\n%%EOF',
    );
    return Uint8List.fromList(ascii.encode(buffer.toString()));
  }

  static String _money(num amount) =>
      NumberFormat.currency(locale:'en_IN',symbol:'INR ',decimalDigits:2).format(amount);

  static String _line(String text, int x, int y, int size, [String font = 'F1']) {
    final clean = text
        .replaceAll('\\', r'\\')
        .replaceAll('(', r'\(')
        .replaceAll(')', r'\)')
        .replaceAll(RegExp(r'[^\x09\x0A\x0D\x20-\x7E]'), ' ');
    return 'BT /$font $size Tf $x $y Td ($clean) Tj ET';
  }
}
