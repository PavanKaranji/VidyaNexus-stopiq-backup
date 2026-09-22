import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { createGuardedSetupMutationHandler } = require('../functions/guarded_setup');
const { isPlatformRole } = require('../server/neon-api/src/caller_context');

class HttpsError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

let activeCaller = {
  id: 'user-principal-a',
  role: 'principal',
  branch_id: 'branch-a',
  organization_id: 'org-a',
};
let outstandingAcademicBalance = 0;

function createMockClient() {
  return {
    async query(sql, params = []) {
      const text = String(sql).replace(/\s+/g, ' ').toLowerCase();
      const first = params[0];

      if (text.includes('from academic_years')) {
        const branchId = first === 'ay-branch-b' ? 'branch-b' : 'branch-a';
        return {
          rows: [{
            id: first,
            organization_id: branchId === 'branch-a' ? 'org-a' : 'org-b',
            branch_id: branchId,
            starts: '2026-01-01', ends: '2026-12-31', attendance_mode: 'per_day',
          }],
          rowCount: 1,
        };
      }

      if (text.includes('from class_subjects')) {
        return {
          rows: [{
            id: first,
            class_id: 'class-a',
            subject_name: 'Math',
            teacher_id: null,
            organization_id: 'org-a',
            branch_id: 'branch-a',
          }],
          rowCount: 1,
        };
      }

      if (text.includes('from classes')) {
        return {
          rows: [{
            id: first,
            organization_id: 'org-a',
            branch_id: 'branch-a',
            academic_year_id: 'ay-branch-a',
            class_teacher_id: 'teacher-branch-a',
          }],
          rowCount: 1,
        };
      }

      if (text.includes('from students')) {
        return {
          rows: [{
            id: first,
            organization_id: 'org-a',
            branch_id: 'branch-a',
            class_id: 'class-a',
            parent_id: 'parent-a',
            status: 'active',
          }],
          rowCount: 1,
        };
      }

      if (text.includes('from fee_ledger_entries')) {
        return {
          rows: [{ balance: outstandingAcademicBalance }],
          rowCount: 1,
        };
      }

      if (text.includes('from leave_requests')) {
        return {
          rows: [{
            id: first,
            branch_id: 'branch-a',
            class_id: 'class-a',
          }],
          rowCount: 1,
        };
      }

      if (text.includes('from staff')) {
        return {
          rows: [{
            id: first,
            branch_id: 'branch-a',
          }],
          rowCount: 1,
        };
      }

      if (text.includes('from branches')) {
        return {
          rows: [{
            id: first,
            organization_id: 'org-a',
          }],
          rowCount: 1,
        };
      }

      if (text.includes('from organizations')) {
        return {
          rows: [{ id: first }],
          rowCount: 1,
        };
      }

      if (text.includes('from users')) {
        const branchId = first === 'teacher-branch-b' ? 'branch-b' : 'branch-a';
        return {
          rows: [{
            id: first,
            organization_id: branchId === 'branch-a' ? 'org-a' : 'org-b',
            branch_id: branchId,
            role: 'teacher',
            is_active: true,
          }],
          rowCount: 1,
        };
      }

      if (text.includes('insert into classes')) {
        return { rows: [{ id: 'class-created' }], rowCount: 1 };
      }

      if (text.includes('insert into organizations')) {
        return { rows: [{ id: 'org-created' }], rowCount: 1 };
      }

      if (text.includes('insert into branches')) {
        return { rows: [{ id: 'branch-created' }], rowCount: 1 };
      }

      if (text.includes('update organizations')) {
        return { rows: [{ id: first }], rowCount: 1 };
      }

      if (text.includes('update branches')) {
        return { rows: [{ id: first }], rowCount: 1 };
      }

      if (text.includes('update class_subjects')) {
        return { rows: [{ id: first }], rowCount: 1 };
      }

      if (text.includes('insert into attendance')) {
        return { rows: [{ id: 'attendance-created', student_id: params[3], class_id: params[4], academic_year_id: params[2], date: params[5], status: params[6], version: 1 }], rowCount: 1 };
      }
      if (text.includes('from working_calendars')) return {rows: [{working_weekdays: [1,2,3,4,5]}], rowCount: 1};

      if (text.includes('update leave_requests')) {
        return { rows: [{ id: first }], rowCount: 1 };
      }

      if (text.includes('update students')) {
        return { rows: [{ id: first }], rowCount: 1 };
      }

      if (text.includes('insert into student_academic_records')) {
        return { rows: [{ id: 'student-academic-record-created' }], rowCount: 1 };
      }

      return { rows: [], rowCount: 0 };
    },
  };
}

const handler = createGuardedSetupMutationHandler({
  HttpsError,
  withClient: async (action) => action(createMockClient()),
  loadCallerContext: async () => activeCaller,
  isPlatformRole: (role) => ['platform_admin', 'super_admin'].includes(String(role).toLowerCase()),
  normalizeRole: (role) => String(role ?? '').trim().toLowerCase(),
});

assert.equal(isPlatformRole('admin'), false, 'admin must not be platform-tier');
assert.equal(isPlatformRole('platform_admin'), true, 'platform_admin remains platform-tier');
assert.equal(isPlatformRole('super_admin'), true, 'super_admin remains platform-tier');

async function expectPermissionDenied(label, request) {
  await assert.rejects(
    () => handler(request),
    (error) => {
      assert.equal(error.code, 'permission-denied', label);
      return true;
    },
  );
}

async function expectErrorCode(label, code, request) {
  await assert.rejects(
    () => handler(request),
    (error) => {
      assert.equal(error.code, code, label);
      return true;
    },
  );
}

await expectPermissionDenied('rejects CreateClass for another branch academic year', {
  auth: { uid: 'firebase-principal-a' },
  data: {
    operation: 'CreateClass',
    input: {
      academicYearId: 'ay-branch-b',
      grade: 1,
      section: 'A',
    },
  },
});

await expectPermissionDenied('rejects AssignClassSubjectTeacher for another branch teacher', {
  auth: { uid: 'firebase-principal-a' },
  data: {
    operation: 'AssignClassSubjectTeacher',
    input: {
      classSubjectId: 'class-subject-a',
      teacherId: 'teacher-branch-b',
    },
  },
});

await expectPermissionDenied('rejects CreateLeaveRequest with spoofed requesterId', {
  auth: { uid: 'firebase-principal-a' },
  data: {
    operation: 'CreateLeaveRequest',
    input: {
      requesterId: 'someone-else',
      leaveType: 'staff',
      fromDate: '2026-08-14',
      toDate: '2026-08-14',
      reason: 'Personal',
    },
  },
});

activeCaller = {
  id: 'user-accountant-a',
  role: 'accountant',
  branch_id: 'branch-a',
  organization_id: 'org-a',
};

await expectPermissionDenied('rejects same-branch Accountant attendance writes', {
  auth: { uid: 'firebase-accountant-a' },
  data: {
    operation: 'RecordAttendance',
    input: {
      studentId: 'student-a',
      classId: 'class-a',
      date: '2026-08-14',
      status: 'present',
    },
  },
});

await expectPermissionDenied('rejects same-branch Accountant leave approval', {
  auth: { uid: 'firebase-accountant-a' },
  data: {
    operation: 'UpdateLeaveRequestStatus',
    input: {
      leaveRequestId: 'leave-a',
      status: 'approved',
    },
  },
});

activeCaller = {
  id: 'user-platform-a',
  role: 'platform_admin',
  branch_id: null,
  organization_id: null,
};

await expectPermissionDenied('rejects platform_admin student creation', {
  auth: { uid: 'firebase-platform-a' },
  data: {
    operation: 'CreateStudent',
    input: {
      classId: 'class-a',
      name: 'Test Student',
    },
  },
});

await expectPermissionDenied('rejects platform_admin fee payment recording', {
  auth: { uid: 'firebase-platform-a' },
  data: {
    operation: 'RecordFeePayment',
    input: {
      studentId: 'student-a',
      amountPaid: 100,
      paymentDate: '2026-08-14',
      paymentMode: 'cash',
    },
  },
});

await expectPermissionDenied('rejects platform_admin attendance writes', {
  auth: { uid: 'firebase-platform-a' },
  data: {
    operation: 'RecordAttendance',
    input: {
      studentId: 'student-a',
      classId: 'class-a',
      date: '2026-08-14',
      status: 'present',
    },
  },
});

activeCaller = {
  id: 'user-super-admin-a',
  role: 'super_admin',
  branch_id: null,
  organization_id: null,
};

await expectPermissionDenied('rejects super_admin staff record updates', {
  auth: { uid: 'firebase-super-admin-a' },
  data: {
    operation: 'UpdateStaffRecord',
    input: {
      staffId: 'staff-a',
      designation: 'Teacher',
      isClassTeacher: true,
    },
  },
});

activeCaller = {
  id: 'user-legacy-admin-a',
  role: 'admin',
  branch_id: null,
  organization_id: null,
};

await expectPermissionDenied('rejects legacy admin branch user creation', {
  auth: { uid: 'firebase-legacy-admin-a' },
  data: {
    operation: 'CreateUser',
    input: {
      firebaseUid: 'target-user',
      branchId: 'branch-a',
      name: 'Target User',
      email: 'target@example.com',
      role: 'teacher',
    },
  },
});

await expectPermissionDenied('rejects legacy admin platform organization creation', {
  auth: { uid: 'firebase-legacy-admin-a' },
  data: {
    operation: 'CreateOrganization',
    input: {
      name: 'Legacy Admin Organization',
    },
  },
});

activeCaller = {
  id: 'user-platform-a',
  role: 'platform_admin',
  branch_id: null,
  organization_id: null,
};

const org = await handler({
  auth: { uid: 'firebase-platform-a' },
  data: {
    operation: 'CreateOrganization',
    input: {
      name: 'Platform Managed Organization',
    },
  },
});

assert.deepEqual(org, { organization_insert: { id: 'org-created' } });

const branch = await handler({
  auth: { uid: 'firebase-platform-a' },
  data: {
    operation: 'CreateBranch',
    input: {
      organizationId: 'org-a',
      name: 'Platform Managed Branch',
    },
  },
});

assert.deepEqual(branch, { branch_insert: { id: 'branch-created' }, initialUsers: [] });

const organizationStatus = await handler({
  auth: { uid: 'firebase-platform-a' },
  data: {
    operation: 'UpdateOrganizationStatus',
    input: {
      organizationId: 'org-a',
      isActive: false,
    },
  },
});

assert.deepEqual(organizationStatus, { organization_update: { id: 'org-a' } });

const branchStatus = await handler({
  auth: { uid: 'firebase-platform-a' },
  data: {
    operation: 'UpdateBranchStatus',
    input: {
      branchId: 'branch-a',
      isActive: false,
    },
  },
});

assert.deepEqual(branchStatus, { branch_update: { id: 'branch-a' } });

const subscription = await handler({
  auth: { uid: 'firebase-platform-a' },
  data: {
    operation: 'UpdateOrganizationSubscription',
    input: {
      organizationId: 'org-a',
      subscriptionStatus: 'active',
      planTier: 'premium',
      renewalDate: '2027-03-31',
    },
  },
});

assert.deepEqual(subscription, { organization_update: { id: 'org-a' } });

await expectErrorCode('rejects assigning removed admin role value', 'invalid-argument', {
  auth: { uid: 'firebase-platform-a' },
  data: {
    operation: 'CreateUser',
    input: {
      firebaseUid: 'legacy-admin-target',
      branchId: 'branch-a',
      name: 'Legacy Admin Target',
      email: 'legacy-admin-target@example.com',
      role: 'admin',
    },
  },
});

activeCaller = {
  id: 'user-administrator-a',
  role: 'administrator',
  branch_id: 'branch-a',
  organization_id: 'org-a',
};

await expectPermissionDenied('rejects branch Administrator org status updates', {
  auth: { uid: 'firebase-administrator-a' },
  data: {
    operation: 'UpdateOrganizationStatus',
    input: {
      organizationId: 'org-a',
      isActive: true,
    },
  },
});

activeCaller = {
  id: 'user-administrator-a',
  role: 'administrator',
  branch_id: 'branch-a',
  organization_id: 'org-a',
};

const attendance = await handler({
  auth: { uid: 'firebase-administrator-a' },
  data: {
    operation: 'RecordAttendance',
    input: {
      studentId: 'student-a',
      classId: 'class-a',
      date: '2026-08-14',
      status: 'present',
    },
  },
});

assert.deepEqual(attendance.attendanceRecord_insert, { id: 'attendance-created' });
assert.equal(attendance.record.academicYearId, 'ay-branch-a');
assert.equal(attendance.record.version, 1);

activeCaller = {
  id: 'user-principal-a',
  role: 'principal',
  branch_id: 'branch-a',
  organization_id: 'org-a',
};

outstandingAcademicBalance = 500;
await expectErrorCode('rejects promotion with outstanding Academic fee balance', 'failed-precondition', {
  auth: { uid: 'firebase-principal-a' },
  data: {
    operation: 'PromoteStudent',
    input: {
      studentId: 'student-a',
      sourceClassId: 'class-a',
      targetClassId: 'class-a',
      targetAcademicYearId: 'ay-branch-a',
      actionDate: '2026-08-14',
    },
  },
});
outstandingAcademicBalance = 0;

const created = await handler({
  auth: { uid: 'firebase-principal-a' },
  data: {
    operation: 'CreateClass',
    input: {
      academicYearId: 'ay-branch-a',
      grade: 1,
      section: 'A',
      classTeacherId: 'teacher-branch-a',
    },
  },
});

assert.deepEqual(created, { class_insert: { id: 'class-created' } });

console.log('Phase 1 guard regression checks passed.');
