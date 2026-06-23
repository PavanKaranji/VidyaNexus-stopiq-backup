import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'schoolerp',
  service: 'vidya-nexus-dev-2-service',
  location: 'us-east4'
};

export const createOrganizationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateOrganization', inputVars);
}
createOrganizationRef.operationName = 'CreateOrganization';

export function createOrganization(dcOrVars, vars) {
  return executeMutation(createOrganizationRef(dcOrVars, vars));
}

export const createBranchRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateBranch', inputVars);
}
createBranchRef.operationName = 'CreateBranch';

export function createBranch(dcOrVars, vars) {
  return executeMutation(createBranchRef(dcOrVars, vars));
}

export const createUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateUser', inputVars);
}
createUserRef.operationName = 'CreateUser';

export function createUser(dcOrVars, vars) {
  return executeMutation(createUserRef(dcOrVars, vars));
}

export const linkCurrentParentAccountRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'LinkCurrentParentAccount', inputVars);
}
linkCurrentParentAccountRef.operationName = 'LinkCurrentParentAccount';

export function linkCurrentParentAccount(dcOrVars, vars) {
  return executeMutation(linkCurrentParentAccountRef(dcOrVars, vars));
}

export const createParentUserForCurrentAuthRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateParentUserForCurrentAuth', inputVars);
}
createParentUserForCurrentAuthRef.operationName = 'CreateParentUserForCurrentAuth';

export function createParentUserForCurrentAuth(dcOrVars, vars) {
  return executeMutation(createParentUserForCurrentAuthRef(dcOrVars, vars));
}

export const createParentProfileRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateParentProfile', inputVars);
}
createParentProfileRef.operationName = 'CreateParentProfile';

export function createParentProfile(dcOrVars, vars) {
  return executeMutation(createParentProfileRef(dcOrVars, vars));
}

export const createTeacherProfileRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateTeacherProfile', inputVars);
}
createTeacherProfileRef.operationName = 'CreateTeacherProfile';

export function createTeacherProfile(dcOrVars, vars) {
  return executeMutation(createTeacherProfileRef(dcOrVars, vars));
}

export const linkStudentParentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'LinkStudentParent', inputVars);
}
linkStudentParentRef.operationName = 'LinkStudentParent';

export function linkStudentParent(dcOrVars, vars) {
  return executeMutation(linkStudentParentRef(dcOrVars, vars));
}

export const createAcademicYearRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateAcademicYear', inputVars);
}
createAcademicYearRef.operationName = 'CreateAcademicYear';

export function createAcademicYear(dcOrVars, vars) {
  return executeMutation(createAcademicYearRef(dcOrVars, vars));
}

export const createClassRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateClass', inputVars);
}
createClassRef.operationName = 'CreateClass';

export function createClass(dcOrVars, vars) {
  return executeMutation(createClassRef(dcOrVars, vars));
}

export const assignClassTeacherRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AssignClassTeacher', inputVars);
}
assignClassTeacherRef.operationName = 'AssignClassTeacher';

export function assignClassTeacher(dcOrVars, vars) {
  return executeMutation(assignClassTeacherRef(dcOrVars, vars));
}

export const deleteClassRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteClass', inputVars);
}
deleteClassRef.operationName = 'DeleteClass';

export function deleteClass(dcOrVars, vars) {
  return executeMutation(deleteClassRef(dcOrVars, vars));
}

export const createSubjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateSubject', inputVars);
}
createSubjectRef.operationName = 'CreateSubject';

export function createSubject(dcOrVars, vars) {
  return executeMutation(createSubjectRef(dcOrVars, vars));
}

export const createClassSubjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateClassSubject', inputVars);
}
createClassSubjectRef.operationName = 'CreateClassSubject';

export function createClassSubject(dcOrVars, vars) {
  return executeMutation(createClassSubjectRef(dcOrVars, vars));
}

export const renameClassSubjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RenameClassSubject', inputVars);
}
renameClassSubjectRef.operationName = 'RenameClassSubject';

export function renameClassSubject(dcOrVars, vars) {
  return executeMutation(renameClassSubjectRef(dcOrVars, vars));
}

export const assignClassSubjectTeacherRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AssignClassSubjectTeacher', inputVars);
}
assignClassSubjectTeacherRef.operationName = 'AssignClassSubjectTeacher';

export function assignClassSubjectTeacher(dcOrVars, vars) {
  return executeMutation(assignClassSubjectTeacherRef(dcOrVars, vars));
}

export const removeClassSubjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RemoveClassSubject', inputVars);
}
removeClassSubjectRef.operationName = 'RemoveClassSubject';

export function removeClassSubject(dcOrVars, vars) {
  return executeMutation(removeClassSubjectRef(dcOrVars, vars));
}

export const updateClassSubjectStateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateClassSubjectState', inputVars);
}
updateClassSubjectStateRef.operationName = 'UpdateClassSubjectState';

export function updateClassSubjectState(dcOrVars, vars) {
  return executeMutation(updateClassSubjectStateRef(dcOrVars, vars));
}

export const createLanguageOptionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateLanguageOption', inputVars);
}
createLanguageOptionRef.operationName = 'CreateLanguageOption';

export function createLanguageOption(dcOrVars, vars) {
  return executeMutation(createLanguageOptionRef(dcOrVars, vars));
}

export const updateLanguageOptionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateLanguageOption', inputVars);
}
updateLanguageOptionRef.operationName = 'UpdateLanguageOption';

export function updateLanguageOption(dcOrVars, vars) {
  return executeMutation(updateLanguageOptionRef(dcOrVars, vars));
}

export const createGradeLanguageRuleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateGradeLanguageRule', inputVars);
}
createGradeLanguageRuleRef.operationName = 'CreateGradeLanguageRule';

export function createGradeLanguageRule(dcOrVars, vars) {
  return executeMutation(createGradeLanguageRuleRef(dcOrVars, vars));
}

export const updateGradeLanguageRuleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateGradeLanguageRule', inputVars);
}
updateGradeLanguageRuleRef.operationName = 'UpdateGradeLanguageRule';

export function updateGradeLanguageRule(dcOrVars, vars) {
  return executeMutation(updateGradeLanguageRuleRef(dcOrVars, vars));
}

export const createGradeLanguageRuleOptionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateGradeLanguageRuleOption', inputVars);
}
createGradeLanguageRuleOptionRef.operationName = 'CreateGradeLanguageRuleOption';

export function createGradeLanguageRuleOption(dcOrVars, vars) {
  return executeMutation(createGradeLanguageRuleOptionRef(dcOrVars, vars));
}

export const deleteGradeLanguageRuleOptionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteGradeLanguageRuleOption', inputVars);
}
deleteGradeLanguageRuleOptionRef.operationName = 'DeleteGradeLanguageRuleOption';

export function deleteGradeLanguageRuleOption(dcOrVars, vars) {
  return executeMutation(deleteGradeLanguageRuleOptionRef(dcOrVars, vars));
}

export const createTeacherSubjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateTeacherSubject', inputVars);
}
createTeacherSubjectRef.operationName = 'CreateTeacherSubject';

export function createTeacherSubject(dcOrVars, vars) {
  return executeMutation(createTeacherSubjectRef(dcOrVars, vars));
}

export const assignTeacherSubjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AssignTeacherSubject', inputVars);
}
assignTeacherSubjectRef.operationName = 'AssignTeacherSubject';

export function assignTeacherSubject(dcOrVars, vars) {
  return executeMutation(assignTeacherSubjectRef(dcOrVars, vars));
}

export const removeTeacherSubjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RemoveTeacherSubject', inputVars);
}
removeTeacherSubjectRef.operationName = 'RemoveTeacherSubject';

export function removeTeacherSubject(dcOrVars, vars) {
  return executeMutation(removeTeacherSubjectRef(dcOrVars, vars));
}

export const assignTeacherClassRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AssignTeacherClass', inputVars);
}
assignTeacherClassRef.operationName = 'AssignTeacherClass';

export function assignTeacherClass(dcOrVars, vars) {
  return executeMutation(assignTeacherClassRef(dcOrVars, vars));
}

export const createFeeConfigRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFeeConfig', inputVars);
}
createFeeConfigRef.operationName = 'CreateFeeConfig';

export function createFeeConfig(dcOrVars, vars) {
  return executeMutation(createFeeConfigRef(dcOrVars, vars));
}

export const createFeeStructureRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFeeStructure', inputVars);
}
createFeeStructureRef.operationName = 'CreateFeeStructure';

export function createFeeStructure(dcOrVars, vars) {
  return executeMutation(createFeeStructureRef(dcOrVars, vars));
}

export const createFeeComponentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFeeComponent', inputVars);
}
createFeeComponentRef.operationName = 'CreateFeeComponent';

export function createFeeComponent(dcOrVars, vars) {
  return executeMutation(createFeeComponentRef(dcOrVars, vars));
}

export const createFeeGradeMappingRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFeeGradeMapping', inputVars);
}
createFeeGradeMappingRef.operationName = 'CreateFeeGradeMapping';

export function createFeeGradeMapping(dcOrVars, vars) {
  return executeMutation(createFeeGradeMappingRef(dcOrVars, vars));
}

export const createFeeInstallmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFeeInstallment', inputVars);
}
createFeeInstallmentRef.operationName = 'CreateFeeInstallment';

export function createFeeInstallment(dcOrVars, vars) {
  return executeMutation(createFeeInstallmentRef(dcOrVars, vars));
}

export const createFeeDiscountRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFeeDiscount', inputVars);
}
createFeeDiscountRef.operationName = 'CreateFeeDiscount';

export function createFeeDiscount(dcOrVars, vars) {
  return executeMutation(createFeeDiscountRef(dcOrVars, vars));
}

export const createStudentFeeAssignmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateStudentFeeAssignment', inputVars);
}
createStudentFeeAssignmentRef.operationName = 'CreateStudentFeeAssignment';

export function createStudentFeeAssignment(dcOrVars, vars) {
  return executeMutation(createStudentFeeAssignmentRef(dcOrVars, vars));
}

export const createBranchFeeSettingRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateBranchFeeSetting', inputVars);
}
createBranchFeeSettingRef.operationName = 'CreateBranchFeeSetting';

export function createBranchFeeSetting(dcOrVars, vars) {
  return executeMutation(createBranchFeeSettingRef(dcOrVars, vars));
}

export const updateBranchFeeSettingRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateBranchFeeSetting', inputVars);
}
updateBranchFeeSettingRef.operationName = 'UpdateBranchFeeSetting';

export function updateBranchFeeSetting(dcOrVars, vars) {
  return executeMutation(updateBranchFeeSettingRef(dcOrVars, vars));
}

export const createNonAcademicFeeItemRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNonAcademicFeeItem', inputVars);
}
createNonAcademicFeeItemRef.operationName = 'CreateNonAcademicFeeItem';

export function createNonAcademicFeeItem(dcOrVars, vars) {
  return executeMutation(createNonAcademicFeeItemRef(dcOrVars, vars));
}

export const createNonAcademicFeeAssignmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNonAcademicFeeAssignment', inputVars);
}
createNonAcademicFeeAssignmentRef.operationName = 'CreateNonAcademicFeeAssignment';

export function createNonAcademicFeeAssignment(dcOrVars, vars) {
  return executeMutation(createNonAcademicFeeAssignmentRef(dcOrVars, vars));
}

export const updateNonAcademicFeeAssignmentStatusRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateNonAcademicFeeAssignmentStatus', inputVars);
}
updateNonAcademicFeeAssignmentStatusRef.operationName = 'UpdateNonAcademicFeeAssignmentStatus';

export function updateNonAcademicFeeAssignmentStatus(dcOrVars, vars) {
  return executeMutation(updateNonAcademicFeeAssignmentStatusRef(dcOrVars, vars));
}

export const recordFeePaymentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RecordFeePayment', inputVars);
}
recordFeePaymentRef.operationName = 'RecordFeePayment';

export function recordFeePayment(dcOrVars, vars) {
  return executeMutation(recordFeePaymentRef(dcOrVars, vars));
}

export const recordFeePaymentWithReceiptRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RecordFeePaymentWithReceipt', inputVars);
}
recordFeePaymentWithReceiptRef.operationName = 'RecordFeePaymentWithReceipt';

export function recordFeePaymentWithReceipt(dcOrVars, vars) {
  return executeMutation(recordFeePaymentWithReceiptRef(dcOrVars, vars));
}

export const markFeeReceiptDownloadedRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'MarkFeeReceiptDownloaded', inputVars);
}
markFeeReceiptDownloadedRef.operationName = 'MarkFeeReceiptDownloaded';

export function markFeeReceiptDownloaded(dcOrVars, vars) {
  return executeMutation(markFeeReceiptDownloadedRef(dcOrVars, vars));
}

export const updatePaymentGatewayReconciliationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdatePaymentGatewayReconciliation', inputVars);
}
updatePaymentGatewayReconciliationRef.operationName = 'UpdatePaymentGatewayReconciliation';

export function updatePaymentGatewayReconciliation(dcOrVars, vars) {
  return executeMutation(updatePaymentGatewayReconciliationRef(dcOrVars, vars));
}

export const createFeeReminderRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFeeReminder', inputVars);
}
createFeeReminderRef.operationName = 'CreateFeeReminder';

export function createFeeReminder(dcOrVars, vars) {
  return executeMutation(createFeeReminderRef(dcOrVars, vars));
}

export const createEventRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateEvent', inputVars);
}
createEventRef.operationName = 'CreateEvent';

export function createEvent(dcOrVars, vars) {
  return executeMutation(createEventRef(dcOrVars, vars));
}

export const updateEventRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateEvent', inputVars);
}
updateEventRef.operationName = 'UpdateEvent';

export function updateEvent(dcOrVars, vars) {
  return executeMutation(updateEventRef(dcOrVars, vars));
}

export const createStudentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateStudent', inputVars);
}
createStudentRef.operationName = 'CreateStudent';

export function createStudent(dcOrVars, vars) {
  return executeMutation(createStudentRef(dcOrVars, vars));
}

export const updateStudentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateStudent', inputVars);
}
updateStudentRef.operationName = 'UpdateStudent';

export function updateStudent(dcOrVars, vars) {
  return executeMutation(updateStudentRef(dcOrVars, vars));
}

export const createStudentLanguageSelectionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateStudentLanguageSelection', inputVars);
}
createStudentLanguageSelectionRef.operationName = 'CreateStudentLanguageSelection';

export function createStudentLanguageSelection(dcOrVars, vars) {
  return executeMutation(createStudentLanguageSelectionRef(dcOrVars, vars));
}

export const updateStudentLanguageSelectionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateStudentLanguageSelection', inputVars);
}
updateStudentLanguageSelectionRef.operationName = 'UpdateStudentLanguageSelection';

export function updateStudentLanguageSelection(dcOrVars, vars) {
  return executeMutation(updateStudentLanguageSelectionRef(dcOrVars, vars));
}

export const deleteStudentLanguageSelectionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteStudentLanguageSelection', inputVars);
}
deleteStudentLanguageSelectionRef.operationName = 'DeleteStudentLanguageSelection';

export function deleteStudentLanguageSelection(dcOrVars, vars) {
  return executeMutation(deleteStudentLanguageSelectionRef(dcOrVars, vars));
}

export const promoteStudentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'PromoteStudent', inputVars);
}
promoteStudentRef.operationName = 'PromoteStudent';

export function promoteStudent(dcOrVars, vars) {
  return executeMutation(promoteStudentRef(dcOrVars, vars));
}

export const transferStudentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'TransferStudent', inputVars);
}
transferStudentRef.operationName = 'TransferStudent';

export function transferStudent(dcOrVars, vars) {
  return executeMutation(transferStudentRef(dcOrVars, vars));
}

export const passoutStudentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'PassoutStudent', inputVars);
}
passoutStudentRef.operationName = 'PassoutStudent';

export function passoutStudent(dcOrVars, vars) {
  return executeMutation(passoutStudentRef(dcOrVars, vars));
}

export const addHolidayRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddHoliday', inputVars);
}
addHolidayRef.operationName = 'AddHoliday';

export function addHoliday(dcOrVars, vars) {
  return executeMutation(addHolidayRef(dcOrVars, vars));
}

export const deleteTimetableEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteTimetableEntry', inputVars);
}
deleteTimetableEntryRef.operationName = 'DeleteTimetableEntry';

export function deleteTimetableEntry(dcOrVars, vars) {
  return executeMutation(deleteTimetableEntryRef(dcOrVars, vars));
}

export const createTimetableEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateTimetableEntry', inputVars);
}
createTimetableEntryRef.operationName = 'CreateTimetableEntry';

export function createTimetableEntry(dcOrVars, vars) {
  return executeMutation(createTimetableEntryRef(dcOrVars, vars));
}

export const updateTimetableEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateTimetableEntry', inputVars);
}
updateTimetableEntryRef.operationName = 'UpdateTimetableEntry';

export function updateTimetableEntry(dcOrVars, vars) {
  return executeMutation(updateTimetableEntryRef(dcOrVars, vars));
}

export const createStaffRecordRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateStaffRecord', inputVars);
}
createStaffRecordRef.operationName = 'CreateStaffRecord';

export function createStaffRecord(dcOrVars, vars) {
  return executeMutation(createStaffRecordRef(dcOrVars, vars));
}

export const updateUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateUser', inputVars);
}
updateUserRef.operationName = 'UpdateUser';

export function updateUser(dcOrVars, vars) {
  return executeMutation(updateUserRef(dcOrVars, vars));
}

export const updateUserPasswordSetupStateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateUserPasswordSetupState', inputVars);
}
updateUserPasswordSetupStateRef.operationName = 'UpdateUserPasswordSetupState';

export function updateUserPasswordSetupState(dcOrVars, vars) {
  return executeMutation(updateUserPasswordSetupStateRef(dcOrVars, vars));
}

export const updateStaffRecordRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateStaffRecord', inputVars);
}
updateStaffRecordRef.operationName = 'UpdateStaffRecord';

export function updateStaffRecord(dcOrVars, vars) {
  return executeMutation(updateStaffRecordRef(dcOrVars, vars));
}

export const deactivateUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeactivateUser', inputVars);
}
deactivateUserRef.operationName = 'DeactivateUser';

export function deactivateUser(dcOrVars, vars) {
  return executeMutation(deactivateUserRef(dcOrVars, vars));
}

export const recordAttendanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RecordAttendance', inputVars);
}
recordAttendanceRef.operationName = 'RecordAttendance';

export function recordAttendance(dcOrVars, vars) {
  return executeMutation(recordAttendanceRef(dcOrVars, vars));
}

export const updateAttendanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateAttendance', inputVars);
}
updateAttendanceRef.operationName = 'UpdateAttendance';

export function updateAttendance(dcOrVars, vars) {
  return executeMutation(updateAttendanceRef(dcOrVars, vars));
}

export const createAssignmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateAssignment', inputVars);
}
createAssignmentRef.operationName = 'CreateAssignment';

export function createAssignment(dcOrVars, vars) {
  return executeMutation(createAssignmentRef(dcOrVars, vars));
}

export const updateAssignmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateAssignment', inputVars);
}
updateAssignmentRef.operationName = 'UpdateAssignment';

export function updateAssignment(dcOrVars, vars) {
  return executeMutation(updateAssignmentRef(dcOrVars, vars));
}

export const deleteAssignmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteAssignment', inputVars);
}
deleteAssignmentRef.operationName = 'DeleteAssignment';

export function deleteAssignment(dcOrVars, vars) {
  return executeMutation(deleteAssignmentRef(dcOrVars, vars));
}

export const createMaterialRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateMaterial', inputVars);
}
createMaterialRef.operationName = 'CreateMaterial';

export function createMaterial(dcOrVars, vars) {
  return executeMutation(createMaterialRef(dcOrVars, vars));
}

export const updateMaterialRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateMaterial', inputVars);
}
updateMaterialRef.operationName = 'UpdateMaterial';

export function updateMaterial(dcOrVars, vars) {
  return executeMutation(updateMaterialRef(dcOrVars, vars));
}

export const deleteMaterialRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteMaterial', inputVars);
}
deleteMaterialRef.operationName = 'DeleteMaterial';

export function deleteMaterial(dcOrVars, vars) {
  return executeMutation(deleteMaterialRef(dcOrVars, vars));
}

export const enterMarkRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'EnterMark', inputVars);
}
enterMarkRef.operationName = 'EnterMark';

export function enterMark(dcOrVars, vars) {
  return executeMutation(enterMarkRef(dcOrVars, vars));
}

export const updateMarkRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateMark', inputVars);
}
updateMarkRef.operationName = 'UpdateMark';

export function updateMark(dcOrVars, vars) {
  return executeMutation(updateMarkRef(dcOrVars, vars));
}

export const deleteMarkRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteMark', inputVars);
}
deleteMarkRef.operationName = 'DeleteMark';

export function deleteMark(dcOrVars, vars) {
  return executeMutation(deleteMarkRef(dcOrVars, vars));
}

export const createExamScheduleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateExamSchedule', inputVars);
}
createExamScheduleRef.operationName = 'CreateExamSchedule';

export function createExamSchedule(dcOrVars, vars) {
  return executeMutation(createExamScheduleRef(dcOrVars, vars));
}

export const updateExamScheduleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateExamSchedule', inputVars);
}
updateExamScheduleRef.operationName = 'UpdateExamSchedule';

export function updateExamSchedule(dcOrVars, vars) {
  return executeMutation(updateExamScheduleRef(dcOrVars, vars));
}

export const deleteExamScheduleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteExamSchedule', inputVars);
}
deleteExamScheduleRef.operationName = 'DeleteExamSchedule';

export function deleteExamSchedule(dcOrVars, vars) {
  return executeMutation(deleteExamScheduleRef(dcOrVars, vars));
}

export const createClassWindowEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateClassWindowEntry', inputVars);
}
createClassWindowEntryRef.operationName = 'CreateClassWindowEntry';

export function createClassWindowEntry(dcOrVars, vars) {
  return executeMutation(createClassWindowEntryRef(dcOrVars, vars));
}

export const updateClassWindowEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateClassWindowEntry', inputVars);
}
updateClassWindowEntryRef.operationName = 'UpdateClassWindowEntry';

export function updateClassWindowEntry(dcOrVars, vars) {
  return executeMutation(updateClassWindowEntryRef(dcOrVars, vars));
}

export const createMemoRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateMemo', inputVars);
}
createMemoRef.operationName = 'CreateMemo';

export function createMemo(dcOrVars, vars) {
  return executeMutation(createMemoRef(dcOrVars, vars));
}

export const updateMemoRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateMemo', inputVars);
}
updateMemoRef.operationName = 'UpdateMemo';

export function updateMemo(dcOrVars, vars) {
  return executeMutation(updateMemoRef(dcOrVars, vars));
}

export const deleteMemoRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteMemo', inputVars);
}
deleteMemoRef.operationName = 'DeleteMemo';

export function deleteMemo(dcOrVars, vars) {
  return executeMutation(deleteMemoRef(dcOrVars, vars));
}

export const createActivityRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateActivity', inputVars);
}
createActivityRef.operationName = 'CreateActivity';

export function createActivity(dcOrVars, vars) {
  return executeMutation(createActivityRef(dcOrVars, vars));
}

export const updateActivityRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateActivity', inputVars);
}
updateActivityRef.operationName = 'UpdateActivity';

export function updateActivity(dcOrVars, vars) {
  return executeMutation(updateActivityRef(dcOrVars, vars));
}

export const deleteActivityRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteActivity', inputVars);
}
deleteActivityRef.operationName = 'DeleteActivity';

export function deleteActivity(dcOrVars, vars) {
  return executeMutation(deleteActivityRef(dcOrVars, vars));
}

export const createFeedRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFeed', inputVars);
}
createFeedRef.operationName = 'CreateFeed';

export function createFeed(dcOrVars, vars) {
  return executeMutation(createFeedRef(dcOrVars, vars));
}

export const updateFeedRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateFeed', inputVars);
}
updateFeedRef.operationName = 'UpdateFeed';

export function updateFeed(dcOrVars, vars) {
  return executeMutation(updateFeedRef(dcOrVars, vars));
}

export const deleteFeedRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteFeed', inputVars);
}
deleteFeedRef.operationName = 'DeleteFeed';

export function deleteFeed(dcOrVars, vars) {
  return executeMutation(deleteFeedRef(dcOrVars, vars));
}

export const registerDeviceTokenRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RegisterDeviceToken', inputVars);
}
registerDeviceTokenRef.operationName = 'RegisterDeviceToken';

export function registerDeviceToken(dcOrVars, vars) {
  return executeMutation(registerDeviceTokenRef(dcOrVars, vars));
}

export const updateDeviceTokenRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateDeviceToken', inputVars);
}
updateDeviceTokenRef.operationName = 'UpdateDeviceToken';

export function updateDeviceToken(dcOrVars, vars) {
  return executeMutation(updateDeviceTokenRef(dcOrVars, vars));
}

export const createNotificationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNotification', inputVars);
}
createNotificationRef.operationName = 'CreateNotification';

export function createNotification(dcOrVars, vars) {
  return executeMutation(createNotificationRef(dcOrVars, vars));
}

export const markNotificationReadRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'MarkNotificationRead', inputVars);
}
markNotificationReadRef.operationName = 'MarkNotificationRead';

export function markNotificationRead(dcOrVars, vars) {
  return executeMutation(markNotificationReadRef(dcOrVars, vars));
}

export const createLeaveRequestRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateLeaveRequest', inputVars);
}
createLeaveRequestRef.operationName = 'CreateLeaveRequest';

export function createLeaveRequest(dcOrVars, vars) {
  return executeMutation(createLeaveRequestRef(dcOrVars, vars));
}

export const updateLeaveRequestStatusRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateLeaveRequestStatus', inputVars);
}
updateLeaveRequestStatusRef.operationName = 'UpdateLeaveRequestStatus';

export function updateLeaveRequestStatus(dcOrVars, vars) {
  return executeMutation(updateLeaveRequestStatusRef(dcOrVars, vars));
}

export const recordLeaveAttendanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RecordLeaveAttendance', inputVars);
}
recordLeaveAttendanceRef.operationName = 'RecordLeaveAttendance';

export function recordLeaveAttendance(dcOrVars, vars) {
  return executeMutation(recordLeaveAttendanceRef(dcOrVars, vars));
}

export const updateLeaveAttendanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateLeaveAttendance', inputVars);
}
updateLeaveAttendanceRef.operationName = 'UpdateLeaveAttendance';

export function updateLeaveAttendance(dcOrVars, vars) {
  return executeMutation(updateLeaveAttendanceRef(dcOrVars, vars));
}

export const setAttendanceModeRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'SetAttendanceMode', inputVars);
}
setAttendanceModeRef.operationName = 'SetAttendanceMode';

export function setAttendanceMode(dcOrVars, vars) {
  return executeMutation(setAttendanceModeRef(dcOrVars, vars));
}

export const recordPeriodAttendanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RecordPeriodAttendance', inputVars);
}
recordPeriodAttendanceRef.operationName = 'RecordPeriodAttendance';

export function recordPeriodAttendance(dcOrVars, vars) {
  return executeMutation(recordPeriodAttendanceRef(dcOrVars, vars));
}

export const updatePeriodAttendanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdatePeriodAttendance', inputVars);
}
updatePeriodAttendanceRef.operationName = 'UpdatePeriodAttendance';

export function updatePeriodAttendance(dcOrVars, vars) {
  return executeMutation(updatePeriodAttendanceRef(dcOrVars, vars));
}

export const createAcademicFeeEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateAcademicFeeEntry', inputVars);
}
createAcademicFeeEntryRef.operationName = 'CreateAcademicFeeEntry';

export function createAcademicFeeEntry(dcOrVars, vars) {
  return executeMutation(createAcademicFeeEntryRef(dcOrVars, vars));
}

export const updateAcademicFeeEntryStatusRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateAcademicFeeEntryStatus', inputVars);
}
updateAcademicFeeEntryStatusRef.operationName = 'UpdateAcademicFeeEntryStatus';

export function updateAcademicFeeEntryStatus(dcOrVars, vars) {
  return executeMutation(updateAcademicFeeEntryStatusRef(dcOrVars, vars));
}

export const createSchoolSyllabusConfigRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateSchoolSyllabusConfig', inputVars);
}
createSchoolSyllabusConfigRef.operationName = 'CreateSchoolSyllabusConfig';

export function createSchoolSyllabusConfig(dcOrVars, vars) {
  return executeMutation(createSchoolSyllabusConfigRef(dcOrVars, vars));
}

export const updateSchoolSyllabusConfigRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateSchoolSyllabusConfig', inputVars);
}
updateSchoolSyllabusConfigRef.operationName = 'UpdateSchoolSyllabusConfig';

export function updateSchoolSyllabusConfig(dcOrVars, vars) {
  return executeMutation(updateSchoolSyllabusConfigRef(dcOrVars, vars));
}

export const getCurrentUserContextRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetCurrentUserContext');
}
getCurrentUserContextRef.operationName = 'GetCurrentUserContext';

export function getCurrentUserContext(dc) {
  return executeQuery(getCurrentUserContextRef(dc));
}

export const getCurrentUserByVerifiedPhoneRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetCurrentUserByVerifiedPhone');
}
getCurrentUserByVerifiedPhoneRef.operationName = 'GetCurrentUserByVerifiedPhone';

export function getCurrentUserByVerifiedPhone(dc) {
  return executeQuery(getCurrentUserByVerifiedPhoneRef(dc));
}

export const getCurrentUserByVerifiedEmailRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetCurrentUserByVerifiedEmail');
}
getCurrentUserByVerifiedEmailRef.operationName = 'GetCurrentUserByVerifiedEmail';

export function getCurrentUserByVerifiedEmail(dc) {
  return executeQuery(getCurrentUserByVerifiedEmailRef(dc));
}

export const getStudentsByVerifiedParentPhoneRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStudentsByVerifiedParentPhone');
}
getStudentsByVerifiedParentPhoneRef.operationName = 'GetStudentsByVerifiedParentPhone';

export function getStudentsByVerifiedParentPhone(dc) {
  return executeQuery(getStudentsByVerifiedParentPhoneRef(dc));
}

export const getStudentsByVerifiedParentEmailRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStudentsByVerifiedParentEmail');
}
getStudentsByVerifiedParentEmailRef.operationName = 'GetStudentsByVerifiedParentEmail';

export function getStudentsByVerifiedParentEmail(dc) {
  return executeQuery(getStudentsByVerifiedParentEmailRef(dc));
}

export const getAcademicYearAttendanceStatusRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetAcademicYearAttendanceStatus', inputVars);
}
getAcademicYearAttendanceStatusRef.operationName = 'GetAcademicYearAttendanceStatus';

export function getAcademicYearAttendanceStatus(dcOrVars, vars) {
  return executeQuery(getAcademicYearAttendanceStatusRef(dcOrVars, vars));
}

export const getPlatformAdminOrganizationsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetPlatformAdminOrganizations', inputVars);
}
getPlatformAdminOrganizationsRef.operationName = 'GetPlatformAdminOrganizations';

export function getPlatformAdminOrganizations(dcOrVars, vars) {
  return executeQuery(getPlatformAdminOrganizationsRef(dcOrVars, vars));
}

export const getOrganizationBranchesRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetOrganizationBranches', inputVars);
}
getOrganizationBranchesRef.operationName = 'GetOrganizationBranches';

export function getOrganizationBranches(dcOrVars, vars) {
  return executeQuery(getOrganizationBranchesRef(dcOrVars, vars));
}

export const getBranchStaffRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetBranchStaff', inputVars);
}
getBranchStaffRef.operationName = 'GetBranchStaff';

export function getBranchStaff(dcOrVars, vars) {
  return executeQuery(getBranchStaffRef(dcOrVars, vars));
}

export const getBranchSubjectsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetBranchSubjects', inputVars);
}
getBranchSubjectsRef.operationName = 'GetBranchSubjects';

export function getBranchSubjects(dcOrVars, vars) {
  return executeQuery(getBranchSubjectsRef(dcOrVars, vars));
}

export const getBranchErpContentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetBranchErpContent', inputVars);
}
getBranchErpContentRef.operationName = 'GetBranchErpContent';

export function getBranchErpContent(dcOrVars, vars) {
  return executeQuery(getBranchErpContentRef(dcOrVars, vars));
}

export const getSyllabusBoardsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetSyllabusBoards');
}
getSyllabusBoardsRef.operationName = 'GetSyllabusBoards';

export function getSyllabusBoards(dc) {
  return executeQuery(getSyllabusBoardsRef(dc));
}

export const getSyllabusSubjectsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetSyllabusSubjects', inputVars);
}
getSyllabusSubjectsRef.operationName = 'GetSyllabusSubjects';

export function getSyllabusSubjects(dcOrVars, vars) {
  return executeQuery(getSyllabusSubjectsRef(dcOrVars, vars));
}

export const getSyllabusConfigurationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetSyllabusConfiguration', inputVars);
}
getSyllabusConfigurationRef.operationName = 'GetSyllabusConfiguration';

export function getSyllabusConfiguration(dcOrVars, vars) {
  return executeQuery(getSyllabusConfigurationRef(dcOrVars, vars));
}

export const getSchoolSetupProgressRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetSchoolSetupProgress', inputVars);
}
getSchoolSetupProgressRef.operationName = 'GetSchoolSetupProgress';

export function getSchoolSetupProgress(dcOrVars, vars) {
  return executeQuery(getSchoolSetupProgressRef(dcOrVars, vars));
}

export const getBranchStudentsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetBranchStudents', inputVars);
}
getBranchStudentsRef.operationName = 'GetBranchStudents';

export function getBranchStudents(dcOrVars, vars) {
  return executeQuery(getBranchStudentsRef(dcOrVars, vars));
}

export const getStudentPromotionWorkspaceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStudentPromotionWorkspace', inputVars);
}
getStudentPromotionWorkspaceRef.operationName = 'GetStudentPromotionWorkspace';

export function getStudentPromotionWorkspace(dcOrVars, vars) {
  return executeQuery(getStudentPromotionWorkspaceRef(dcOrVars, vars));
}

export const getStudentExitRecordsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStudentExitRecords', inputVars);
}
getStudentExitRecordsRef.operationName = 'GetStudentExitRecords';

export function getStudentExitRecords(dcOrVars, vars) {
  return executeQuery(getStudentExitRecordsRef(dcOrVars, vars));
}

export const getClassStudentsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetClassStudents', inputVars);
}
getClassStudentsRef.operationName = 'GetClassStudents';

export function getClassStudents(dcOrVars, vars) {
  return executeQuery(getClassStudentsRef(dcOrVars, vars));
}

export const getPrincipalSetupRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetPrincipalSetup', inputVars);
}
getPrincipalSetupRef.operationName = 'GetPrincipalSetup';

export function getPrincipalSetup(dcOrVars, vars) {
  return executeQuery(getPrincipalSetupRef(dcOrVars, vars));
}

export const getFeeManagementWorkspaceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetFeeManagementWorkspace', inputVars);
}
getFeeManagementWorkspaceRef.operationName = 'GetFeeManagementWorkspace';

export function getFeeManagementWorkspace(dcOrVars, vars) {
  return executeQuery(getFeeManagementWorkspaceRef(dcOrVars, vars));
}

export const getBranchTimetableRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetBranchTimetable', inputVars);
}
getBranchTimetableRef.operationName = 'GetBranchTimetable';

export function getBranchTimetable(dcOrVars, vars) {
  return executeQuery(getBranchTimetableRef(dcOrVars, vars));
}

export const getClassDailyFeedRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetClassDailyFeed', inputVars);
}
getClassDailyFeedRef.operationName = 'GetClassDailyFeed';

export function getClassDailyFeed(dcOrVars, vars) {
  return executeQuery(getClassDailyFeedRef(dcOrVars, vars));
}

export const getTeacherWorkspaceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetTeacherWorkspace', inputVars);
}
getTeacherWorkspaceRef.operationName = 'GetTeacherWorkspace';

export function getTeacherWorkspace(dcOrVars, vars) {
  return executeQuery(getTeacherWorkspaceRef(dcOrVars, vars));
}

export const getParentWorkspaceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetParentWorkspace', inputVars);
}
getParentWorkspaceRef.operationName = 'GetParentWorkspace';

export function getParentWorkspace(dcOrVars, vars) {
  return executeQuery(getParentWorkspaceRef(dcOrVars, vars));
}

export const getLeaveWorkspaceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetLeaveWorkspace', inputVars);
}
getLeaveWorkspaceRef.operationName = 'GetLeaveWorkspace';

export function getLeaveWorkspace(dcOrVars, vars) {
  return executeQuery(getLeaveWorkspaceRef(dcOrVars, vars));
}

export const getClassAttendanceByDateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetClassAttendanceByDate', inputVars);
}
getClassAttendanceByDateRef.operationName = 'GetClassAttendanceByDate';

export function getClassAttendanceByDate(dcOrVars, vars) {
  return executeQuery(getClassAttendanceByDateRef(dcOrVars, vars));
}

export const getClassExamSchedulesRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetClassExamSchedules', inputVars);
}
getClassExamSchedulesRef.operationName = 'GetClassExamSchedules';

export function getClassExamSchedules(dcOrVars, vars) {
  return executeQuery(getClassExamSchedulesRef(dcOrVars, vars));
}

export const getBranchExamSchedulesRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetBranchExamSchedules', inputVars);
}
getBranchExamSchedulesRef.operationName = 'GetBranchExamSchedules';

export function getBranchExamSchedules(dcOrVars, vars) {
  return executeQuery(getBranchExamSchedulesRef(dcOrVars, vars));
}

export const getParentEventsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetParentEvents', inputVars);
}
getParentEventsRef.operationName = 'GetParentEvents';

export function getParentEvents(dcOrVars, vars) {
  return executeQuery(getParentEventsRef(dcOrVars, vars));
}

export const getBranchHolidaysRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetBranchHolidays', inputVars);
}
getBranchHolidaysRef.operationName = 'GetBranchHolidays';

export function getBranchHolidays(dcOrVars, vars) {
  return executeQuery(getBranchHolidaysRef(dcOrVars, vars));
}

export const getPeriodAttendanceByDateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetPeriodAttendanceByDate', inputVars);
}
getPeriodAttendanceByDateRef.operationName = 'GetPeriodAttendanceByDate';

export function getPeriodAttendanceByDate(dcOrVars, vars) {
  return executeQuery(getPeriodAttendanceByDateRef(dcOrVars, vars));
}

export const getAcademicFeeEntriesRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetAcademicFeeEntries', inputVars);
}
getAcademicFeeEntriesRef.operationName = 'GetAcademicFeeEntries';

export function getAcademicFeeEntries(dcOrVars, vars) {
  return executeQuery(getAcademicFeeEntriesRef(dcOrVars, vars));
}

export const getAllBranchClassSubjectsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetAllBranchClassSubjects', inputVars);
}
getAllBranchClassSubjectsRef.operationName = 'GetAllBranchClassSubjects';

export function getAllBranchClassSubjects(dcOrVars, vars) {
  return executeQuery(getAllBranchClassSubjectsRef(dcOrVars, vars));
}

