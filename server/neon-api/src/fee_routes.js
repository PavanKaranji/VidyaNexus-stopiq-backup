const {verifyAccessToken} = require('./auth');
const {withClient} = require('./db');
const {loadCallerContext, normalizeRole} = require('./caller_context');
const {requireSchoolBranchReader} = require('./school_routes');
const {ApiError} = require('./errors');

function dateOnly(value) {
  if (!value) return null;
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  return String(value);
}

function timestamp(value) {
  if (!value) return null;
  if (value instanceof Date) return value.toISOString();
  return String(value);
}

function number(value) {
  return Number(value ?? 0);
}

async function requireFeeReadAccess(client, auth, branchId) {
  const caller = await loadCallerContext(client, auth);
  return requireSchoolBranchReader(caller, branchId);
}

async function requireParentFeeReadAccess(client, auth) {
  const caller = await loadCallerContext(client, auth);
  if (!caller) {
    throw new ApiError('permission-denied', 'The signed-in user is not provisioned in Vidya Nexus.');
  }
  if (normalizeRole(caller.role) !== 'parent') {
    throw new ApiError('permission-denied', 'Only parents can use the parent fee workspace.');
  }
  return caller;
}

function mapAcademicYear(row) {
  return {
    id: row.id,
    organizationId: row.organization_id,
    branchId: row.branch_id,
    name: row.name,
    startDate: dateOnly(row.start_date),
    endDate: dateOnly(row.end_date),
    isActive: Boolean(row.is_active),
    attendanceMode: row.attendance_mode ?? null,
  };
}

function mapClass(row) {
  return {
    id: row.id,
    organizationId: row.organization_id,
    branchId: row.branch_id,
    grade: row.grade,
    section: row.section,
    classTeacherId: row.class_teacher_id ?? null,
    academicYearId: row.academic_year_id,
  };
}

function mapStudent(row) {
  return {
    id: row.id,
    organizationId: row.organization_id,
    branchId: row.branch_id,
    classId: row.class_id,
    parentId: row.parent_id ?? null,
    name: row.name,
    admissionNumber: row.admission_number ?? null,
    parentPhone: row.parent_phone ?? null,
    parentEmail: row.parent_email ?? null,
    status: row.status,
    schoolClass: {
      id: row.class_id,
      grade: row.grade,
      section: row.section,
      academicYearId: row.academic_year_id,
    },
    parent: row.parent_id ? {
      id: row.parent_id,
      name: row.parent_name,
      email: row.parent_email_user ?? null,
      phone: row.parent_phone_user ?? null,
    } : null,
  };
}

function mapBranchFeeSetting(row) {
  return {
    id: row.id,
    organizationId: row.organization_id,
    branchId: row.branch_id,
    reminderOnlyMode: Boolean(row.reminder_only_mode),
    closeRequiresPaid: Boolean(row.close_requires_paid),
    createdAt: timestamp(row.created_at),
    updatedAt: timestamp(row.updated_at),
  };
}

function mapFeeConfig(row) {
  return {
    id: row.id,
    organizationId: row.organization_id,
    branchId: row.branch_id,
    academicYearId: row.academic_year_id,
    name: row.name,
    amount: number(row.amount),
    frequency: row.frequency,
    feeCategory: row.fee_category,
    isActive: Boolean(row.is_active),
    createdAt: timestamp(row.created_at),
    academicYear: row.academic_year_id ? {id: row.academic_year_id, name: row.academic_year_name} : null,
  };
}

function mapFeeStructure(row) {
  return {
    id: row.id,
    organizationId: row.organization_id,
    branchId: row.branch_id,
    name: row.name,
    academicYearId: row.academic_year_id,
    feeCategory: row.fee_category,
    isActive: Boolean(row.is_active),
    createdAt: timestamp(row.created_at),
    academicYear: row.academic_year_id ? {id: row.academic_year_id, name: row.academic_year_name} : null,
  };
}

function mapFeeComponent(row) {
  return {
    id: row.id,
    feeStructureId: row.fee_structure_id,
    name: row.name,
    type: row.type,
    frequency: row.frequency,
  };
}

function mapFeeGradeMapping(row) {
  return {
    id: row.id,
    feeStructureId: row.fee_structure_id,
    gradeFrom: row.grade_from,
    gradeTo: row.grade_to,
    totalAmount: number(row.total_amount),
  };
}

function mapFeeInstallment(row) {
  return {
    id: row.id,
    feeStructureId: row.fee_structure_id,
    name: row.name,
    amount: number(row.amount),
    dueDate: dateOnly(row.due_date),
  };
}

function mapFeeDiscount(row) {
  return {
    id: row.id,
    studentId: row.student_id,
    feeStructureId: row.fee_structure_id,
    feeComponentId: row.fee_component_id ?? null,
    discountType: row.discount_type,
    value: number(row.value),
    reason: row.reason,
    appliesTo: row.applies_to,
    status: row.status,
    createdAt: timestamp(row.created_at),
    student: row.student_id ? {id: row.student_id, name: row.student_name, admissionNumber: row.admission_number ?? null} : null,
    feeStructure: row.fee_structure_id ? {id: row.fee_structure_id, name: row.fee_structure_name} : null,
    feeComponent: row.fee_component_id ? {id: row.fee_component_id, name: row.fee_component_name} : null,
  };
}

function mapStudentFeeAssignment(row) {
  return {
    id: row.id,
    studentId: row.student_id,
    feeStructureId: row.fee_structure_id,
    totalAmount: number(row.total_amount),
    assignedDate: dateOnly(row.assigned_date),
    student: {
      id: row.student_id,
      name: row.student_name,
      admissionNumber: row.admission_number ?? null,
      parentPhone: row.parent_phone ?? null,
      schoolClass: {
        id: row.class_id,
        grade: row.grade,
        section: row.section,
        academicYearId: row.academic_year_id,
      },
    },
    feeStructure: {
      id: row.fee_structure_id,
      name: row.fee_structure_name,
    },
  };
}

function mapNonAcademicFeeItem(row) {
  return {
    id: row.id,
    organizationId: row.organization_id,
    branchId: row.branch_id,
    title: row.title,
    amount: number(row.amount),
    dueDate: dateOnly(row.due_date),
    category: row.category,
    description: row.description ?? null,
    isActive: Boolean(row.is_active),
    createdAt: timestamp(row.created_at),
  };
}

function mapNonAcademicFeeAssignment(row) {
  return {
    id: row.id,
    studentId: row.student_id,
    nonAcademicFeeItemId: row.non_academic_fee_item_id,
    totalAmount: number(row.total_amount),
    assignedDate: dateOnly(row.assigned_date),
    status: row.status,
    paidDate: dateOnly(row.paid_date),
    closedAt: timestamp(row.closed_at),
    statusNote: row.status_note ?? null,
    updatedAt: timestamp(row.updated_at),
    student: {
      id: row.student_id,
      name: row.student_name,
      admissionNumber: row.admission_number ?? null,
      parentPhone: row.parent_phone ?? null,
      schoolClass: {
        id: row.class_id,
        grade: row.grade,
        section: row.section,
        academicYearId: row.academic_year_id,
      },
    },
    nonAcademicFeeItem: {
      id: row.non_academic_fee_item_id,
      title: row.title,
      amount: number(row.item_amount),
      dueDate: dateOnly(row.due_date),
      category: row.category,
    },
  };
}

function mapFeePayment(row) {
  return {
    id: row.id,
    studentId: row.student_id,
    academicYearId: row.academic_year_id,
    feeCategory: row.fee_category,
    amountPaid: number(row.amount_paid),
    paymentDate: dateOnly(row.payment_date),
    paymentMode: row.payment_mode,
    reference: row.reference ?? null,
    student: row.student_id ? {id: row.student_id, name: row.student_name} : null,
  };
}

function mapFeeReceipt(row) {
  return {
    id: row.id,
    organizationId: row.organization_id,
    branchId: row.branch_id,
    studentId: row.student_id,
    academicYearId: row.academic_year_id,
    feePaymentId: row.fee_payment_id,
    receiptNumber: row.receipt_number,
    status: row.status,
    feeTitle: row.fee_title,
    feeCategory: row.fee_category,
    subtotalAmount: number(row.subtotal_amount),
    discountAmount: number(row.discount_amount),
    paidAmount: number(row.paid_amount),
    balanceAfterPayment: number(row.balance_after_payment),
    paymentMode: row.payment_mode,
    paymentReference: row.payment_reference ?? null,
    receiptMetadata: row.receipt_metadata ?? null,
    issuedBy: row.issued_by,
    issuedAt: timestamp(row.issued_at),
    downloadedAt: timestamp(row.downloaded_at),
    student: {
      id: row.student_id,
      name: row.student_name,
      admissionNumber: row.admission_number ?? null,
      parentPhone: row.parent_phone ?? null,
      schoolClass: {
        id: row.class_id,
        grade: row.grade,
        section: row.section,
        academicYearId: row.class_academic_year_id,
      },
    },
    feePayment: row.fee_payment_id ? {
      id: row.fee_payment_id,
      amountPaid: number(row.payment_amount_paid),
      paymentDate: dateOnly(row.payment_date),
      paymentMode: row.payment_mode_joined,
      reference: row.payment_reference_joined ?? null,
    } : null,
    issuer: row.issued_by ? {id: row.issued_by, name: row.issuer_name} : null,
  };
}

function mapFeeReminder(row) {
  return {
    id: row.id,
    studentId: row.student_id,
    message: row.message,
    sentAt: timestamp(row.sent_at),
    category: row.category,
    status: row.status,
  };
}

function mapLedgerEntry(row) {
  return {
    id: row.id,
    organizationId: row.organization_id,
    branchId: row.branch_id,
    academicYearId: row.academic_year_id,
    studentId: row.student_id,
    entryType: row.entry_type,
    feeCategory: row.fee_category,
    sourceTable: row.source_table,
    sourceId: row.source_id ?? null,
    amountDelta: number(row.amount_delta),
    occurredAt: timestamp(row.occurred_at),
    memo: row.memo ?? null,
    metadata: row.metadata ?? null,
    createdBy: row.created_by,
    createdAt: timestamp(row.created_at),
    sourcePaymentReference: row.source_payment_reference ?? null,
    sourcePaymentDate: dateOnly(row.source_payment_date),
  };
}

function mapLedgerBalance(row) {
  return {
    studentId: row.student_id,
    academicYearId: row.academic_year_id,
    feeCategory: row.fee_category,
    balanceAmount: number(row.balance_amount),
    chargedAmount: number(row.charged_amount),
    paidAmount: number(row.paid_amount),
  };
}

function mapAcademicFeeEntry(row) {
  return {
    id: row.id,
    organizationId: row.organization_id,
    branchId: row.branch_id,
    academicYearId: row.academic_year_id,
    studentId: row.student_id,
    classId: row.class_id ?? null,
    name: row.name,
    amount: number(row.amount),
    dueDate: dateOnly(row.due_date),
    status: row.status,
    paidDate: dateOnly(row.paid_date),
    closedAt: timestamp(row.closed_at),
    statusNote: row.status_note ?? null,
    createdBy: row.created_by,
    createdAt: timestamp(row.created_at),
    updatedAt: timestamp(row.updated_at),
    ledgerBalance: number(row.ledger_balance),
    ledgerChargedAmount: number(row.ledger_charged_amount),
    ledgerPaidAmount: number(row.ledger_paid_amount),
    academicYear: {id: row.academic_year_id, name: row.academic_year_name},
    student: {
      id: row.student_id,
      name: row.student_name,
      admissionNumber: row.admission_number ?? null,
      parentPhone: row.parent_phone ?? null,
      schoolClass: {
        id: row.student_class_id,
        grade: row.grade,
        section: row.section,
        academicYearId: row.student_academic_year_id,
      },
    },
    creator: row.created_by ? {id: row.created_by, name: row.creator_name} : null,
  };
}

async function getFeeManagementWorkspaceData(client, branchId, limit = 300, offset = 0) {
  const rowLimit = Math.max(1, Math.min(Number(limit) || 300, 2000));
  const rowOffset = Math.max(0, Number(offset) || 0);
  const [
    academicYears,
    classes,
    students,
    branchFeeSettings,
    feeConfigs,
    feeStructures,
    feeComponents,
    feeGradeMappings,
    feeInstallments,
    feeDiscounts,
    studentFeeAssignments,
    nonAcademicFeeItems,
    nonAcademicFeeAssignments,
    feePayments,
    feeReceipts,
    feeReminders,
    feeLedgerEntries,
    feeLedgerBalances,
  ] = await Promise.all([
    client.query(
      'select id, organization_id, branch_id, name, start_date, end_date, is_active, attendance_mode from academic_years where branch_id = $1::uuid order by start_date desc limit 20',
      [branchId],
    ),
    client.query(
      'select id, organization_id, branch_id, grade, section, class_teacher_id, academic_year_id from classes where branch_id = $1::uuid order by grade asc, section asc limit 300',
      [branchId],
    ),
    client.query(
      `
        select
          s.id, s.organization_id, s.branch_id, s.class_id, s.parent_id, s.name, s.admission_number,
          s.parent_phone, s.parent_email, s.status, c.grade, c.section, c.academic_year_id,
          p.name as parent_name, p.email as parent_email_user, p.phone as parent_phone_user
        from students s
        join classes c on c.id = s.class_id
        left join users p on p.id = s.parent_id
        where s.branch_id = $1::uuid and s.status = 'active'
        order by c.grade asc, c.section asc, s.name asc
        limit $2 offset $3
      `,
      [branchId, rowLimit, rowOffset],
    ),
    client.query(
      'select id, organization_id, branch_id, reminder_only_mode, close_requires_paid, created_at, updated_at from branch_fee_settings where branch_id = $1::uuid order by created_at desc limit 1',
      [branchId],
    ),
    client.query(
      `
        select fc.*, ay.name as academic_year_name
        from fee_configs fc
        join academic_years ay on ay.id = fc.academic_year_id
        where fc.branch_id = $1::uuid
        order by fc.is_active desc, fc.created_at desc
        limit 100
      `,
      [branchId],
    ),
    client.query(
      `
        select fs.*, ay.name as academic_year_name
        from fee_structures fs
        join academic_years ay on ay.id = fs.academic_year_id
        where fs.branch_id = $1::uuid
        order by fs.is_active desc, fs.created_at desc
        limit 100
      `,
      [branchId],
    ),
    client.query(
      `
        select fc.*
        from fee_components fc
        join fee_structures fs on fs.id = fc.fee_structure_id
        where fs.branch_id = $1::uuid
        order by fc.name asc
        limit 500
      `,
      [branchId],
    ),
    client.query(
      `
        select fgm.*
        from fee_grade_mapping fgm
        join fee_structures fs on fs.id = fgm.fee_structure_id
        where fs.branch_id = $1::uuid
        order by fgm.grade_from asc, fgm.grade_to asc
        limit 500
      `,
      [branchId],
    ),
    client.query(
      `
        select fi.*
        from fee_installments fi
        join fee_structures fs on fs.id = fi.fee_structure_id
        where fs.branch_id = $1::uuid
        order by fi.due_date asc, fi.name asc
        limit 500
      `,
      [branchId],
    ),
    client.query(
      `
        select fd.*, s.name as student_name, s.admission_number, fs.name as fee_structure_name, fc.name as fee_component_name
        from fee_discounts fd
        join students s on s.id = fd.student_id
        join fee_structures fs on fs.id = fd.fee_structure_id
        left join fee_components fc on fc.id = fd.fee_component_id
        where s.branch_id = $1::uuid and fd.status = 'active'
        order by fd.created_at desc
        limit 1000
      `,
      [branchId],
    ),
    client.query(
      `
        select
          sfa.*, s.name as student_name, s.admission_number, s.parent_phone,
          c.id as class_id, c.grade, c.section, c.academic_year_id,
          fs.name as fee_structure_name
        from student_fee_assignments sfa
        join students s on s.id = sfa.student_id
        join classes c on c.id = s.class_id
        join fee_structures fs on fs.id = sfa.fee_structure_id
        where fs.branch_id = $1::uuid
        order by sfa.assigned_date desc
        limit 1000
      `,
      [branchId],
    ),
    client.query(
      'select * from non_academic_fee_items where branch_id = $1::uuid and is_active = true order by due_date desc limit 200',
      [branchId],
    ),
    client.query(
      `
        select
          nafa.*, s.name as student_name, s.admission_number, s.parent_phone,
          c.id as class_id, c.grade, c.section, c.academic_year_id,
          item.title, item.amount as item_amount, item.due_date, item.category
        from non_academic_fee_assignments nafa
        join students s on s.id = nafa.student_id
        join classes c on c.id = s.class_id
        join non_academic_fee_items item on item.id = nafa.non_academic_fee_item_id
        where item.branch_id = $1::uuid
        order by nafa.assigned_date desc
        limit 1000
      `,
      [branchId],
    ),
    client.query(
      `
        select fp.*, s.name as student_name
        from fee_payments fp
        join students s on s.id = fp.student_id
        where s.branch_id = $1::uuid
        order by fp.payment_date desc
        limit 1000
      `,
      [branchId],
    ),
    client.query(
      `
        select
          fr.*,
          s.name as student_name, s.admission_number, s.parent_phone,
          c.id as class_id, c.grade, c.section, c.academic_year_id as class_academic_year_id,
          fp.amount_paid as payment_amount_paid, fp.payment_date, fp.payment_mode as payment_mode_joined,
          fp.reference as payment_reference_joined,
          issuer.name as issuer_name
        from fee_receipts fr
        join students s on s.id = fr.student_id
        join classes c on c.id = s.class_id
        join fee_payments fp on fp.id = fr.fee_payment_id
        left join users issuer on issuer.id = fr.issued_by
        where fr.branch_id = $1::uuid
        order by fr.issued_at desc
        limit 1000
      `,
      [branchId],
    ),
    client.query(
      `
        select fr.*
        from fee_reminders fr
        join students s on s.id = fr.student_id
        where s.branch_id = $1::uuid
        order by fr.sent_at desc
        limit 1000
      `,
      [branchId],
    ),
    client.query(
      `
        select fle.*, fp.reference as source_payment_reference, fp.payment_date as source_payment_date
        from fee_ledger_entries fle
        left join fee_payments fp on fp.id = fle.source_id and fle.source_table = 'fee_payments'
        where fle.branch_id = $1::uuid
        order by fle.occurred_at asc, fle.created_at asc
        limit 5000
      `,
      [branchId],
    ),
    client.query(
      `
        select
          student_id,
          academic_year_id,
          fee_category,
          sum(amount_delta) as balance_amount,
          sum(case when amount_delta > 0 then amount_delta else 0 end) as charged_amount,
          sum(case when amount_delta < 0 then -amount_delta else 0 end) as paid_amount
        from fee_ledger_entries
        where branch_id = $1::uuid
        group by student_id, academic_year_id, fee_category
        order by academic_year_id, student_id, fee_category
      `,
      [branchId],
    ),
  ]);

  return {
    academicYears: academicYears.rows.map(mapAcademicYear),
    classes: classes.rows.map(mapClass),
    students: students.rows.map(mapStudent),
    branchFeeSettings: branchFeeSettings.rows.map(mapBranchFeeSetting),
    feeConfigs: feeConfigs.rows.map(mapFeeConfig),
    feeStructures: feeStructures.rows.map(mapFeeStructure),
    feeComponents: feeComponents.rows.map(mapFeeComponent),
    feeGradeMappings: feeGradeMappings.rows.map(mapFeeGradeMapping),
    feeInstallments: feeInstallments.rows.map(mapFeeInstallment),
    feeDiscounts: feeDiscounts.rows.map(mapFeeDiscount),
    studentFeeAssignments: studentFeeAssignments.rows.map(mapStudentFeeAssignment),
    nonAcademicFeeItems: nonAcademicFeeItems.rows.map(mapNonAcademicFeeItem),
    nonAcademicFeeAssignments: nonAcademicFeeAssignments.rows.map(mapNonAcademicFeeAssignment),
    feePayments: feePayments.rows.map(mapFeePayment),
    feeReceipts: feeReceipts.rows.map(mapFeeReceipt),
    feeReminders: feeReminders.rows.map(mapFeeReminder),
    feeLedgerEntries: feeLedgerEntries.rows.map(mapLedgerEntry),
    feeLedgerBalances: feeLedgerBalances.rows.map(mapLedgerBalance),
  };
}

function emptyFeeWorkspace() {
  return {
    academicYears: [],
    classes: [],
    students: [],
    branchFeeSettings: [],
    feeConfigs: [],
    feeStructures: [],
    feeComponents: [],
    feeGradeMappings: [],
    feeInstallments: [],
    feeDiscounts: [],
    studentFeeAssignments: [],
    nonAcademicFeeItems: [],
    nonAcademicFeeAssignments: [],
    feePayments: [],
    feeReceipts: [],
    feeReminders: [],
    feeLedgerEntries: [],
    feeLedgerBalances: [],
    academicFeeEntries: [],
  };
}

async function getParentFeeWorkspaceData(client, parentId) {
  const students = await client.query(
    `
      select
        s.id, s.organization_id, s.branch_id, s.class_id, s.parent_id, s.name, s.admission_number,
        s.parent_phone, s.parent_email, s.status, c.grade, c.section, c.academic_year_id,
        p.name as parent_name, p.email as parent_email_user, p.phone as parent_phone_user
      from students s
      join classes c on c.id = s.class_id
      join branches active_branch on active_branch.id=s.branch_id and active_branch.is_active
      join organizations active_org on active_org.id=s.organization_id and active_org.is_active
      left join users p on p.id = s.parent_id
      where s.parent_id = $1::uuid
        and s.status = 'active'
      order by c.grade asc, c.section asc, s.name asc
      limit 200
    `,
    [parentId],
  );
  if (students.rows.length === 0) return emptyFeeWorkspace();

  const studentIds = students.rows.map((row) => row.id);
  const branchIds = [...new Set(students.rows.map((row) => row.branch_id))];

  const [
    academicYears,
    classes,
    branchFeeSettings,
    feeConfigs,
    feeStructures,
    feeComponents,
    feeGradeMappings,
    feeInstallments,
    feeDiscounts,
    studentFeeAssignments,
    nonAcademicFeeItems,
    nonAcademicFeeAssignments,
    feePayments,
    feeReceipts,
    feeReminders,
    feeLedgerEntries,
    feeLedgerBalances,
    academicFeeEntries,
  ] = await Promise.all([
    client.query(
      'select id, organization_id, branch_id, name, start_date, end_date, is_active, attendance_mode from academic_years where branch_id = any($1::uuid[]) order by start_date desc limit 100',
      [branchIds],
    ),
    client.query(
      'select id, organization_id, branch_id, grade, section, class_teacher_id, academic_year_id from classes where branch_id = any($1::uuid[]) order by grade asc, section asc limit 500',
      [branchIds],
    ),
    client.query(
      'select id, organization_id, branch_id, reminder_only_mode, close_requires_paid, created_at, updated_at from branch_fee_settings where branch_id = any($1::uuid[]) order by created_at desc limit 50',
      [branchIds],
    ),
    client.query(
      `
        select fc.*, ay.name as academic_year_name
        from fee_configs fc
        join academic_years ay on ay.id = fc.academic_year_id
        where fc.branch_id = any($1::uuid[])
        order by fc.is_active desc, fc.created_at desc
        limit 200
      `,
      [branchIds],
    ),
    client.query(
      `
        select fs.*, ay.name as academic_year_name
        from fee_structures fs
        join academic_years ay on ay.id = fs.academic_year_id
        where fs.branch_id = any($1::uuid[])
        order by fs.is_active desc, fs.created_at desc
        limit 200
      `,
      [branchIds],
    ),
    client.query(
      `
        select fc.*
        from fee_components fc
        join fee_structures fs on fs.id = fc.fee_structure_id
        where fs.branch_id = any($1::uuid[])
        order by fc.name asc
        limit 1000
      `,
      [branchIds],
    ),
    client.query(
      `
        select fgm.*
        from fee_grade_mapping fgm
        join fee_structures fs on fs.id = fgm.fee_structure_id
        where fs.branch_id = any($1::uuid[])
        order by fgm.grade_from asc, fgm.grade_to asc
        limit 1000
      `,
      [branchIds],
    ),
    client.query(
      `
        select fi.*
        from fee_installments fi
        join fee_structures fs on fs.id = fi.fee_structure_id
        where fs.branch_id = any($1::uuid[])
        order by fi.due_date asc, fi.name asc
        limit 1000
      `,
      [branchIds],
    ),
    client.query(
      `
        select fd.*, s.name as student_name, s.admission_number, fs.name as fee_structure_name, fc.name as fee_component_name
        from fee_discounts fd
        join students s on s.id = fd.student_id
        join fee_structures fs on fs.id = fd.fee_structure_id
        left join fee_components fc on fc.id = fd.fee_component_id
        where fd.student_id = any($1::uuid[])
          and fd.status = 'active'
        order by fd.created_at desc
        limit 1000
      `,
      [studentIds],
    ),
    client.query(
      `
        select
          sfa.*, s.name as student_name, s.admission_number, s.parent_phone,
          c.id as class_id, c.grade, c.section, c.academic_year_id,
          fs.name as fee_structure_name
        from student_fee_assignments sfa
        join students s on s.id = sfa.student_id
        join classes c on c.id = s.class_id
        join fee_structures fs on fs.id = sfa.fee_structure_id
        where sfa.student_id = any($1::uuid[])
        order by sfa.assigned_date desc
        limit 1000
      `,
      [studentIds],
    ),
    client.query(
      `
        select distinct item.*
        from non_academic_fee_items item
        join non_academic_fee_assignments a on a.non_academic_fee_item_id = item.id
        where a.student_id = any($1::uuid[])
          and item.is_active = true
        order by item.due_date desc
        limit 500
      `,
      [studentIds],
    ),
    client.query(
      `
        select
          nafa.*, s.name as student_name, s.admission_number, s.parent_phone,
          c.id as class_id, c.grade, c.section, c.academic_year_id,
          item.title, item.amount as item_amount, item.due_date, item.category
        from non_academic_fee_assignments nafa
        join students s on s.id = nafa.student_id
        join classes c on c.id = s.class_id
        join non_academic_fee_items item on item.id = nafa.non_academic_fee_item_id
        where nafa.student_id = any($1::uuid[])
        order by nafa.assigned_date desc
        limit 1000
      `,
      [studentIds],
    ),
    client.query(
      `
        select fp.*, s.name as student_name
        from fee_payments fp
        join students s on s.id = fp.student_id
        where fp.student_id = any($1::uuid[])
        order by fp.payment_date desc
        limit 1000
      `,
      [studentIds],
    ),
    client.query(
      `
        select
          fr.*,
          s.name as student_name, s.admission_number, s.parent_phone,
          c.id as class_id, c.grade, c.section, c.academic_year_id as class_academic_year_id,
          fp.amount_paid as payment_amount_paid, fp.payment_date, fp.payment_mode as payment_mode_joined,
          fp.reference as payment_reference_joined,
          issuer.name as issuer_name
        from fee_receipts fr
        join students s on s.id = fr.student_id
        join classes c on c.id = s.class_id
        join fee_payments fp on fp.id = fr.fee_payment_id
        left join users issuer on issuer.id = fr.issued_by
        where fr.student_id = any($1::uuid[])
        order by fr.issued_at desc
        limit 1000
      `,
      [studentIds],
    ),
    client.query(
      `
        select fr.*
        from fee_reminders fr
        where fr.student_id = any($1::uuid[])
        order by fr.sent_at desc
        limit 1000
      `,
      [studentIds],
    ),
    client.query(
      `
        select fle.*, fp.reference as source_payment_reference, fp.payment_date as source_payment_date
        from fee_ledger_entries fle
        left join fee_payments fp on fp.id = fle.source_id and fle.source_table = 'fee_payments'
        where fle.student_id = any($1::uuid[])
        order by fle.occurred_at asc, fle.created_at asc
        limit 5000
      `,
      [studentIds],
    ),
    client.query(
      `
        select
          student_id,
          academic_year_id,
          fee_category,
          sum(amount_delta) as balance_amount,
          sum(case when amount_delta > 0 then amount_delta else 0 end) as charged_amount,
          sum(case when amount_delta < 0 then -amount_delta else 0 end) as paid_amount
        from fee_ledger_entries
        where student_id = any($1::uuid[])
        group by student_id, academic_year_id, fee_category
        order by academic_year_id, student_id, fee_category
      `,
      [studentIds],
    ),
    client.query(
      `
        with entry_ledger as (
          select
            coalesce(proof.academic_fee_entry_id, ledger.source_id) as source_id,
            sum(ledger.amount_delta) as ledger_balance,
            sum(case when ledger.amount_delta > 0 then ledger.amount_delta else 0 end) as ledger_charged_amount,
            sum(case when ledger.amount_delta < 0 then -ledger.amount_delta else 0 end) as ledger_paid_amount
          from fee_ledger_entries ledger
        left join fee_payment_submissions proof on ledger.source_table = 'fee_payment_submissions' and proof.id = ledger.source_id
          where ledger.student_id = any($1::uuid[])
            and (ledger.source_table = 'academic_fee_entries' or (ledger.source_table = 'fee_payment_submissions' and proof.academic_fee_entry_id is not null))
          group by coalesce(proof.academic_fee_entry_id, ledger.source_id)
        )
        select
          afe.*,
          ay.name as academic_year_name,
          s.name as student_name,
          s.admission_number,
          s.parent_phone,
          c.id as student_class_id,
          c.grade,
          c.section,
          c.academic_year_id as student_academic_year_id,
          creator.name as creator_name,
          coalesce(el.ledger_balance, afe.amount) as ledger_balance,
          coalesce(el.ledger_charged_amount, afe.amount) as ledger_charged_amount,
          coalesce(el.ledger_paid_amount, 0) as ledger_paid_amount
        from academic_fee_entries afe
        join academic_years ay on ay.id = afe.academic_year_id
        join students s on s.id = afe.student_id
        join classes c on c.id = s.class_id
        left join users creator on creator.id = afe.created_by
        left join entry_ledger el on el.source_id = afe.id
        where afe.student_id = any($1::uuid[])
        order by afe.due_date asc, s.name asc
        limit 1000
      `,
      [studentIds],
    ),
  ]);

  return {
    academicYears: academicYears.rows.map(mapAcademicYear),
    classes: classes.rows.map(mapClass),
    students: students.rows.map(mapStudent),
    branchFeeSettings: branchFeeSettings.rows.map(mapBranchFeeSetting),
    feeConfigs: feeConfigs.rows.map(mapFeeConfig),
    feeStructures: feeStructures.rows.map(mapFeeStructure),
    feeComponents: feeComponents.rows.map(mapFeeComponent),
    feeGradeMappings: feeGradeMappings.rows.map(mapFeeGradeMapping),
    feeInstallments: feeInstallments.rows.map(mapFeeInstallment),
    feeDiscounts: feeDiscounts.rows.map(mapFeeDiscount),
    studentFeeAssignments: studentFeeAssignments.rows.map(mapStudentFeeAssignment),
    nonAcademicFeeItems: nonAcademicFeeItems.rows.map(mapNonAcademicFeeItem),
    nonAcademicFeeAssignments: nonAcademicFeeAssignments.rows.map(mapNonAcademicFeeAssignment),
    feePayments: feePayments.rows.map(mapFeePayment),
    feeReceipts: feeReceipts.rows.map(mapFeeReceipt),
    feeReminders: feeReminders.rows.map(mapFeeReminder),
    feeLedgerEntries: feeLedgerEntries.rows.map(mapLedgerEntry),
    feeLedgerBalances: feeLedgerBalances.rows.map(mapLedgerBalance),
    academicFeeEntries: academicFeeEntries.rows.map(mapAcademicFeeEntry),
  };
}

async function getParentNonAcademicDues(client,parentId) {
  const {rows}=await client.query(`
    with linked_ledger as (
      select l.*,coalesce(p.non_academic_fee_assignment_id,l.source_id) as assignment_id
      from fee_ledger_entries l
      left join fee_payment_submissions p on l.source_table='fee_payment_submissions' and p.id=l.source_id
      where l.fee_category='NON_ACADEMIC' and (l.source_table='non_academic_fee_assignments' or
        (l.source_table='fee_payment_submissions' and p.non_academic_fee_assignment_id is not null))
    )
    select a.id,s.id as "studentId",l.academic_year_id as "academicYearId",item.title as name,
      item.due_date::text as "dueDate",sum(l.amount_delta)::float as "ledgerBalance"
    from linked_ledger l join non_academic_fee_assignments a on a.id=l.assignment_id
    join students s on s.id=a.student_id and s.id=l.student_id
    join non_academic_fee_items item on item.id=a.non_academic_fee_item_id
    join branches b on b.id=l.branch_id and b.is_active
    join organizations o on o.id=l.organization_id and o.is_active
    where s.parent_id=$1 and lower(s.status)='active'
    group by a.id,s.id,l.academic_year_id,item.title,item.due_date
    order by item.due_date,a.id,l.academic_year_id`,[parentId]);
  return rows;
}

async function getAcademicFeeEntriesData(client, branchId, academicYearId, limit = 500, offset = 0) {
  if (!academicYearId) {
    throw new ApiError('invalid-argument', 'academicYearId is required.');
  }
  const rowLimit = Math.max(1, Math.min(Number(limit) || 500, 2000));
  const rowOffset = Math.max(0, Number(offset) || 0);
  const result = await client.query(
    `
      with entry_ledger as (
        select
          coalesce(proof.academic_fee_entry_id, ledger.source_id) as source_id,
          sum(ledger.amount_delta) as ledger_balance,
          sum(case when ledger.amount_delta > 0 then ledger.amount_delta else 0 end) as ledger_charged_amount,
          sum(case when ledger.amount_delta < 0 then -ledger.amount_delta else 0 end) as ledger_paid_amount
        from fee_ledger_entries ledger
        left join fee_payment_submissions proof on ledger.source_table = 'fee_payment_submissions' and proof.id = ledger.source_id
        where ledger.branch_id = $1::uuid
          and ledger.academic_year_id = $2::uuid
          and (ledger.source_table = 'academic_fee_entries' or (ledger.source_table = 'fee_payment_submissions' and proof.academic_fee_entry_id is not null))
        group by coalesce(proof.academic_fee_entry_id, ledger.source_id)
      )
      select
        afe.*,
        ay.name as academic_year_name,
        s.name as student_name,
        s.admission_number,
        s.parent_phone,
        c.id as student_class_id,
        c.grade,
        c.section,
        c.academic_year_id as student_academic_year_id,
        creator.name as creator_name,
        coalesce(el.ledger_balance, afe.amount) as ledger_balance,
        coalesce(el.ledger_charged_amount, afe.amount) as ledger_charged_amount,
        coalesce(el.ledger_paid_amount, 0) as ledger_paid_amount
      from academic_fee_entries afe
      join academic_years ay on ay.id = afe.academic_year_id
      join students s on s.id = afe.student_id
      join classes c on c.id = s.class_id
      left join users creator on creator.id = afe.created_by
      left join entry_ledger el on el.source_id = afe.id
      where afe.branch_id = $1::uuid
        and afe.academic_year_id = $2::uuid
      order by afe.due_date asc, s.name asc
      limit $3 offset $4
    `,
    [branchId, academicYearId, rowLimit, rowOffset],
  );
  return {academicFeeEntries: result.rows.map(mapAcademicFeeEntry)};
}

function feeRoutes(app) {
  app.get('/api/parent/fees/workspace', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient(async (client) => {
        const caller = await requireParentFeeReadAccess(client, req.auth);
        return {...await getParentFeeWorkspaceData(client, caller.id),nonAcademicFeeDues:await getParentNonAcademicDues(client,caller.id)};
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/school/branches/:branchId/fees/workspace', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient(async (client) => {
        await requireFeeReadAccess(client, req.auth, req.params.branchId);
        return getFeeManagementWorkspaceData(client, req.params.branchId, req.query.limit, req.query.offset);
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/school/branches/:branchId/fees/academic-entries', verifyAccessToken, async (req, res, next) => {
    try {
      const result = await withClient(async (client) => {
        await requireFeeReadAccess(client, req.auth, req.params.branchId);
        return getAcademicFeeEntriesData(
          client,
          req.params.branchId,
          req.query.academicYearId,
          req.query.limit,
          req.query.offset,
        );
      });
      res.json(result);
    } catch (error) {
      next(error);
    }
  });
}

module.exports = {
  feeRoutes,
  getFeeManagementWorkspaceData,
  getParentFeeWorkspaceData,
  getParentNonAcademicDues,
  getAcademicFeeEntriesData,
};
