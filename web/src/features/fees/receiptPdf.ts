import type { FeeReceiptRecord } from '../../services/dataconnect';

function formatCurrency(amount: number | null | undefined) {
  return `INR ${(amount ?? 0).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}

function formatDate(value: string | Date | null | undefined) {
  if (!value) return 'Not recorded';
  return new Date(value).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function pdfText(value: unknown) {
  return String(value ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, ' ');
}

function line(text: string, x: number, y: number, size = 11, font = 'F1') {
  return `BT /${font} ${size} Tf ${x} ${y} Td (${pdfText(text)}) Tj ET`;
}

export function buildReceiptPdfBytes(receipt: FeeReceiptRecord) {
  const student = receipt.student;
  const schoolClass = student?.schoolClass;
  const rows = [
    ['Receipt No.', receipt.receiptNumber],
    ['Student', student ? `${student.name} (${student.admissionNumber || 'No admission no.'})` : receipt.studentId],
    ['Class', schoolClass ? `Grade ${schoolClass.grade}-${schoolClass.section}` : 'Not assigned'],
    ['Fee', `${receipt.feeTitle} · ${receipt.feeCategory}`],
    ['Payment Date', formatDate(receipt.feePayment?.paymentDate)],
    ['Payment Mode', receipt.paymentMode],
    ['Reference', receipt.paymentReference || receipt.feePayment?.reference || 'Not provided'],
    ['Issued On', formatDate(receipt.issuedAt)],
    ['Issued By', receipt.issuer?.name || 'School office'],
  ];

  const moneyRows = [
    ['Subtotal', formatCurrency(receipt.subtotalAmount)],
    ['Discount', formatCurrency(receipt.discountAmount)],
    ['Paid', formatCurrency(receipt.paidAmount)],
    ['Balance After Payment', formatCurrency(receipt.balanceAfterPayment)],
  ];

  const content = [
    line('VidyaNexus School ERP', 52, 790, 18, 'F2'),
    line('Official Fee Receipt', 52, 764, 14, 'F2'),
    line('This computer-generated receipt is valid without signature.', 52, 744, 9),
    line('Receipt Details', 52, 704, 12, 'F2'),
    ...rows.map(([label, value], index) => line(`${label}: ${value}`, 64, 682 - index * 20, 10)),
    line('Payment Summary', 52, 466, 12, 'F2'),
    ...moneyRows.map(([label, value], index) => line(`${label}: ${value}`, 64, 444 - index * 22, 11, index === 2 ? 'F2' : 'F1')),
    line(`Status: ${receipt.status.toUpperCase()}`, 64, 342, 11, 'F2'),
    line('For finance queries, contact the school office with the receipt number.', 52, 96, 9),
  ].join('\n');

  const stream = `<< /Length ${content.length} >>\nstream\n${content}\nendstream`;
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
    stream,
  ];

  let body = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(body.length);
    body += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefOffset = body.length;
  body += `xref\n0 ${objects.length + 1}\n`;
  body += '0000000000 65535 f \n';
  offsets.slice(1).forEach((offset) => {
    body += `${String(offset).padStart(10, '0')} 00000 n \n`;
  });
  body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return new TextEncoder().encode(body);
}

export function downloadReceiptPdf(receipt: FeeReceiptRecord) {
  const bytes = buildReceiptPdfBytes(receipt);
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${receipt.receiptNumber}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
