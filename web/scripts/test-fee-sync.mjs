import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const root = process.cwd();
const outDir = path.join(root, '.tmp');
const bundlePath = path.join(outDir, 'feeSync.bundle.mjs');

await mkdir(outDir, { recursive: true });
await esbuild.build({
  entryPoints: [path.join(root, 'src/features/fees/feeSync.ts')],
  bundle: true,
  platform: 'node',
  format: 'esm',
  outfile: bundlePath,
  logLevel: 'silent',
});

const {
  buildSettledFeeItems,
  encodeFeePaymentReference,
} = await import(pathToFileURL(bundlePath).href);

const academicYear = {
  id: 'year-2026',
  name: '2026-27',
  startDate: '2026-04-01',
  endDate: '2027-03-31',
  isActive: true,
};
const student = {
  id: 'student-1',
  name: 'Aarav',
  admissionNumber: 'VN-001',
  classId: 'class-1',
  parentPhone: '+919999900000',
  schoolClass: {
    id: 'class-1',
    grade: 6,
    section: 'A',
    academicYearId: academicYear.id,
  },
};
const assignment = {
  id: 'assignment-1',
  studentId: student.id,
  feeStructureId: 'structure-1',
  totalAmount: 1000,
  assignedDate: '2026-04-01',
  student,
  feeStructure: { id: 'structure-1', name: 'Academic Fee' },
};
const workspaceBase = {
  academicYears: [academicYear],
  classes: [],
  students: [student],
  branchFeeSettings: [],
  feeStructures: [{
    id: 'structure-1',
    organizationId: 'org-1',
    branchId: 'branch-1',
    name: 'Academic Fee',
    academicYearId: academicYear.id,
    isActive: true,
    createdAt: '2026-04-01T00:00:00.000Z',
    academicYear: { id: academicYear.id, name: academicYear.name },
  }],
  feeComponents: [],
  feeGradeMappings: [{
    id: 'mapping-1',
    feeStructureId: 'structure-1',
    gradeFrom: 1,
    gradeTo: 10,
    totalAmount: 1000,
  }],
  feeInstallments: [
    { id: 'term-1', feeStructureId: 'structure-1', name: 'Term 1', amount: 500, dueDate: '2026-06-10' },
    { id: 'term-2', feeStructureId: 'structure-1', name: 'Term 2', amount: 500, dueDate: '2026-09-10' },
  ],
  feeDiscounts: [{
    id: 'discount-1',
    studentId: student.id,
    feeStructureId: 'structure-1',
    feeComponentId: null,
    discountType: 'fixed',
    value: 100,
    reason: 'Sibling concession',
    appliesTo: 'total',
    status: 'active',
    createdAt: '2026-04-02T00:00:00.000Z',
  }],
  studentFeeAssignments: [assignment],
  nonAcademicFeeItems: [],
  nonAcademicFeeAssignments: [],
  feePayments: [],
  feeReminders: [],
};

const academicEntries = [
  {
    id: 'academic-entry-1',
    organizationId: 'org-1',
    branchId: 'branch-1',
    academicYearId: academicYear.id,
    studentId: student.id,
    classId: student.classId,
    name: 'Academic Fee • Term 1',
    amount: 500,
    dueDate: '2026-06-10',
    status: 'pending',
    paidDate: null,
    closedAt: null,
    statusNote: null,
    createdBy: 'user-1',
    createdAt: '2026-04-01T00:00:00.000Z',
    updatedAt: '2026-04-01T00:00:00.000Z',
  },
  {
    id: 'academic-entry-2',
    organizationId: 'org-1',
    branchId: 'branch-1',
    academicYearId: academicYear.id,
    studentId: student.id,
    classId: student.classId,
    name: 'Academic Fee • Term 2',
    amount: 500,
    dueDate: '2026-09-10',
    status: 'paid',
    paidDate: '2026-09-01',
    closedAt: null,
    statusNote: 'Paid at counter',
    createdBy: 'user-1',
    createdAt: '2026-04-01T00:00:00.000Z',
    updatedAt: '2026-09-01T00:00:00.000Z',
  },
];

const initialItems = buildSettledFeeItems({
  workspace: workspaceBase,
  academicFeeEntries: academicEntries,
});
assert.equal(initialItems.length, 2, 'term-wise academic items should be generated once per term');
assert.equal(initialItems[0].amount, 450, 'fixed discount should be spread across installments');
assert.equal(initialItems[1].feeStatus, 'paid', 'manual paid status must be respected without requiring a payment row');
assert.equal(initialItems[1].balanceAmount, 0, 'manual paid entry must not reappear as due');

const paymentReference = encodeFeePaymentReference(initialItems[0], 'UPI-001');
const afterPayment = buildSettledFeeItems({
  workspace: {
    ...workspaceBase,
    feePayments: [{
      id: 'payment-1',
      studentId: student.id,
      amountPaid: 450,
      paymentDate: '2026-06-05',
      paymentMode: 'upi',
      reference: paymentReference,
      student: { id: student.id, name: student.name },
    }],
  },
  academicFeeEntries: academicEntries,
});
assert.equal(afterPayment[0].feeStatus, 'paid', 'direct payment should close the selected due item');
assert.equal(afterPayment[0].balanceAmount, 0, 'direct payment should reduce balance to zero');

const nonAcademicClosed = buildSettledFeeItems({
  workspace: {
    ...workspaceBase,
    feeDiscounts: [],
    studentFeeAssignments: [],
    nonAcademicFeeAssignments: [{
      id: 'non-academic-1',
      studentId: student.id,
      nonAcademicFeeItemId: 'trip-1',
      totalAmount: 300,
      assignedDate: '2026-07-01',
      status: 'closed',
      paidDate: null,
      closedAt: '2026-07-02T00:00:00.000Z',
      statusNote: 'Waived by office',
      updatedAt: '2026-07-02T00:00:00.000Z',
      student,
      nonAcademicFeeItem: {
        id: 'trip-1',
        title: 'Trip Fee',
        amount: 300,
        dueDate: '2026-07-10',
        category: 'trip',
      },
    }],
  },
  academicFeeEntries: [],
});
assert.equal(nonAcademicClosed[0].reminderStatus, 'closed', 'closed non-academic fee should not trigger parent reminders');
assert.equal(nonAcademicClosed[0].balanceAmount, 0, 'closed non-academic fee should not show due balance');

await writeFile(path.join(outDir, 'fee-sync-test-ok.txt'), 'ok\n');
console.log('feeSync regression tests passed');
