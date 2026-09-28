const path = require('path');
const {ApiError} = require('./errors');
const {withClient} = require('./db');
const {loadCallerContext, normalizeRole, isPlatformRole} = require('./caller_context');

const {createGuardedSetupMutationHandler} = require(path.resolve(__dirname, '../../../functions/guarded_setup'));

const EXPOSED_OPERATIONS = new Set([
  'CreateOrganization',
  'CreateBranch',
  'AddBranchUser',
  'UpdateOrganizationStatus',
  'UpdateBranchStatus',
  'UpdateOrganizationSubscription',
  'CreateSubscriptionPlan',
  'UpdateSubscriptionPlan',
  'UpdateSubscriptionPlanPrice',
  'DeactivateSubscriptionPlan',
  'AssignBranchSubscription',
  'UpdateBranchSubscriptionStatus',
  'UpdateBranchSubscriptionTrialDemo',
  'CreateBranchSubscriptionDiscount',
  'RevokeBranchSubscriptionDiscount',
  'CreateUser',
  'UpdateUser',
  'DeactivateUser',
  'MarkUserPasswordSetupRequired',
  'CreateAcademicYear',
  'CreateClass',
  'AssignClassTeacher',
  'DeleteClass',
  'CreateSubject',
  'CreateClassSubject',
  'RenameClassSubject',
  'AssignClassSubjectTeacher',
  'RemoveClassSubject',
  'UpdateClassSubjectState',
  'CreateLanguageOption',
  'UpdateLanguageOption',
  'CreateGradeLanguageRule',
  'UpdateGradeLanguageRule',
  'CreateGradeLanguageRuleOption',
  'DeleteGradeLanguageRuleOption',
  'CreateTeacherSubject',
  'AssignTeacherSubject',
  'RemoveTeacherSubject',
  'AssignTeacherClass',
  'CreateSchoolSyllabusConfig',
  'SaveSubjectConfiguration',
  'UpdateSchoolSyllabusConfig',
  'CreateStaffRecord',
  'UpdateStaffRecord',
  'CreateTeacherProfile',
  'CreateStudent',
  'UpdateStudent',
  'CreateStudentLanguageSelection',
  'UpdateStudentLanguageSelection',
  'DeleteStudentLanguageSelection',
  'PromoteStudent',
  'TransferStudent',
  'PassoutStudent',
  'CreateFeeConfig',
  'CreateFeeStructure',
  'CreateFeeComponent',
  'CreateFeeGradeMapping',
  'CreateFeeInstallment',
  'CreateFeeDiscount',
  'CreateStudentFeeAssignment',
  'CreateBranchFeeSetting',
  'UpdateBranchFeeSetting',
  'CreateNonAcademicFeeItem',
  'CreateNonAcademicFeeAssignment',
  'UpdateNonAcademicFeeAssignmentStatus',
  'RecordFeePayment',
  'RecordFeePaymentWithReceipt',
  'MarkFeeReceiptDownloaded',
  'CreateFeeReminder',
  'CreateAcademicFeeEntry',
  'UpdateAcademicFeeEntryStatus',
  'RecordAttendance',
  'UpdateAttendance',
  'RecordLeaveAttendance',
  'UpdateLeaveAttendance',
  'SetAttendanceMode',
  'SaveWorkingCalendar',
  'RecordPeriodAttendance',
  'UpdatePeriodAttendance',
  'CreateLeaveRequest',
  'UpdateLeaveRequestStatus',
  'GenerateFeeOpeningBalances',
]);

class HttpsError extends ApiError {
  constructor(code, message) {
    super(code, message);
  }
}

const handler = createGuardedSetupMutationHandler({
  HttpsError,
  withClient,
  loadCallerContext,
  normalizeRole,
  isPlatformRole,
});

async function runGuardedMutation(req, res, next) {
  try {
    const operation = String(req.body?.operation ?? '').trim();
    if (!EXPOSED_OPERATIONS.has(operation)) {
      throw new ApiError('invalid-argument', `Unsupported guarded operation: ${operation}`);
    }
    const result = await handler({
      auth: req.auth,
      data: {
        operation,
        input: req.body?.input && typeof req.body.input === 'object' ? req.body.input : {},
      },
    });
    res.json({data: result});
  } catch (error) {
    next(error);
  }
}

module.exports = {
  runGuardedMutation,
  EXPOSED_OPERATIONS,
};
