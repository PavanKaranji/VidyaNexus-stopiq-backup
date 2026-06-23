import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../auth/AuthProvider';
import LoadingOverlay from '../components/LoadingOverlay';
import StudentFeeDashboard, { type StudentFeeDashboardRow } from '../features/fees/components/StudentFeeDashboard';
import {
  buildSettledFeeItems,
  encodeFeePaymentReference,
  getEffectiveAcademicDiscountTotal,
  type ReminderStatus,
  type SettledFeeItem,
} from '../features/fees/feeSync';
import {
  type AcademicFeeEntryRecord,
  createAcademicFeeEntry,
  createFeeComponent,
  createFeeGradeMapping,
  createFeeInstallment,
  createFeeReminder,
  createFeeStructure,
  createNotification,
  createNonAcademicFeeAssignment,
  createNonAcademicFeeItem,
  createStudentFeeAssignment,
  getAcademicFeeEntries,
  getFeeManagementWorkspace,
  markFeeReceiptDownloaded,
  recordFeePayment,
  updateAcademicFeeEntryStatus,
  updateNonAcademicFeeAssignmentStatus,
  type FeeManagementWorkspace,
} from '../services/dataconnect';
import { notifySetupChanged, useSetupRefresh } from '../hooks/useSetupRefresh';
import { downloadReceiptPdf } from '../features/fees/receiptPdf';

type ReminderTarget = 'student' | 'class' | 'all_pending';
type FeeTab = 'collect' | 'config';
type NonAcademicTarget = 'student' | 'class' | 'selection';
type CollectionScope = 'academic' | 'non_academic' | 'any';
type AcademicRangeForm = {
  id: string;
  gradeFrom: number;
  gradeTo: number;
  totalAmount: string;
};
type AcademicTermForm = {
  id: string;
  name: string;
  amount: string;
  dueDate: string;
};
type NonAcademicFeeRow = {
  key: string;
  title: string;
  category: string;
  amount: string;
  dueDate: string;
  description: string;
};
type CollectionDialogState = {
  open: boolean;
  studentId: string;
};
type StudentReminderDraft = {
  studentId: string;
  category: 'academic' | 'non_academic';
  message: string;
  dueAmount: number;
  dueDate: string | null;
  dueTitle: string | null;
};

const cardStyle: React.CSSProperties = {
  background: 'rgba(15, 23, 42, 0.78)',
  border: '1px solid rgba(148, 163, 184, 0.18)',
  borderRadius: 18,
  padding: 20,
  boxShadow: '0 18px 50px rgba(15, 23, 42, 0.22)',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  boxSizing: 'border-box',
  border: '1px solid rgba(148, 163, 184, 0.28)',
  borderRadius: 12,
  background: 'rgba(2, 6, 23, 0.72)',
  color: '#f8fafc',
  padding: '11px 12px',
  fontSize: 13,
  outline: 'none',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  color: '#cbd5e1',
  fontSize: 12,
  fontWeight: 800,
  marginBottom: 6,
};

const primaryButtonStyle: React.CSSProperties = {
  border: 'none',
  borderRadius: 12,
  background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
  color: '#fff',
  padding: '11px 16px',
  fontWeight: 900,
  cursor: 'pointer',
};

const secondaryButtonStyle: React.CSSProperties = {
  border: '1px solid rgba(148, 163, 184, 0.28)',
  borderRadius: 12,
  background: 'rgba(30, 41, 59, 0.82)',
  color: '#e2e8f0',
  padding: '10px 14px',
  fontWeight: 800,
  cursor: 'pointer',
};

function formatCurrency(amount: number) {
  return amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
}

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function shiftDate(daysFromToday: number) {
  const base = new Date();
  base.setDate(base.getDate() + daysFromToday);
  return base.toISOString().slice(0, 10);
}

function roundCurrency(value: number) {
  return Math.round(value * 100) / 100;
}

function buildDefaultTerms(): AcademicTermForm[] {
  return [
    { id: 'term-1', name: 'Term 1', amount: '', dueDate: shiftDate(0) },
    { id: 'term-2', name: 'Term 2', amount: '', dueDate: shiftDate(60) },
    { id: 'term-3', name: 'Term 3', amount: '', dueDate: shiftDate(120) },
  ];
}

function rangesOverlap(aFrom: number, aTo: number, bFrom: number, bTo: number) {
  return Math.max(aFrom, bFrom) <= Math.min(aTo, bTo);
}

function runInChunks<T>(tasks: Array<() => Promise<T>>, chunkSize = 12) {
  return tasks.reduce(async (previous, _task, index) => {
    await previous;
    if (index % chunkSize !== 0) return;
    const chunk = tasks.slice(index, index + chunkSize);
    await Promise.all(chunk.map((task) => task()));
  }, Promise.resolve());
}

function allocateTermAmounts(totalAmount: number, terms: Array<{ amount: number }>) {
  const templateTotal = terms.reduce((sum, term) => sum + term.amount, 0);
  if (templateTotal <= 0) return terms.map(() => 0);
  let remaining = roundCurrency(totalAmount);
  return terms.map((term, index) => {
    if (index === terms.length - 1) return roundCurrency(Math.max(remaining, 0));
    const amount = roundCurrency((totalAmount * term.amount) / templateTotal);
    remaining = roundCurrency(remaining - amount);
    return amount;
  });
}

function sameMoney(left: number, right: number) {
  return Math.abs(roundCurrency(left) - roundCurrency(right)) < 0.01;
}

function buildReminderDraft(student: FeeManagementWorkspace['students'][number], items: SettledFeeItem[]) {
  const activeItems = items
    .filter((item) => item.studentId === student.id && item.balanceAmount > 0)
    .sort((left, right) => left.dueDate.localeCompare(right.dueDate));
  if (activeItems.length === 0) return null;

  const primaryItem = activeItems[0];
  const totalDue = roundCurrency(activeItems.reduce((sum, item) => sum + item.balanceAmount, 0));
  const totalLabel = formatCurrency(totalDue);
  const primaryLabel = formatCurrency(primaryItem.balanceAmount);
  const dueDate = primaryItem.dueDate || null;
  const dueTitle = primaryItem.title || null;

  return {
    studentId: student.id,
    category: primaryItem.kind,
    dueAmount: totalDue,
    dueDate,
    dueTitle,
    message:
      `Fee reminder for ${student.name}: ${primaryLabel} pending for ${primaryItem.title}` +
      `${dueDate ? ` due on ${new Date(dueDate).toLocaleDateString('en-IN')}` : ''}. ` +
      `Total outstanding is ${totalLabel}.`,
  } satisfies StudentReminderDraft;
}

function settledItemKey(item: Pick<SettledFeeItem, 'kind' | 'id'>) {
  return `${item.kind}:${item.id}`;
}

function matchesCollectionScope(item: SettledFeeItem, scope: CollectionScope) {
  return scope === 'any' || item.kind === scope;
}

function formatCollectionDueLabel(item: SettledFeeItem, index: number) {
  if (item.kind === 'non_academic') {
    return `${item.title} · ${formatCurrency(item.balanceAmount)} pending`;
  }
  const hasTermName = /term\s*\d+/i.test(item.title);
  const termLabel = hasTermName ? item.title : `Term ${index + 1}`;
  return `${termLabel} · Due ${formatCurrency(item.balanceAmount)} · ${item.dueDate ? new Date(item.dueDate).toLocaleDateString('en-IN') : 'No due date'}`;
}

const FEE_ROWS_PAGE_SIZE = 20;

export default function FeeStructureConfig() {
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const messageRef = useRef<HTMLDivElement | null>(null);
  const [workspace, setWorkspace] = useState<FeeManagementWorkspace | null>(null);
  const [academicFeeEntries, setAcademicFeeEntries] = useState<AcademicFeeEntryRecord[]>([]);
  const [selectedClassId, setSelectedClassId] = useState('all');
  const [collectionAcademicYearId, setCollectionAcademicYearId] = useState('');
  const [studentSearch, setStudentSearch] = useState('');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState<FeeTab>(() =>
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('tab') === 'config'
      ? 'config'
      : 'collect',
  );

  const [academicFeeForm, setAcademicFeeForm] = useState({
    name: '',
    academicYearId: '',
    ranges: [
      { id: 'range-1-4', gradeFrom: 1, gradeTo: 4, totalAmount: '' },
      { id: 'range-5-7', gradeFrom: 5, gradeTo: 7, totalAmount: '' },
      { id: 'range-8-10', gradeFrom: 8, gradeTo: 10, totalAmount: '' },
    ] as AcademicRangeForm[],
    terms: buildDefaultTerms(),
  });
  const [paymentForm, setPaymentForm] = useState({
    studentId: '',
    feeItemKey: '',
    collectionScope: 'academic' as CollectionScope,
    amountPaid: '',
    paymentDate: todayIso(),
    paymentMode: 'upi',
    reference: '',
  });
  const [collectionDialog, setCollectionDialog] = useState<CollectionDialogState>({ open: false, studentId: '' });
  const [reminderForm, setReminderForm] = useState({
    target: 'all_pending' as ReminderTarget,
    classId: 'all',
    studentId: '',
  });
  const [nonAcademicFees, setNonAcademicFees] = useState<NonAcademicFeeRow[]>([
    { key: 'transportation', title: 'Transportation Fee', category: 'transportation', amount: '', dueDate: todayIso(), description: '' },
    { key: 'donation', title: 'Donation Fee', category: 'donation', amount: '', dueDate: todayIso(), description: 'Voluntary donation / development contribution' },
    { key: 'building', title: 'Building Charges', category: 'building', amount: '', dueDate: todayIso(), description: 'Building maintenance or development fee' },
    { key: 'other', title: 'Other Non-Academic Fee', category: 'other', amount: '', dueDate: todayIso(), description: '' },
  ]);
  const [nonAcademicAssignmentForm, setNonAcademicAssignmentForm] = useState({
    title: '',
    category: 'other',
    amount: '',
    dueDate: todayIso(),
    description: '',
    target: 'class' as NonAcademicTarget,
    classId: 'all',
    studentId: '',
    selectedStudentIds: [] as string[],
  });
  const [feeRowsPage, setFeeRowsPage] = useState(1);

  const canManageFees = ['principal', 'accountant', 'platform_admin'].includes(user?.role ?? '');

  const selectTab = (tab: FeeTab) => {
    setActiveTab(tab);
    navigate(tab === 'config' ? '/fees/config?tab=config' : '/fees/config', { replace: true });
    setMessage('');
  };

  const loadData = useCallback(async (options?: { silent?: boolean }) => {
    if (!user?.branchId) return null;
    if (!options?.silent) setLoading(true);
    try {
      const feeData = await getFeeManagementWorkspace(user.branchId);
      const activeAcademicYear = feeData.academicYears.find((year) => year.isActive) ?? feeData.academicYears[0] ?? null;
      const collectionYear =
        feeData.academicYears.find((year) => year.id === collectionAcademicYearId) ??
        activeAcademicYear;
      const academicData = collectionYear
        ? await getAcademicFeeEntries(user.branchId, collectionYear.id)
        : { academicFeeEntries: [] as AcademicFeeEntryRecord[] };
      setWorkspace(feeData);
      setAcademicFeeEntries((academicData.academicFeeEntries ?? []) as AcademicFeeEntryRecord[]);
      setCollectionAcademicYearId((previous) => previous || collectionYear?.id || '');
      setAcademicFeeForm((previous) => ({
        ...previous,
        academicYearId: previous.academicYearId || activeAcademicYear?.id || '',
      }));
      return {
        workspace: feeData,
        academicFeeEntries: (academicData.academicFeeEntries ?? []) as AcademicFeeEntryRecord[],
      };
    } catch (error) {
      console.error(error);
      setMessage('Could not load fee management data. Please refresh and try again.');
      return null;
    } finally {
      if (!options?.silent) setLoading(false);
    }
  }, [collectionAcademicYearId, user?.branchId]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  useSetupRefresh(() => {
    void loadData({ silent: true });
  });

  useEffect(() => {
    if (!message) return;
    messageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [message]);

  const settledFeeItems = useMemo(
    () => (workspace ? buildSettledFeeItems({ workspace, academicFeeEntries }) : []),
    [academicFeeEntries, workspace],
  );

  const settledItemsByStudent = useMemo(() => {
    const map = new Map<string, SettledFeeItem[]>();
    for (const item of settledFeeItems) {
      const studentItems = map.get(item.studentId) ?? [];
      studentItems.push(item);
      map.set(item.studentId, studentItems);
    }
    for (const items of map.values()) {
      items.sort((left, right) => left.dueDate.localeCompare(right.dueDate) || left.title.localeCompare(right.title));
    }
    return map;
  }, [settledFeeItems]);

  const activeAcademicYearId = useMemo(
    () => academicFeeForm.academicYearId || workspace?.academicYears.find((year) => year.isActive)?.id || workspace?.academicYears[0]?.id || '',
    [academicFeeForm.academicYearId, workspace?.academicYears],
  );
  const currentAcademicYearId = useMemo(
    () =>
      collectionAcademicYearId ||
      workspace?.academicYears.find((year) => year.isActive)?.id ||
      workspace?.academicYears[0]?.id ||
      '',
    [collectionAcademicYearId, workspace?.academicYears],
  );
  const currentAcademicYearClasses = useMemo(
    () => (workspace?.classes ?? []).filter((schoolClass) => schoolClass.academicYearId === currentAcademicYearId),
    [currentAcademicYearId, workspace?.classes],
  );

  const filteredStudents = useMemo(() => {
    const search = studentSearch.trim().toLowerCase();
    return (workspace?.students ?? []).filter((student) => {
      const matchesAcademicYear = student.schoolClass.academicYearId === currentAcademicYearId;
      const matchesClass = selectedClassId === 'all' || student.classId === selectedClassId;
      const matchesSearch =
        !search ||
        student.name.toLowerCase().includes(search) ||
        (student.admissionNumber ?? '').toLowerCase().includes(search) ||
        (student.parentPhone ?? '').includes(search);
      return matchesAcademicYear && matchesClass && matchesSearch;
    });
  }, [currentAcademicYearId, selectedClassId, studentSearch, workspace?.students]);

  const feeRows = useMemo<StudentFeeDashboardRow[]>(() => {
    if (!workspace) return [];
    const latestReceiptByStudent = new Map<string, FeeManagementWorkspace['feeReceipts'][number]>();
    for (const receipt of workspace.feeReceipts ?? []) {
      const current = latestReceiptByStudent.get(receipt.studentId);
      if (!current || new Date(receipt.issuedAt).getTime() > new Date(current.issuedAt).getTime()) {
        latestReceiptByStudent.set(receipt.studentId, receipt);
      }
    }
    return filteredStudents.map((student) => {
      const studentItems = settledItemsByStudent.get(student.id) ?? [];
      const academicItems = studentItems.filter((item) => item.kind === 'academic');
      const nonAcademicItems = studentItems.filter((item) => item.kind === 'non_academic');
      const academicTotal = roundCurrency(academicItems.reduce((sum, item) => sum + item.amount, 0));
      const nonAcademicTotal = roundCurrency(nonAcademicItems.reduce((sum, item) => sum + item.amount, 0));
      const discount = getEffectiveAcademicDiscountTotal(student.id, workspace);
      const totalFee = roundCurrency(academicTotal + nonAcademicTotal);
      const paid = roundCurrency(studentItems.reduce((sum, item) => sum + item.paidAmount, 0));
      const remaining = roundCurrency(Math.max(studentItems.reduce((sum, item) => sum + item.balanceAmount, 0), 0));
      const activeItems = studentItems.filter((item) => item.balanceAmount > 0);
      const lastDueDate = activeItems.map((item) => item.dueDate).sort()[0] ?? null;
      const reminderStatus: ReminderStatus = activeItems.length > 0 ? 'active' : 'closed';

      return {
        student,
        academicTotal,
        nonAcademicTotal,
        discount,
        totalFee,
        paid,
        remaining,
        reminderStatus,
        lastDueDate,
        latestReceipt: latestReceiptByStudent.get(student.id) ?? null,
      };
    });
  }, [filteredStudents, settledItemsByStudent, workspace]);

  const feeRowsTotalPages = Math.max(1, Math.ceil(feeRows.length / FEE_ROWS_PAGE_SIZE));
  const paginatedFeeRows = useMemo(
    () => feeRows.slice((feeRowsPage - 1) * FEE_ROWS_PAGE_SIZE, feeRowsPage * FEE_ROWS_PAGE_SIZE),
    [feeRows, feeRowsPage],
  );

  const metrics = useMemo(() => {
    const totalFee = roundCurrency(feeRows.reduce((sum, row) => sum + row.totalFee, 0));
    const totalPaid = roundCurrency(feeRows.reduce((sum, row) => sum + row.paid, 0));
    const totalRemaining = roundCurrency(feeRows.reduce((sum, row) => sum + row.remaining, 0));
    const discountTotal = roundCurrency(feeRows.reduce((sum, row) => sum + row.discount, 0));
    return {
      activeStructures: workspace?.feeStructures.filter((structure) => structure.isActive).length ?? 0,
      totalFee,
      totalPaid,
      totalRemaining,
      discountTotal,
      pendingStudents: feeRows.filter((row) => row.remaining > 0).length,
    };
  }, [feeRows, workspace?.feeStructures]);

  const reminderDraftsByStudent = useMemo(() => {
    const map = new Map<string, StudentReminderDraft>();
    for (const student of workspace?.students ?? []) {
      const draft = buildReminderDraft(student, settledFeeItems);
      if (draft) map.set(student.id, draft);
    }
    return map;
  }, [settledFeeItems, workspace?.students]);

  const reminderRows = useMemo(() => {
    const latestReminderByStudent = new Map<string, FeeManagementWorkspace['feeReminders'][number]>();
    for (const reminder of workspace?.feeReminders ?? []) {
      if (!latestReminderByStudent.has(reminder.studentId)) {
        latestReminderByStudent.set(reminder.studentId, reminder);
      }
    }
    return feeRows
      .filter((row) => row.remaining > 0 || latestReminderByStudent.has(row.student.id))
      .map((row) => {
        const latest = latestReminderByStudent.get(row.student.id) ?? null;
        const draft = reminderDraftsByStudent.get(row.student.id) ?? null;
        return {
          student: row.student,
          dueAmount: draft?.dueAmount ?? 0,
          dueDate: draft?.dueDate ?? row.lastDueDate ?? null,
          dueTitle: draft?.dueTitle ?? null,
          reminderStatus: row.reminderStatus,
          latestMessage: latest?.message ?? '',
          latestSentAt: latest?.sentAt ?? null,
        };
      });
  }, [feeRows, reminderDraftsByStudent, workspace?.feeReminders]);

  const collectionStudent = useMemo(
    () => workspace?.students.find((student) => student.id === collectionDialog.studentId) ?? null,
    [collectionDialog.studentId, workspace?.students],
  );

  const collectionRow = useMemo(
    () => feeRows.find((row) => row.student.id === collectionDialog.studentId) ?? null,
    [collectionDialog.studentId, feeRows],
  );

  const pendingItemsForSelectedStudent = useMemo(() => {
    return paymentForm.studentId
      ? (settledItemsByStudent.get(paymentForm.studentId) ?? [])
        .filter((item) => item.balanceAmount > 0)
        .filter((item) => matchesCollectionScope(item, paymentForm.collectionScope))
      : [];
  }, [paymentForm.collectionScope, paymentForm.studentId, settledItemsByStudent]);

  const selectedCollectionItem = useMemo(
    () => pendingItemsForSelectedStudent.find((item) => settledItemKey(item) === paymentForm.feeItemKey) ?? null,
    [paymentForm.feeItemKey, pendingItemsForSelectedStudent],
  );

  useEffect(() => {
    if (!paymentForm.studentId) return;
    const nextSelectedItem = pendingItemsForSelectedStudent.find((item) => settledItemKey(item) === paymentForm.feeItemKey)
      ?? pendingItemsForSelectedStudent[0]
      ?? null;

    setPaymentForm((previous) => {
      const nextKey = nextSelectedItem ? settledItemKey(nextSelectedItem) : '';
      const nextAmount = previous.feeItemKey === nextKey && previous.amountPaid
        ? previous.amountPaid
        : nextSelectedItem
          ? String(nextSelectedItem.balanceAmount)
          : '';

      if (previous.feeItemKey === nextKey && previous.amountPaid === nextAmount) {
        return previous;
      }

      return {
        ...previous,
        feeItemKey: nextKey,
        amountPaid: nextAmount,
      };
    });
  }, [paymentForm.studentId, paymentForm.feeItemKey, pendingItemsForSelectedStudent]);

  useEffect(() => {
    setFeeRowsPage(1);
  }, [selectedClassId, studentSearch, currentAcademicYearId]);

  useEffect(() => {
    setFeeRowsPage((current) => Math.min(current, feeRowsTotalPages));
  }, [feeRowsTotalPages]);

  useEffect(() => {
    if (selectedClassId === 'all') return;
    if (currentAcademicYearClasses.some((schoolClass) => schoolClass.id === selectedClassId)) return;
    setSelectedClassId('all');
  }, [currentAcademicYearClasses, selectedClassId]);

  const syncStudentFeeStatuses = useCallback(
    async (
      studentId: string,
      latestWorkspace: FeeManagementWorkspace,
      latestAcademicFeeEntries: AcademicFeeEntryRecord[],
      paymentDate: string,
    ) => {
      const refreshedItems = buildSettledFeeItems({
        workspace: latestWorkspace,
        academicFeeEntries: latestAcademicFeeEntries,
        studentId,
      });

      await Promise.all(
        refreshedItems.map(async (item) => {
          const statusNote =
            item.feeStatus === 'paid'
              ? 'Fully settled after recorded collection. Reminder closed automatically.'
              : item.feeStatus === 'partially_paid'
                ? 'Partially settled after recorded collection. Reminder stays active.'
                : 'Pending collection. Reminder stays active.';

          if (item.kind === 'academic') {
            const existing = latestAcademicFeeEntries.find((entry) => entry.id === item.id);
            if (!existing) return;
            if (
              String(existing.status ?? '').toLowerCase() === item.feeStatus &&
              Boolean(existing.paidDate) === (item.feeStatus === 'paid')
            ) {
              return;
            }
            await updateAcademicFeeEntryStatus({
              academicFeeEntryId: item.id,
              status: item.feeStatus,
              paidDate: item.feeStatus === 'paid' ? paymentDate : null,
              statusNote,
              closedAt: null,
            });
            return;
          }

          const existing = latestWorkspace.nonAcademicFeeAssignments.find((assignment) => assignment.id === item.id);
          if (!existing) return;
          if (
            String(existing.status ?? '').toLowerCase() === item.feeStatus &&
            Boolean(existing.paidDate) === (item.feeStatus === 'paid')
          ) {
            return;
          }
          await updateNonAcademicFeeAssignmentStatus({
            nonAcademicFeeAssignmentId: item.id,
            status: item.feeStatus,
            paidDate: item.feeStatus === 'paid' ? paymentDate : null,
            statusNote,
            closedAt: null,
          });
        }),
      );
    },
    [],
  );

  const updateAcademicRange = (id: string, field: keyof AcademicRangeForm, value: string) => {
    setAcademicFeeForm((previous) => ({
      ...previous,
      ranges: previous.ranges.map((range) =>
        range.id === id
          ? {
              ...range,
              [field]: field === 'totalAmount' ? value : Number(value),
            }
          : range,
      ),
    }));
  };

  const updateAcademicTerm = (id: string, field: keyof AcademicTermForm, value: string) => {
    setAcademicFeeForm((previous) => ({
      ...previous,
      terms: previous.terms.map((term) =>
        term.id === id
          ? { ...term, [field]: value }
          : term,
      ),
    }));
  };

  const addAcademicRange = () => {
    setAcademicFeeForm((previous) => ({
      ...previous,
      ranges: [...previous.ranges, { id: `range-${Date.now()}`, gradeFrom: 1, gradeTo: 10, totalAmount: '' }],
    }));
  };

  const removeAcademicRange = (id: string) => {
    setAcademicFeeForm((previous) => ({
      ...previous,
      ranges: previous.ranges.length === 1 ? previous.ranges : previous.ranges.filter((range) => range.id !== id),
    }));
  };

  const updateNonAcademicFee = (
    key: string,
    field: keyof Pick<NonAcademicFeeRow, 'title' | 'amount' | 'dueDate' | 'description'>,
    value: string,
  ) => {
    setNonAcademicFees((previous) => previous.map((fee) => fee.key === key ? { ...fee, [field]: value } : fee));
  };

  const syncFeeConfigLocally = useCallback((payload: {
    structure: FeeManagementWorkspace['feeStructures'][number];
    mappings: FeeManagementWorkspace['feeGradeMappings'];
    installments: FeeManagementWorkspace['feeInstallments'];
    assignments: FeeManagementWorkspace['studentFeeAssignments'];
    academicEntries: AcademicFeeEntryRecord[];
    nonAcademicItems: FeeManagementWorkspace['nonAcademicFeeItems'];
  }) => {
    setWorkspace((previous) => {
      if (!previous) return previous;
      return {
        ...previous,
        feeStructures: previous.feeStructures.some((structure) => structure.id === payload.structure.id)
          ? previous.feeStructures
          : [payload.structure, ...previous.feeStructures],
        feeGradeMappings: [
          ...previous.feeGradeMappings,
          ...payload.mappings.filter((mapping) => !previous.feeGradeMappings.some((existing) => existing.id === mapping.id)),
        ],
        feeInstallments: [
          ...previous.feeInstallments,
          ...payload.installments.filter((installment) => !previous.feeInstallments.some((existing) => existing.id === installment.id)),
        ],
        studentFeeAssignments: [
          ...previous.studentFeeAssignments,
          ...payload.assignments.filter((assignment) => !previous.studentFeeAssignments.some((existing) => existing.id === assignment.id)),
        ],
        nonAcademicFeeItems: [
          ...previous.nonAcademicFeeItems,
          ...payload.nonAcademicItems.filter((item) => !previous.nonAcademicFeeItems.some((existing) => existing.id === item.id)),
        ],
      };
    });
    setAcademicFeeEntries((previous) => [
      ...previous,
      ...payload.academicEntries.filter((entry) => !previous.some((existing) => existing.id === entry.id)),
    ]);
  }, []);

  const handleSaveFeeSetup = async (event: FormEvent) => {
    event.preventDefault();
    if (!workspace || !user?.organizationId || !user?.branchId || !canManageFees) return;
    const organizationId = user.organizationId;
    const branchId = user.branchId;
    const createdBy = user.id ?? '';

    const academicYearId = activeAcademicYearId;
    if (!academicYearId) {
      setMessage('Select an academic year before saving the fee structure.');
      return;
    }

    const structureName = academicFeeForm.name.trim() || `Academic Fee ${workspace.academicYears.find((year) => year.id === academicYearId)?.name ?? new Date().getFullYear()}`;
    const configuredRanges = academicFeeForm.ranges
      .map((range) => ({
        ...range,
        gradeFrom: Number(range.gradeFrom),
        gradeTo: Number(range.gradeTo),
        totalAmount: Number(range.totalAmount),
      }))
      .filter((range) => Number.isFinite(range.totalAmount) && range.totalAmount > 0);

    const configuredTerms = academicFeeForm.terms
      .map((term) => ({
        id: term.id,
        name: term.name.trim(),
        amount: Number(term.amount),
        dueDate: term.dueDate,
      }))
      .filter((term) => term.name && Number.isFinite(term.amount) && term.amount > 0 && term.dueDate);

    const invalidRange = configuredRanges.some((range) =>
      !Number.isInteger(range.gradeFrom) ||
      !Number.isInteger(range.gradeTo) ||
      range.gradeFrom < 1 ||
      range.gradeTo > 12 ||
      range.gradeFrom > range.gradeTo,
    );
    if (invalidRange) {
      setMessage('Each grade range must be valid and stay between Grade 1 and Grade 12.');
      return;
    }

    const hasOverlap = configuredRanges.some((range, index) =>
      configuredRanges.some((otherRange, otherIndex) =>
        index !== otherIndex && rangesOverlap(range.gradeFrom, range.gradeTo, otherRange.gradeFrom, otherRange.gradeTo),
      ),
    );
    if (hasOverlap) {
      setMessage('Grade ranges cannot overlap.');
      return;
    }
    if (configuredRanges.length === 0) {
      setMessage('Add at least one grade range with a total fee.');
      return;
    }
    const configuredNonAcademicFees = nonAcademicFees
      .map((fee) => ({
        ...fee,
        title: fee.title.trim(),
        amount: Number(fee.amount),
        description: fee.description.trim(),
      }))
      .filter((fee) => fee.title && Number.isFinite(fee.amount) && fee.amount > 0);

    setSaving(true);
    setMessage('Saving fee configuration...');
    try {
      const academicYearRecord = workspace.academicYears.find((year) => year.id === academicYearId) ?? null;
      const existingStructure = workspace.feeStructures.find((structure) =>
        structure.name.trim().toLowerCase() === structureName.toLowerCase() &&
        (structure.academicYearId ?? '') === academicYearId,
      );

      const feeStructureId = existingStructure
        ? existingStructure.id
        : (await createFeeStructure({
            organizationId,
            branchId,
            name: structureName,
            academicYearId,
          })).feeStructure_insert.id;

      const optimisticStructure = existingStructure ?? {
        id: feeStructureId,
        organizationId,
        branchId,
        name: structureName,
        academicYearId,
        isActive: true,
        createdAt: new Date().toISOString(),
        ...(academicYearRecord
          ? {
              academicYear: {
                id: academicYearRecord.id,
                name: academicYearRecord.name,
              },
            }
          : {}),
      };

      const existingComponents = workspace.feeComponents.filter((component) => component.feeStructureId === feeStructureId);
      if (!existingComponents.some((component) => component.name.trim().toLowerCase() === 'tuition fee')) {
        await createFeeComponent({
          feeStructureId,
          name: 'Tuition Fee',
          type: 'mandatory',
          frequency: 'term_wise',
        });
      }

      const existingMappings = workspace.feeGradeMappings.filter((mapping) => mapping.feeStructureId === feeStructureId);
      const createdMappings = await Promise.all(
        configuredRanges
          .filter((range) => !existingMappings.some((mapping) =>
            mapping.gradeFrom === range.gradeFrom &&
            mapping.gradeTo === range.gradeTo &&
            sameMoney(mapping.totalAmount, range.totalAmount),
          ))
          .map((range) =>
            createFeeGradeMapping({
              feeStructureId,
              gradeFrom: range.gradeFrom,
              gradeTo: range.gradeTo,
              totalAmount: range.totalAmount,
            }).then((result) => ({
              id: result.feeGradeMapping_insert.id,
              feeStructureId,
              gradeFrom: range.gradeFrom,
              gradeTo: range.gradeTo,
              totalAmount: range.totalAmount,
            })),
          ),
      );

      const existingInstallments = workspace.feeInstallments.filter((installment) => installment.feeStructureId === feeStructureId);
      let createdInstallments: FeeManagementWorkspace['feeInstallments'] = [];
      if (configuredTerms.length > 0) {
        createdInstallments = await Promise.all(
          configuredTerms
            .filter((term) => !existingInstallments.some((installment) =>
              installment.name.trim().toLowerCase() === term.name.toLowerCase() &&
              installment.dueDate === term.dueDate &&
              sameMoney(installment.amount, term.amount),
            ))
            .map((term) =>
                createFeeInstallment({
                  feeStructureId,
                  name: term.name,
                  amount: term.amount,
                  dueDate: term.dueDate,
                }).then((result) => ({
                  id: result.feeInstallment_insert.id,
                  feeStructureId,
                  name: term.name,
                  amount: term.amount,
                  dueDate: term.dueDate,
                })),
            ),
        );
      }

      const activeStudents = workspace.students.filter((student) => student.schoolClass.academicYearId === academicYearId);
      const matchingStudents = activeStudents
        .map((student) => ({
          student,
          range: configuredRanges.find((range) =>
            student.schoolClass.grade >= range.gradeFrom && student.schoolClass.grade <= range.gradeTo,
          ) ?? null,
        }))
        .filter((entry): entry is { student: typeof workspace.students[number]; range: (typeof configuredRanges)[number] } => Boolean(entry.range));

      const existingAssignments = new Set(
        workspace.studentFeeAssignments
          .filter((assignment) => assignment.feeStructureId === feeStructureId)
          .map((assignment) => assignment.studentId),
      );
      const existingAcademicEntryKeys = new Set(
        academicFeeEntries
          .filter((entry) => entry.academicYearId === academicYearId)
          .map((entry) => `${entry.studentId}:${entry.name.trim().toLowerCase()}`),
      );

      const createdAssignments: FeeManagementWorkspace['studentFeeAssignments'] = [];
      const createdAcademicEntries: AcademicFeeEntryRecord[] = [];

      await runInChunks(
        matchingStudents.map(({ student, range }) => async () => {
          if (!existingAssignments.has(student.id)) {
            const createdAssignment = await createStudentFeeAssignment({
              studentId: student.id,
              feeStructureId,
              totalAmount: range.totalAmount,
              assignedDate: todayIso(),
            });
            existingAssignments.add(student.id);
            createdAssignments.push({
              id: createdAssignment.studentFeeAssignment_insert.id,
              studentId: student.id,
              feeStructureId,
              totalAmount: range.totalAmount,
              assignedDate: todayIso(),
              student: {
                id: student.id,
                name: student.name,
                admissionNumber: student.admissionNumber,
                parentPhone: student.parentPhone,
                schoolClass: {
                  id: student.schoolClass.id,
                  grade: student.schoolClass.grade,
                  section: student.schoolClass.section,
                  academicYearId: student.schoolClass.academicYearId,
                },
              },
              feeStructure: { id: feeStructureId, name: structureName },
            });
          }
          if (configuredTerms.length > 0) {
            const allocations = allocateTermAmounts(range.totalAmount, configuredTerms);
            for (const [index, term] of configuredTerms.entries()) {
              const entryName = `${structureName} • ${term.name}`;
              const entryKey = `${student.id}:${entryName.trim().toLowerCase()}`;
              if (existingAcademicEntryKeys.has(entryKey)) continue;
              const createdEntry = await createAcademicFeeEntry({
                organizationId,
                branchId,
                academicYearId,
                studentId: student.id,
                classId: student.classId,
                name: entryName,
                amount: allocations[index],
                dueDate: term.dueDate,
                createdBy,
              });
              existingAcademicEntryKeys.add(entryKey);
              createdAcademicEntries.push({
                id: createdEntry.academicFeeEntry_insert.id,
                organizationId,
                branchId,
                academicYearId,
                studentId: student.id,
                classId: student.classId,
                name: entryName,
                amount: allocations[index],
                dueDate: term.dueDate,
                status: 'pending',
                paidDate: null,
                closedAt: null,
                statusNote: null,
                createdBy,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                academicYear: academicYearRecord ? { id: academicYearRecord.id, name: academicYearRecord.name } : { id: academicYearId, name: '' },
                student: {
                  id: student.id,
                  name: student.name,
                  admissionNumber: student.admissionNumber,
                  parentPhone: student.parentPhone,
                  schoolClass: {
                    id: student.schoolClass.id,
                    grade: student.schoolClass.grade,
                    section: student.schoolClass.section,
                  },
                },
                creator: {
                  id: createdBy,
                  name: user.name,
                },
              });
            }
          }
        }),
      );

      const createdNonAcademicItems: FeeManagementWorkspace['nonAcademicFeeItems'] = [];
      for (const fee of configuredNonAcademicFees) {
        const duplicate = workspace.nonAcademicFeeItems.some((item) =>
          item.title.trim().toLowerCase() === fee.title.toLowerCase() &&
          item.category === fee.category &&
          item.dueDate === fee.dueDate,
        );
        if (!duplicate) {
          const createdItem = await createNonAcademicFeeItem({
            organizationId,
            branchId,
            title: fee.title,
            amount: fee.amount,
            dueDate: fee.dueDate,
            category: fee.category,
            description: fee.description || null,
          });
          createdNonAcademicItems.push({
            id: createdItem.nonAcademicFeeItem_insert.id,
            organizationId,
            branchId,
            title: fee.title,
            amount: fee.amount,
            dueDate: fee.dueDate,
            category: fee.category,
            description: fee.description || null,
            isActive: true,
            createdAt: new Date().toISOString(),
          });
        }
      }

      syncFeeConfigLocally({
        structure: optimisticStructure,
        mappings: createdMappings,
        installments: createdInstallments,
        assignments: createdAssignments,
        academicEntries: createdAcademicEntries,
        nonAcademicItems: createdNonAcademicItems,
      });
      await loadData();
      notifySetupChanged();
      setAcademicFeeForm({
        name: '',
        academicYearId,
        ranges: [
          { id: 'range-1-4', gradeFrom: 1, gradeTo: 4, totalAmount: '' },
          { id: 'range-5-7', gradeFrom: 5, gradeTo: 7, totalAmount: '' },
          { id: 'range-8-10', gradeFrom: 8, gradeTo: 10, totalAmount: '' },
        ],
        terms: buildDefaultTerms(),
      });
      setNonAcademicFees((previous) => previous.map((fee) => ({ ...fee, amount: '' })));
      const createdTotalCount = createdAssignments.length + createdAcademicEntries.length + createdNonAcademicItems.length;
      setMessage(
        `${existingStructure ? 'Updated' : 'Saved'} ${structureName}` +
        `${configuredTerms.length > 0 ? ` with ${configuredTerms.length} term${configuredTerms.length === 1 ? '' : 's'}` : ' without locking term splits yet'}` +
        ` and synced it for ${matchingStudents.length} student${matchingStudents.length === 1 ? '' : 's'}. ${createdTotalCount} live records were updated immediately for collection.`,
      );
    } catch (error) {
      console.error(error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setMessage(`Could not save fee configuration: ${errorMessage}`);
    } finally {
      setSaving(false);
    }
  };

  const handleCreateNonAcademicAssignments = async () => {
    if (!user?.organizationId || !user?.branchId || !workspace || !canManageFees) return;
    const title = nonAcademicAssignmentForm.title.trim();
    const amount = Number(nonAcademicAssignmentForm.amount);
    if (!title) {
      setMessage('Fee title is required.');
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      setMessage('Enter a valid non-academic fee amount.');
      return;
    }

    const targetStudents = workspace.students.filter((student) => {
      if (nonAcademicAssignmentForm.target === 'student') {
        return student.id === nonAcademicAssignmentForm.studentId;
      }
      if (nonAcademicAssignmentForm.target === 'selection') {
        return nonAcademicAssignmentForm.selectedStudentIds.includes(student.id);
      }
      return nonAcademicAssignmentForm.classId === 'all' || student.classId === nonAcademicAssignmentForm.classId;
    });

    if (targetStudents.length === 0) {
      setMessage('Select at least one student or class for this fee.');
      return;
    }

    setSaving(true);
    setMessage('');
    try {
      const reusableItem = workspace.nonAcademicFeeItems.find((item) =>
        item.title.trim().toLowerCase() === title.toLowerCase() &&
        item.category === nonAcademicAssignmentForm.category &&
        item.dueDate === nonAcademicAssignmentForm.dueDate &&
        item.amount === amount,
      );

      const feeItemId = reusableItem
        ? reusableItem.id
        : (
            await createNonAcademicFeeItem({
              organizationId: user.organizationId,
              branchId: user.branchId,
              title,
              amount,
              dueDate: nonAcademicAssignmentForm.dueDate,
              category: nonAcademicAssignmentForm.category,
              description: nonAcademicAssignmentForm.description.trim() || null,
            })
          ).nonAcademicFeeItem_insert.id;

      const existingAssignments = new Set(
        workspace.nonAcademicFeeAssignments
          .filter((assignment) => assignment.nonAcademicFeeItemId === feeItemId)
          .map((assignment) => assignment.studentId),
      );

      const eligibleStudents = targetStudents.filter((student) => !existingAssignments.has(student.id));
      await Promise.all(eligibleStudents.map((student) =>
        createNonAcademicFeeAssignment({
          studentId: student.id,
          nonAcademicFeeItemId: feeItemId,
          totalAmount: amount,
          assignedDate: todayIso(),
          status: 'pending',
          statusNote: null,
        }),
      ));

      await loadData();
      setNonAcademicAssignmentForm({
        title: '',
        category: 'other',
        amount: '',
        dueDate: todayIso(),
        description: '',
        target: 'class',
        classId: 'all',
        studentId: '',
        selectedStudentIds: [],
      });
      setMessage(`Assigned ${title} to ${eligibleStudents.length} student${eligibleStudents.length === 1 ? '' : 's'}.`);
    } catch (error) {
      console.error(error);
      setMessage('Could not create the non-academic fee assignment.');
    } finally {
      setSaving(false);
    }
  };

  const handleRecordPayment = async (event: FormEvent) => {
    event.preventDefault();
    if (!workspace || !paymentForm.studentId || !paymentForm.feeItemKey) {
      setMessage(
        paymentForm.studentId
          ? `No ${paymentForm.collectionScope === 'non_academic' ? 'non-academic' : paymentForm.collectionScope === 'academic' ? 'academic' : 'pending'} due is available for this student.`
          : 'Select a pending student before recording payment.',
      );
      return;
    }
    const selectedItem = (settledItemsByStudent.get(paymentForm.studentId) ?? [])
      .find((item) => settledItemKey(item) === paymentForm.feeItemKey) ?? null;
    if (!selectedItem) {
      setMessage('Select a pending student before recording payment.');
      return;
    }

    const amount = Number(paymentForm.amountPaid);
    if (!Number.isFinite(amount) || amount <= 0) {
      setMessage('Enter a valid payment amount.');
      return;
    }
    if (amount > selectedItem.balanceAmount) {
      setMessage(`Payment cannot exceed the selected due amount (${formatCurrency(selectedItem.balanceAmount)}).`);
      return;
    }

    setSaving(true);
    setMessage('');
    try {
      const student = workspace.students.find((entry) => entry.id === paymentForm.studentId) ?? null;
      const parentUserId = student?.parent?.id ?? null;
      await recordFeePayment({
        studentId: paymentForm.studentId,
        amountPaid: amount,
        paymentDate: paymentForm.paymentDate,
        paymentMode: paymentForm.paymentMode,
        reference: encodeFeePaymentReference(selectedItem, paymentForm.reference),
        feeTitle: selectedItem.title,
        feeCategory: selectedItem.kind,
        subtotalAmount: selectedItem.amount,
        discountAmount: Math.max(selectedItem.amount - selectedItem.balanceAmount - selectedItem.paidAmount, 0),
        balanceAfterPayment: roundCurrency(selectedItem.balanceAmount - amount),
        receiptMetadata: JSON.stringify({
          itemId: selectedItem.id,
          itemKind: selectedItem.kind,
          academicYearId: currentAcademicYearId,
          studentName: student?.name ?? '',
          admissionNumber: student?.admissionNumber ?? '',
          classLabel: student?.schoolClass ? `Grade ${student.schoolClass.grade}-${student.schoolClass.section}` : '',
        }),
        gatewayProvider: paymentForm.paymentMode.toLowerCase() === 'upi' ? 'upi' : 'offline',
        gatewayStatus: paymentForm.paymentMode.toLowerCase() === 'upi' ? 'pending' : 'not_applicable',
      });
      if (parentUserId) {
        await createNotification({
          userId: parentUserId,
          title: 'Fee receipt ready',
          message: `Receipt for ${formatCurrency(amount)} paid towards ${selectedItem.title} is ready to download.`,
          type: 'fee_receipt',
          studentId: paymentForm.studentId,
          clickAction: 'fee_receipts',
          metadata: JSON.stringify({
            itemId: selectedItem.id,
            itemKind: selectedItem.kind,
            amount,
          }),
        }).catch((error) => {
          console.warn('Fee receipt notification skipped:', error);
        });
      }
      const refreshed = await loadData({ silent: true });
      if (refreshed) {
        await syncStudentFeeStatuses(
          paymentForm.studentId,
          refreshed.workspace,
          refreshed.academicFeeEntries,
          paymentForm.paymentDate,
        );
        await loadData({ silent: true });
      }
      setMessage(`Recorded ${formatCurrency(amount)} against ${selectedItem.title}. Dashboard and reminder status are now refreshed.`);
      setCollectionDialog({ open: false, studentId: '' });
      setPaymentForm({
        studentId: '',
        feeItemKey: '',
        collectionScope: 'academic',
        amountPaid: '',
        paymentDate: todayIso(),
        paymentMode: 'upi',
        reference: '',
      });
    } catch (error) {
      console.error(error);
      setMessage('Could not record payment.');
    } finally {
      setSaving(false);
    }
  };

  const handleCollectFeeForStudent = (studentId: string) => {
    const studentItems = (settledItemsByStudent.get(studentId) ?? []).filter((item) => item.balanceAmount > 0);
    const scopedItem = studentItems.find((item) => matchesCollectionScope(item, paymentForm.collectionScope)) ?? null;
    const nextItem = scopedItem ?? studentItems[0] ?? null;
    setPaymentForm({
      studentId,
      feeItemKey: nextItem ? settledItemKey(nextItem) : '',
      collectionScope: scopedItem ? paymentForm.collectionScope : (nextItem?.kind ?? 'academic'),
      amountPaid: nextItem ? String(nextItem.balanceAmount) : '',
      paymentDate: todayIso(),
      paymentMode: 'upi',
      reference: '',
    });
    setMessage(
      nextItem
        ? `Student loaded into the collection form for ${nextItem.kind === 'academic' ? 'academic' : 'non-academic'} fee collection.`
        : 'This student does not have any active pending dues.',
    );
    setCollectionDialog({ open: Boolean(nextItem), studentId });
  };

  const handleDownloadLatestReceipt = async (studentId: string) => {
    const receipt = (workspace?.feeReceipts ?? [])
      .filter((entry) => entry.studentId === studentId)
      .sort((left, right) => new Date(right.issuedAt).getTime() - new Date(left.issuedAt).getTime())[0];
    if (!receipt) {
      setMessage('No receipt is available for this student yet.');
      return;
    }
    try {
      downloadReceiptPdf(receipt);
      await markFeeReceiptDownloaded(receipt.id);
      const parentUserId = workspace?.students.find((student) => student.id === receipt.studentId)?.parent?.id ?? null;
      if (parentUserId) {
        await createNotification({
          userId: parentUserId,
          title: 'Fee receipt downloaded',
          message: `${receipt.receiptNumber} was downloaded from the school fee dashboard.`,
          type: 'fee_receipt_downloaded',
          studentId: receipt.studentId,
          clickAction: 'fee_receipts',
          metadata: JSON.stringify({ receiptId: receipt.id, receiptNumber: receipt.receiptNumber }),
        }).catch((error) => {
          console.warn('Receipt download notification skipped:', error);
        });
      }
      await loadData({ silent: true });
      setMessage(`Downloaded receipt ${receipt.receiptNumber}.`);
    } catch (error) {
      console.error(error);
      setMessage('Could not download the receipt PDF.');
    }
  };

  const sendReminderForStudents = useCallback(async (studentIds: string[]) => {
    if (!workspace || studentIds.length === 0) return 0;
    const drafts = studentIds
      .map((studentId) => {
        const student = workspace.students.find((entry) => entry.id === studentId);
        if (!student) return null;
        return buildReminderDraft(student, settledFeeItems);
      })
      .filter((draft): draft is StudentReminderDraft => Boolean(draft));

    if (drafts.length === 0) return 0;

    await Promise.all(drafts.map((draft) =>
      createFeeReminder({
        studentId: draft.studentId,
        message: draft.message,
        status: 'active',
        category: draft.category,
      }),
    ));
    return drafts.length;
  }, [settledFeeItems, workspace]);

  const handleSendReminderForStudent = async (studentId: string) => {
    if (!workspace) return;
    setSaving(true);
    setMessage('');
    try {
      const sentCount = await sendReminderForStudents([studentId]);
      await loadData({ silent: true });
      setMessage(
        sentCount > 0
          ? 'Reminder sent with live due amount and due date.'
          : 'This student does not have any active pending dues.',
      );
    } catch (error) {
      console.error(error);
      setMessage('Could not send the reminder.');
    } finally {
      setSaving(false);
    }
  };

  const handleSendReminders = async () => {
    if (!workspace) return;
    const targetStudentIds = workspace.students
      .filter((student) => {
        const hasPending = (settledItemsByStudent.get(student.id) ?? []).some((item) => item.balanceAmount > 0);
        if (!hasPending) return false;
        if (reminderForm.target === 'student') return student.id === reminderForm.studentId;
        if (reminderForm.target === 'class') return reminderForm.classId === 'all' || student.classId === reminderForm.classId;
        return true;
      })
      .map((student) => student.id);

    setSaving(true);
    setMessage('');
    try {
      const sentCount = await sendReminderForStudents(targetStudentIds);
      await loadData({ silent: true });
      setMessage(
        sentCount > 0
          ? `Reminder sent for ${sentCount} student${sentCount === 1 ? '' : 's'}.`
          : 'No pending-fee students match the selected reminder target.',
      );
    } catch (error) {
      console.error(error);
      setMessage('Could not send reminders.');
    } finally {
      setSaving(false);
    }
  };

  if (!canManageFees && user?.role !== 'parent') {
    return (
      <section style={cardStyle}>
        <h1 style={{ color: '#f8fafc', marginTop: 0 }}>Fees</h1>
        <p style={{ color: '#cbd5e1' }}>Fees are restricted to Principal and Accountant roles. Parents can view fee summaries in the parent app.</p>
      </section>
    );
  }

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <LoadingOverlay visible={loading} message="Loading fee management…" hint="Fetching fee structures, students, and payment data." />
      <LoadingOverlay visible={saving} message="Processing fee operation…" hint="Saving fee configuration or recording payment." />
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div>
          <p style={{ margin: 0, color: '#60a5fa', fontSize: 12, fontWeight: 900, letterSpacing: 1, textTransform: 'uppercase' }}>Financial system</p>
          <h1 style={{ margin: '4px 0 0', color: '#1e293b', fontSize: 28, fontWeight: 900 }}>Fee Management</h1>
          <p style={{ margin: '8px 0 0', color: '#475569', fontSize: 13, fontWeight: 600, maxWidth: 760 }}>
            Configure term-wise fee structures, collect against specific due items, and send reminders that stay in sync with live pending balances.
          </p>
        </div>
        {activeTab === 'config' && (
          <button type="button" onClick={() => navigate('/timetable')} style={secondaryButtonStyle}>
            Continue to Timetable
          </button>
        )}
      </div>

      <section style={{ ...cardStyle, padding: 8, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {[
          ['collect', 'Collect Fee', 'Live totals, term dues, payment history, reminders'] as const,
          ['config', 'Config Fee', 'Create grade-mapped term structures and assign them'] as const,
        ].map(([tab, label, help]) => (
          <button
            key={tab}
            type="button"
            onClick={() => selectTab(tab)}
            style={{
              flex: '1 1 260px',
              border: '1px solid',
              borderColor: activeTab === tab ? '#60a5fa' : 'rgba(148, 163, 184, 0.18)',
              borderRadius: 14,
              background: activeTab === tab ? 'rgba(37, 99, 235, 0.24)' : 'rgba(30, 41, 59, 0.58)',
              color: '#f8fafc',
              padding: '13px 15px',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <span style={{ display: 'block', fontWeight: 900 }}>{label}</span>
            <span style={{ display: 'block', color: '#94a3b8', fontSize: 12, marginTop: 3 }}>{help}</span>
          </button>
        ))}
      </section>

      {message && (
        <div ref={messageRef} style={{ ...cardStyle, borderColor: 'rgba(245, 158, 11, 0.42)', color: '#fde68a' }}>
          {message}
        </div>
      )}

      {activeTab === 'collect' && (
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 14 }}>
          {[
            ['Active Fee Structures', metrics.activeStructures.toString()],
            ['Total Fee', formatCurrency(metrics.totalFee)],
            ['Collected', formatCurrency(metrics.totalPaid)],
            ['Remaining', formatCurrency(metrics.totalRemaining)],
            ['Discounts', formatCurrency(metrics.discountTotal)],
            ['Pending Students', metrics.pendingStudents.toString()],
          ].map(([label, value]) => (
            <div key={label} style={cardStyle}>
              <p style={{ margin: 0, color: '#94a3b8', fontSize: 12, fontWeight: 800 }}>{label}</p>
              <p style={{ margin: '8px 0 0', color: '#f8fafc', fontSize: 22, fontWeight: 900 }}>{value}</p>
            </div>
          ))}
        </section>
      )}

      {activeTab === 'config' && (
        <section style={{ ...cardStyle, display: 'grid', gap: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}>
            <div>
              <p style={{ margin: 0, color: '#60a5fa', fontSize: 12, fontWeight: 900, letterSpacing: 1, textTransform: 'uppercase' }}>Term-wise setup</p>
              <h2 style={{ margin: '4px 0 0', color: '#f8fafc', fontSize: 20 }}>Fee Configuration</h2>
              <p style={{ margin: '6px 0 0', color: '#94a3b8', fontSize: 13, maxWidth: 760 }}>
                Create one academic fee structure, split it by terms, map total fee by grade range, and generate per-student due entries immediately.
              </p>
            </div>
            <button type="button" onClick={() => navigate('/timetable')} style={secondaryButtonStyle}>
              Continue to Timetable
            </button>
          </div>

          <form onSubmit={handleSaveFeeSetup} style={{ display: 'grid', gap: 18 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 12 }}>
              <div>
                <label style={labelStyle}>Fee Structure Name</label>
                <input
                  style={inputStyle}
                  value={academicFeeForm.name}
                  onChange={(event) => setAcademicFeeForm((previous) => ({ ...previous, name: event.target.value }))}
                  placeholder="Academic Fee 2026-27"
                  disabled={saving}
                />
              </div>
              <div>
                <label style={labelStyle}>Academic Year</label>
                <select
                  style={inputStyle}
                  value={academicFeeForm.academicYearId}
                  onChange={(event) => setAcademicFeeForm((previous) => ({ ...previous, academicYearId: event.target.value }))}
                  disabled={saving}
                >
                  {(workspace?.academicYears ?? []).map((year) => (
                    <option key={year.id} value={year.id}>{year.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gap: 12 }}>
              <div>
                <p style={{ margin: 0, color: '#f8fafc', fontWeight: 900 }}>Grade totals</p>
                <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: 12 }}>
                  Define the full annual fee for each grade range. The term split below is used to divide this total into due entries.
                </p>
              </div>
              {academicFeeForm.ranges.map((range) => (
                <div key={range.id} style={{ display: 'grid', gridTemplateColumns: '140px 140px minmax(180px, 1fr) auto', gap: 10, alignItems: 'end' }}>
                  <div>
                    <label style={labelStyle}>Grade From</label>
                    <input style={inputStyle} type="number" min={1} max={12} value={range.gradeFrom} onChange={(event) => updateAcademicRange(range.id, 'gradeFrom', event.target.value)} disabled={saving} />
                  </div>
                  <div>
                    <label style={labelStyle}>Grade To</label>
                    <input style={inputStyle} type="number" min={1} max={12} value={range.gradeTo} onChange={(event) => updateAcademicRange(range.id, 'gradeTo', event.target.value)} disabled={saving} />
                  </div>
                  <div>
                    <label style={labelStyle}>Total Fee</label>
                    <input style={inputStyle} type="number" min={0} value={range.totalAmount} onChange={(event) => updateAcademicRange(range.id, 'totalAmount', event.target.value)} placeholder="100000" disabled={saving} />
                  </div>
                  <button type="button" onClick={() => removeAcademicRange(range.id)} style={secondaryButtonStyle} disabled={saving || academicFeeForm.ranges.length === 1}>
                    Remove
                  </button>
                </div>
              ))}
              <button type="button" onClick={addAcademicRange} style={{ ...secondaryButtonStyle, justifySelf: 'start' }} disabled={saving}>
                Add Grade Range
              </button>
            </div>

            <div style={{ display: 'grid', gap: 12 }}>
              <div>
                <p style={{ margin: 0, color: '#f8fafc', fontWeight: 900 }}>Optional term split</p>
                <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: 12 }}>
                  Leave this blank if the school wants to decide its 3-4 terms later. We will still save the academic fee total now and collections can continue against the full academic fee until terms are finalized.
                </p>
              </div>
              {academicFeeForm.terms.map((term) => (
                <div key={term.id} style={{ display: 'grid', gridTemplateColumns: 'minmax(180px, 1fr) 180px 180px', gap: 10 }}>
                  <div>
                    <label style={labelStyle}>Term Name</label>
                    <input style={inputStyle} value={term.name} onChange={(event) => updateAcademicTerm(term.id, 'name', event.target.value)} disabled={saving} />
                  </div>
                  <div>
                    <label style={labelStyle}>Term Amount</label>
                    <input style={inputStyle} type="number" min={0} value={term.amount} onChange={(event) => updateAcademicTerm(term.id, 'amount', event.target.value)} disabled={saving} />
                  </div>
                  <div>
                    <label style={labelStyle}>Due Date</label>
                    <input style={inputStyle} type="date" value={term.dueDate} onChange={(event) => updateAcademicTerm(term.id, 'dueDate', event.target.value)} disabled={saving} />
                  </div>
                </div>
              ))}
              <p style={{ margin: 0, color: '#94a3b8', fontSize: 12 }}>
                If no term amount is entered here, the fee setup will save as a total academic fee only.
              </p>
            </div>

            <div style={{ display: 'grid', gap: 12 }}>
              <div>
                <p style={{ margin: 0, color: '#f8fafc', fontWeight: 900 }}>Optional non-academic fee heads</p>
                <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: 12 }}>
                  Leave amount empty for anything that is not needed right now.
                </p>
              </div>
              {nonAcademicFees.map((fee) => (
                <div key={fee.key} style={{ display: 'grid', gridTemplateColumns: 'minmax(180px, 1fr) 150px 180px minmax(220px, 1fr)', gap: 10 }}>
                  <div>
                    <label style={labelStyle}>Title</label>
                    <input style={inputStyle} value={fee.title} onChange={(event) => updateNonAcademicFee(fee.key, 'title', event.target.value)} disabled={saving} />
                  </div>
                  <div>
                    <label style={labelStyle}>Amount</label>
                    <input style={inputStyle} type="number" min={0} value={fee.amount} onChange={(event) => updateNonAcademicFee(fee.key, 'amount', event.target.value)} disabled={saving} />
                  </div>
                  <div>
                    <label style={labelStyle}>Due Date</label>
                    <input style={inputStyle} type="date" value={fee.dueDate} onChange={(event) => updateNonAcademicFee(fee.key, 'dueDate', event.target.value)} disabled={saving} />
                  </div>
                  <div>
                    <label style={labelStyle}>Description</label>
                    <input style={inputStyle} value={fee.description} onChange={(event) => updateNonAcademicFee(fee.key, 'description', event.target.value)} disabled={saving} />
                  </div>
                </div>
              ))}
            </div>

            <button type="submit" style={{ ...primaryButtonStyle, justifySelf: 'start', opacity: saving ? 0.55 : 1 }} disabled={saving}>
              {saving ? 'Saving...' : 'Save Fee Configuration'}
            </button>
          </form>

          <div style={{ ...cardStyle, padding: 0, background: 'transparent', border: 'none', boxShadow: 'none' }}>
            <h3 style={{ margin: 0, color: '#f8fafc', fontSize: 18 }}>Create Non-Academic Fee</h3>
            <p style={{ margin: '8px 0 0', color: '#94a3b8', fontSize: 12 }}>
              Configure transport, trip, building, or other non-academic fee collections here. Collection happens separately in the collect tab.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12, marginTop: 16 }}>
              <div>
                <label style={labelStyle}>Title</label>
                <input style={inputStyle} value={nonAcademicAssignmentForm.title} onChange={(event) => setNonAcademicAssignmentForm((previous) => ({ ...previous, title: event.target.value }))} placeholder="Trip Fee" />
              </div>
              <div>
                <label style={labelStyle}>Amount</label>
                <input style={inputStyle} type="number" min={0} value={nonAcademicAssignmentForm.amount} onChange={(event) => setNonAcademicAssignmentForm((previous) => ({ ...previous, amount: event.target.value }))} />
              </div>
              <div>
                <label style={labelStyle}>Due Date</label>
                <input style={inputStyle} type="date" value={nonAcademicAssignmentForm.dueDate} onChange={(event) => setNonAcademicAssignmentForm((previous) => ({ ...previous, dueDate: event.target.value }))} />
              </div>
              <div>
                <label style={labelStyle}>Category</label>
                <select style={inputStyle} value={nonAcademicAssignmentForm.category} onChange={(event) => setNonAcademicAssignmentForm((previous) => ({ ...previous, category: event.target.value }))}>
                  <option value="transportation">Transportation</option>
                  <option value="trip">Trip</option>
                  <option value="building">Building</option>
                  <option value="donation">Donation</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '180px 220px 220px minmax(0, 1fr) auto', gap: 12, marginTop: 12, alignItems: 'end' }}>
              <div>
                <label style={labelStyle}>Target</label>
                <select style={inputStyle} value={nonAcademicAssignmentForm.target} onChange={(event) => setNonAcademicAssignmentForm((previous) => ({ ...previous, target: event.target.value as NonAcademicTarget }))}>
                  <option value="class">Class</option>
                  <option value="student">Single student</option>
                  <option value="selection">Selected students</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Class</label>
                <select style={inputStyle} value={nonAcademicAssignmentForm.classId} onChange={(event) => setNonAcademicAssignmentForm((previous) => ({ ...previous, classId: event.target.value }))} disabled={nonAcademicAssignmentForm.target === 'student'}>
                  <option value="all">All classes</option>
                  {currentAcademicYearClasses.map((schoolClass) => (
                    <option key={schoolClass.id} value={schoolClass.id}>Grade {schoolClass.grade}-{schoolClass.section}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Student</label>
                <select style={inputStyle} value={nonAcademicAssignmentForm.studentId} onChange={(event) => setNonAcademicAssignmentForm((previous) => ({ ...previous, studentId: event.target.value }))} disabled={nonAcademicAssignmentForm.target !== 'student'}>
                  <option value="">Select student</option>
                  {(workspace?.students ?? [])
                    .filter((student) => student.schoolClass.academicYearId === currentAcademicYearId)
                    .map((student) => (
                    <option key={student.id} value={student.id}>{student.name} · {student.admissionNumber || 'No admission no.'}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Description</label>
                <input style={inputStyle} value={nonAcademicAssignmentForm.description} onChange={(event) => setNonAcademicAssignmentForm((previous) => ({ ...previous, description: event.target.value }))} placeholder="Optional note for parents" />
              </div>
              <button type="button" onClick={handleCreateNonAcademicAssignments} style={primaryButtonStyle} disabled={saving}>
                Assign Fee
              </button>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'collect' && (
        <>
          <section style={cardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap', alignItems: 'end' }}>
              <div>
                <h2 style={{ margin: 0, color: '#f8fafc', fontSize: 18 }}>Payment Tracking Dashboard</h2>
                <p style={{ margin: '6px 0 0', color: '#94a3b8', fontSize: 12 }}>
                  Choose an academic year, then collect against the exact pending term or non-academic due. Paid and closed entries stay synced after collection.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <select
                  style={{ ...inputStyle, width: 190 }}
                  value={currentAcademicYearId}
                  onChange={(event) => {
                    setCollectionAcademicYearId(event.target.value);
                    setSelectedClassId('all');
                    setStudentSearch('');
                  }}
                >
                  {(workspace?.academicYears ?? []).map((year) => (
                    <option key={year.id} value={year.id}>{year.name}{year.isActive ? ' · Active' : ''}</option>
                  ))}
                </select>
                <select style={{ ...inputStyle, width: 180 }} value={selectedClassId} onChange={(event) => setSelectedClassId(event.target.value)}>
                  <option value="all">All classes</option>
                  {currentAcademicYearClasses.map((schoolClass) => (
                    <option key={schoolClass.id} value={schoolClass.id}>Grade {schoolClass.grade}-{schoolClass.section}</option>
                  ))}
                </select>
                <input style={{ ...inputStyle, width: 260 }} value={studentSearch} onChange={(event) => setStudentSearch(event.target.value)} placeholder="Search student / admission / phone" />
              </div>
            </div>

            <div style={{ marginTop: 16 }}>
              <StudentFeeDashboard
                rows={paginatedFeeRows}
                onCollectFee={handleCollectFeeForStudent}
                onSendReminder={(studentId) => { void handleSendReminderForStudent(studentId); }}
                onDownloadReceipt={(studentId) => { void handleDownloadLatestReceipt(studentId); }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginTop: 16, flexWrap: 'wrap' }}>
                <p style={{ margin: 0, color: '#94a3b8', fontSize: 12 }}>
                  Showing {feeRows.length === 0 ? 0 : (feeRowsPage - 1) * FEE_ROWS_PAGE_SIZE + 1}
                  {' '}to {Math.min(feeRowsPage * FEE_ROWS_PAGE_SIZE, feeRows.length)} of {feeRows.length} selected academic year students
                </p>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <button type="button" onClick={() => setFeeRowsPage((current) => Math.max(1, current - 1))} style={secondaryButtonStyle} disabled={feeRowsPage === 1}>
                    Previous
                  </button>
                  <span style={{ color: '#e2e8f0', fontSize: 12, fontWeight: 800 }}>
                    Page {feeRowsPage} / {feeRowsTotalPages}
                  </span>
                  <button type="button" onClick={() => setFeeRowsPage((current) => Math.min(feeRowsTotalPages, current + 1))} style={secondaryButtonStyle} disabled={feeRowsPage === feeRowsTotalPages}>
                    Next
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section style={cardStyle}>
            <h2 style={{ margin: 0, color: '#f8fafc', fontSize: 18 }}>Reminder Center</h2>
            <p style={{ margin: '8px 0 0', color: '#94a3b8', fontSize: 12 }}>
              Every reminder uses the live student name, due amount, due term, and due date. When the balance reaches zero, the reminder shows as closed automatically.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr 1fr auto', gap: 12, marginTop: 14, alignItems: 'end' }}>
              <div>
                <label style={labelStyle}>Target</label>
                <select style={inputStyle} value={reminderForm.target} onChange={(event) => setReminderForm((previous) => ({ ...previous, target: event.target.value as ReminderTarget }))}>
                  <option value="all_pending">All pending</option>
                  <option value="class">Class</option>
                  <option value="student">Specific student</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Class</label>
                <select style={inputStyle} value={reminderForm.classId} onChange={(event) => setReminderForm((previous) => ({ ...previous, classId: event.target.value }))} disabled={reminderForm.target !== 'class'}>
                  <option value="all">All classes</option>
                  {currentAcademicYearClasses.map((schoolClass) => (
                    <option key={schoolClass.id} value={schoolClass.id}>Grade {schoolClass.grade}-{schoolClass.section}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Student</label>
                <select style={inputStyle} value={reminderForm.studentId} onChange={(event) => setReminderForm((previous) => ({ ...previous, studentId: event.target.value }))} disabled={reminderForm.target !== 'student'}>
                  <option value="">Select student</option>
                  {feeRows.filter((row) => row.remaining > 0).map((row) => (
                    <option key={row.student.id} value={row.student.id}>{row.student.name}</option>
                  ))}
                </select>
              </div>
              <button type="button" onClick={handleSendReminders} style={primaryButtonStyle} disabled={saving}>Send Reminder</button>
            </div>

            <div style={{ display: 'grid', gap: 10, marginTop: 16 }}>
              {reminderRows.length === 0 ? (
                <div style={{ padding: 16, borderRadius: 16, background: 'rgba(30,41,59,0.58)', color: '#cbd5e1' }}>
                  No reminders have been sent yet for this branch.
                </div>
              ) : (
                reminderRows.map((row) => (
                  <div
                    key={row.student.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'minmax(0, 1.5fr) minmax(160px, 0.8fr) minmax(180px, 0.8fr) minmax(140px, 0.7fr)',
                      gap: 12,
                      alignItems: 'center',
                      padding: 14,
                      borderRadius: 14,
                      background: 'rgba(30,41,59,0.62)',
                    }}
                  >
                    <div>
                      <div style={{ color: '#f8fafc', fontWeight: 800 }}>
                        {row.student.name} · {row.dueTitle || 'No pending item'}
                      </div>
                      <div style={{ color: '#cbd5e1', fontSize: 13, marginTop: 4 }}>
                        {row.latestMessage || 'No reminder sent yet for this student.'}
                      </div>
                    </div>
                    <div>
                      <div style={{ color: '#94a3b8', fontSize: 12, fontWeight: 800 }}>Due Amount</div>
                      <div style={{ color: '#f8fafc', fontWeight: 900, marginTop: 4 }}>{formatCurrency(row.dueAmount)}</div>
                    </div>
                    <div>
                      <div style={{ color: '#94a3b8', fontSize: 12, fontWeight: 800 }}>Due Date</div>
                      <div style={{ color: '#e2e8f0', fontWeight: 700, marginTop: 4 }}>
                        {row.dueDate ? new Date(row.dueDate).toLocaleDateString('en-IN') : 'No active due'}
                      </div>
                      <div style={{ color: '#94a3b8', fontSize: 12, marginTop: 4 }}>
                        {row.latestSentAt ? `Last sent ${new Date(row.latestSentAt).toLocaleString('en-IN')}` : 'Not sent yet'}
                      </div>
                    </div>
                    <div>
                      <div style={{ color: '#94a3b8', fontSize: 12, fontWeight: 800 }}>Status</div>
                      <div style={{ color: row.reminderStatus === 'active' ? '#fbbf24' : '#86efac', fontWeight: 900, textTransform: 'uppercase', marginTop: 4 }}>
                        {row.reminderStatus}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </>
      )}

      {collectionDialog.open && collectionStudent && collectionRow && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="collect-fee-title"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            display: 'grid',
            placeItems: 'center',
            padding: 20,
            background: 'rgba(2, 6, 23, 0.72)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <form
            onSubmit={handleRecordPayment}
            style={{
              ...cardStyle,
              width: 'min(720px, 100%)',
              maxHeight: '90vh',
              overflowY: 'auto',
              borderColor: 'rgba(96, 165, 250, 0.42)',
              boxShadow: '0 30px 90px rgba(0, 0, 0, 0.42)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'flex-start' }}>
              <div>
                <p style={{ margin: 0, color: '#60a5fa', fontSize: 12, fontWeight: 900, letterSpacing: 1, textTransform: 'uppercase' }}>Fee collection</p>
                <h2 id="collect-fee-title" style={{ margin: '4px 0 0', color: '#f8fafc', fontSize: 22 }}>Collect Fee</h2>
                <p style={{ margin: '8px 0 0', color: '#94a3b8', fontSize: 13 }}>
                  Record payment against the selected term or due item. Balances update immediately after collection.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCollectionDialog({ open: false, studentId: '' })}
                style={{ ...secondaryButtonStyle, padding: '8px 12px' }}
                disabled={saving}
              >
                Cancel
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 12, marginTop: 18 }}>
              <div style={{ padding: 14, borderRadius: 14, background: 'rgba(15, 23, 42, 0.72)' }}>
                <div style={{ color: '#94a3b8', fontSize: 12, fontWeight: 800 }}>Student</div>
                <div style={{ color: '#f8fafc', fontWeight: 900, marginTop: 5 }}>{collectionStudent.name}</div>
                <div style={{ color: '#cbd5e1', fontSize: 12, marginTop: 4 }}>
                  Adm No: {collectionStudent.admissionNumber || 'Not assigned'}
                </div>
              </div>
              <div style={{ padding: 14, borderRadius: 14, background: 'rgba(15, 23, 42, 0.72)' }}>
                <div style={{ color: '#94a3b8', fontSize: 12, fontWeight: 800 }}>Class & Section</div>
                <div style={{ color: '#f8fafc', fontWeight: 900, marginTop: 5 }}>
                  Grade {collectionStudent.schoolClass.grade}-{collectionStudent.schoolClass.section}
                </div>
              </div>
              <div style={{ padding: 14, borderRadius: 14, background: 'rgba(15, 23, 42, 0.72)' }}>
                <div style={{ color: '#94a3b8', fontSize: 12, fontWeight: 800 }}>Remaining</div>
                <div style={{ color: collectionRow.remaining > 0 ? '#fca5a5' : '#86efac', fontWeight: 900, marginTop: 5 }}>
                  {formatCurrency(collectionRow.remaining)}
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginTop: 14 }}>
              {[
                ['Total Fee', formatCurrency(collectionRow.totalFee)],
                ['Paid Amount', formatCurrency(collectionRow.paid)],
                ['Remaining Amount', formatCurrency(collectionRow.remaining)],
              ].map(([label, value]) => (
                <div key={label} style={{ padding: 14, borderRadius: 14, border: '1px solid rgba(148, 163, 184, 0.18)' }}>
                  <div style={{ color: '#94a3b8', fontSize: 12, fontWeight: 800 }}>{label}</div>
                  <div style={{ color: '#f8fafc', fontSize: 18, fontWeight: 900, marginTop: 5 }}>{value}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginTop: 18 }}>
              <div>
                <label style={labelStyle}>Fee Type</label>
                <select
                  style={inputStyle}
                  value={paymentForm.collectionScope}
                  onChange={(event) => setPaymentForm((previous) => ({ ...previous, collectionScope: event.target.value as CollectionScope }))}
                  disabled={saving}
                >
                  <option value="academic">Academic Fee</option>
                  <option value="non_academic">Non-Academic Fee</option>
                  <option value="any">Any Pending Fee</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Term Selection</label>
                <select
                  style={inputStyle}
                  value={paymentForm.feeItemKey}
                  onChange={(event) => setPaymentForm((previous) => ({ ...previous, feeItemKey: event.target.value }))}
                  disabled={saving || pendingItemsForSelectedStudent.length === 0}
                >
                  {pendingItemsForSelectedStudent.length === 0 ? (
                    <option value="">No pending dues for this type</option>
                  ) : (
                    pendingItemsForSelectedStudent.map((item, index) => (
                      <option key={settledItemKey(item)} value={settledItemKey(item)}>
                        {formatCollectionDueLabel(item, index)}
                      </option>
                    ))
                  )}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Amount to Collect</label>
                <input
                  style={inputStyle}
                  type="number"
                  min={0}
                  max={selectedCollectionItem?.balanceAmount ?? undefined}
                  value={paymentForm.amountPaid}
                  onChange={(event) => setPaymentForm((previous) => ({ ...previous, amountPaid: event.target.value }))}
                  disabled={saving || !selectedCollectionItem}
                />
              </div>
              <div>
                <label style={labelStyle}>Payment Date</label>
                <input
                  style={inputStyle}
                  type="date"
                  value={paymentForm.paymentDate}
                  onChange={(event) => setPaymentForm((previous) => ({ ...previous, paymentDate: event.target.value }))}
                  disabled={saving}
                />
              </div>
              <div>
                <label style={labelStyle}>Payment Mode</label>
                <select
                  style={inputStyle}
                  value={paymentForm.paymentMode}
                  onChange={(event) => setPaymentForm((previous) => ({ ...previous, paymentMode: event.target.value }))}
                  disabled={saving}
                >
                  <option value="upi">UPI</option>
                  <option value="cash">Cash</option>
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="card">Card</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Reference</label>
                <input
                  style={inputStyle}
                  value={paymentForm.reference}
                  onChange={(event) => setPaymentForm((previous) => ({ ...previous, reference: event.target.value }))}
                  placeholder="Txn ID / receipt"
                  disabled={saving}
                />
              </div>
            </div>

            {selectedCollectionItem && (
              <p style={{ margin: '12px 0 0', color: '#cbd5e1', fontSize: 12 }}>
                Selected due: {selectedCollectionItem.title} · Pending {formatCurrency(selectedCollectionItem.balanceAmount)}
              </p>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20 }}>
              <button
                type="button"
                onClick={() => setCollectionDialog({ open: false, studentId: '' })}
                style={secondaryButtonStyle}
                disabled={saving}
              >
                Cancel
              </button>
              <button type="submit" style={primaryButtonStyle} disabled={saving || !selectedCollectionItem}>
                {saving ? 'Collecting...' : 'Collect Fee'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
