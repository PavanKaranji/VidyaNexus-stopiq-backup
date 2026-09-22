import type {
  AcademicFeeEntryRecord,
  FeeManagementWorkspace,
  NonAcademicFeeAssignmentRecord,
} from '../../services/feeApi';

export type FeeStatus = 'pending' | 'partially_paid' | 'paid';
export type ReminderStatus = 'active' | 'closed';

export type SettledFeeItem = {
  id: string;
  kind: 'academic' | 'non_academic';
  studentId: string;
  academicYearId: string;
  title: string;
  amount: number;
  grossAmount: number;
  discountAmount: number;
  dueDate: string;
  sourceStatus: string;
  paidAmount: number;
  balanceAmount: number;
  feeStatus: FeeStatus;
  reminderStatus: ReminderStatus;
};

export type FeePaymentReferenceTarget = {
  kind: SettledFeeItem['kind'];
  itemId: string;
  title: string;
  plainReference: string;
};

const PAYMENT_REFERENCE_PREFIX = 'VNFI';
const SOURCE_STATUS_RANK: Record<string, number> = {
  pending: 0,
  partially_paid: 1,
  paid: 2,
  closed: 3,
};

function settledFeeItemKey(kind: SettledFeeItem['kind'], id: string) {
  return `${kind}:${id}`;
}

export function encodeFeePaymentReference(item: SettledFeeItem, reference: string) {
  const payload = {
    prefix: PAYMENT_REFERENCE_PREFIX,
    kind: item.kind,
    itemId: item.id,
    title: item.title,
    reference: reference.trim(),
  };
  return JSON.stringify(payload);
}

export function decodeFeePaymentReference(reference: string | null | undefined): FeePaymentReferenceTarget | null {
  if (!reference) return null;
  try {
    const parsed = JSON.parse(reference) as {
      prefix?: string;
      kind?: string;
      itemId?: string;
      title?: string;
      reference?: string;
    };
    if (parsed.prefix !== PAYMENT_REFERENCE_PREFIX) return null;
    if (parsed.kind !== 'academic' && parsed.kind !== 'non_academic') return null;
    const itemId = String(parsed.itemId ?? '').trim();
    if (!itemId) return null;
    return {
      kind: parsed.kind,
      itemId,
      title: String(parsed.title ?? '').trim(),
      plainReference: String(parsed.reference ?? '').trim(),
    };
  } catch {
    return null;
  }
}

function dateValue(value: string | null | undefined) {
  const parsed = value ? Date.parse(value) : Number.NaN;
  return Number.isFinite(parsed) ? parsed : Number.MAX_SAFE_INTEGER;
}

function toFeeStatus(paidAmount: number, amount: number): FeeStatus {
  if (paidAmount <= 0) return 'pending';
  if (paidAmount >= amount) return 'paid';
  return 'partially_paid';
}

function toReminderStatus(feeStatus: FeeStatus): ReminderStatus {
  return feeStatus === 'paid' ? 'closed' : 'active';
}

function normalizeStatus(value: string | null | undefined) {
  return normalizeLabel(value || 'pending').replace(/\s+/g, '_');
}

function roundCurrency(value: number) {
  return Math.round(value * 100) / 100;
}

function normalizeLabel(value: string | null | undefined) {
  return String(value ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function allocateInstallmentAmounts(totalAmount: number, templates: Array<{ amount: number }>) {
  const templateTotal = templates.reduce((sum, template) => sum + template.amount, 0);
  if (templateTotal <= 0) return templates.map(() => 0);
  let remaining = roundCurrency(totalAmount);
  return templates.map((template, index) => {
    if (index === templates.length - 1) return roundCurrency(Math.max(remaining, 0));
    const amount = roundCurrency((totalAmount * template.amount) / templateTotal);
    remaining = roundCurrency(remaining - amount);
    return amount;
  });
}

function getAcademicYearRecord(
  workspace: FeeManagementWorkspace,
  academicYearId: string | null | undefined,
) {
  if (!academicYearId) return null;
  return workspace.academicYears.find((year) => year.id === academicYearId) ?? null;
}

function isDueDateInAcademicYear(
  workspace: FeeManagementWorkspace,
  academicYearId: string | null | undefined,
  dueDate: string | null | undefined,
) {
  const academicYear = getAcademicYearRecord(workspace, academicYearId);
  if (!academicYear?.startDate || !academicYear?.endDate || !dueDate) return true;
  const dueTime = Date.parse(dueDate);
  const startTime = Date.parse(academicYear.startDate);
  const endTime = Date.parse(academicYear.endDate);
  if (!Number.isFinite(dueTime) || !Number.isFinite(startTime) || !Number.isFinite(endTime)) return true;
  return dueTime >= startTime && dueTime <= endTime;
}

function isAssignmentInCurrentAcademicYear(
  workspace: FeeManagementWorkspace,
  assignment: FeeManagementWorkspace['studentFeeAssignments'][number],
) {
  const structure = workspace.feeStructures.find((entry) => entry.id === assignment.feeStructureId) ?? null;
  const studentAcademicYearId = assignment.student.schoolClass.academicYearId;
  if (!structure?.academicYearId || !studentAcademicYearId) return true;
  return structure.academicYearId === studentAcademicYearId;
}

function getMatchingGradeMapping(
  workspace: FeeManagementWorkspace,
  feeStructureId: string,
  grade: number,
) {
  return [...(workspace.feeGradeMappings ?? [])]
    .map((mapping, index) => ({ mapping, index }))
    .filter(({ mapping }) =>
      mapping.feeStructureId === feeStructureId &&
      grade >= mapping.gradeFrom &&
      grade <= mapping.gradeTo,
    )
    .sort((left, right) => {
      const leftSpan = left.mapping.gradeTo - left.mapping.gradeFrom;
      const rightSpan = right.mapping.gradeTo - right.mapping.gradeFrom;
      if (leftSpan !== rightSpan) return leftSpan - rightSpan;
      return right.index - left.index;
    })[0]?.mapping ?? null;
}

function getStructureInstallments(
  workspace: FeeManagementWorkspace,
  feeStructureId: string,
) {
  const latestByKey = new Map<string, FeeManagementWorkspace['feeInstallments'][number]>();
  for (const installment of workspace.feeInstallments ?? []) {
    if (installment.feeStructureId !== feeStructureId) continue;
    latestByKey.set(`${normalizeLabel(installment.name)}:${installment.dueDate}`, installment);
  }
  return [...latestByKey.values()].sort((left, right) =>
    left.dueDate.localeCompare(right.dueDate) || left.name.localeCompare(right.name),
  );
}

function findAcademicEntryForAssignment(
  academicEntries: AcademicFeeEntryRecord[],
  assignment: FeeManagementWorkspace['studentFeeAssignments'][number],
  title: string,
) {
  const matches = academicEntries
    .filter((entry) =>
      entry.studentId === assignment.studentId &&
      entry.academicYearId === assignment.student.schoolClass.academicYearId &&
      normalizeLabel(entry.name) === normalizeLabel(title),
    )
    .sort((left, right) => {
      const statusOrder =
        (SOURCE_STATUS_RANK[normalizeStatus(right.status)] ?? 0) -
        (SOURCE_STATUS_RANK[normalizeStatus(left.status)] ?? 0);
      if (statusOrder !== 0) return statusOrder;
      return dateValue(right.updatedAt ?? right.createdAt) - dateValue(left.updatedAt ?? left.createdAt);
    });
  return matches[0] ?? null;
}

export function getEffectiveAcademicAssignmentAmount(
  workspace: FeeManagementWorkspace,
  assignment: FeeManagementWorkspace['studentFeeAssignments'][number],
) {
  const grade = assignment.student.schoolClass.grade;
  const mapping = getMatchingGradeMapping(workspace, assignment.feeStructureId, grade);
  return mapping?.totalAmount ?? assignment.totalAmount;
}

export function getEffectiveAcademicDiscountTotal(studentId: string, workspace: FeeManagementWorkspace) {
  const assignmentByStudentAndStructure = new Map<string, number>();
  for (const assignment of workspace.studentFeeAssignments ?? []) {
    if (assignment.studentId !== studentId) continue;
    if (!isAssignmentInCurrentAcademicYear(workspace, assignment)) continue;
    assignmentByStudentAndStructure.set(
      `${assignment.studentId}:${assignment.feeStructureId}`,
      getEffectiveAcademicAssignmentAmount(workspace, assignment),
    );
  }

  return roundCurrency(
    (workspace.feeDiscounts ?? [])
      .filter((discount) => discount.studentId === studentId && String(discount.status ?? '').toLowerCase() === 'active')
      .reduce((sum, discount) => {
        const assignmentAmount = assignmentByStudentAndStructure.get(`${discount.studentId}:${discount.feeStructureId}`) ?? 0;
        const discountAmount = discount.discountType === 'percentage'
          ? (assignmentAmount * discount.value) / 100
          : discount.value;
        return sum + Math.min(Math.max(discountAmount, 0), assignmentAmount);
      }, 0),
  );
}

function discountTotalByStudent(workspace: FeeManagementWorkspace) {
  const assignmentByStudentAndStructure = new Map<string, number>();
  for (const assignment of workspace.studentFeeAssignments ?? []) {
    if (!isAssignmentInCurrentAcademicYear(workspace, assignment)) continue;
    assignmentByStudentAndStructure.set(
      `${assignment.studentId}:${assignment.feeStructureId}`,
      getEffectiveAcademicAssignmentAmount(workspace, assignment),
    );
  }

  const totalByStudent = new Map<string, number>();
  for (const discount of workspace.feeDiscounts ?? []) {
    if (String(discount.status ?? '').toLowerCase() !== 'active') continue;
    const assignmentAmount = assignmentByStudentAndStructure.get(`${discount.studentId}:${discount.feeStructureId}`) ?? 0;
    const discountAmount = discount.discountType === 'percentage'
      ? (assignmentAmount * discount.value) / 100
      : discount.value;
    totalByStudent.set(
      discount.studentId,
      (totalByStudent.get(discount.studentId) ?? 0) + Math.min(Math.max(discountAmount, 0), assignmentAmount),
    );
  }

  return totalByStudent;
}

export function buildSettledFeeItems(args: {
  workspace: FeeManagementWorkspace;
  academicFeeEntries?: AcademicFeeEntryRecord[];
  studentId?: string;
}) {
  const directPaymentsByItem = new Map<string, number>();
  const unassignedPaymentsByStudent = new Map<string, number>();
  const paymentLedgerEntries = (args.workspace.feeLedgerEntries ?? [])
    .filter((entry) => entry.entryType === 'PAYMENT')
    .filter((entry) => !args.studentId || entry.studentId === args.studentId);

  if (paymentLedgerEntries.length > 0) {
    for (const entry of paymentLedgerEntries) {
      const amountPaid = Math.max(0, -entry.amountDelta);
      if (amountPaid <= 0) continue;
      const target = decodeFeePaymentReference(entry.sourcePaymentReference);
      if (target) {
        const itemKey = settledFeeItemKey(target.kind, target.itemId);
        directPaymentsByItem.set(itemKey, (directPaymentsByItem.get(itemKey) ?? 0) + amountPaid);
        continue;
      }
      unassignedPaymentsByStudent.set(
        entry.studentId,
        (unassignedPaymentsByStudent.get(entry.studentId) ?? 0) + amountPaid,
      );
    }
  } else {
    for (const payment of args.workspace.feePayments ?? []) {
      if (args.studentId && payment.studentId !== args.studentId) continue;
      const target = decodeFeePaymentReference(payment.reference);
      if (target) {
        const itemKey = settledFeeItemKey(target.kind, target.itemId);
        directPaymentsByItem.set(itemKey, (directPaymentsByItem.get(itemKey) ?? 0) + payment.amountPaid);
        continue;
      }
      unassignedPaymentsByStudent.set(
        payment.studentId,
        (unassignedPaymentsByStudent.get(payment.studentId) ?? 0) + payment.amountPaid,
      );
    }
  }

  const academicEntries = args.academicFeeEntries ?? [];
  const matchedAcademicEntryIds = new Set<string>();
  const academicItems = (args.workspace.studentFeeAssignments ?? [])
    .filter((assignment) => !args.studentId || assignment.studentId === args.studentId)
    .filter((assignment) => isAssignmentInCurrentAcademicYear(args.workspace, assignment))
    .flatMap((assignment) => {
      const title = assignment.feeStructure?.name?.trim() || 'Academic Fee';
      const effectiveAmount = getEffectiveAcademicAssignmentAmount(args.workspace, assignment);
      const installments = getStructureInstallments(args.workspace, assignment.feeStructureId);

      if (installments.length === 0) {
        const matchingEntry = findAcademicEntryForAssignment(academicEntries, assignment, title);
        if (matchingEntry) matchedAcademicEntryIds.add(matchingEntry.id);
        return [{
          id: matchingEntry?.id ?? assignment.id,
          kind: 'academic' as const,
          studentId: assignment.studentId,
          academicYearId: assignment.student.schoolClass.academicYearId,
          title,
          amount: effectiveAmount,
          grossAmount: effectiveAmount,
          discountAmount: 0,
          dueDate: matchingEntry?.dueDate ?? assignment.assignedDate,
          sourceStatus: String(matchingEntry?.status ?? 'pending').toLowerCase(),
          paidAmount: 0,
          balanceAmount: effectiveAmount,
          feeStatus: 'pending' as FeeStatus,
          reminderStatus: 'active' as ReminderStatus,
        }];
      }

      const allocations = allocateInstallmentAmounts(
        effectiveAmount,
        installments.map((installment) => ({ amount: installment.amount })),
      );

      return installments.map((installment, index) => {
        const installmentTitle = `${title} • ${installment.name}`;
        const matchingEntry = findAcademicEntryForAssignment(academicEntries, assignment, installmentTitle);
        if (matchingEntry) matchedAcademicEntryIds.add(matchingEntry.id);
        return {
          id: matchingEntry?.id ?? `${assignment.id}:${installment.id}`,
          kind: 'academic' as const,
          studentId: assignment.studentId,
          academicYearId: assignment.student.schoolClass.academicYearId,
          title: installmentTitle,
          amount: allocations[index],
          grossAmount: allocations[index],
          discountAmount: 0,
          dueDate: installment.dueDate,
          sourceStatus: String(matchingEntry?.status ?? 'pending').toLowerCase(),
          paidAmount: 0,
          balanceAmount: allocations[index],
          feeStatus: 'pending' as FeeStatus,
          reminderStatus: 'active' as ReminderStatus,
        };
      });
    });

  const orphanAcademicItems = academicEntries
    .filter((entry) => !args.studentId || entry.studentId === args.studentId)
    .filter((entry) => !matchedAcademicEntryIds.has(entry.id))
    .map((entry) => ({
      id: entry.id,
      kind: 'academic' as const,
      studentId: entry.studentId,
      academicYearId: entry.academicYearId,
      title: entry.name,
      amount: entry.amount,
      grossAmount: entry.amount,
      discountAmount: 0,
      dueDate: entry.dueDate,
      sourceStatus: String(entry.status ?? 'pending').toLowerCase(),
      paidAmount: 0,
      balanceAmount: entry.amount,
      feeStatus: 'pending' as FeeStatus,
      reminderStatus: 'active' as ReminderStatus,
    }));

  const rawItems: SettledFeeItem[] = [
    ...academicItems,
    ...orphanAcademicItems,
    ...((args.workspace.nonAcademicFeeAssignments ?? []).map((assignment) => ({
      id: assignment.id,
      kind: 'non_academic' as const,
      studentId: assignment.studentId,
      academicYearId: assignment.student.schoolClass.academicYearId,
      title: assignment.nonAcademicFeeItem.title,
      amount: assignment.totalAmount,
      grossAmount: assignment.totalAmount,
      discountAmount: 0,
      dueDate: assignment.nonAcademicFeeItem.dueDate,
      sourceStatus: String(assignment.status ?? 'pending').toLowerCase(),
      paidAmount: 0,
      balanceAmount: assignment.totalAmount,
      feeStatus: 'pending' as FeeStatus,
      reminderStatus: 'active' as ReminderStatus,
    }))),
  ]
    .filter((item) => {
      if (item.kind !== 'non_academic') return true;
      const assignment = (args.workspace.nonAcademicFeeAssignments ?? []).find((entry) => entry.id === item.id);
      const studentAcademicYearId = assignment?.student?.schoolClass?.academicYearId ?? null;
      return isDueDateInAcademicYear(args.workspace, studentAcademicYearId, item.dueDate);
    })
    .filter((item) => !args.studentId || item.studentId === args.studentId)
    .sort((left, right) => {
      const dateOrder = dateValue(left.dueDate) - dateValue(right.dueDate);
      if (dateOrder !== 0) return dateOrder;
      if (left.kind !== right.kind) return left.kind.localeCompare(right.kind);
      return left.title.localeCompare(right.title);
    });

  const studentAcademicDiscounts = discountTotalByStudent(args.workspace);
  const items = rawItems.map((item) => ({ ...item }));
  const academicItemsByStudent = new Map<string, SettledFeeItem[]>();
  for (const item of items) {
    if (item.kind !== 'academic') continue;
    const studentItems = academicItemsByStudent.get(item.studentId) ?? [];
    studentItems.push(item);
    academicItemsByStudent.set(item.studentId, studentItems);
  }

  for (const [studentId, studentItems] of academicItemsByStudent.entries()) {
    const totalDiscount = roundCurrency(studentAcademicDiscounts.get(studentId) ?? 0);
    if (totalDiscount <= 0) continue;
    const totalAcademicAmount = studentItems.reduce((sum, item) => sum + item.grossAmount, 0);
    if (totalAcademicAmount <= 0) continue;
    let remainingDiscount = totalDiscount;
    studentItems.forEach((item, index) => {
      const proportionalDiscount = index === studentItems.length - 1
        ? remainingDiscount
        : roundCurrency((totalDiscount * item.grossAmount) / totalAcademicAmount);
      const appliedDiscount = Math.min(item.grossAmount, Math.max(proportionalDiscount, 0));
      item.discountAmount = appliedDiscount;
      item.amount = roundCurrency(Math.max(item.grossAmount - appliedDiscount, 0));
      item.balanceAmount = item.amount;
      remainingDiscount = roundCurrency(Math.max(remainingDiscount - appliedDiscount, 0));
    });
  }

  const directlyAllocatedByKey = new Map<string, number>();
  for (const item of items) {
    const itemKey = settledFeeItemKey(item.kind, item.id);
    const directPaid = Math.max(0, directPaymentsByItem.get(itemKey) ?? 0);
    const appliedDirectPaid = Math.min(item.amount, directPaid);
    directlyAllocatedByKey.set(itemKey, appliedDirectPaid);
    const overflow = Math.max(directPaid - appliedDirectPaid, 0);
    if (overflow > 0) {
      unassignedPaymentsByStudent.set(
        item.studentId,
        (unassignedPaymentsByStudent.get(item.studentId) ?? 0) + overflow,
      );
    }
  }

  return items.map((item) => {
    const sourceStatus = normalizeStatus(item.sourceStatus);
    if (sourceStatus === 'paid' || sourceStatus === 'closed') {
      return {
        ...item,
        paidAmount: item.amount,
        balanceAmount: 0,
        feeStatus: 'paid' as FeeStatus,
        reminderStatus: 'closed' as ReminderStatus,
      };
    }

    const itemKey = settledFeeItemKey(item.kind, item.id);
    const directPaid = directlyAllocatedByKey.get(itemKey) ?? 0;
    const remainingPaid = unassignedPaymentsByStudent.get(item.studentId) ?? 0;
    const sequentialPaid = Math.max(0, Math.min(item.amount - directPaid, remainingPaid));
    const appliedPaid = directPaid + sequentialPaid;
    unassignedPaymentsByStudent.set(item.studentId, Math.max(0, remainingPaid - sequentialPaid));
    const feeStatus = toFeeStatus(appliedPaid, item.amount);
    return {
      ...item,
      paidAmount: appliedPaid,
      balanceAmount: Math.max(item.amount - appliedPaid, 0),
      feeStatus,
      reminderStatus: toReminderStatus(feeStatus),
    };
  });
}

export function settledFeeItemById(
  items: SettledFeeItem[],
  kind: SettledFeeItem['kind'],
  id: string,
) {
  return items.find((item) => item.kind === kind && item.id === id) ?? null;
}

export function deriveReminderStatusForNonAcademicAssignment(
  assignment: NonAcademicFeeAssignmentRecord,
  settledItems: SettledFeeItem[],
) {
  return settledFeeItemById(settledItems, 'non_academic', assignment.id)?.reminderStatus ?? 'active';
}
