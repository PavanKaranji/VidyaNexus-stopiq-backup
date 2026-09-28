const crypto = require('crypto');
const {attendanceConfiguration, saveSubjectConfiguration} = require('./academic_setup');
const {createAttendanceService} = require('./attendance');
const {createLeaveService} = require('./leave');

function createGuardedSetupMutationHandler(deps) {
  const {
    HttpsError,
    withClient,
    loadCallerContext,
    isPlatformRole,
    normalizeRole,
    storageBucket,
  } = deps;
  const attendanceService = createAttendanceService(HttpsError);
  const leaveService = createLeaveService(HttpsError);

  function required(input, field) {
    const value = String(input?.[field] ?? '').trim();
    if (!value) throw new HttpsError('invalid-argument', `${field} is required.`);
    return value;
  }

  function optional(input, field) {
    const value = input?.[field];
    if (value === null || value === undefined || value === '') return null;
    return String(value).trim();
  }

  function bool(input, field, fallback = false) {
    return typeof input?.[field] === 'boolean' ? input[field] : fallback;
  }

  function requiredBool(input, field) {
    if (typeof input?.[field] !== 'boolean') {
      throw new HttpsError('invalid-argument', `${field} must be true or false.`);
    }
    return input[field];
  }

  function number(input, field, fallback = null) {
    const value = input?.[field];
    if (value === null || value === undefined || value === '') return fallback;
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) throw new HttpsError('invalid-argument', `${field} must be numeric.`);
    return parsed;
  }

  const key = (id) => ({id});
  const FEE_CATEGORIES = new Set(['ACADEMIC', 'NON_ACADEMIC']);
  const FEE_LEDGER_TYPES = new Set([
    'CHARGE',
    'PAYMENT',
    'STATUS_ADJUSTMENT',
    'OPENING_BALANCE',
    'PRIOR_CREDIT',
  ]);
  const CARRY_FORWARD_STATUSES = [
    'processed_opening_balance',
    'processed_prior_credit',
    'skipped_zero_balance',
    'skipped_not_enrolled',
    'blocked_dispute',
    'already_carried_forward',
    'error',
  ];
  const FEE_PAYMENT_SUBMISSION_STATUSES = new Set(['pending', 'confirmed', 'rejected', 'cancelled']);
  const SUBSCRIPTION_STATUSES = new Set(['active', 'trialing', 'demo', 'past_due', 'suspended', 'canceled']);
  const PLAN_TIERS = new Set(['starter', 'standard', 'premium', 'custom']);
  const BILLING_CYCLES = new Set(['monthly', 'quarterly', 'annual']);
  const SUBSCRIPTION_DISCOUNT_TYPES = new Set(['percentage', 'fixed_amount']);
  const USER_ROLES = new Set([
    'platform_admin',
    'super_admin',
    'administrator',
    'principal',
    'accountant',
    'teacher',
    'parent',
    'maintenance',
    'lab_instructor',
    'librarian',
  ]);

  function one(result, code, message) {
    if (!result.rows[0]) throw new HttpsError(code, message);
    return result.rows[0];
  }

  async function callerFor(client, auth) {
    const caller = await loadCallerContext(client, auth);
    if (!caller) throw new HttpsError('permission-denied', 'The signed-in user is not provisioned in Vidya Nexus.');
    return caller;
  }

  function sameBranch(caller, branchId) {
    return Boolean(caller.branch_id) && caller.branch_id === branchId;
  }

  function platformOnly(caller) {
    if (!isPlatformRole(caller.role)) {
      throw new HttpsError('permission-denied', 'Only platform administrators can manage platform setup.');
    }
  }

  function principalForBranch(caller, branchId) {
    const role = normalizeRole(caller.role);
    if (role === 'principal' && sameBranch(caller, branchId)) return;
    throw new HttpsError('permission-denied', 'Only the principal of this branch can manage academic setup.');
  }

  function branchManager(caller, branchId, label) {
    const role = normalizeRole(caller.role);
    if (['principal', 'administrator', 'accountant'].includes(role) && sameBranch(caller, branchId)) return;
    throw new HttpsError('permission-denied', `Only authorized branch staff can manage ${label}.`);
  }

  function attendanceManager(caller, branchId, label) {
    const role = normalizeRole(caller.role);
    if (['principal', 'administrator'].includes(role) && sameBranch(caller, branchId)) return;
    throw new HttpsError('permission-denied', `Only authorized branch staff can manage ${label}.`);
  }

  function safeManagedRole(caller, targetRole) {
    const role = normalizeRole(targetRole);
    if (!USER_ROLES.has(role)) {
      throw new HttpsError('invalid-argument', 'role is invalid.');
    }
    if (isPlatformRole(caller.role)) return;
    if (isPlatformRole(role) || role === 'principal') {
      throw new HttpsError('permission-denied', 'Only platform administrators can assign platform or principal roles.');
    }
  }

  async function writeKey(client, sql, params) {
    const result = await client.query(sql, params);
    return key(one(result, 'internal', 'Write did not return a row.').id);
  }

  async function insertSetupUser(client, input, organizationId, branchId) {
    return writeKey(client, `insert into users (firebase_uid, organization_id, branch_id, name, email, phone, role, requires_password_setup, password_reset_required, is_active) values ($1, $2::uuid, $3::uuid, $4, lower($5), $6, $7, true, true, true) returning id`, [optional(input, 'firebaseUid'), organizationId, branchId, required(input, 'name'), required(input, 'email'), optional(input, 'phone'), required(input, 'role')]);
  }

  function validateBranchSetupUsers(entries) {
    if (!Array.isArray(entries) || entries.length > 3) {
      throw new HttpsError('invalid-argument', 'Select at most one initial Principal, Administrator, and Accountant.');
    }
    const roles = new Set();
    const emails = new Set();
    return entries.map((entry) => {
      if (!entry || typeof entry !== 'object') throw new HttpsError('invalid-argument', 'User details are required.');
      const role = required(entry, 'role');
      const email = required(entry, 'email').toLowerCase();
      if (!['principal', 'administrator', 'accountant'].includes(role) || roles.has(role)) {
        throw new HttpsError('invalid-argument', 'Branch onboarding roles must be unique: principal, administrator, accountant.');
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || emails.has(email)) {
        throw new HttpsError('invalid-argument', 'Users need distinct, valid email addresses.');
      }
      roles.add(role);
      emails.add(email);
      return {role, email, name: required(entry, 'name')};
    });
  }

  async function rowById(client, table, id, fields = 'id') {
    const result = await client.query(
        `select ${fields} from ${table} where id = $1::uuid limit 1`,
        [id],
    );
    return one(result, 'not-found', `${table} record not found.`);
  }

  const branch = (client, id) => rowById(client, 'branches', id, 'id, organization_id');
  const org = (client, id) => rowById(client, 'organizations', id);
  const subscriptionPlan = (client, id) => rowById(client, 'subscription_plans', id, 'id, code, name, description, billing_cycle, base_price_amount, currency, is_active');
  const branchSubscription = (client, id) => rowById(client, 'branch_subscriptions', id, 'id, organization_id, branch_id, plan_id, status, trial_starts_at, trial_ends_at, demo_starts_at, demo_ends_at, current_period_starts_at, current_period_ends_at, renewal_date, notes');
  const year = (client, id) => rowById(client, 'academic_years', id, 'id, organization_id, branch_id');
  const yearWithDates = (client, id) => rowById(client, 'academic_years', id, 'id, organization_id, branch_id, name, start_date, end_date');
  const klass = (client, id) => rowById(client, 'classes', id, 'id, organization_id, branch_id, academic_year_id, class_teacher_id');
  const user = (client, id) => rowById(client, 'users', id, 'id, organization_id, branch_id, role, is_active');
  const subject = (client, id) => rowById(client, 'subjects', id, 'id, organization_id, branch_id');
  const languageRule = (client, id) => rowById(client, 'grade_language_rules', id, 'id, organization_id, branch_id');
  const languageOption = (client, id) => rowById(client, 'language_options', id, 'id, organization_id, branch_id');
  const feeStructure = (client, id) => rowById(client, 'fee_structures', id, 'id, organization_id, branch_id, academic_year_id');
  const student = (client, id) => rowById(client, 'students', id, 'id, organization_id, branch_id, class_id, parent_id, status');

  function feeCategory(input, field = 'feeCategory') {
    const raw = required(input, field)
        .replace(/-/g, '_')
        .trim()
        .toUpperCase();
    const normalized = raw === 'NONACADEMIC' ? 'NON_ACADEMIC' : raw;
    if (!FEE_CATEGORIES.has(normalized)) {
      throw new HttpsError('invalid-argument', `${field} must be ACADEMIC or NON_ACADEMIC.`);
    }
    return normalized;
  }

  function upiTransactionId(input) {
    const value = required(input, 'upiTransactionId')
        .replace(/\s+/g, '')
        .toUpperCase();
    if (!/^[A-Z0-9.-]{6,64}$/.test(value)) {
      throw new HttpsError('invalid-argument', 'upiTransactionId must be a valid UPI transaction ID or UTR.');
    }
    return value;
  }

  function submissionStatus(value) {
    const normalized = String(value ?? '').trim().toLowerCase();
    if (!FEE_PAYMENT_SUBMISSION_STATUSES.has(normalized)) {
      throw new HttpsError('invalid-argument', 'Payment submission status is invalid.');
    }
    return normalized;
  }

  function subscriptionStatus(input) {
    const normalized = required(input, 'subscriptionStatus').toLowerCase();
    if (!SUBSCRIPTION_STATUSES.has(normalized)) {
      throw new HttpsError('invalid-argument', 'subscriptionStatus is invalid.');
    }
    return normalized;
  }

  function planTier(input) {
    const normalized = required(input, 'planTier').toLowerCase();
    if (!PLAN_TIERS.has(normalized)) {
      throw new HttpsError('invalid-argument', 'planTier is invalid.');
    }
    return normalized;
  }

  function billingCycle(input) {
    const normalized = required(input, 'billingCycle').toLowerCase();
    if (!BILLING_CYCLES.has(normalized)) {
      throw new HttpsError('invalid-argument', 'billingCycle is invalid.');
    }
    return normalized;
  }

  function subscriptionDiscountType(input) {
    const normalized = required(input, 'discountType').toLowerCase();
    if (!SUBSCRIPTION_DISCOUNT_TYPES.has(normalized)) {
      throw new HttpsError('invalid-argument', 'discountType is invalid.');
    }
    return normalized;
  }

  function requiredReason(input) {
    const reason = required(input, 'reason');
    if (reason.length < 3) {
      throw new HttpsError('invalid-argument', 'reason is required.');
    }
    return reason;
  }

  function currency(input) {
    const value = optional(input, 'currency') ?? 'INR';
    const normalized = value.toUpperCase();
    if (!/^[A-Z]{3}$/.test(normalized)) {
      throw new HttpsError('invalid-argument', 'currency must be a three-letter ISO code.');
    }
    return normalized;
  }

  function nonNegativeMoney(input, field) {
    const value = number(input, field);
    if (value === null || value < 0) {
      throw new HttpsError('invalid-argument', `${field} must be zero or greater.`);
    }
    return value;
  }

  function positiveMoney(input, field) {
    const value = number(input, field);
    if (value === null || value <= 0) {
      throw new HttpsError('invalid-argument', `${field} must be greater than zero.`);
    }
    return value;
  }

  function optionalTimestamp(input, field) {
    const value = optional(input, field);
    if (!value) return null;
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) {
      throw new HttpsError('invalid-argument', `${field} must be a valid timestamp.`);
    }
    return date.toISOString();
  }

  async function auditBranchSubscription(client, {
    branchId,
    branchSubscriptionId = null,
    actorUserId,
    eventType,
    before,
    after,
    reason = null,
  }) {
    await client.query(
        `insert into branch_subscription_audit_log
          (branch_id, branch_subscription_id, actor_user_id, event_type, before_json, after_json, reason)
         values ($1::uuid, $2::uuid, $3::uuid, $4, $5::jsonb, $6::jsonb, $7)`,
        [
          branchId,
          branchSubscriptionId,
          actorUserId,
          eventType,
          before ? JSON.stringify(before) : null,
          after ? JSON.stringify(after) : null,
          reason,
        ],
    );
  }

  function paymentProofPrefix({organizationId, branchId, academicYearId, studentId, submissionId}) {
    return `fee-payment-proofs/${organizationId}/${branchId}/${academicYearId}/${studentId}/${submissionId}/`;
  }

  function assertPaymentProofPath(storagePath, expected) {
    const path = required({storagePath}, 'storagePath');
    if (path.includes('..') || path.startsWith('/') || path.endsWith('/')) {
      throw new HttpsError('invalid-argument', 'Payment proof storage path is invalid.');
    }
    const prefix = paymentProofPrefix(expected);
    if (!path.startsWith(prefix) || path.length === prefix.length) {
      throw new HttpsError('permission-denied', 'Payment proof must be uploaded under the derived student proof path.');
    }
    return path;
  }

  function currentStorageBucket() {
    const bucket = typeof storageBucket === 'function' ? storageBucket() : storageBucket;
    if (!bucket) {
      throw new HttpsError('failed-precondition', 'Payment proof storage verification is not configured.');
    }
    return bucket;
  }

  async function screenshotHash(storagePath) {
    const file = currentStorageBucket().file(storagePath);
    let metadata;
    try {
      [metadata] = await file.getMetadata();
    } catch (error) {
      throw new HttpsError('not-found', 'Uploaded payment proof screenshot was not found.');
    }
    const size = Number(metadata.size ?? 0);
    if (!Number.isFinite(size) || size <= 0 || size > 10 * 1024 * 1024) {
      throw new HttpsError('invalid-argument', 'Payment proof screenshot must be between 1 byte and 10 MB.');
    }
    const contentType = String(metadata.contentType ?? '').toLowerCase();
    if (!contentType.startsWith('image/')) {
      throw new HttpsError('invalid-argument', 'Payment proof must be an image screenshot.');
    }
    const [contents] = await file.download();
    return crypto.createHash('sha256').update(contents).digest('hex');
  }

  async function academicYearInBranch(client, academicYearId, branchId) {
    const ay = await year(client, academicYearId);
    assertSameBranch(ay.branch_id, branchId, 'Academic year belongs to another branch.');
    return ay;
  }

  function parentOnly(caller) {
    if (normalizeRole(caller.role) !== 'parent') {
      throw new HttpsError('permission-denied', 'Only a linked parent can submit payment proof.');
    }
  }

  function assertLinkedParent(caller, st) {
    if (st.parent_id !== caller.id) {
      throw new HttpsError('permission-denied', 'Parents can submit payment proof only for their linked student.');
    }
  }

  function carryForwardReport() {
    return Object.fromEntries(CARRY_FORWARD_STATUSES.map((status) => [status, []]));
  }

  function addCarryForwardResult(report, status, detail) {
    report[status].push(detail);
  }

  function notEnrolledForCarryForward(status) {
    const normalized = String(status ?? 'active').trim().toLowerCase().replace(/[-\s]/g, '_');
    return ['transferred', 'passout', 'passed_out', 'tc_issued', 'tcissued'].includes(normalized);
  }

  function carryForwardEntryType(balance) {
    if (balance > 0) return 'OPENING_BALANCE';
    if (balance < 0) return 'PRIOR_CREDIT';
    return null;
  }

  function carryForwardProcessedStatus(entryType) {
    return entryType === 'PRIOR_CREDIT' ? 'processed_prior_credit' : 'processed_opening_balance';
  }

  async function unresolvedFeeDispute(client, studentId, academicYearId) {
    const result = await client.query(
        `
          select id, fee_category, status
          from fee_disputes
          where student_id = $1::uuid
            and academic_year_id = $2::uuid
            and lower(status) not in ('resolved', 'closed', 'cancelled', 'canceled')
          limit 1
        `,
        [studentId, academicYearId],
    );
    return result.rows[0] ?? null;
  }

  function metadata(value) {
    return JSON.stringify(value);
  }

  function receiptToken(value, length) {
    return String(value ?? '').replace(/-/g, '').slice(0, length).toUpperCase();
  }

  async function nextFeeReceiptNumber(client, organizationId, branchId, academicYearId) {
    await client.query(
        `
          insert into fee_receipt_sequences (
            organization_id,
            branch_id,
            academic_year_id,
            next_number,
            created_at,
            updated_at
          ) values ($1::uuid, $2::uuid, $3::uuid, 1, now(), now())
          on conflict (branch_id, academic_year_id) do nothing
        `,
        [organizationId, branchId, academicYearId],
    );
    const sequence = await client.query(
        `
          select id, next_number
          from fee_receipt_sequences
          where branch_id = $1::uuid
            and academic_year_id = $2::uuid
          for update
        `,
        [branchId, academicYearId],
    );
    const row = one(sequence, 'internal', 'Receipt sequence could not be allocated.');
    const nextNumber = Number(row.next_number);
    if (!Number.isInteger(nextNumber) || nextNumber < 1) {
      throw new HttpsError('internal', 'Receipt sequence is invalid.');
    }
    await client.query(
        'update fee_receipt_sequences set next_number = next_number + 1, updated_at = now() where id = $1::uuid',
        [row.id],
    );
    return `VN-${receiptToken(branchId, 6)}-${receiptToken(academicYearId, 8)}-${String(nextNumber).padStart(6, '0')}`;
  }

  async function insertFeeLedgerEntry(client, entry) {
    if (!FEE_LEDGER_TYPES.has(entry.entryType)) {
      throw new HttpsError('invalid-argument', 'Unsupported fee ledger entry type.');
    }
    if (!FEE_CATEGORIES.has(entry.feeCategory)) {
      throw new HttpsError('invalid-argument', 'Unsupported fee category.');
    }
    return writeKey(
        client,
        `insert into fee_ledger_entries (organization_id, branch_id, academic_year_id, student_id, entry_type, fee_category, source_table, source_id, amount_delta, occurred_at, memo, metadata, created_by, created_at) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid, $5, $6, $7, $8::uuid, $9, $10::timestamptz, $11, $12, $13::uuid, now()) returning id`,
        [
          entry.organizationId,
          entry.branchId,
          entry.academicYearId,
          entry.studentId,
          entry.entryType,
          entry.feeCategory,
          entry.sourceTable,
          entry.sourceId ?? null,
          entry.amountDelta,
          entry.occurredAt ?? new Date().toISOString(),
          entry.memo ?? null,
          entry.metadata ?? null,
          entry.createdBy,
        ],
    );
  }

  async function classSubject(client, id) {
    const result = await client.query(
        `
          select
            cs.id,
            cs.class_id,
            cs.subject_name,
            cs.teacher_id,
            coalesce(cs.organization_id, c.organization_id) as organization_id,
            coalesce(cs.branch_id, c.branch_id) as branch_id
          from class_subjects cs
          join classes c on c.id = cs.class_id
          where cs.id = $1::uuid
          limit 1
        `,
        [id],
    );
    return one(result, 'not-found', 'Class subject not found.');
  }

  async function userInBranch(client, userId, branchId) {
    const target = await user(client, userId);
    if (target.branch_id !== branchId) throw new HttpsError('permission-denied', 'Selected user belongs to another branch.');
    return target;
  }

  async function teacherInBranch(client, teacherId, branchId) {
    if (!teacherId) return null;
    const target = await userInBranch(client, teacherId, branchId);
    const role = normalizeRole(target.role);
    if (!['teacher', 'principal', 'administrator'].includes(role)) {
      throw new HttpsError('invalid-argument', 'Selected user is not a teacher for this branch.');
    }
    return target;
  }

  async function teacherClassAccess(client, caller, classId) {
    if (normalizeRole(caller.role) !== 'teacher') return false;
    const result = await client.query(
        `
          select 1
          from classes c
          left join teacher_class_assignments tca
            on tca.class_id = c.id and tca.teacher_id = $2::uuid
          left join teacher_subjects ts
            on ts.class_id = c.id and ts.teacher_id = $2::uuid
          where c.id = $1::uuid
            and (
              c.class_teacher_id = $2::uuid
              or tca.teacher_id = $2::uuid
              or ts.teacher_id = $2::uuid
            )
          limit 1
        `,
        [classId, caller.id],
    );
    return result.rowCount > 0;
  }

  function assertSameBranch(left, right, message) {
    if (left !== right) throw new HttpsError('permission-denied', message);
  }

  async function guardedOperation(client, caller, operation, input) {
    if (operation === 'SaveWorkingCalendar') return attendanceService.saveCalendar(client, caller, input);
    if (['RecordAttendance', 'RecordLeaveAttendance', 'RecordPeriodAttendance', 'UpdateAttendance', 'UpdateLeaveAttendance', 'UpdatePeriodAttendance'].includes(operation)) {
      const period = operation.includes('Period');
      const correction = operation.startsWith('Update');
      const result = await attendanceService.write(client, caller,
          {...input, status: operation.includes('Leave') ? 'leave' : input.status}, period, correction);
      const key = period ? `periodAttendance_${correction ? 'update' : 'insert'}` : `attendanceRecord_${correction ? 'update' : 'insert'}`;
      return {[key]: {id: result.record.id}, record: result.record};
    }
    switch (operation) {
      case 'SaveSubjectConfiguration':
        return saveSubjectConfiguration(client, caller, input, {principalForBranch, HttpsError});
      case 'CreateOrganization':
        platformOnly(caller);
        return {organization_insert: await writeKey(client, 'insert into organizations (name) values ($1) returning id', [required(input, 'name')])};

      case 'CreateBranch': {
        platformOnly(caller);
        const organizationId = required(input, 'organizationId');
        await org(client, organizationId);
        const users = validateBranchSetupUsers(input.initialUsers ?? []);
        await client.query('begin');
        try {
          const createdBranch = await writeKey(client, 'insert into branches (organization_id, name, address) values ($1::uuid, $2, $3) returning id', [organizationId, required(input, 'name'), optional(input, 'address')]);
          const createdUsers = [];
          for (const entry of users) {
            const created = await insertSetupUser(client, entry, organizationId, createdBranch.id);
            createdUsers.push({...entry, id: created.id});
          }
          await client.query('commit');
          return {branch_insert: createdBranch, initialUsers: createdUsers};
        } catch (error) {
          await client.query('rollback');
          if (error.code === '23505') {
            throw new HttpsError('already-exists', 'An email or branch already exists. No branch or initial users were created.');
          }
          throw error;
        }
      }

      case 'AddBranchUser': {
        platformOnly(caller);
        const [entry] = validateBranchSetupUsers([input]);
        await client.query('begin');
        try {
          const b = await branch(client, required(input, 'branchId'));
          const created = await insertSetupUser(client, entry, b.organization_id, b.id);
          await client.query('commit');
          return {user: {...entry, id: created.id, branchId: b.id, organizationId: b.organization_id}};
        } catch (error) {
          await client.query('rollback');
          if (error.code === '23505') throw new HttpsError('already-exists', 'This email already has an account. No user was created.');
          throw error;
        }
      }

      case 'UpdateOrganizationStatus':
        platformOnly(caller);
        await org(client, required(input, 'organizationId'));
        return {organization_update: await writeKey(client, 'update organizations set is_active = $2, updated_at = now() where id = $1::uuid returning id', [required(input, 'organizationId'), requiredBool(input, 'isActive')])};

      case 'UpdateBranchStatus': {
        platformOnly(caller);
        const b = await branch(client, required(input, 'branchId'));
        return {branch_update: await writeKey(client, 'update branches set is_active = $2, updated_at = now() where id = $1::uuid and organization_id = $3::uuid returning id', [b.id, requiredBool(input, 'isActive'), b.organization_id])};
      }

      case 'UpdateOrganizationSubscription':
        platformOnly(caller);
        await org(client, required(input, 'organizationId'));
        return {organization_update: await writeKey(client, `
          update organizations
          set subscription_status = $2,
              plan_tier = $3,
              subscription_renewal_date = $4::date,
              subscription_notes = $5,
              updated_at = now()
          where id = $1::uuid
          returning id
        `, [required(input, 'organizationId'), subscriptionStatus(input), planTier(input), optional(input, 'renewalDate'), optional(input, 'notes')])};

      case 'CreateSubscriptionPlan':
        platformOnly(caller);
        return {subscriptionPlan_insert: await writeKey(client, `
          insert into subscription_plans (code, name, description, billing_cycle, base_price_amount, currency, is_active)
          values ($1, $2, $3, $4, $5, $6, $7)
          returning id
        `, [
          required(input, 'code').toLowerCase(),
          required(input, 'name'),
          optional(input, 'description'),
          billingCycle(input),
          nonNegativeMoney(input, 'basePriceAmount'),
          currency(input),
          bool(input, 'isActive', true),
        ])};

      case 'UpdateSubscriptionPlan':
        platformOnly(caller);
        await subscriptionPlan(client, required(input, 'planId'));
        return {subscriptionPlan_update: await writeKey(client, `
          update subscription_plans
          set code = $2,
              name = $3,
              description = $4,
              billing_cycle = $5,
              currency = $6,
              is_active = $7,
              updated_at = now()
          where id = $1::uuid
          returning id
        `, [
          required(input, 'planId'),
          required(input, 'code').toLowerCase(),
          required(input, 'name'),
          optional(input, 'description'),
          billingCycle(input),
          currency(input),
          requiredBool(input, 'isActive'),
        ])};

      case 'UpdateSubscriptionPlanPrice': {
        platformOnly(caller);
        const plan = await subscriptionPlan(client, required(input, 'planId'));
        const newPrice = nonNegativeMoney(input, 'newPriceAmount');
        const reason = requiredReason(input);
        const updated = await writeKey(client, `
          update subscription_plans
          set base_price_amount = $2,
              updated_at = now()
          where id = $1::uuid
          returning id
        `, [plan.id, newPrice]);
        const history = await writeKey(client, `
          insert into subscription_plan_price_history
            (plan_id, old_price_amount, new_price_amount, currency, reason, changed_by)
          values ($1::uuid, $2, $3, $4, $5, $6::uuid)
          returning id
        `, [plan.id, Number(plan.base_price_amount), newPrice, plan.currency, reason, caller.id]);
        return {subscriptionPlan_update: updated, subscriptionPlanPriceHistory_insert: history};
      }

      case 'DeactivateSubscriptionPlan':
        platformOnly(caller);
        await subscriptionPlan(client, required(input, 'planId'));
        return {subscriptionPlan_update: await writeKey(client, `
          update subscription_plans
          set is_active = false,
              updated_at = now()
          where id = $1::uuid
          returning id
        `, [required(input, 'planId')])};

      case 'AssignBranchSubscription': {
        platformOnly(caller);
        const b = await branch(client, required(input, 'branchId'));
        const plan = await subscriptionPlan(client, required(input, 'planId'));
        if (!plan.is_active) {
          throw new HttpsError('failed-precondition', 'Cannot assign an inactive subscription plan.');
        }
        const existingResult = await client.query(
            `select id, organization_id, branch_id, plan_id, status, trial_starts_at, trial_ends_at,
                    demo_starts_at, demo_ends_at, current_period_starts_at, current_period_ends_at,
                    renewal_date, notes
             from branch_subscriptions
             where branch_id = $1::uuid
             limit 1`,
            [b.id],
        );
        const before = existingResult.rows[0] ?? null;
        const status = input?.subscriptionStatus ? subscriptionStatus(input) : 'trialing';
        const result = await client.query(`
          insert into branch_subscriptions
            (organization_id, branch_id, plan_id, status, trial_starts_at, trial_ends_at, demo_starts_at,
             demo_ends_at, current_period_starts_at, current_period_ends_at, renewal_date, notes)
          values ($1::uuid, $2::uuid, $3::uuid, $4, $5::timestamptz, $6::timestamptz, $7::timestamptz,
                  $8::timestamptz, $9::timestamptz, $10::timestamptz, $11::date, $12)
          on conflict (branch_id) do update
          set plan_id = excluded.plan_id,
              status = excluded.status,
              trial_starts_at = excluded.trial_starts_at,
              trial_ends_at = excluded.trial_ends_at,
              demo_starts_at = excluded.demo_starts_at,
              demo_ends_at = excluded.demo_ends_at,
              current_period_starts_at = excluded.current_period_starts_at,
              current_period_ends_at = excluded.current_period_ends_at,
              renewal_date = excluded.renewal_date,
              notes = excluded.notes,
              updated_at = now()
          returning id, organization_id, branch_id, plan_id, status, trial_starts_at, trial_ends_at,
                    demo_starts_at, demo_ends_at, current_period_starts_at, current_period_ends_at,
                    renewal_date, notes
        `, [
          b.organization_id,
          b.id,
          plan.id,
          status,
          optionalTimestamp(input, 'trialStartsAt'),
          optionalTimestamp(input, 'trialEndsAt'),
          optionalTimestamp(input, 'demoStartsAt'),
          optionalTimestamp(input, 'demoEndsAt'),
          optionalTimestamp(input, 'currentPeriodStartsAt'),
          optionalTimestamp(input, 'currentPeriodEndsAt'),
          optional(input, 'renewalDate'),
          optional(input, 'notes'),
        ]);
        const after = one(result, 'internal', 'Branch subscription write did not return a row.');
        await auditBranchSubscription(client, {
          branchId: b.id,
          branchSubscriptionId: after.id,
          actorUserId: caller.id,
          eventType: 'subscription_assigned',
          before,
          after,
          reason: optional(input, 'reason'),
        });
        return {branchSubscription_upsert: key(after.id)};
      }

      case 'UpdateBranchSubscriptionStatus': {
        platformOnly(caller);
        const before = await branchSubscription(client, required(input, 'branchSubscriptionId'));
        const reason = requiredReason(input);
        const result = await client.query(`
          update branch_subscriptions
          set status = $2,
              renewal_date = $3::date,
              notes = $4,
              updated_at = now()
          where id = $1::uuid
          returning id, organization_id, branch_id, plan_id, status, trial_starts_at, trial_ends_at,
                    demo_starts_at, demo_ends_at, current_period_starts_at, current_period_ends_at,
                    renewal_date, notes
        `, [
          before.id,
          subscriptionStatus(input),
          optional(input, 'renewalDate'),
          optional(input, 'notes'),
        ]);
        const after = one(result, 'internal', 'Branch subscription status update did not return a row.');
        await auditBranchSubscription(client, {
          branchId: after.branch_id,
          branchSubscriptionId: after.id,
          actorUserId: caller.id,
          eventType: 'subscription_status_changed',
          before,
          after,
          reason,
        });
        return {branchSubscription_update: key(after.id)};
      }

      case 'UpdateBranchSubscriptionTrialDemo': {
        platformOnly(caller);
        const before = await branchSubscription(client, required(input, 'branchSubscriptionId'));
        const reason = requiredReason(input);
        const result = await client.query(`
          update branch_subscriptions
          set trial_starts_at = $2::timestamptz,
              trial_ends_at = $3::timestamptz,
              demo_starts_at = $4::timestamptz,
              demo_ends_at = $5::timestamptz,
              current_period_starts_at = $6::timestamptz,
              current_period_ends_at = $7::timestamptz,
              renewal_date = $8::date,
              notes = $9,
              updated_at = now()
          where id = $1::uuid
          returning id, organization_id, branch_id, plan_id, status, trial_starts_at, trial_ends_at,
                    demo_starts_at, demo_ends_at, current_period_starts_at, current_period_ends_at,
                    renewal_date, notes
        `, [
          before.id,
          optionalTimestamp(input, 'trialStartsAt'),
          optionalTimestamp(input, 'trialEndsAt'),
          optionalTimestamp(input, 'demoStartsAt'),
          optionalTimestamp(input, 'demoEndsAt'),
          optionalTimestamp(input, 'currentPeriodStartsAt'),
          optionalTimestamp(input, 'currentPeriodEndsAt'),
          optional(input, 'renewalDate'),
          optional(input, 'notes'),
        ]);
        const after = one(result, 'internal', 'Branch subscription trial/demo update did not return a row.');
        await auditBranchSubscription(client, {
          branchId: after.branch_id,
          branchSubscriptionId: after.id,
          actorUserId: caller.id,
          eventType: 'trial_demo_changed',
          before,
          after,
          reason,
        });
        return {branchSubscription_update: key(after.id)};
      }

      case 'CreateBranchSubscriptionDiscount': {
        platformOnly(caller);
        const sub = await branchSubscription(client, required(input, 'branchSubscriptionId'));
        const reason = requiredReason(input);
        const active = await client.query(
            `select id from branch_subscription_discounts
             where branch_subscription_id = $1::uuid and is_active = true and revoked_at is null
             limit 1`,
            [sub.id],
        );
        if (active.rowCount) {
          throw new HttpsError('failed-precondition', 'Revoke the active discount before creating another.');
        }
        const discountType = subscriptionDiscountType(input);
        const discountValue = positiveMoney(input, 'discountValue');
        if (discountType === 'percentage' && discountValue > 100) {
          throw new HttpsError('invalid-argument', 'Percentage discount cannot exceed 100.');
        }
        const result = await client.query(`
          insert into branch_subscription_discounts
            (branch_subscription_id, discount_type, discount_value, reason, starts_at, expires_at, created_by)
          values ($1::uuid, $2, $3, $4, coalesce($5::timestamptz, now()), $6::timestamptz, $7::uuid)
          returning id, branch_subscription_id, discount_type, discount_value, reason, starts_at, expires_at, is_active, created_by, created_at, revoked_by, revoked_at
        `, [
          sub.id,
          discountType,
          discountValue,
          reason,
          optionalTimestamp(input, 'startsAt'),
          optionalTimestamp(input, 'expiresAt'),
          caller.id,
        ]);
        const after = one(result, 'internal', 'Branch subscription discount write did not return a row.');
        await auditBranchSubscription(client, {
          branchId: sub.branch_id,
          branchSubscriptionId: sub.id,
          actorUserId: caller.id,
          eventType: 'discount_created',
          before: null,
          after,
          reason,
        });
        return {branchSubscriptionDiscount_insert: key(after.id)};
      }

      case 'RevokeBranchSubscriptionDiscount': {
        platformOnly(caller);
        const before = await rowById(client, 'branch_subscription_discounts', required(input, 'discountId'), 'id, branch_subscription_id, discount_type, discount_value, reason, starts_at, expires_at, is_active, created_by, created_at, revoked_by, revoked_at');
        const sub = await branchSubscription(client, before.branch_subscription_id);
        const reason = requiredReason(input);
        if (!before.is_active || before.revoked_at) {
          return {branchSubscriptionDiscount_update: key(before.id)};
        }
        const result = await client.query(`
          update branch_subscription_discounts
          set is_active = false,
              revoked_by = $2::uuid,
              revoked_at = now()
          where id = $1::uuid and is_active = true and revoked_at is null
          returning id, branch_subscription_id, discount_type, discount_value, reason, starts_at, expires_at, is_active, created_by, created_at, revoked_by, revoked_at
        `, [before.id, caller.id]);
        const after = one(result, 'internal', 'Branch subscription discount revoke did not return a row.');
        await auditBranchSubscription(client, {
          branchId: sub.branch_id,
          branchSubscriptionId: sub.id,
          actorUserId: caller.id,
          eventType: 'discount_revoked',
          before,
          after,
          reason,
        });
        return {branchSubscriptionDiscount_update: key(after.id)};
      }

      case 'CreateUser': {
        const branchId = optional(input, 'branchId');
        const role = required(input, 'role');
        safeManagedRole(caller, role);
        if (branchId) {
          const b = await branch(client, branchId);
          branchManager(caller, b.id, 'staff');
          input.organizationId = b.organization_id;
        } else {
          throw new HttpsError('permission-denied', 'Platform administrators cannot create operational users through this guard.');
        }
        return {user_insert: await insertSetupUser(client, input, optional(input, 'organizationId'), branchId)};
      }

      case 'UpdateUser': {
        const target = await user(client, required(input, 'userId'));
        branchManager(caller, target.branch_id, 'staff');
        safeManagedRole(caller, required(input, 'role'));
        if (!isPlatformRole(caller.role) && isPlatformRole(target.role)) throw new HttpsError('permission-denied', 'Only platform administrators can edit platform users.');
        return {user_update: await writeKey(client, 'update users set name = $2, phone = $3, role = $4, updated_at = now() where id = $1::uuid returning id', [target.id, required(input, 'name'), optional(input, 'phone'), required(input, 'role')])};
      }

      case 'DeactivateUser': {
        const target = await user(client, required(input, 'userId'));
        branchManager(caller, target.branch_id, 'staff');
        if (!isPlatformRole(caller.role) && isPlatformRole(target.role)) throw new HttpsError('permission-denied', 'Only platform administrators can deactivate platform users.');
        return {user_update: await writeKey(client, 'update users set is_active = false, updated_at = now() where id = $1::uuid returning id', [target.id])};
      }

      case 'MarkUserPasswordSetupRequired': {
        const target = await user(client, required(input, 'userId'));
        branchManager(caller, target.branch_id, 'staff');
        return {user_update: await writeKey(client, 'update users set requires_password_setup = true, password_reset_required = true, updated_at = now() where id = $1::uuid returning id', [target.id])};
      }

      case 'CreateAcademicYear': {
        const b = await branch(client, required(input, 'branchId'));
        principalForBranch(caller, b.id);
        return {academicYear_insert: await writeKey(client, `insert into academic_years (organization_id, branch_id, name, start_date, end_date, is_active) values ($1::uuid, $2::uuid, $3, $4::date, $5::date, $6) returning id`, [b.organization_id, b.id, required(input, 'name'), required(input, 'startDate'), required(input, 'endDate'), bool(input, 'isActive', false)])};
      }

      case 'CreateClass': {
        const ay = await year(client, required(input, 'academicYearId'));
        principalForBranch(caller, ay.branch_id);
        const teacherId = optional(input, 'classTeacherId');
        await teacherInBranch(client, teacherId, ay.branch_id);
        return {class_insert: await writeKey(client, `insert into classes (organization_id, branch_id, academic_year_id, grade, section, class_teacher_id) values ($1::uuid, $2::uuid, $3::uuid, $4, $5, $6::uuid) returning id`, [ay.organization_id, ay.branch_id, ay.id, number(input, 'grade'), required(input, 'section'), teacherId])};
      }

      case 'AssignClassTeacher': {
        const c = await klass(client, required(input, 'classId'));
        principalForBranch(caller, c.branch_id);
        const teacherId = optional(input, 'classTeacherId');
        await teacherInBranch(client, teacherId, c.branch_id);
        return {class_update: await writeKey(client, 'update classes set class_teacher_id = $2::uuid where id = $1::uuid returning id', [c.id, teacherId])};
      }

      case 'DeleteClass': {
        const c = await klass(client, required(input, 'classId'));
        principalForBranch(caller, c.branch_id);
        return {class_delete: await writeKey(client, 'delete from classes where id = $1::uuid returning id', [c.id])};
      }

      case 'CreateSubject': {
        const b = await branch(client, required(input, 'branchId'));
        principalForBranch(caller, b.id);
        return {subject_insert: await writeKey(client, 'insert into subjects (organization_id, branch_id, name, is_active) values ($1::uuid, $2::uuid, $3, true) returning id', [b.organization_id, b.id, required(input, 'name')])};
      }

      case 'CreateClassSubject': {
        const c = await klass(client, required(input, 'classId'));
        principalForBranch(caller, c.branch_id);
        const teacherId = optional(input, 'teacherId');
        await teacherInBranch(client, teacherId, c.branch_id);
        return {classSubject_insert: await writeKey(client, `insert into class_subjects (organization_id, branch_id, class_id, subject_name, teacher_id, is_active) values ($1::uuid, $2::uuid, $3::uuid, $4, $5::uuid, true) returning id`, [c.organization_id, c.branch_id, c.id, required(input, 'subjectName'), teacherId])};
      }

      case 'RenameClassSubject': {
        const cs = await classSubject(client, required(input, 'classSubjectId'));
        principalForBranch(caller, cs.branch_id);
        return {classSubject_update: await writeKey(client, 'update class_subjects set subject_name = $2 where id = $1::uuid returning id', [cs.id, required(input, 'subjectName')])};
      }

      case 'AssignClassSubjectTeacher': {
        const cs = await classSubject(client, required(input, 'classSubjectId'));
        principalForBranch(caller, cs.branch_id);
        const teacherId = optional(input, 'teacherId');
        await teacherInBranch(client, teacherId, cs.branch_id);
        return {classSubject_update: await writeKey(client, 'update class_subjects set teacher_id = $2::uuid where id = $1::uuid returning id', [cs.id, teacherId])};
      }

      case 'RemoveClassSubject': {
        const cs = await classSubject(client, required(input, 'classSubjectId'));
        principalForBranch(caller, cs.branch_id);
        return {classSubject_update: await writeKey(client, 'update class_subjects set is_active = false where id = $1::uuid returning id', [cs.id])};
      }

      case 'UpdateClassSubjectState': {
        const cs = await classSubject(client, required(input, 'classSubjectId'));
        principalForBranch(caller, cs.branch_id);
        const teacherId = optional(input, 'teacherId');
        await teacherInBranch(client, teacherId, cs.branch_id);
        return {classSubject_update: await writeKey(client, 'update class_subjects set subject_name = $2, teacher_id = $3::uuid, is_active = $4 where id = $1::uuid returning id', [cs.id, required(input, 'subjectName'), teacherId, bool(input, 'isActive', true)])};
      }

      case 'CreateLanguageOption': {
        const b = await branch(client, required(input, 'branchId'));
        principalForBranch(caller, b.id);
        return {languageOption_insert: await writeKey(client, `insert into language_options (organization_id, branch_id, name, code, display_order, is_active) values ($1::uuid, $2::uuid, $3, $4, $5, true) returning id`, [b.organization_id, b.id, required(input, 'name'), optional(input, 'code'), number(input, 'displayOrder', 0)])};
      }

      case 'UpdateLanguageOption': {
        const lo = await languageOption(client, required(input, 'languageOptionId'));
        principalForBranch(caller, lo.branch_id);
        return {languageOption_update: await writeKey(client, 'update language_options set name = $2, code = $3, display_order = $4, is_active = $5 where id = $1::uuid returning id', [lo.id, required(input, 'name'), optional(input, 'code'), number(input, 'displayOrder', 0), bool(input, 'isActive', true)])};
      }

      case 'CreateGradeLanguageRule': {
        const b = await branch(client, required(input, 'branchId'));
        principalForBranch(caller, b.id);
        return {gradeLanguageRule_insert: await writeKey(client, `insert into grade_language_rules (organization_id, branch_id, grade, student_choice_enabled, first_language_required, second_language_required, third_language_enabled, third_language_required, updated_at) values ($1::uuid, $2::uuid, $3, $4, $5, $6, $7, $8, now()) returning id`, [b.organization_id, b.id, number(input, 'grade'), bool(input, 'studentChoiceEnabled'), bool(input, 'firstLanguageRequired', true), bool(input, 'secondLanguageRequired', true), bool(input, 'thirdLanguageEnabled'), bool(input, 'thirdLanguageRequired')])};
      }

      case 'UpdateGradeLanguageRule': {
        const rule = await languageRule(client, required(input, 'gradeLanguageRuleId'));
        principalForBranch(caller, rule.branch_id);
        return {gradeLanguageRule_update: await writeKey(client, `update grade_language_rules set student_choice_enabled = $2, first_language_required = $3, second_language_required = $4, third_language_enabled = $5, third_language_required = $6, updated_at = now() where id = $1::uuid returning id`, [rule.id, bool(input, 'studentChoiceEnabled'), bool(input, 'firstLanguageRequired', true), bool(input, 'secondLanguageRequired', true), bool(input, 'thirdLanguageEnabled'), bool(input, 'thirdLanguageRequired')])};
      }

      case 'CreateGradeLanguageRuleOption': {
        const rule = await languageRule(client, required(input, 'gradeLanguageRuleId'));
        principalForBranch(caller, rule.branch_id);
        const lo = await languageOption(client, required(input, 'languageOptionId'));
        assertSameBranch(lo.branch_id, rule.branch_id, 'Language option belongs to another branch.');
        return {gradeLanguageRuleOption_insert: await writeKey(client, `insert into grade_language_rule_options (organization_id, branch_id, grade_language_rule_id, language_option_id, language_slot, is_default) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid, $5, $6) returning id`, [rule.organization_id, rule.branch_id, rule.id, lo.id, required(input, 'languageSlot'), bool(input, 'isDefault')])};
      }

      case 'DeleteGradeLanguageRuleOption': {
        const opt = await rowById(client, 'grade_language_rule_options', required(input, 'gradeLanguageRuleOptionId'), 'id, branch_id');
        principalForBranch(caller, opt.branch_id);
        return {gradeLanguageRuleOption_delete: await writeKey(client, 'delete from grade_language_rule_options where id = $1::uuid returning id', [opt.id])};
      }

      case 'CreateTeacherSubject': {
        const c = await klass(client, required(input, 'classId'));
        principalForBranch(caller, c.branch_id);
        const cs = await classSubject(client, required(input, 'classSubjectId'));
        assertSameBranch(cs.branch_id, c.branch_id, 'Class subject belongs to another branch.');
        if (cs.class_id !== c.id) throw new HttpsError('invalid-argument', 'Class subject belongs to another class.');
        await teacherInBranch(client, required(input, 'teacherId'), c.branch_id);
        return {teacherSubject_insert: await writeKey(client, `insert into teacher_subjects (organization_id, branch_id, teacher_id, class_id, class_subject_id, subject_name) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid, $5::uuid, $6) returning id`, [c.organization_id, c.branch_id, required(input, 'teacherId'), c.id, cs.id, required(input, 'subjectName')])};
      }

      case 'AssignTeacherSubject': {
        const s = await subject(client, required(input, 'subjectId'));
        principalForBranch(caller, s.branch_id);
        await teacherInBranch(client, required(input, 'teacherId'), s.branch_id);
        return {teacherSubjectAssignment_insert: await writeKey(client, `insert into teacher_subject_assignments (organization_id, branch_id, teacher_id, subject_id) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid) returning id`, [s.organization_id, s.branch_id, required(input, 'teacherId'), s.id])};
      }

      case 'RemoveTeacherSubject': {
        const a = await rowById(client, 'teacher_subject_assignments', required(input, 'id'), 'id, branch_id');
        principalForBranch(caller, a.branch_id);
        return {teacherSubjectAssignment_delete: await writeKey(client, 'delete from teacher_subject_assignments where id = $1::uuid returning id', [a.id])};
      }

      case 'AssignTeacherClass': {
        const c = await klass(client, required(input, 'classId'));
        principalForBranch(caller, c.branch_id);
        await teacherInBranch(client, required(input, 'teacherId'), c.branch_id);
        return {teacherClassAssignment_insert: await writeKey(client, `insert into teacher_class_assignments (organization_id, branch_id, teacher_id, class_id) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid) returning id`, [c.organization_id, c.branch_id, required(input, 'teacherId'), c.id])};
      }

      case 'CreateSchoolSyllabusConfig': {
        const ay = await year(client, required(input, 'academicYearId'));
        principalForBranch(caller, ay.branch_id);
        return {schoolSyllabusConfig_insert: await writeKey(client, `insert into school_syllabus_config (organization_id, branch_id, academic_year_id, syllabus_id) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid) returning id`, [ay.organization_id, ay.branch_id, ay.id, required(input, 'syllabusId')])};
      }

      case 'UpdateSchoolSyllabusConfig': {
        const cfg = await rowById(client, 'school_syllabus_config', required(input, 'id'), 'id, branch_id');
        principalForBranch(caller, cfg.branch_id);
        return {schoolSyllabusConfig_update: await writeKey(client, 'update school_syllabus_config set syllabus_id = $2::uuid where id = $1::uuid returning id', [cfg.id, required(input, 'syllabusId')])};
      }

      case 'CreateStaffRecord': {
        const target = await user(client, required(input, 'userId'));
        branchManager(caller, target.branch_id, 'staff');
        return {staffMember_insert: await writeKey(client, `insert into staff (organization_id, branch_id, user_id, designation, is_class_teacher) values ($1::uuid, $2::uuid, $3::uuid, $4, $5) returning id`, [target.organization_id, target.branch_id, target.id, required(input, 'designation'), bool(input, 'isClassTeacher')])};
      }

      case 'UpdateStaffRecord': {
        const staff = await rowById(client, 'staff', required(input, 'staffId'), 'id, branch_id');
        branchManager(caller, staff.branch_id, 'staff');
        return {staffMember_update: await writeKey(client, 'update staff set designation = $2, is_class_teacher = $3 where id = $1::uuid returning id', [staff.id, required(input, 'designation'), bool(input, 'isClassTeacher')])};
      }

      case 'CreateTeacherProfile': {
        const target = await user(client, required(input, 'userId'));
        branchManager(caller, target.branch_id, 'staff');
        return {teacherProfile_insert: await writeKey(client, `insert into teachers (organization_id, branch_id, user_id, name, phone, email, created_by, updated_at) values ($1::uuid, $2::uuid, $3::uuid, $4, $5, $6, $7::uuid, now()) returning id`, [target.organization_id, target.branch_id, target.id, required(input, 'name'), optional(input, 'phone'), optional(input, 'email'), caller.id])};
      }

      case 'CreateStudent': {
        const c = await klass(client, required(input, 'classId'));
        branchManager(caller, c.branch_id, 'students');
        const parentId = optional(input, 'parentId');
        if (parentId) await userInBranch(client, parentId, c.branch_id);
        return {student_insert: await writeKey(client, `insert into students (organization_id, branch_id, class_id, parent_id, name, dob, gender, category, admission_number, father_name, mother_name, parent_phone, parent_email, aadhaar_number, religion, transfer_certificate_id, previous_school, parent_highest_qualification, status) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid, $5, $6::date, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, 'active') returning id`, [c.organization_id, c.branch_id, c.id, parentId, required(input, 'name'), optional(input, 'dob'), optional(input, 'gender') ?? '', optional(input, 'category'), optional(input, 'admissionNumber') ?? '', optional(input, 'fatherName') ?? '', optional(input, 'motherName') ?? '', optional(input, 'parentPhone') ?? '', optional(input, 'parentEmail'), optional(input, 'aadhaarNumber'), optional(input, 'religion'), optional(input, 'transferCertificateId'), optional(input, 'previousSchool'), optional(input, 'parentHighestQualification') ?? ''])};
      }

      case 'UpdateStudent': {
        const st = await student(client, required(input, 'studentId'));
        branchManager(caller, st.branch_id, 'students');
        const c = await klass(client, required(input, 'classId'));
        assertSameBranch(c.branch_id, st.branch_id, 'Target class belongs to another branch.');
        const parentId = optional(input, 'parentId');
        if (parentId) await userInBranch(client, parentId, st.branch_id);
        return {student_update: await writeKey(client, `update students set class_id = $2::uuid, parent_id = $3::uuid, name = $4, dob = $5::date, gender = $6, category = $7, admission_number = $8, father_name = $9, mother_name = $10, parent_phone = $11, parent_email = $12, aadhaar_number = $13, religion = $14, transfer_certificate_id = $15, previous_school = $16, parent_highest_qualification = $17 where id = $1::uuid returning id`, [st.id, c.id, parentId, required(input, 'name'), optional(input, 'dob'), optional(input, 'gender') ?? '', optional(input, 'category'), optional(input, 'admissionNumber') ?? '', optional(input, 'fatherName') ?? '', optional(input, 'motherName') ?? '', optional(input, 'parentPhone') ?? '', optional(input, 'parentEmail'), optional(input, 'aadhaarNumber'), optional(input, 'religion'), optional(input, 'transferCertificateId'), optional(input, 'previousSchool'), optional(input, 'parentHighestQualification') ?? ''])};
      }

      case 'CreateStudentLanguageSelection':
      case 'UpdateStudentLanguageSelection':
      case 'DeleteStudentLanguageSelection':
        return guardedStudentLanguageMutation(client, caller, operation, input);

      case 'PromoteStudent':
      case 'TransferStudent':
      case 'PassoutStudent':
        return guardedStudentMovement(client, caller, operation, input);

      case 'CreateFeeConfig':
      case 'CreateFeeStructure':
      case 'CreateFeeComponent':
      case 'CreateFeeGradeMapping':
      case 'CreateFeeInstallment':
      case 'CreateFeeDiscount':
      case 'CreateStudentFeeAssignment':
      case 'CreateBranchFeeSetting':
      case 'UpdateBranchFeeSetting':
      case 'CreateNonAcademicFeeItem':
      case 'CreateNonAcademicFeeAssignment':
      case 'UpdateNonAcademicFeeAssignmentStatus':
      case 'RecordFeePayment':
      case 'RecordFeePaymentWithReceipt':
      case 'MarkFeeReceiptDownloaded':
      case 'CreateFeeReminder':
      case 'CreateAcademicFeeEntry':
      case 'UpdateAcademicFeeEntryStatus':
      case 'GenerateFeeOpeningBalances':
      case 'SubmitFeePaymentProof':
      case 'ReviewFeePaymentSubmission':
      case 'GetFeePaymentSubmission':
      case 'ListRejectedFeePaymentSubmissions':
        return guardedFeeMutation(client, caller, operation, input);

      case 'RecordAttendance':
      case 'UpdateAttendance':
      case 'RecordLeaveAttendance':
      case 'UpdateLeaveAttendance':
      case 'SetAttendanceMode':
      case 'RecordPeriodAttendance':
      case 'UpdatePeriodAttendance':
      case 'CreateLeaveRequest':
      case 'UpdateLeaveRequestStatus':
        return guardedAttendanceMutation(client, caller, operation, input);

      default:
        throw new HttpsError('invalid-argument', `Unsupported guarded operation: ${operation}`);
    }
  }

  async function guardedStudentLanguageMutation(client, caller, operation, input) {
    if (operation === 'DeleteStudentLanguageSelection') {
      const sel = await rowById(client, 'student_language_selections', required(input, 'studentLanguageSelectionId'), 'id, branch_id');
      branchManager(caller, sel.branch_id, 'students');
      return {studentLanguageSelection_delete: await writeKey(client, 'delete from student_language_selections where id = $1::uuid returning id', [sel.id])};
    }
    if (operation === 'UpdateStudentLanguageSelection') {
      const sel = await rowById(client, 'student_language_selections', required(input, 'studentLanguageSelectionId'), 'id, branch_id');
      branchManager(caller, sel.branch_id, 'students');
      const lo = await languageOption(client, required(input, 'languageOptionId'));
      assertSameBranch(lo.branch_id, sel.branch_id, 'Language option belongs to another branch.');
      const csId = optional(input, 'classSubjectId');
      if (csId) assertSameBranch((await classSubject(client, csId)).branch_id, sel.branch_id, 'Class subject belongs to another branch.');
      return {studentLanguageSelection_update: await writeKey(client, 'update student_language_selections set language_option_id = $2::uuid, class_subject_id = $3::uuid, updated_at = now() where id = $1::uuid returning id', [sel.id, lo.id, csId])};
    }
    const st = await student(client, required(input, 'studentId'));
    branchManager(caller, st.branch_id, 'students');
    const lo = await languageOption(client, required(input, 'languageOptionId'));
    assertSameBranch(lo.branch_id, st.branch_id, 'Language option belongs to another branch.');
    const csId = optional(input, 'classSubjectId');
    if (csId) assertSameBranch((await classSubject(client, csId)).branch_id, st.branch_id, 'Class subject belongs to another branch.');
    return {studentLanguageSelection_insert: await writeKey(client, `insert into student_language_selections (organization_id, branch_id, student_id, language_option_id, language_slot, class_subject_id, updated_at) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid, $5, $6::uuid, now()) returning id`, [st.organization_id, st.branch_id, st.id, lo.id, required(input, 'languageSlot'), csId])};
  }

  async function guardedStudentMovement(client, caller, operation, input) {
    const st = await student(client, required(input, 'studentId'));
    branchManager(caller, st.branch_id, 'students');
    const source = await klass(client, required(input, 'sourceClassId'));
    assertSameBranch(source.branch_id, st.branch_id, 'Source class belongs to another branch.');
    if (operation === 'PromoteStudent') {
      const target = await klass(client, required(input, 'targetClassId'));
      const targetYear = await year(client, required(input, 'targetAcademicYearId'));
      assertSameBranch(target.branch_id, st.branch_id, 'Promotion target class belongs to another branch.');
      assertSameBranch(targetYear.branch_id, st.branch_id, 'Promotion academic year belongs to another branch.');
      const outstanding = await client.query(
          `
            select coalesce(sum(amount_delta), 0) as balance
            from fee_ledger_entries
            where student_id = $1::uuid
              and branch_id = $2::uuid
              and academic_year_id = $3::uuid
              and fee_category = 'ACADEMIC'
          `,
          [st.id, st.branch_id, source.academic_year_id],
      );
      const outstandingAcademicBalance = Number(outstanding.rows[0]?.balance ?? 0);
      if (outstandingAcademicBalance > 0) {
        throw new HttpsError(
            'failed-precondition',
            'Outstanding Academic fees must be cleared before promotion.',
        );
      }
      await client.query('begin');
      try {
        const update = await client.query('update students set class_id = $2::uuid, status = $3 where id = $1::uuid returning id', [st.id, target.id, 'active']);
        const record = await client.query(`insert into student_academic_records (organization_id, branch_id, student_id, academic_year_id, from_class_id, class_id, action, status, action_date, created_by, notes) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid, $5::uuid, $6::uuid, 'promoted', 'active', $7::date, $8::uuid, $9) returning id`, [st.organization_id, st.branch_id, st.id, targetYear.id, source.id, target.id, required(input, 'actionDate'), caller.id, optional(input, 'notes')]);
        await client.query('commit');
        return {student_update: key(update.rows[0].id), studentAcademicRecord_insert: key(record.rows[0].id)};
      } catch (error) {
        await client.query('rollback');
        throw error;
      }
    }
    const ay = await year(client, required(input, 'academicYearId'));
    assertSameBranch(ay.branch_id, st.branch_id, 'Academic year belongs to another branch.');
    const action = operation === 'TransferStudent' ? 'transferred' : 'passout';
    await client.query('begin');
    try {
      const update = await client.query('update students set status = $2, exit_academic_year_id = $3::uuid, exit_date = $4::date, exit_reason = $5 where id = $1::uuid returning id', [st.id, action, ay.id, required(input, 'actionDate'), optional(input, 'notes')]);
      const record = await client.query(`insert into student_academic_records (organization_id, branch_id, student_id, academic_year_id, from_class_id, class_id, action, status, action_date, created_by, notes) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid, $5::uuid, $5::uuid, $6, $6, $7::date, $8::uuid, $9) returning id`, [st.organization_id, st.branch_id, st.id, ay.id, source.id, action, required(input, 'actionDate'), caller.id, optional(input, 'notes')]);
      await client.query('commit');
      return {student_update: key(update.rows[0].id), studentAcademicRecord_insert: key(record.rows[0].id)};
    } catch (error) {
      await client.query('rollback');
      throw error;
    }
  }

  async function guardedFeeMutation(client, caller, operation, input) {
    const requireFeeBranch = async (branchId) => {
      const b = await branch(client, branchId);
      branchManager(caller, b.id, 'fees');
      return b;
    };
    const requireFeeStructure = async (id) => {
      const fs = await feeStructure(client, id);
      branchManager(caller, fs.branch_id, 'fees');
      return fs;
    };

    switch (operation) {
      case 'CreateFeeConfig': {
        const b = await requireFeeBranch(required(input, 'branchId'));
        const ay = await academicYearInBranch(client, required(input, 'academicYearId'), b.id);
        const category = feeCategory(input);
        return {feeConfig_insert: await writeKey(client, `insert into fee_configs (organization_id, branch_id, academic_year_id, name, amount, frequency, fee_category, is_active, created_at) values ($1::uuid, $2::uuid, $3::uuid, $4, $5, $6, $7, true, now()) returning id`, [b.organization_id, b.id, ay.id, required(input, 'name'), number(input, 'amount'), required(input, 'frequency'), category])};
      }
      case 'CreateFeeStructure': {
        const b = await requireFeeBranch(required(input, 'branchId'));
        const ay = await academicYearInBranch(client, required(input, 'academicYearId'), b.id);
        const category = feeCategory(input);
        return {feeStructure_insert: await writeKey(client, `insert into fee_structures (organization_id, branch_id, name, academic_year_id, fee_category, is_active) values ($1::uuid, $2::uuid, $3, $4::uuid, $5, $6) returning id`, [b.organization_id, b.id, required(input, 'name'), ay.id, category, bool(input, 'isActive', true)])};
      }
      case 'CreateFeeComponent': {
        const fs = await requireFeeStructure(required(input, 'feeStructureId'));
        return {feeComponent_insert: await writeKey(client, 'insert into fee_components (fee_structure_id, name, type, frequency) values ($1::uuid, $2, $3, $4) returning id', [fs.id, required(input, 'name'), required(input, 'type'), required(input, 'frequency')])};
      }
      case 'CreateFeeGradeMapping': {
        const fs = await requireFeeStructure(required(input, 'feeStructureId'));
        return {feeGradeMapping_insert: await writeKey(client, 'insert into fee_grade_mapping (fee_structure_id, grade_from, grade_to, total_amount) values ($1::uuid, $2, $3, $4) returning id', [fs.id, number(input, 'gradeFrom'), number(input, 'gradeTo'), number(input, 'totalAmount')])};
      }
      case 'CreateFeeInstallment': {
        const fs = await requireFeeStructure(required(input, 'feeStructureId'));
        return {feeInstallment_insert: await writeKey(client, 'insert into fee_installments (fee_structure_id, name, amount, due_date) values ($1::uuid, $2, $3, $4::date) returning id', [fs.id, required(input, 'name'), number(input, 'amount'), required(input, 'dueDate')])};
      }
      case 'CreateFeeDiscount': {
        const st = await student(client, required(input, 'studentId'));
        branchManager(caller, st.branch_id, 'fees');
        const fs = await feeStructure(client, required(input, 'feeStructureId'));
        assertSameBranch(fs.branch_id, st.branch_id, 'Fee structure belongs to another branch.');
        return {feeDiscount_insert: await writeKey(client, `insert into fee_discounts (student_id, fee_structure_id, fee_component_id, discount_type, value, reason, applies_to, status) values ($1::uuid, $2::uuid, $3::uuid, $4, $5, $6, $7, 'active') returning id`, [st.id, fs.id, optional(input, 'feeComponentId'), required(input, 'discountType'), number(input, 'value'), required(input, 'reason'), required(input, 'appliesTo')])};
      }
      case 'CreateStudentFeeAssignment': {
        const st = await student(client, required(input, 'studentId'));
        branchManager(caller, st.branch_id, 'fees');
        const fs = await feeStructure(client, required(input, 'feeStructureId'));
        assertSameBranch(fs.branch_id, st.branch_id, 'Fee structure belongs to another branch.');
        const amount = number(input, 'totalAmount');
        await client.query('begin');
        try {
          const assignment = await client.query('insert into student_fee_assignments (student_id, fee_structure_id, total_amount, assigned_date) values ($1::uuid, $2::uuid, $3, $4::date) returning id', [st.id, fs.id, amount, required(input, 'assignedDate')]);
          const assignmentId = one(assignment, 'internal', 'Student fee assignment insert did not return a row.').id;
          const ledger = await insertFeeLedgerEntry(client, {
            organizationId: st.organization_id,
            branchId: st.branch_id,
            academicYearId: fs.academic_year_id,
            studentId: st.id,
            entryType: 'CHARGE',
            feeCategory: 'ACADEMIC',
            sourceTable: 'student_fee_assignments',
            sourceId: assignmentId,
            amountDelta: amount,
            occurredAt: `${required(input, 'assignedDate')}T00:00:00.000Z`,
            memo: 'Academic fee assignment created.',
            metadata: metadata({feeStructureId: fs.id}),
            createdBy: caller.id,
          });
          await client.query('commit');
          return {studentFeeAssignment_insert: key(assignmentId), feeLedgerEntry_insert: ledger};
        } catch (error) {
          await client.query('rollback');
          throw error;
        }
      }
      case 'CreateBranchFeeSetting': {
        const b = await requireFeeBranch(required(input, 'branchId'));
        return {branchFeeSetting_insert: await writeKey(client, `insert into branch_fee_settings (organization_id, branch_id, reminder_only_mode, close_requires_paid, updated_at) values ($1::uuid, $2::uuid, $3, $4, now()) returning id`, [b.organization_id, b.id, bool(input, 'reminderOnlyMode'), bool(input, 'closeRequiresPaid')])};
      }
      case 'UpdateBranchFeeSetting': {
        const setting = await rowById(client, 'branch_fee_settings', required(input, 'branchFeeSettingId'), 'id, branch_id');
        branchManager(caller, setting.branch_id, 'fees');
        return {branchFeeSetting_update: await writeKey(client, 'update branch_fee_settings set reminder_only_mode = $2, close_requires_paid = $3, updated_at = now() where id = $1::uuid returning id', [setting.id, bool(input, 'reminderOnlyMode'), bool(input, 'closeRequiresPaid')])};
      }
      case 'CreateNonAcademicFeeItem': {
        const b = await requireFeeBranch(required(input, 'branchId'));
        return {nonAcademicFeeItem_insert: await writeKey(client, `insert into non_academic_fee_items (organization_id, branch_id, title, amount, due_date, category, description, is_active) values ($1::uuid, $2::uuid, $3, $4, $5::date, $6, $7, true) returning id`, [b.organization_id, b.id, required(input, 'title'), number(input, 'amount'), required(input, 'dueDate'), required(input, 'category'), optional(input, 'description')])};
      }
      case 'CreateNonAcademicFeeAssignment': {
        const st = await student(client, required(input, 'studentId'));
        branchManager(caller, st.branch_id, 'fees');
        const ay = await academicYearInBranch(client, required(input, 'academicYearId'), st.branch_id);
        const item = await rowById(client, 'non_academic_fee_items', required(input, 'nonAcademicFeeItemId'), 'id, branch_id');
        assertSameBranch(item.branch_id, st.branch_id, 'Fee item belongs to another branch.');
        const amount = number(input, 'totalAmount');
        await client.query('begin');
        try {
          const assignment = await client.query(`insert into non_academic_fee_assignments (student_id, non_academic_fee_item_id, total_amount, assigned_date, status, status_note, updated_at) values ($1::uuid, $2::uuid, $3, $4::date, $5, $6, now()) returning id`, [st.id, item.id, amount, required(input, 'assignedDate'), optional(input, 'status') ?? 'pending', optional(input, 'statusNote')]);
          const assignmentId = one(assignment, 'internal', 'Non-academic fee assignment insert did not return a row.').id;
          const ledger = await insertFeeLedgerEntry(client, {
            organizationId: st.organization_id,
            branchId: st.branch_id,
            academicYearId: ay.id,
            studentId: st.id,
            entryType: 'CHARGE',
            feeCategory: 'NON_ACADEMIC',
            sourceTable: 'non_academic_fee_assignments',
            sourceId: assignmentId,
            amountDelta: amount,
            occurredAt: `${required(input, 'assignedDate')}T00:00:00.000Z`,
            memo: 'Non-academic fee assignment created.',
            metadata: metadata({nonAcademicFeeItemId: item.id}),
            createdBy: caller.id,
          });
          await client.query('commit');
          return {nonAcademicFeeAssignment_insert: key(assignmentId), feeLedgerEntry_insert: ledger};
        } catch (error) {
          await client.query('rollback');
          throw error;
        }
      }
      case 'UpdateNonAcademicFeeAssignmentStatus': {
        const result = await client.query(`select a.id, a.student_id, a.total_amount, item.branch_id, item.organization_id from non_academic_fee_assignments a join non_academic_fee_items item on item.id = a.non_academic_fee_item_id where a.id = $1::uuid limit 1`, [required(input, 'nonAcademicFeeAssignmentId')]);
        const a = one(result, 'not-found', 'Non-academic fee assignment not found.');
        branchManager(caller, a.branch_id, 'fees');
        const ay = await academicYearInBranch(client, required(input, 'academicYearId'), a.branch_id);
        const ledger = await insertFeeLedgerEntry(client, {
          organizationId: a.organization_id,
          branchId: a.branch_id,
          academicYearId: ay.id,
          studentId: a.student_id,
          entryType: 'STATUS_ADJUSTMENT',
          feeCategory: 'NON_ACADEMIC',
          sourceTable: 'non_academic_fee_assignments',
          sourceId: a.id,
          amountDelta: 0,
          memo: 'Non-academic fee status recorded.',
          metadata: metadata({
            status: required(input, 'status'),
            paidDate: optional(input, 'paidDate'),
            statusNote: optional(input, 'statusNote'),
            closedAt: optional(input, 'closedAt'),
          }),
          createdBy: caller.id,
        });
        return {feeLedgerEntry_insert: ledger};
      }
      case 'RecordFeePayment':
      case 'RecordFeePaymentWithReceipt':
        return recordGuardedFeePayment(client, caller, operation, input);
      case 'MarkFeeReceiptDownloaded': {
        const receipt = await rowById(client, 'fee_receipts', required(input, 'feeReceiptId'), 'id, branch_id');
        branchManager(caller, receipt.branch_id, 'fees');
        return {feeReceipt_update: await writeKey(client, 'update fee_receipts set downloaded_at = now(), updated_at = now() where id = $1::uuid returning id', [receipt.id])};
      }
      case 'CreateFeeReminder': {
        const st = await student(client, required(input, 'studentId'));
        branchManager(caller, st.branch_id, 'fees');
        return {feeReminder_insert: await writeKey(client, 'insert into fee_reminders (student_id, message, category, status) values ($1::uuid, $2, $3, $4) returning id', [st.id, required(input, 'message'), optional(input, 'category') ?? 'academic', required(input, 'status')])};
      }
      case 'CreateAcademicFeeEntry': {
        const st = await student(client, required(input, 'studentId'));
        branchManager(caller, st.branch_id, 'fees');
        const ay = await year(client, required(input, 'academicYearId'));
        assertSameBranch(ay.branch_id, st.branch_id, 'Academic year belongs to another branch.');
        const classId = optional(input, 'classId');
        if (classId) assertSameBranch((await klass(client, classId)).branch_id, st.branch_id, 'Class belongs to another branch.');
        const amount = number(input, 'amount');
        await client.query('begin');
        try {
          const entry = await client.query(`insert into academic_fee_entries (organization_id, branch_id, academic_year_id, student_id, class_id, name, amount, due_date, status, created_by, updated_at) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid, $5::uuid, $6, $7, $8::date, 'pending', $9::uuid, now()) returning id`, [st.organization_id, st.branch_id, ay.id, st.id, classId, required(input, 'name'), amount, required(input, 'dueDate'), caller.id]);
          const entryId = one(entry, 'internal', 'Academic fee entry insert did not return a row.').id;
          const ledger = await insertFeeLedgerEntry(client, {
            organizationId: st.organization_id,
            branchId: st.branch_id,
            academicYearId: ay.id,
            studentId: st.id,
            entryType: 'CHARGE',
            feeCategory: 'ACADEMIC',
            sourceTable: 'academic_fee_entries',
            sourceId: entryId,
            amountDelta: amount,
            occurredAt: `${required(input, 'dueDate')}T00:00:00.000Z`,
            memo: required(input, 'name'),
            metadata: metadata({classId}),
            createdBy: caller.id,
          });
          await client.query('commit');
          return {academicFeeEntry_insert: key(entryId), feeLedgerEntry_insert: ledger};
        } catch (error) {
          await client.query('rollback');
          throw error;
        }
      }
      case 'UpdateAcademicFeeEntryStatus': {
        const entry = await rowById(client, 'academic_fee_entries', required(input, 'academicFeeEntryId'), 'id, organization_id, branch_id, academic_year_id, student_id');
        branchManager(caller, entry.branch_id, 'fees');
        const ledger = await insertFeeLedgerEntry(client, {
          organizationId: entry.organization_id,
          branchId: entry.branch_id,
          academicYearId: entry.academic_year_id,
          studentId: entry.student_id,
          entryType: 'STATUS_ADJUSTMENT',
          feeCategory: 'ACADEMIC',
          sourceTable: 'academic_fee_entries',
          sourceId: entry.id,
          amountDelta: 0,
          memo: 'Academic fee status recorded.',
          metadata: metadata({
            status: required(input, 'status'),
            paidDate: optional(input, 'paidDate'),
            statusNote: optional(input, 'statusNote'),
            closedAt: optional(input, 'closedAt'),
          }),
          createdBy: caller.id,
        });
        return {feeLedgerEntry_insert: ledger};
      }
      case 'GenerateFeeOpeningBalances':
        return generateFeeOpeningBalances(client, caller, input);
      case 'SubmitFeePaymentProof':
        return submitFeePaymentProof(client, caller, input);
      case 'ReviewFeePaymentSubmission':
        return reviewFeePaymentSubmission(client, caller, input);
      case 'GetFeePaymentSubmission':
        return getFeePaymentSubmission(client, caller, input);
      case 'ListRejectedFeePaymentSubmissions':
        return listRejectedFeePaymentSubmissions(client, caller, input);
      default:
        throw new HttpsError('invalid-argument', `Unsupported fee operation: ${operation}`);
    }
  }

  async function validatePaymentReference(client, st, ay, input) {
    const academicFeeEntryId = optional(input, 'academicFeeEntryId');
    const nonAcademicFeeAssignmentId = optional(input, 'nonAcademicFeeAssignmentId');
    if (academicFeeEntryId && nonAcademicFeeAssignmentId) {
      throw new HttpsError('invalid-argument', 'Payment proof can target only one fee reference.');
    }
    if (academicFeeEntryId) {
      const entry = await rowById(
          client,
          'academic_fee_entries',
          academicFeeEntryId,
          'id, organization_id, branch_id, academic_year_id, student_id',
      );
      assertSameBranch(entry.branch_id, st.branch_id, 'Academic fee entry belongs to another branch.');
      if (entry.student_id !== st.id || entry.academic_year_id !== ay.id) {
        throw new HttpsError('permission-denied', 'Academic fee entry does not belong to this student and academic year.');
      }
      return {academicFeeEntryId: entry.id, nonAcademicFeeAssignmentId: null};
    }
    if (nonAcademicFeeAssignmentId) {
      const result = await client.query(
          `
            select
              a.id,
              a.student_id,
              item.organization_id,
              item.branch_id
            from non_academic_fee_assignments a
            join non_academic_fee_items item
              on item.id = a.non_academic_fee_item_id
            where a.id = $1::uuid
            limit 1
          `,
          [nonAcademicFeeAssignmentId],
      );
      const assignment = one(result, 'not-found', 'Non-academic fee assignment not found.');
      assertSameBranch(assignment.branch_id, st.branch_id, 'Non-academic fee assignment belongs to another branch.');
      if (assignment.student_id !== st.id) {
        throw new HttpsError('permission-denied', 'Non-academic fee assignment does not belong to this student.');
      }
      return {academicFeeEntryId: null, nonAcademicFeeAssignmentId: assignment.id};
    }
    return {academicFeeEntryId: null, nonAcademicFeeAssignmentId: null};
  }

  async function submitFeePaymentProof(client, caller, input) {
    parentOnly(caller);
    const submissionId = required(input, 'submissionId');
    const st = await student(client, required(input, 'studentId'));
    assertLinkedParent(caller, st);
    const ay = await academicYearInBranch(client, required(input, 'academicYearId'), st.branch_id);
    const category = feeCategory(input);
    const amountClaimed = number(input, 'amountClaimed');
    if (amountClaimed <= 0) throw new HttpsError('invalid-argument', 'amountClaimed must be greater than zero.');
    const utr = upiTransactionId(input);
    const reference = await validatePaymentReference(client, st, ay, input);
    const storagePath = assertPaymentProofPath(required(input, 'screenshotStoragePath'), {
      organizationId: st.organization_id,
      branchId: st.branch_id,
      academicYearId: ay.id,
      studentId: st.id,
      submissionId,
    });
    const hash = await screenshotHash(storagePath);
    try {
      const result = await client.query(
          `
            insert into fee_payment_submissions (
              id,
              organization_id,
              branch_id,
              academic_year_id,
              student_id,
              fee_category,
              academic_fee_entry_id,
              non_academic_fee_assignment_id,
              amount_claimed,
              upi_transaction_id,
              screenshot_storage_path,
              screenshot_sha256,
              submitted_by,
              status,
              submitted_at,
              updated_at
            ) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid, $5::uuid, $6, $7::uuid, $8::uuid, $9, $10, $11, $12, $13::uuid, 'pending', now(), now())
            returning id, screenshot_sha256
          `,
          [
            submissionId,
            st.organization_id,
            st.branch_id,
            ay.id,
            st.id,
            category,
            reference.academicFeeEntryId,
            reference.nonAcademicFeeAssignmentId,
            amountClaimed,
            utr,
            storagePath,
            hash,
            caller.id,
          ],
      );
      return {
        feePaymentSubmission_insert: key(one(result, 'internal', 'Payment proof submission was not created.').id),
        screenshotSha256: hash,
      };
    } catch (error) {
      if (String(error.code) === '23505' || /duplicate key/i.test(String(error.message))) {
        throw new HttpsError('already-exists', 'This UPI transaction or screenshot has already been submitted.');
      }
      throw error;
    }
  }

  async function paymentSubmission(client, submissionId, lock = false) {
    const result = await client.query(
        `
          select
            id,
            organization_id,
            branch_id,
            academic_year_id,
            student_id,
            fee_category,
            academic_fee_entry_id,
            non_academic_fee_assignment_id,
            amount_claimed,
            upi_transaction_id,
            screenshot_storage_path,
            screenshot_sha256,
            submitted_by,
            status,
            rejection_reason,
            confirmed_fee_payment_id,
            confirmed_ledger_entry_id,
            submitted_at,
            reviewed_by,
            reviewed_at
          from fee_payment_submissions
          where id = $1::uuid
          ${lock ? 'for update' : ''}
        `,
        [submissionId],
    );
    return one(result, 'not-found', 'Payment proof submission not found.');
  }

  function serializeSubmission(row) {
    return {
      id: row.id,
      organizationId: row.organization_id,
      branchId: row.branch_id,
      academicYearId: row.academic_year_id,
      studentId: row.student_id,
      feeCategory: row.fee_category,
      academicFeeEntryId: row.academic_fee_entry_id ?? null,
      nonAcademicFeeAssignmentId: row.non_academic_fee_assignment_id ?? null,
      amountClaimed: Number(row.amount_claimed),
      upiTransactionId: row.upi_transaction_id,
      screenshotStoragePath: row.screenshot_storage_path,
      screenshotSha256: row.screenshot_sha256,
      submittedBy: row.submitted_by,
      status: row.status,
      rejectionReason: row.rejection_reason ?? null,
      confirmedFeePaymentId: row.confirmed_fee_payment_id ?? null,
      confirmedLedgerEntryId: row.confirmed_ledger_entry_id ?? null,
      submittedAt: row.submitted_at,
      reviewedBy: row.reviewed_by ?? null,
      reviewedAt: row.reviewed_at ?? null,
    };
  }

  function assertSubmissionReadAccess(caller, row) {
    if (normalizeRole(caller.role) === 'parent') {
      if (row.submitted_by === caller.id) return;
      throw new HttpsError('permission-denied', 'Parents can view only their own payment submissions.');
    }
    branchManager(caller, row.branch_id, 'payment submissions');
  }

  async function getFeePaymentSubmission(client, caller, input) {
    const row = await paymentSubmission(client, required(input, 'submissionId'));
    assertSubmissionReadAccess(caller, row);
    return {feePaymentSubmission: serializeSubmission(row)};
  }

  async function listRejectedFeePaymentSubmissions(client, caller, input) {
    const branchId = required(input, 'branchId');
    branchManager(caller, branchId, 'payment submissions');
    const academicYearId = optional(input, 'academicYearId');
    if (academicYearId) await academicYearInBranch(client, academicYearId, branchId);
    const result = await client.query(
        `
          select
            ps.id,
            ps.organization_id,
            ps.branch_id,
            ps.academic_year_id,
            ps.student_id,
            ps.fee_category,
            ps.academic_fee_entry_id,
            ps.non_academic_fee_assignment_id,
            ps.amount_claimed,
            ps.upi_transaction_id,
            ps.screenshot_storage_path,
            ps.screenshot_sha256,
            ps.submitted_by,
            ps.status,
            ps.rejection_reason,
            ps.confirmed_fee_payment_id,
            ps.confirmed_ledger_entry_id,
            ps.submitted_at,
            ps.reviewed_by,
            ps.reviewed_at
          from fee_payment_submissions ps
          where ps.branch_id = $1::uuid
            and ps.status = 'rejected'
            and ($2::uuid is null or ps.academic_year_id = $2::uuid)
          order by ps.reviewed_at desc nulls last, ps.submitted_at desc
          limit 500
        `,
        [branchId, academicYearId],
    );
    return {feePaymentSubmissions: result.rows.map(serializeSubmission)};
  }

  async function notifyRejectedPaymentSubmission(client, caller, row, reason) {
    await client.query(
        `
          insert into notifications (
            organization_id,
            branch_id,
            user_id,
            title,
            message,
            type,
            student_id,
            click_action,
            metadata,
            is_read,
            created_by,
            created_at,
            updated_at
          ) values ($1::uuid, $2::uuid, $3::uuid, $4, $5, 'fee_payment_submission_rejected', $6::uuid, $7, $8, false, $9::uuid, now(), now())
        `,
        [
          row.organization_id,
          row.branch_id,
          row.submitted_by,
          'Payment proof rejected',
          `Your payment proof was rejected: ${reason}`,
          row.student_id,
          'fees',
          metadata({submissionId: row.id, reason}),
          caller.id,
        ],
    );
  }

  async function reviewFeePaymentSubmission(client, caller, input) {
    const action = String(required(input, 'action')).trim().toLowerCase();
    if (!['confirm', 'reject'].includes(action)) {
      throw new HttpsError('invalid-argument', 'action must be confirm or reject.');
    }
    await client.query('begin');
    try {
      const row = await paymentSubmission(client, required(input, 'submissionId'), true);
      branchManager(caller, row.branch_id, 'payment submissions');
      const status = submissionStatus(row.status);
      if (status === 'confirmed') {
        await client.query('commit');
        return {
          feePaymentSubmission_update: key(row.id),
          feePayment_insert: row.confirmed_fee_payment_id ? key(row.confirmed_fee_payment_id) : null,
          feeLedgerEntry_insert: row.confirmed_ledger_entry_id ? key(row.confirmed_ledger_entry_id) : null,
          status: 'already_confirmed',
        };
      }
      if (status !== 'pending') {
        throw new HttpsError('failed-precondition', 'Only pending payment submissions can be reviewed.');
      }
      if (action === 'reject') {
        const reason = required(input, 'rejectionReason');
        await client.query(
            `
              update fee_payment_submissions
              set status = 'rejected',
                  rejection_reason = $2,
                  reviewed_by = $3::uuid,
                  reviewed_at = now(),
                  updated_at = now()
              where id = $1::uuid
              returning id
            `,
            [row.id, reason, caller.id],
        );
        await notifyRejectedPaymentSubmission(client, caller, row, reason);
        await client.query('commit');
        return {feePaymentSubmission_update: key(row.id), status: 'rejected'};
      }

      const payment = await client.query(
          `
            insert into fee_payments (
              student_id,
              academic_year_id,
              fee_category,
              amount_paid,
              payment_date,
              payment_mode,
              reference
            ) values ($1::uuid, $2::uuid, $3, $4, current_date, 'upi_proof', $5)
            returning id
          `,
          [row.student_id, row.academic_year_id, row.fee_category, Number(row.amount_claimed), row.upi_transaction_id],
      );
      const paymentId = one(payment, 'internal', 'Fee payment insert did not return a row.').id;
      const ledger = await insertFeeLedgerEntry(client, {
        organizationId: row.organization_id,
        branchId: row.branch_id,
        academicYearId: row.academic_year_id,
        studentId: row.student_id,
        entryType: 'PAYMENT',
        feeCategory: row.fee_category,
        sourceTable: 'fee_payment_submissions',
        sourceId: row.id,
        amountDelta: -Number(row.amount_claimed),
        memo: 'UPI payment proof confirmed.',
        metadata: metadata({
          paymentSubmissionId: row.id,
          upiTransactionId: row.upi_transaction_id,
          screenshotStoragePath: row.screenshot_storage_path,
          screenshotSha256: row.screenshot_sha256,
          academicFeeEntryId: row.academic_fee_entry_id,
          nonAcademicFeeAssignmentId: row.non_academic_fee_assignment_id,
        }),
        createdBy: caller.id,
      });
      await client.query(
          `
            update fee_payment_submissions
            set status = 'confirmed',
                reviewed_by = $2::uuid,
                reviewed_at = now(),
                confirmed_fee_payment_id = $3::uuid,
                confirmed_ledger_entry_id = $4::uuid,
                updated_at = now()
            where id = $1::uuid
            returning id
          `,
          [row.id, caller.id, paymentId, ledger.id],
      );
      await client.query('commit');
      return {
        feePaymentSubmission_update: key(row.id),
        feePayment_insert: key(paymentId),
        feeLedgerEntry_insert: ledger,
        status: 'confirmed',
      };
    } catch (error) {
      await client.query('rollback');
      throw error;
    }
  }

  async function carryForwardCandidates(client, sourceAcademicYearId, branchId, studentId) {
    const result = await client.query(
        `
          with balances as (
            select
              student_id,
              fee_category,
              sum(amount_delta) as balance
            from fee_ledger_entries
            where academic_year_id = $1::uuid
              and branch_id = $2::uuid
            group by student_id, fee_category
          ),
          student_pool as (
            select
              s.id,
              s.organization_id,
              s.branch_id,
              s.status,
              b.fee_category,
              b.balance
            from balances b
            join students s
              on s.id = b.student_id
            union all
            select
              s.id,
              s.organization_id,
              s.branch_id,
              s.status,
              'ACADEMIC' as fee_category,
              0 as balance
            from students s
            where s.branch_id = $2::uuid
              and not exists (
                select 1
                from balances b
                where b.student_id = s.id
              )
          )
          select *
          from student_pool
          where ($3::uuid is null or id = $3::uuid)
          order by id, fee_category
        `,
        [sourceAcademicYearId, branchId, studentId],
    );
    return result.rows;
  }

  async function processCarryForwardCandidate(client, caller, run, sourceAy, targetAy, candidate) {
    const studentId = candidate.id;
    const feeCategoryValue = String(candidate.fee_category ?? 'ACADEMIC').toUpperCase();
    const balance = Number(candidate.balance ?? 0);
    const detail = {
      studentId,
      feeCategory: feeCategoryValue,
      sourceAcademicYearId: sourceAy.id,
      targetAcademicYearId: targetAy.id,
      sourceBalance: balance,
    };

    if (candidate.branch_id !== sourceAy.branch_id || notEnrolledForCarryForward(candidate.status)) {
      return {
        status: 'skipped_not_enrolled',
        detail: {
          ...detail,
          studentStatus: candidate.status,
          reason: candidate.branch_id !== sourceAy.branch_id ?
            'student_current_branch_differs_from_source_branch' :
            'student_transferred_or_not_active_in_source_branch',
          sourceBranchId: sourceAy.branch_id,
          currentBranchId: candidate.branch_id,
        },
      };
    }

    const dispute = await unresolvedFeeDispute(client, studentId, sourceAy.id);
    if (dispute) {
      return {
        status: 'blocked_dispute',
        detail: {
          ...detail,
          disputeId: dispute.id,
          disputeStatus: dispute.status,
          reason: 'unresolved_fee_dispute',
        },
      };
    }

    const entryType = carryForwardEntryType(balance);
    if (!entryType) {
      return {status: 'skipped_zero_balance', detail};
    }

    await client.query('begin');
    try {
      const tracking = await client.query(
          `
            insert into fee_carry_forward_entries (
              run_id,
              organization_id,
              branch_id,
              student_id,
              source_academic_year_id,
              target_academic_year_id,
              fee_category,
              entry_type,
              amount_delta,
              status,
              created_at
            ) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid, $5::uuid, $6::uuid, $7, $8, $9, 'processing', now())
            on conflict (student_id, source_academic_year_id, target_academic_year_id, fee_category) do nothing
            returning id
          `,
          [
            run.id,
            sourceAy.organization_id,
            sourceAy.branch_id,
            studentId,
            sourceAy.id,
            targetAy.id,
            feeCategoryValue,
            entryType,
            balance,
          ],
      );
      const trackingRow = tracking.rows[0];
      if (!trackingRow) {
        await client.query('commit');
        return {status: 'already_carried_forward', detail};
      }

      const ledger = await insertFeeLedgerEntry(client, {
        organizationId: sourceAy.organization_id,
        branchId: sourceAy.branch_id,
        academicYearId: targetAy.id,
        studentId,
        entryType,
        feeCategory: feeCategoryValue,
        sourceTable: 'fee_ledger_entries',
        sourceId: null,
        amountDelta: balance,
        memo: entryType === 'PRIOR_CREDIT' ?
          `Prior-year credit from AY ${sourceAy.name ?? sourceAy.id}` :
          `Opening balance from AY ${sourceAy.name ?? sourceAy.id}`,
        metadata: metadata({
          sourceAcademicYearId: sourceAy.id,
          targetAcademicYearId: targetAy.id,
          generatedBy: caller.id,
          generatedAt: new Date().toISOString(),
          sourceBalance: balance,
          feeCategory: feeCategoryValue,
          carryForwardRunId: run.id,
          treatment: entryType === 'PRIOR_CREDIT' ?
            'visible_prior_credit_not_auto_applied' :
            'visible_opening_balance_not_silently_netted',
        }),
        createdBy: caller.id,
      });
      await client.query(
          `
            update fee_carry_forward_entries
            set ledger_entry_id = $2::uuid,
                status = 'processed'
            where id = $1::uuid
          `,
          [trackingRow.id, ledger.id],
      );
      await client.query('commit');
      return {
        status: carryForwardProcessedStatus(entryType),
        detail: {...detail, entryType, ledgerEntryId: ledger.id, carryForwardEntryId: trackingRow.id},
      };
    } catch (error) {
      await client.query('rollback');
      throw error;
    }
  }

  async function generateFeeOpeningBalances(client, caller, input) {
    const mode = required(input, 'mode');
    if (!['student', 'bulk_branch'].includes(mode)) {
      throw new HttpsError('invalid-argument', 'mode must be student or bulk_branch.');
    }
    const sourceAy = await yearWithDates(client, required(input, 'sourceAcademicYearId'));
    const targetAy = await yearWithDates(client, required(input, 'targetAcademicYearId'));
    if (sourceAy.id === targetAy.id) {
      throw new HttpsError('invalid-argument', 'Source and target academic years must be different.');
    }
    assertSameBranch(targetAy.branch_id, sourceAy.branch_id, 'Target academic year belongs to another branch.');
    if (targetAy.organization_id !== sourceAy.organization_id) {
      throw new HttpsError('permission-denied', 'Target academic year belongs to another organization.');
    }
    if (String(targetAy.start_date) <= String(sourceAy.end_date)) {
      throw new HttpsError('failed-precondition', 'Target academic year must start after the source academic year ends.');
    }
    principalForBranch(caller, sourceAy.branch_id);

    const studentId = mode === 'student' ? required(input, 'studentId') : null;
    const candidates = await carryForwardCandidates(client, sourceAy.id, sourceAy.branch_id, studentId);
    if (mode === 'student' && !candidates.length) {
      throw new HttpsError('not-found', 'Student not found in the source branch.');
    }

    const runResult = await client.query(
        `
          insert into fee_carry_forward_runs (
            organization_id,
            branch_id,
            source_academic_year_id,
            target_academic_year_id,
            mode,
            status,
            requested_by,
            report_metadata,
            created_at
          ) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid, $5, 'completed', $6::uuid, '{}', now())
          returning id
        `,
        [sourceAy.organization_id, sourceAy.branch_id, sourceAy.id, targetAy.id, mode, caller.id],
    );
    const run = one(runResult, 'internal', 'Carry-forward run was not created.');
    const report = carryForwardReport();

    for (const candidate of candidates) {
      try {
        const result = await processCarryForwardCandidate(client, caller, run, sourceAy, targetAy, candidate);
        if (mode === 'student' && result.status === 'blocked_dispute') {
          throw new HttpsError('failed-precondition', 'Unresolved fee dispute blocks carry-forward for this student.');
        }
        addCarryForwardResult(report, result.status, result.detail);
      } catch (error) {
        if (mode === 'student') throw error;
        addCarryForwardResult(report, 'error', {
          studentId: candidate.id,
          feeCategory: candidate.fee_category,
          message: error.message,
        });
      }
    }

    await client.query(
        'update fee_carry_forward_runs set report_metadata = $2 where id = $1::uuid',
        [run.id, metadata(report)],
    );
    return {feeCarryForwardRun_insert: key(run.id), report};
  }

  async function recordGuardedFeePayment(client, caller, operation, input) {
    const st = await student(client, required(input, 'studentId'));
    branchManager(caller, st.branch_id, 'fees');
    const ay = await academicYearInBranch(client, required(input, 'academicYearId'), st.branch_id);
    const category = feeCategory(input);
    const amountPaid = number(input, 'amountPaid');
    if (amountPaid <= 0) throw new HttpsError('invalid-argument', 'Payment amount must be greater than zero.');
    if (operation === 'RecordFeePayment') {
      await client.query('begin');
      try {
        const payment = await client.query('insert into fee_payments (student_id, academic_year_id, fee_category, amount_paid, payment_date, payment_mode, reference) values ($1::uuid, $2::uuid, $3, $4, $5::date, $6, $7) returning id', [st.id, ay.id, category, amountPaid, required(input, 'paymentDate'), required(input, 'paymentMode'), optional(input, 'reference')]);
        const paymentId = one(payment, 'internal', 'Fee payment insert did not return a row.').id;
        const ledger = await insertFeeLedgerEntry(client, {
          organizationId: st.organization_id,
          branchId: st.branch_id,
          academicYearId: ay.id,
          studentId: st.id,
          entryType: 'PAYMENT',
          feeCategory: category,
          sourceTable: 'fee_payments',
          sourceId: paymentId,
          amountDelta: -amountPaid,
          occurredAt: `${required(input, 'paymentDate')}T00:00:00.000Z`,
          memo: 'Fee payment recorded.',
          metadata: metadata({paymentMode: required(input, 'paymentMode'), reference: optional(input, 'reference')}),
          createdBy: caller.id,
        });
        await client.query('commit');
        return {feePayment_insert: key(paymentId), feeLedgerEntry_insert: ledger};
      } catch (error) {
        await client.query('rollback');
        throw error;
      }
    }
    await client.query('begin');
    try {
      const receiptNumber = await nextFeeReceiptNumber(client, st.organization_id, st.branch_id, ay.id);
      const payment = await client.query('insert into fee_payments (id, student_id, academic_year_id, fee_category, amount_paid, payment_date, payment_mode, reference) values ($1::uuid, $2::uuid, $3::uuid, $4, $5, $6::date, $7, $8) returning id', [required(input, 'paymentId'), st.id, ay.id, category, amountPaid, required(input, 'paymentDate'), required(input, 'paymentMode'), optional(input, 'reference')]);
      const receipt = await client.query(`insert into fee_receipts (id, organization_id, branch_id, student_id, academic_year_id, fee_payment_id, receipt_number, status, fee_title, fee_category, subtotal_amount, discount_amount, paid_amount, balance_after_payment, payment_mode, payment_reference, receipt_metadata, issued_by, updated_at) values ($1::uuid, $2::uuid, $3::uuid, $4::uuid, $5::uuid, $6::uuid, $7, 'issued', $8, $9, $10, $11, $12, $13, $14, $15, $16, $17::uuid, now()) returning id`, [required(input, 'receiptId'), st.organization_id, st.branch_id, st.id, ay.id, required(input, 'paymentId'), receiptNumber, required(input, 'feeTitle'), category, number(input, 'subtotalAmount'), number(input, 'discountAmount', 0), amountPaid, number(input, 'balanceAfterPayment', 0), required(input, 'paymentMode'), optional(input, 'paymentReference'), optional(input, 'receiptMetadata'), caller.id]);
      const ledger = await insertFeeLedgerEntry(client, {
        organizationId: st.organization_id,
        branchId: st.branch_id,
        academicYearId: ay.id,
        studentId: st.id,
        entryType: 'PAYMENT',
        feeCategory: category,
        sourceTable: 'fee_payments',
        sourceId: payment.rows[0].id,
        amountDelta: -amountPaid,
        occurredAt: `${required(input, 'paymentDate')}T00:00:00.000Z`,
        memo: required(input, 'feeTitle'),
        metadata: metadata({
          receiptId: receipt.rows[0].id,
          paymentMode: required(input, 'paymentMode'),
          paymentReference: optional(input, 'paymentReference'),
        }),
        createdBy: caller.id,
      });
      await client.query('commit');
      return {feePayment_insert: key(payment.rows[0].id), feeReceipt_insert: key(receipt.rows[0].id), feeLedgerEntry_insert: ledger};
    } catch (error) {
      await client.query('rollback');
      throw error;
    }
  }

  async function guardedAttendanceMutation(client, caller, operation, input) {
    if (operation === 'SetAttendanceMode') {
      const ay = await year(client, required(input, 'academicYearId'));
      attendanceManager(caller, ay.branch_id, 'attendance configuration');
      const mode = required(input, 'attendanceMode');
      if (!['per_day', 'per_period'].includes(mode)) throw new HttpsError('invalid-argument', 'Choose per_day or per_period attendance.');
      await client.query('begin');
      try {
        await client.query('select id from academic_years where id = $1::uuid for update', [ay.id]);
        const status = await attendanceConfiguration(client, ay.id);
        if (status.hasAttendanceData && status.attendanceMode !== mode) {
          throw new HttpsError('failed-precondition', 'Attendance mode is locked because this academic year already has attendance records.');
        }
        await client.query('update academic_years set attendance_mode = $2 where id = $1::uuid', [ay.id, mode]);
        await client.query('commit');
        return {...status, attendanceMode: mode};
      } catch (error) {
        await client.query('rollback');
        throw error;
      }
    }
    if (operation === 'CreateLeaveRequest') {
      const result=await leaveService.create(client,caller,input);
      return {leaveRequest_insert:{id:result.id},request:result};
    }
    if (operation === 'UpdateLeaveRequestStatus') {
      const result=await leaveService.decide(client,caller,required(input,'leaveRequestId'),input);
      return {leaveRequest_update:{id:result.id},request:result};
    }
    throw new HttpsError('invalid-argument', 'Unsupported attendance configuration operation.');
  }

  return async function runGuardedSetupMutation(request) {
    if (!request.auth?.uid) throw new HttpsError('unauthenticated', 'You must be signed in to run this mutation.');
    const operation = required(request.data, 'operation');
    const input = request.data?.input && typeof request.data.input === 'object' ? request.data.input : {};
    return withClient(async (client) => {
      const caller = await callerFor(client, request.auth);
      return guardedOperation(client, caller, operation, input);
    });
  };
}

module.exports = {
  createGuardedSetupMutationHandler,
};
