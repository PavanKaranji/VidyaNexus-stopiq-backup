export interface StudentFeeDashboardRow {
  student: {
    id: string;
    name: string;
    admissionNumber?: string | null;
    parentPhone?: string | null;
    schoolClass: {
      grade: number;
      section: string;
    };
  };
  academicTotal: number;
  nonAcademicTotal: number;
  discount: number;
  totalFee: number;
  paid: number;
  remaining: number;
  reminderStatus: 'active' | 'closed';
  lastDueDate?: string | null;
  latestReceipt?: {
    id: string;
    receiptNumber: string;
    issuedAt: string;
    paidAmount: number;
  } | null;
}

interface StudentFeeDashboardProps {
  rows: StudentFeeDashboardRow[];
  onCollectFee: (studentId: string) => void;
  onSendReminder: (studentId: string) => void;
  onDownloadReceipt: (studentId: string) => void;
}

function formatCurrency(amount: number) {
  return amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
}

function formatDate(value: string | null | undefined) {
  if (!value) return 'No due date';
  return new Date(value).toLocaleDateString('en-IN');
}

export default function StudentFeeDashboard({
  rows,
  onCollectFee,
  onSendReminder,
  onDownloadReceipt,
}: StudentFeeDashboardProps) {
  if (rows.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-8 text-center">
        <p className="text-sm font-semibold text-slate-100">No student fees found</p>
        <p className="mt-2 text-sm text-slate-400">Try changing the class filter or search term.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-950/30">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-800 text-sm">
          <thead className="bg-slate-900/80 text-left text-xs font-bold uppercase tracking-wide text-blue-200">
            <tr>
              <th className="px-4 py-3">Student</th>
              <th className="px-4 py-3">Class</th>
              <th className="px-4 py-3 text-right">Total Fee</th>
              <th className="px-4 py-3 text-right">Paid</th>
              <th className="px-4 py-3 text-right">Remaining</th>
              <th className="px-4 py-3 text-right">Reminder</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-200">
            {rows.map((row) => {
              const hasPending = row.remaining > 0;
              return (
                  <tr key={row.student.id} className="transition hover:bg-slate-900/70">
                    <td className="px-4 py-4">
                      <div className="font-semibold text-slate-50">{row.student.name}</div>
                      <div className="mt-1 text-xs text-slate-400">
                        {row.student.admissionNumber || 'No admission no.'} · {row.student.parentPhone || 'No phone'}
                      </div>
                      <div className="mt-2 text-xs text-slate-500">
                        Academic {formatCurrency(row.academicTotal)} · Non-academic {formatCurrency(row.nonAcademicTotal)} · Discount {formatCurrency(row.discount)}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-slate-300">
                      Grade {row.student.schoolClass.grade}-{row.student.schoolClass.section}
                    </td>
                    <td className="px-4 py-4 text-right font-semibold text-blue-200">{formatCurrency(row.totalFee)}</td>
                    <td className="px-4 py-4 text-right font-semibold text-emerald-300">{formatCurrency(row.paid)}</td>
                    <td className="px-4 py-4 text-right">
                      <span className={hasPending ? 'font-semibold text-red-300' : 'font-semibold text-emerald-300'}>
                        {formatCurrency(row.remaining)}
                      </span>
                      <div className="mt-1 text-xs text-slate-500">
                        {hasPending ? 'Pending' : 'Fully settled'}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className={row.reminderStatus === 'active' ? 'font-semibold text-amber-300' : 'font-semibold text-emerald-300'}>
                        {row.reminderStatus === 'active' ? 'Active' : 'Closed'}
                      </div>
                      <div className="mt-1 text-xs text-slate-500">
                        {row.lastDueDate ? `Due ${formatDate(row.lastDueDate)}` : 'No active due'}
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onCollectFee(row.student.id)}
                          disabled={!hasPending}
                          className="rounded-xl bg-blue-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
                        >
                          Collect Fee
                        </button>
                        <button
                          type="button"
                          onClick={() => onSendReminder(row.student.id)}
                          disabled={!hasPending}
                          className="rounded-xl bg-amber-500 px-3 py-2 text-xs font-bold text-slate-950 shadow-sm transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
                        >
                          Send Reminder
                        </button>
                        <button
                          type="button"
                          onClick={() => onDownloadReceipt(row.student.id)}
                          disabled={!row.latestReceipt}
                          title={row.latestReceipt ? `Download ${row.latestReceipt.receiptNumber}` : 'No receipt available yet'}
                          className="rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
                        >
                          Receipt PDF
                        </button>
                      </div>
                      {row.latestReceipt && (
                        <div className="mt-2 text-right text-[11px] text-slate-500">
                          {row.latestReceipt.receiptNumber} · {formatDate(row.latestReceipt.issuedAt)}
                        </div>
                      )}
                    </td>
                  </tr>
                
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
