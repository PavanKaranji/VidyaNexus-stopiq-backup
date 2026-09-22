import { notifySetupChanged } from '../hooks/useSetupRefresh';
import { guardedMutation, neonApi, neonFetch } from './neonApi';
import type { AcademicYearRecord, ClassRecord } from './schoolApi';

function notifyAfterMutation<T>(promise: Promise<T>) {
  return promise.then((result) => {
    notifySetupChanged();
    return result;
  });
}

export type FeeStudentRecord = {
  id: string;
  organizationId: string;
  branchId: string;
  classId: string;
  parentId?: string | null;
  name: string;
  admissionNumber?: string | null;
  parentPhone?: string | null;
  parentEmail?: string | null;
  status: string;
  schoolClass: {id: string; grade: number; section: string; academicYearId: string};
  parent?: {id: string; name: string; email?: string | null; phone?: string | null} | null;
};

export type BranchFeeSettingRecord = {
  id: string;
  organizationId: string;
  branchId: string;
  reminderOnlyMode: boolean;
  closeRequiresPaid: boolean;
  createdAt: string;
  updatedAt: string;
};

export type FeeConfigRecord = {
  id: string;
  organizationId: string;
  branchId: string;
  academicYearId: string;
  name: string;
  amount: number;
  frequency: string;
  feeCategory: string;
  isActive: boolean;
  createdAt: string;
  academicYear?: {id: string; name: string} | null;
};

export type FeeStructureRecord = {
  id: string;
  organizationId: string;
  branchId: string;
  name: string;
  academicYearId: string;
  feeCategory: string;
  isActive: boolean;
  createdAt: string;
  academicYear?: {id: string; name: string} | null;
};

export type FeeComponentRecord = {
  id: string;
  feeStructureId: string;
  name: string;
  type: string;
  frequency: string;
};

export type FeeGradeMappingRecord = {
  id: string;
  feeStructureId: string;
  gradeFrom: number;
  gradeTo: number;
  totalAmount: number;
};

export type FeeInstallmentRecord = {
  id: string;
  feeStructureId: string;
  name: string;
  amount: number;
  dueDate: string;
};

export type FeeDiscountRecord = {
  id: string;
  studentId: string;
  feeStructureId: string;
  feeComponentId?: string | null;
  discountType: string;
  value: number;
  reason: string;
  appliesTo: string;
  status: string;
  createdAt: string;
  student?: {id: string; name: string; admissionNumber?: string | null} | null;
  feeStructure?: {id: string; name: string} | null;
  feeComponent?: {id: string; name: string} | null;
};

export type StudentFeeAssignmentRecord = {
  id: string;
  studentId: string;
  feeStructureId: string;
  totalAmount: number;
  assignedDate: string;
  student: {
    id: string;
    name: string;
    admissionNumber?: string | null;
    parentPhone?: string | null;
    schoolClass: {id: string; grade: number; section: string; academicYearId: string};
  };
  feeStructure: {id: string; name: string};
};

export type NonAcademicFeeItemRecord = {
  id: string;
  organizationId: string;
  branchId: string;
  title: string;
  amount: number;
  dueDate: string;
  category: string;
  description?: string | null;
  isActive: boolean;
  createdAt: string;
};

export type NonAcademicFeeAssignmentRecord = {
  id: string;
  studentId: string;
  nonAcademicFeeItemId: string;
  totalAmount: number;
  assignedDate: string;
  status: string;
  paidDate?: string | null;
  closedAt?: string | null;
  statusNote?: string | null;
  updatedAt: string;
  student: {
    id: string;
    name: string;
    admissionNumber?: string | null;
    parentPhone?: string | null;
    schoolClass: {id: string; grade: number; section: string; academicYearId: string};
  };
  nonAcademicFeeItem: {id: string; title: string; amount: number; dueDate: string; category: string};
};

export type FeePaymentRecord = {
  id: string;
  studentId: string;
  academicYearId: string;
  feeCategory: string;
  amountPaid: number;
  paymentDate: string;
  paymentMode: string;
  reference?: string | null;
  student?: {id: string; name: string} | null;
};

export type FeeReceiptRecord = {
  id: string;
  organizationId: string;
  branchId: string;
  studentId: string;
  academicYearId: string;
  feePaymentId: string;
  receiptNumber: string;
  status: string;
  feeTitle: string;
  feeCategory: string;
  subtotalAmount: number;
  discountAmount: number;
  paidAmount: number;
  balanceAfterPayment: number;
  paymentMode: string;
  paymentReference?: string | null;
  receiptMetadata?: string | null;
  issuedBy: string;
  issuedAt: string;
  downloadedAt?: string | null;
  student: {
    id: string;
    name: string;
    admissionNumber?: string | null;
    parentPhone?: string | null;
    schoolClass: {id: string; grade: number; section: string; academicYearId: string};
  };
  feePayment?: {
    id: string;
    amountPaid: number;
    paymentDate: string;
    paymentMode: string;
    reference?: string | null;
  } | null;
  issuer?: {id: string; name: string} | null;
};

export type FeeReminderRecord = {
  id: string;
  studentId: string;
  message: string;
  sentAt: string;
  category: string;
  status: string;
};

export type FeeLedgerEntryRecord = {
  id: string;
  organizationId: string;
  branchId: string;
  academicYearId: string;
  studentId: string;
  entryType: string;
  feeCategory: string;
  sourceTable: string;
  sourceId?: string | null;
  amountDelta: number;
  occurredAt: string;
  memo?: string | null;
  metadata?: string | null;
  createdBy: string;
  createdAt: string;
  sourcePaymentReference?: string | null;
  sourcePaymentDate?: string | null;
};

export type FeeLedgerBalanceRecord = {
  studentId: string;
  academicYearId: string;
  feeCategory: string;
  balanceAmount: number;
  chargedAmount: number;
  paidAmount: number;
};

export type FeeOpeningBalanceRunStatus =
  | 'processed_opening_balance'
  | 'processed_prior_credit'
  | 'skipped_zero_balance'
  | 'skipped_not_enrolled'
  | 'blocked_dispute'
  | 'already_carried_forward'
  | 'error';

export type FeeOpeningBalanceRunReport = Record<FeeOpeningBalanceRunStatus, Array<Record<string, unknown>>>;

export type AcademicFeeEntryRecord = {
  id: string;
  organizationId: string;
  branchId: string;
  academicYearId: string;
  studentId: string;
  classId?: string | null;
  name: string;
  amount: number;
  dueDate: string;
  status: string;
  paidDate?: string | null;
  closedAt?: string | null;
  statusNote?: string | null;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  ledgerBalance: number;
  ledgerChargedAmount: number;
  ledgerPaidAmount: number;
  academicYear: {id: string; name: string};
  student: {
    id: string;
    name: string;
    admissionNumber?: string | null;
    parentPhone?: string | null;
    schoolClass: {id: string; grade: number; section: string; academicYearId?: string};
  };
  creator?: {id: string; name: string} | null;
};

export type FeeManagementWorkspace = {
  academicYears: AcademicYearRecord[];
  classes: ClassRecord[];
  students: FeeStudentRecord[];
  branchFeeSettings: BranchFeeSettingRecord[];
  feeConfigs: FeeConfigRecord[];
  feeStructures: FeeStructureRecord[];
  feeComponents: FeeComponentRecord[];
  feeGradeMappings: FeeGradeMappingRecord[];
  feeInstallments: FeeInstallmentRecord[];
  feeDiscounts: FeeDiscountRecord[];
  studentFeeAssignments: StudentFeeAssignmentRecord[];
  nonAcademicFeeItems: NonAcademicFeeItemRecord[];
  nonAcademicFeeAssignments: NonAcademicFeeAssignmentRecord[];
  feePayments: FeePaymentRecord[];
  feeReceipts: FeeReceiptRecord[];
  feeReminders: FeeReminderRecord[];
  feeLedgerEntries: FeeLedgerEntryRecord[];
  feeLedgerBalances: FeeLedgerBalanceRecord[];
};

export type FeePaymentSubmissionStatus = 'pending' | 'confirmed' | 'rejected' | 'cancelled';

export type FeePaymentSubmissionRecord = {
  id: string;
  organizationId: string;
  branchId: string;
  academicYearId: string;
  studentId: string;
  feeCategory: string;
  academicFeeEntryId?: string | null;
  nonAcademicFeeAssignmentId?: string | null;
  amountClaimed: number;
  upiTransactionId: string;
  storageProvider: string;
  storageKey: string;
  screenshotStoragePath?: string | null;
  screenshotSha256: string;
  submittedBy: string;
  status: FeePaymentSubmissionStatus;
  submittedAt: string;
  reviewedBy?: string | null;
  reviewedAt?: string | null;
  rejectionReason?: string | null;
  confirmedFeePaymentId?: string | null;
  confirmedLedgerEntryId?: string | null;
  updatedAt: string;
};

function normalizeFeeCategory(value?: string | null) {
  const normalized = String(value ?? 'ACADEMIC').replace(/-/g, '_').toUpperCase();
  return normalized === 'NONACADEMIC' ? 'NON_ACADEMIC' : normalized;
}

export async function getFeeManagementWorkspace(branchId: string, limit = 300, offset = 0) {
  const params = new URLSearchParams({limit: String(limit), offset: String(offset)});
  return neonApi<FeeManagementWorkspace>(`/api/school/branches/${branchId}/fees/workspace?${params.toString()}`);
}

export async function getAcademicFeeEntries(branchId: string, academicYearId: string, limit = 500, offset = 0) {
  const params = new URLSearchParams({
    academicYearId,
    limit: String(limit),
    offset: String(offset),
  });
  return neonApi<{academicFeeEntries: AcademicFeeEntryRecord[]}>(
    `/api/school/branches/${branchId}/fees/academic-entries?${params.toString()}`,
  );
}

export async function createFeeConfig(data: {
  organizationId?: string | null;
  branchId: string;
  academicYearId: string;
  name: string;
  amount: number;
  frequency: string;
  feeCategory?: string;
}) {
  return notifyAfterMutation(guardedMutation<'feeConfig_insert'>('CreateFeeConfig', {
    branchId: data.branchId,
    academicYearId: data.academicYearId,
    name: data.name,
    amount: data.amount,
    frequency: data.frequency,
    feeCategory: normalizeFeeCategory(data.feeCategory),
  }));
}

export async function createFeeStructure(data: {
  organizationId?: string | null;
  branchId: string;
  name: string;
  academicYearId: string;
  feeCategory?: string;
  isActive?: boolean;
}) {
  return notifyAfterMutation(guardedMutation<'feeStructure_insert'>('CreateFeeStructure', {
    branchId: data.branchId,
    name: data.name,
    academicYearId: data.academicYearId,
    feeCategory: normalizeFeeCategory(data.feeCategory),
    isActive: data.isActive ?? true,
  }));
}

export async function createFeeComponent(data: {
  feeStructureId: string;
  name: string;
  type: string;
  frequency: string;
}) {
  return notifyAfterMutation(guardedMutation<'feeComponent_insert'>('CreateFeeComponent', data));
}

export async function createFeeGradeMapping(data: {
  feeStructureId: string;
  gradeFrom: number;
  gradeTo: number;
  totalAmount: number;
}) {
  return notifyAfterMutation(guardedMutation<'feeGradeMapping_insert'>('CreateFeeGradeMapping', data));
}

export async function createFeeInstallment(data: {
  feeStructureId: string;
  name: string;
  amount: number;
  dueDate: string;
}) {
  return notifyAfterMutation(guardedMutation<'feeInstallment_insert'>('CreateFeeInstallment', data));
}

export async function createFeeDiscount(data: {
  studentId: string;
  feeStructureId: string;
  feeComponentId?: string | null;
  discountType: string;
  value: number;
  reason: string;
  appliesTo: string;
}) {
  return notifyAfterMutation(guardedMutation<'feeDiscount_insert'>('CreateFeeDiscount', {
    ...data,
    feeComponentId: data.feeComponentId ?? null,
  }));
}

export async function createStudentFeeAssignment(data: {
  studentId: string;
  feeStructureId: string;
  totalAmount: number;
  assignedDate: string;
}) {
  return notifyAfterMutation(guardedMutation<'studentFeeAssignment_insert' | 'feeLedgerEntry_insert'>(
    'CreateStudentFeeAssignment',
    data,
  ));
}

export async function createBranchFeeSetting(data: {
  organizationId?: string | null;
  branchId: string;
  reminderOnlyMode: boolean;
  closeRequiresPaid: boolean;
}) {
  return notifyAfterMutation(guardedMutation<'branchFeeSetting_insert'>('CreateBranchFeeSetting', {
    branchId: data.branchId,
    reminderOnlyMode: data.reminderOnlyMode,
    closeRequiresPaid: data.closeRequiresPaid,
  }));
}

export async function updateBranchFeeSetting(data: {
  branchFeeSettingId: string;
  reminderOnlyMode: boolean;
  closeRequiresPaid: boolean;
}) {
  return notifyAfterMutation(guardedMutation<'branchFeeSetting_update'>('UpdateBranchFeeSetting', data));
}

export async function createNonAcademicFeeItem(data: {
  organizationId?: string | null;
  branchId: string;
  title: string;
  amount: number;
  dueDate: string;
  category: string;
  description?: string | null;
}) {
  return notifyAfterMutation(guardedMutation<'nonAcademicFeeItem_insert'>('CreateNonAcademicFeeItem', {
    branchId: data.branchId,
    title: data.title,
    amount: data.amount,
    dueDate: data.dueDate,
    category: data.category,
    description: data.description ?? null,
  }));
}

export async function createNonAcademicFeeAssignment(data: {
  studentId: string;
  nonAcademicFeeItemId: string;
  academicYearId: string;
  totalAmount: number;
  assignedDate: string;
  status?: string;
  statusNote?: string | null;
}) {
  return notifyAfterMutation(guardedMutation<'nonAcademicFeeAssignment_insert' | 'feeLedgerEntry_insert'>(
    'CreateNonAcademicFeeAssignment',
    {
      studentId: data.studentId,
      nonAcademicFeeItemId: data.nonAcademicFeeItemId,
      academicYearId: data.academicYearId,
      totalAmount: data.totalAmount,
      assignedDate: data.assignedDate,
      status: data.status ?? 'pending',
      statusNote: data.statusNote ?? null,
    },
  ));
}

export async function updateNonAcademicFeeAssignmentStatus(data: {
  nonAcademicFeeAssignmentId: string;
  academicYearId: string;
  status: 'pending' | 'partially_paid' | 'paid' | 'closed';
  paidDate?: string | null;
  statusNote?: string | null;
  closedAt?: string | null;
}) {
  return notifyAfterMutation(guardedMutation<'feeLedgerEntry_insert'>('UpdateNonAcademicFeeAssignmentStatus', {
    nonAcademicFeeAssignmentId: data.nonAcademicFeeAssignmentId,
    academicYearId: data.academicYearId,
    status: data.status,
    paidDate: data.paidDate ?? null,
    statusNote: data.statusNote ?? null,
    closedAt: data.closedAt ?? null,
  }));
}

export async function recordFeePayment(data: {
  studentId: string;
  academicYearId: string;
  amountPaid: number;
  paymentDate: string;
  paymentMode: string;
  reference?: string | null;
  feeTitle?: string;
  feeCategory?: string;
  subtotalAmount?: number;
  discountAmount?: number;
  balanceAfterPayment?: number;
  receiptMetadata?: string | null;
}) {
  if (!Number.isFinite(data.amountPaid) || data.amountPaid <= 0) {
    throw new Error('Payment amount must be greater than zero.');
  }
  return notifyAfterMutation(guardedMutation<'feePayment_insert' | 'feeReceipt_insert' | 'feeLedgerEntry_insert'>(
    'RecordFeePaymentWithReceipt',
    {
      paymentId: crypto.randomUUID(),
      receiptId: crypto.randomUUID(),
      studentId: data.studentId,
      academicYearId: data.academicYearId,
      amountPaid: data.amountPaid,
      paymentDate: data.paymentDate,
      paymentMode: data.paymentMode,
      reference: data.reference ?? null,
      feeTitle: data.feeTitle?.trim() || 'School Fee',
      feeCategory: normalizeFeeCategory(data.feeCategory),
      subtotalAmount: data.subtotalAmount ?? data.amountPaid,
      discountAmount: data.discountAmount ?? 0,
      balanceAfterPayment: data.balanceAfterPayment ?? 0,
      paymentReference: data.reference ?? null,
      receiptMetadata: data.receiptMetadata ?? null,
    },
  ));
}

export async function markFeeReceiptDownloaded(feeReceiptId: string) {
  return notifyAfterMutation(guardedMutation<'feeReceipt_update'>('MarkFeeReceiptDownloaded', {feeReceiptId}));
}

export async function createFeeReminder(data: {
  studentId: string;
  message: string;
  status: string;
  category?: string;
}) {
  return notifyAfterMutation(guardedMutation<'feeReminder_insert'>('CreateFeeReminder', {
    studentId: data.studentId,
    message: data.message,
    status: data.status,
    category: data.category ?? 'academic',
  }));
}

export async function createAcademicFeeEntry(data: {
  organizationId?: string | null;
  branchId?: string | null;
  academicYearId: string;
  studentId: string;
  classId?: string | null;
  name: string;
  amount: number;
  dueDate: string;
  createdBy?: string;
}) {
  return notifyAfterMutation(guardedMutation<'academicFeeEntry_insert' | 'feeLedgerEntry_insert'>('CreateAcademicFeeEntry', {
    academicYearId: data.academicYearId,
    studentId: data.studentId,
    classId: data.classId ?? null,
    name: data.name,
    amount: data.amount,
    dueDate: data.dueDate,
  }));
}

export async function updateAcademicFeeEntryStatus(data: {
  academicFeeEntryId: string;
  status: 'pending' | 'partially_paid' | 'paid' | 'closed';
  paidDate?: string | null;
  statusNote?: string | null;
  closedAt?: string | null;
}) {
  return notifyAfterMutation(guardedMutation<'feeLedgerEntry_insert'>('UpdateAcademicFeeEntryStatus', {
    academicFeeEntryId: data.academicFeeEntryId,
    status: data.status,
    paidDate: data.paidDate ?? null,
    statusNote: data.statusNote ?? null,
    closedAt: data.closedAt ?? null,
  }));
}

export async function generateFeeOpeningBalances(data: {
  sourceAcademicYearId: string;
  targetAcademicYearId: string;
  mode: 'student' | 'bulk_branch';
  studentId?: string | null;
}) {
  const result = await neonApi<{
    data: {
      feeCarryForwardRun_insert: {id: string};
      report: FeeOpeningBalanceRunReport;
    };
  }>('/api/guarded-mutation', {
    method: 'POST',
    body: JSON.stringify({
      operation: 'GenerateFeeOpeningBalances',
      input: {
        sourceAcademicYearId: data.sourceAcademicYearId,
        targetAcademicYearId: data.targetAcademicYearId,
        mode: data.mode,
        studentId: data.mode === 'student' ? data.studentId ?? null : null,
      },
    }),
  });
  notifySetupChanged();
  return result.data;
}

export async function listFeePaymentSubmissions(params: {
  branchId?: string;
  academicYearId?: string;
  studentId?: string;
  statuses?: FeePaymentSubmissionStatus[];
} = {}) {
  const search = new URLSearchParams();
  if (params.branchId) search.set('branchId', params.branchId);
  if (params.academicYearId) search.set('academicYearId', params.academicYearId);
  if (params.studentId) search.set('studentId', params.studentId);
  if (params.statuses?.length) search.set('statuses', params.statuses.join(','));
  const suffix = search.toString() ? `?${search.toString()}` : '';
  return neonApi<{feePaymentSubmissions: FeePaymentSubmissionRecord[]}>(`/fees/payment-submissions${suffix}`);
}

export async function confirmFeePaymentSubmission(submissionId: string) {
  const result = await neonApi<{
    feePaymentSubmission: FeePaymentSubmissionRecord;
    feePayment?: {id: string} | null;
    feeLedgerEntry?: {id: string} | null;
    status: 'confirmed' | 'already_confirmed';
  }>(`/fees/payment-submissions/${submissionId}/confirm`, {method: 'POST'});
  notifySetupChanged();
  return result;
}

export async function rejectFeePaymentSubmission(submissionId: string, rejectionReason: string) {
  const result = await neonApi<{feePaymentSubmission: FeePaymentSubmissionRecord; status: 'rejected'}>(
    `/fees/payment-submissions/${submissionId}/reject`,
    {
      method: 'POST',
      body: JSON.stringify({rejectionReason}),
    },
  );
  notifySetupChanged();
  return result;
}

export async function fetchFeePaymentSubmissionScreenshot(submissionId: string) {
  const response = await neonFetch(`/fees/payment-submissions/${submissionId}/screenshot`);
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error?.message || `Screenshot request failed with status ${response.status}.`);
  }
  return response.blob();
}
