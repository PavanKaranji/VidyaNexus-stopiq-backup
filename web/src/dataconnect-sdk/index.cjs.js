const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'schoolerp',
  service: 'vidya-nexus-dev-2-service',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const createOrganizationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateOrganization', inputVars);
}
createOrganizationRef.operationName = 'CreateOrganization';
exports.createOrganizationRef = createOrganizationRef;

exports.createOrganization = function createOrganization(dcOrVars, vars) {
  return executeMutation(createOrganizationRef(dcOrVars, vars));
};

const createBranchRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateBranch', inputVars);
}
createBranchRef.operationName = 'CreateBranch';
exports.createBranchRef = createBranchRef;

exports.createBranch = function createBranch(dcOrVars, vars) {
  return executeMutation(createBranchRef(dcOrVars, vars));
};

const createUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateUser', inputVars);
}
createUserRef.operationName = 'CreateUser';
exports.createUserRef = createUserRef;

exports.createUser = function createUser(dcOrVars, vars) {
  return executeMutation(createUserRef(dcOrVars, vars));
};

const linkCurrentParentAccountRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'LinkCurrentParentAccount', inputVars);
}
linkCurrentParentAccountRef.operationName = 'LinkCurrentParentAccount';
exports.linkCurrentParentAccountRef = linkCurrentParentAccountRef;

exports.linkCurrentParentAccount = function linkCurrentParentAccount(dcOrVars, vars) {
  return executeMutation(linkCurrentParentAccountRef(dcOrVars, vars));
};

const createParentUserForCurrentAuthRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateParentUserForCurrentAuth', inputVars);
}
createParentUserForCurrentAuthRef.operationName = 'CreateParentUserForCurrentAuth';
exports.createParentUserForCurrentAuthRef = createParentUserForCurrentAuthRef;

exports.createParentUserForCurrentAuth = function createParentUserForCurrentAuth(dcOrVars, vars) {
  return executeMutation(createParentUserForCurrentAuthRef(dcOrVars, vars));
};

const createParentProfileRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateParentProfile', inputVars);
}
createParentProfileRef.operationName = 'CreateParentProfile';
exports.createParentProfileRef = createParentProfileRef;

exports.createParentProfile = function createParentProfile(dcOrVars, vars) {
  return executeMutation(createParentProfileRef(dcOrVars, vars));
};

const createTeacherProfileRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateTeacherProfile', inputVars);
}
createTeacherProfileRef.operationName = 'CreateTeacherProfile';
exports.createTeacherProfileRef = createTeacherProfileRef;

exports.createTeacherProfile = function createTeacherProfile(dcOrVars, vars) {
  return executeMutation(createTeacherProfileRef(dcOrVars, vars));
};

const linkStudentParentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'LinkStudentParent', inputVars);
}
linkStudentParentRef.operationName = 'LinkStudentParent';
exports.linkStudentParentRef = linkStudentParentRef;

exports.linkStudentParent = function linkStudentParent(dcOrVars, vars) {
  return executeMutation(linkStudentParentRef(dcOrVars, vars));
};

const createAcademicYearRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateAcademicYear', inputVars);
}
createAcademicYearRef.operationName = 'CreateAcademicYear';
exports.createAcademicYearRef = createAcademicYearRef;

exports.createAcademicYear = function createAcademicYear(dcOrVars, vars) {
  return executeMutation(createAcademicYearRef(dcOrVars, vars));
};

const createClassRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateClass', inputVars);
}
createClassRef.operationName = 'CreateClass';
exports.createClassRef = createClassRef;

exports.createClass = function createClass(dcOrVars, vars) {
  return executeMutation(createClassRef(dcOrVars, vars));
};

const assignClassTeacherRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AssignClassTeacher', inputVars);
}
assignClassTeacherRef.operationName = 'AssignClassTeacher';
exports.assignClassTeacherRef = assignClassTeacherRef;

exports.assignClassTeacher = function assignClassTeacher(dcOrVars, vars) {
  return executeMutation(assignClassTeacherRef(dcOrVars, vars));
};

const deleteClassRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteClass', inputVars);
}
deleteClassRef.operationName = 'DeleteClass';
exports.deleteClassRef = deleteClassRef;

exports.deleteClass = function deleteClass(dcOrVars, vars) {
  return executeMutation(deleteClassRef(dcOrVars, vars));
};

const createSubjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateSubject', inputVars);
}
createSubjectRef.operationName = 'CreateSubject';
exports.createSubjectRef = createSubjectRef;

exports.createSubject = function createSubject(dcOrVars, vars) {
  return executeMutation(createSubjectRef(dcOrVars, vars));
};

const createClassSubjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateClassSubject', inputVars);
}
createClassSubjectRef.operationName = 'CreateClassSubject';
exports.createClassSubjectRef = createClassSubjectRef;

exports.createClassSubject = function createClassSubject(dcOrVars, vars) {
  return executeMutation(createClassSubjectRef(dcOrVars, vars));
};

const renameClassSubjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RenameClassSubject', inputVars);
}
renameClassSubjectRef.operationName = 'RenameClassSubject';
exports.renameClassSubjectRef = renameClassSubjectRef;

exports.renameClassSubject = function renameClassSubject(dcOrVars, vars) {
  return executeMutation(renameClassSubjectRef(dcOrVars, vars));
};

const assignClassSubjectTeacherRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AssignClassSubjectTeacher', inputVars);
}
assignClassSubjectTeacherRef.operationName = 'AssignClassSubjectTeacher';
exports.assignClassSubjectTeacherRef = assignClassSubjectTeacherRef;

exports.assignClassSubjectTeacher = function assignClassSubjectTeacher(dcOrVars, vars) {
  return executeMutation(assignClassSubjectTeacherRef(dcOrVars, vars));
};

const removeClassSubjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RemoveClassSubject', inputVars);
}
removeClassSubjectRef.operationName = 'RemoveClassSubject';
exports.removeClassSubjectRef = removeClassSubjectRef;

exports.removeClassSubject = function removeClassSubject(dcOrVars, vars) {
  return executeMutation(removeClassSubjectRef(dcOrVars, vars));
};

const updateClassSubjectStateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateClassSubjectState', inputVars);
}
updateClassSubjectStateRef.operationName = 'UpdateClassSubjectState';
exports.updateClassSubjectStateRef = updateClassSubjectStateRef;

exports.updateClassSubjectState = function updateClassSubjectState(dcOrVars, vars) {
  return executeMutation(updateClassSubjectStateRef(dcOrVars, vars));
};

const createLanguageOptionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateLanguageOption', inputVars);
}
createLanguageOptionRef.operationName = 'CreateLanguageOption';
exports.createLanguageOptionRef = createLanguageOptionRef;

exports.createLanguageOption = function createLanguageOption(dcOrVars, vars) {
  return executeMutation(createLanguageOptionRef(dcOrVars, vars));
};

const updateLanguageOptionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateLanguageOption', inputVars);
}
updateLanguageOptionRef.operationName = 'UpdateLanguageOption';
exports.updateLanguageOptionRef = updateLanguageOptionRef;

exports.updateLanguageOption = function updateLanguageOption(dcOrVars, vars) {
  return executeMutation(updateLanguageOptionRef(dcOrVars, vars));
};

const createGradeLanguageRuleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateGradeLanguageRule', inputVars);
}
createGradeLanguageRuleRef.operationName = 'CreateGradeLanguageRule';
exports.createGradeLanguageRuleRef = createGradeLanguageRuleRef;

exports.createGradeLanguageRule = function createGradeLanguageRule(dcOrVars, vars) {
  return executeMutation(createGradeLanguageRuleRef(dcOrVars, vars));
};

const updateGradeLanguageRuleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateGradeLanguageRule', inputVars);
}
updateGradeLanguageRuleRef.operationName = 'UpdateGradeLanguageRule';
exports.updateGradeLanguageRuleRef = updateGradeLanguageRuleRef;

exports.updateGradeLanguageRule = function updateGradeLanguageRule(dcOrVars, vars) {
  return executeMutation(updateGradeLanguageRuleRef(dcOrVars, vars));
};

const createGradeLanguageRuleOptionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateGradeLanguageRuleOption', inputVars);
}
createGradeLanguageRuleOptionRef.operationName = 'CreateGradeLanguageRuleOption';
exports.createGradeLanguageRuleOptionRef = createGradeLanguageRuleOptionRef;

exports.createGradeLanguageRuleOption = function createGradeLanguageRuleOption(dcOrVars, vars) {
  return executeMutation(createGradeLanguageRuleOptionRef(dcOrVars, vars));
};

const deleteGradeLanguageRuleOptionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteGradeLanguageRuleOption', inputVars);
}
deleteGradeLanguageRuleOptionRef.operationName = 'DeleteGradeLanguageRuleOption';
exports.deleteGradeLanguageRuleOptionRef = deleteGradeLanguageRuleOptionRef;

exports.deleteGradeLanguageRuleOption = function deleteGradeLanguageRuleOption(dcOrVars, vars) {
  return executeMutation(deleteGradeLanguageRuleOptionRef(dcOrVars, vars));
};

const createTeacherSubjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateTeacherSubject', inputVars);
}
createTeacherSubjectRef.operationName = 'CreateTeacherSubject';
exports.createTeacherSubjectRef = createTeacherSubjectRef;

exports.createTeacherSubject = function createTeacherSubject(dcOrVars, vars) {
  return executeMutation(createTeacherSubjectRef(dcOrVars, vars));
};

const assignTeacherSubjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AssignTeacherSubject', inputVars);
}
assignTeacherSubjectRef.operationName = 'AssignTeacherSubject';
exports.assignTeacherSubjectRef = assignTeacherSubjectRef;

exports.assignTeacherSubject = function assignTeacherSubject(dcOrVars, vars) {
  return executeMutation(assignTeacherSubjectRef(dcOrVars, vars));
};

const removeTeacherSubjectRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RemoveTeacherSubject', inputVars);
}
removeTeacherSubjectRef.operationName = 'RemoveTeacherSubject';
exports.removeTeacherSubjectRef = removeTeacherSubjectRef;

exports.removeTeacherSubject = function removeTeacherSubject(dcOrVars, vars) {
  return executeMutation(removeTeacherSubjectRef(dcOrVars, vars));
};

const assignTeacherClassRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AssignTeacherClass', inputVars);
}
assignTeacherClassRef.operationName = 'AssignTeacherClass';
exports.assignTeacherClassRef = assignTeacherClassRef;

exports.assignTeacherClass = function assignTeacherClass(dcOrVars, vars) {
  return executeMutation(assignTeacherClassRef(dcOrVars, vars));
};

const createFeeConfigRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFeeConfig', inputVars);
}
createFeeConfigRef.operationName = 'CreateFeeConfig';
exports.createFeeConfigRef = createFeeConfigRef;

exports.createFeeConfig = function createFeeConfig(dcOrVars, vars) {
  return executeMutation(createFeeConfigRef(dcOrVars, vars));
};

const createFeeStructureRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFeeStructure', inputVars);
}
createFeeStructureRef.operationName = 'CreateFeeStructure';
exports.createFeeStructureRef = createFeeStructureRef;

exports.createFeeStructure = function createFeeStructure(dcOrVars, vars) {
  return executeMutation(createFeeStructureRef(dcOrVars, vars));
};

const createFeeComponentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFeeComponent', inputVars);
}
createFeeComponentRef.operationName = 'CreateFeeComponent';
exports.createFeeComponentRef = createFeeComponentRef;

exports.createFeeComponent = function createFeeComponent(dcOrVars, vars) {
  return executeMutation(createFeeComponentRef(dcOrVars, vars));
};

const createFeeGradeMappingRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFeeGradeMapping', inputVars);
}
createFeeGradeMappingRef.operationName = 'CreateFeeGradeMapping';
exports.createFeeGradeMappingRef = createFeeGradeMappingRef;

exports.createFeeGradeMapping = function createFeeGradeMapping(dcOrVars, vars) {
  return executeMutation(createFeeGradeMappingRef(dcOrVars, vars));
};

const createFeeInstallmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFeeInstallment', inputVars);
}
createFeeInstallmentRef.operationName = 'CreateFeeInstallment';
exports.createFeeInstallmentRef = createFeeInstallmentRef;

exports.createFeeInstallment = function createFeeInstallment(dcOrVars, vars) {
  return executeMutation(createFeeInstallmentRef(dcOrVars, vars));
};

const createFeeDiscountRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFeeDiscount', inputVars);
}
createFeeDiscountRef.operationName = 'CreateFeeDiscount';
exports.createFeeDiscountRef = createFeeDiscountRef;

exports.createFeeDiscount = function createFeeDiscount(dcOrVars, vars) {
  return executeMutation(createFeeDiscountRef(dcOrVars, vars));
};

const createStudentFeeAssignmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateStudentFeeAssignment', inputVars);
}
createStudentFeeAssignmentRef.operationName = 'CreateStudentFeeAssignment';
exports.createStudentFeeAssignmentRef = createStudentFeeAssignmentRef;

exports.createStudentFeeAssignment = function createStudentFeeAssignment(dcOrVars, vars) {
  return executeMutation(createStudentFeeAssignmentRef(dcOrVars, vars));
};

const createBranchFeeSettingRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateBranchFeeSetting', inputVars);
}
createBranchFeeSettingRef.operationName = 'CreateBranchFeeSetting';
exports.createBranchFeeSettingRef = createBranchFeeSettingRef;

exports.createBranchFeeSetting = function createBranchFeeSetting(dcOrVars, vars) {
  return executeMutation(createBranchFeeSettingRef(dcOrVars, vars));
};

const updateBranchFeeSettingRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateBranchFeeSetting', inputVars);
}
updateBranchFeeSettingRef.operationName = 'UpdateBranchFeeSetting';
exports.updateBranchFeeSettingRef = updateBranchFeeSettingRef;

exports.updateBranchFeeSetting = function updateBranchFeeSetting(dcOrVars, vars) {
  return executeMutation(updateBranchFeeSettingRef(dcOrVars, vars));
};

const createNonAcademicFeeItemRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNonAcademicFeeItem', inputVars);
}
createNonAcademicFeeItemRef.operationName = 'CreateNonAcademicFeeItem';
exports.createNonAcademicFeeItemRef = createNonAcademicFeeItemRef;

exports.createNonAcademicFeeItem = function createNonAcademicFeeItem(dcOrVars, vars) {
  return executeMutation(createNonAcademicFeeItemRef(dcOrVars, vars));
};

const createNonAcademicFeeAssignmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNonAcademicFeeAssignment', inputVars);
}
createNonAcademicFeeAssignmentRef.operationName = 'CreateNonAcademicFeeAssignment';
exports.createNonAcademicFeeAssignmentRef = createNonAcademicFeeAssignmentRef;

exports.createNonAcademicFeeAssignment = function createNonAcademicFeeAssignment(dcOrVars, vars) {
  return executeMutation(createNonAcademicFeeAssignmentRef(dcOrVars, vars));
};

const updateNonAcademicFeeAssignmentStatusRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateNonAcademicFeeAssignmentStatus', inputVars);
}
updateNonAcademicFeeAssignmentStatusRef.operationName = 'UpdateNonAcademicFeeAssignmentStatus';
exports.updateNonAcademicFeeAssignmentStatusRef = updateNonAcademicFeeAssignmentStatusRef;

exports.updateNonAcademicFeeAssignmentStatus = function updateNonAcademicFeeAssignmentStatus(dcOrVars, vars) {
  return executeMutation(updateNonAcademicFeeAssignmentStatusRef(dcOrVars, vars));
};

const recordFeePaymentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RecordFeePayment', inputVars);
}
recordFeePaymentRef.operationName = 'RecordFeePayment';
exports.recordFeePaymentRef = recordFeePaymentRef;

exports.recordFeePayment = function recordFeePayment(dcOrVars, vars) {
  return executeMutation(recordFeePaymentRef(dcOrVars, vars));
};

const recordFeePaymentWithReceiptRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RecordFeePaymentWithReceipt', inputVars);
}
recordFeePaymentWithReceiptRef.operationName = 'RecordFeePaymentWithReceipt';
exports.recordFeePaymentWithReceiptRef = recordFeePaymentWithReceiptRef;

exports.recordFeePaymentWithReceipt = function recordFeePaymentWithReceipt(dcOrVars, vars) {
  return executeMutation(recordFeePaymentWithReceiptRef(dcOrVars, vars));
};

const markFeeReceiptDownloadedRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'MarkFeeReceiptDownloaded', inputVars);
}
markFeeReceiptDownloadedRef.operationName = 'MarkFeeReceiptDownloaded';
exports.markFeeReceiptDownloadedRef = markFeeReceiptDownloadedRef;

exports.markFeeReceiptDownloaded = function markFeeReceiptDownloaded(dcOrVars, vars) {
  return executeMutation(markFeeReceiptDownloadedRef(dcOrVars, vars));
};

const updatePaymentGatewayReconciliationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdatePaymentGatewayReconciliation', inputVars);
}
updatePaymentGatewayReconciliationRef.operationName = 'UpdatePaymentGatewayReconciliation';
exports.updatePaymentGatewayReconciliationRef = updatePaymentGatewayReconciliationRef;

exports.updatePaymentGatewayReconciliation = function updatePaymentGatewayReconciliation(dcOrVars, vars) {
  return executeMutation(updatePaymentGatewayReconciliationRef(dcOrVars, vars));
};

const createFeeReminderRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFeeReminder', inputVars);
}
createFeeReminderRef.operationName = 'CreateFeeReminder';
exports.createFeeReminderRef = createFeeReminderRef;

exports.createFeeReminder = function createFeeReminder(dcOrVars, vars) {
  return executeMutation(createFeeReminderRef(dcOrVars, vars));
};

const createEventRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateEvent', inputVars);
}
createEventRef.operationName = 'CreateEvent';
exports.createEventRef = createEventRef;

exports.createEvent = function createEvent(dcOrVars, vars) {
  return executeMutation(createEventRef(dcOrVars, vars));
};

const updateEventRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateEvent', inputVars);
}
updateEventRef.operationName = 'UpdateEvent';
exports.updateEventRef = updateEventRef;

exports.updateEvent = function updateEvent(dcOrVars, vars) {
  return executeMutation(updateEventRef(dcOrVars, vars));
};

const createStudentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateStudent', inputVars);
}
createStudentRef.operationName = 'CreateStudent';
exports.createStudentRef = createStudentRef;

exports.createStudent = function createStudent(dcOrVars, vars) {
  return executeMutation(createStudentRef(dcOrVars, vars));
};

const updateStudentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateStudent', inputVars);
}
updateStudentRef.operationName = 'UpdateStudent';
exports.updateStudentRef = updateStudentRef;

exports.updateStudent = function updateStudent(dcOrVars, vars) {
  return executeMutation(updateStudentRef(dcOrVars, vars));
};

const createStudentLanguageSelectionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateStudentLanguageSelection', inputVars);
}
createStudentLanguageSelectionRef.operationName = 'CreateStudentLanguageSelection';
exports.createStudentLanguageSelectionRef = createStudentLanguageSelectionRef;

exports.createStudentLanguageSelection = function createStudentLanguageSelection(dcOrVars, vars) {
  return executeMutation(createStudentLanguageSelectionRef(dcOrVars, vars));
};

const updateStudentLanguageSelectionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateStudentLanguageSelection', inputVars);
}
updateStudentLanguageSelectionRef.operationName = 'UpdateStudentLanguageSelection';
exports.updateStudentLanguageSelectionRef = updateStudentLanguageSelectionRef;

exports.updateStudentLanguageSelection = function updateStudentLanguageSelection(dcOrVars, vars) {
  return executeMutation(updateStudentLanguageSelectionRef(dcOrVars, vars));
};

const deleteStudentLanguageSelectionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteStudentLanguageSelection', inputVars);
}
deleteStudentLanguageSelectionRef.operationName = 'DeleteStudentLanguageSelection';
exports.deleteStudentLanguageSelectionRef = deleteStudentLanguageSelectionRef;

exports.deleteStudentLanguageSelection = function deleteStudentLanguageSelection(dcOrVars, vars) {
  return executeMutation(deleteStudentLanguageSelectionRef(dcOrVars, vars));
};

const promoteStudentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'PromoteStudent', inputVars);
}
promoteStudentRef.operationName = 'PromoteStudent';
exports.promoteStudentRef = promoteStudentRef;

exports.promoteStudent = function promoteStudent(dcOrVars, vars) {
  return executeMutation(promoteStudentRef(dcOrVars, vars));
};

const transferStudentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'TransferStudent', inputVars);
}
transferStudentRef.operationName = 'TransferStudent';
exports.transferStudentRef = transferStudentRef;

exports.transferStudent = function transferStudent(dcOrVars, vars) {
  return executeMutation(transferStudentRef(dcOrVars, vars));
};

const passoutStudentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'PassoutStudent', inputVars);
}
passoutStudentRef.operationName = 'PassoutStudent';
exports.passoutStudentRef = passoutStudentRef;

exports.passoutStudent = function passoutStudent(dcOrVars, vars) {
  return executeMutation(passoutStudentRef(dcOrVars, vars));
};

const addHolidayRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddHoliday', inputVars);
}
addHolidayRef.operationName = 'AddHoliday';
exports.addHolidayRef = addHolidayRef;

exports.addHoliday = function addHoliday(dcOrVars, vars) {
  return executeMutation(addHolidayRef(dcOrVars, vars));
};

const deleteTimetableEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteTimetableEntry', inputVars);
}
deleteTimetableEntryRef.operationName = 'DeleteTimetableEntry';
exports.deleteTimetableEntryRef = deleteTimetableEntryRef;

exports.deleteTimetableEntry = function deleteTimetableEntry(dcOrVars, vars) {
  return executeMutation(deleteTimetableEntryRef(dcOrVars, vars));
};

const createTimetableEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateTimetableEntry', inputVars);
}
createTimetableEntryRef.operationName = 'CreateTimetableEntry';
exports.createTimetableEntryRef = createTimetableEntryRef;

exports.createTimetableEntry = function createTimetableEntry(dcOrVars, vars) {
  return executeMutation(createTimetableEntryRef(dcOrVars, vars));
};

const updateTimetableEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateTimetableEntry', inputVars);
}
updateTimetableEntryRef.operationName = 'UpdateTimetableEntry';
exports.updateTimetableEntryRef = updateTimetableEntryRef;

exports.updateTimetableEntry = function updateTimetableEntry(dcOrVars, vars) {
  return executeMutation(updateTimetableEntryRef(dcOrVars, vars));
};

const createStaffRecordRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateStaffRecord', inputVars);
}
createStaffRecordRef.operationName = 'CreateStaffRecord';
exports.createStaffRecordRef = createStaffRecordRef;

exports.createStaffRecord = function createStaffRecord(dcOrVars, vars) {
  return executeMutation(createStaffRecordRef(dcOrVars, vars));
};

const updateUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateUser', inputVars);
}
updateUserRef.operationName = 'UpdateUser';
exports.updateUserRef = updateUserRef;

exports.updateUser = function updateUser(dcOrVars, vars) {
  return executeMutation(updateUserRef(dcOrVars, vars));
};

const updateUserPasswordSetupStateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateUserPasswordSetupState', inputVars);
}
updateUserPasswordSetupStateRef.operationName = 'UpdateUserPasswordSetupState';
exports.updateUserPasswordSetupStateRef = updateUserPasswordSetupStateRef;

exports.updateUserPasswordSetupState = function updateUserPasswordSetupState(dcOrVars, vars) {
  return executeMutation(updateUserPasswordSetupStateRef(dcOrVars, vars));
};

const updateStaffRecordRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateStaffRecord', inputVars);
}
updateStaffRecordRef.operationName = 'UpdateStaffRecord';
exports.updateStaffRecordRef = updateStaffRecordRef;

exports.updateStaffRecord = function updateStaffRecord(dcOrVars, vars) {
  return executeMutation(updateStaffRecordRef(dcOrVars, vars));
};

const deactivateUserRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeactivateUser', inputVars);
}
deactivateUserRef.operationName = 'DeactivateUser';
exports.deactivateUserRef = deactivateUserRef;

exports.deactivateUser = function deactivateUser(dcOrVars, vars) {
  return executeMutation(deactivateUserRef(dcOrVars, vars));
};

const recordAttendanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RecordAttendance', inputVars);
}
recordAttendanceRef.operationName = 'RecordAttendance';
exports.recordAttendanceRef = recordAttendanceRef;

exports.recordAttendance = function recordAttendance(dcOrVars, vars) {
  return executeMutation(recordAttendanceRef(dcOrVars, vars));
};

const updateAttendanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateAttendance', inputVars);
}
updateAttendanceRef.operationName = 'UpdateAttendance';
exports.updateAttendanceRef = updateAttendanceRef;

exports.updateAttendance = function updateAttendance(dcOrVars, vars) {
  return executeMutation(updateAttendanceRef(dcOrVars, vars));
};

const createAssignmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateAssignment', inputVars);
}
createAssignmentRef.operationName = 'CreateAssignment';
exports.createAssignmentRef = createAssignmentRef;

exports.createAssignment = function createAssignment(dcOrVars, vars) {
  return executeMutation(createAssignmentRef(dcOrVars, vars));
};

const updateAssignmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateAssignment', inputVars);
}
updateAssignmentRef.operationName = 'UpdateAssignment';
exports.updateAssignmentRef = updateAssignmentRef;

exports.updateAssignment = function updateAssignment(dcOrVars, vars) {
  return executeMutation(updateAssignmentRef(dcOrVars, vars));
};

const deleteAssignmentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteAssignment', inputVars);
}
deleteAssignmentRef.operationName = 'DeleteAssignment';
exports.deleteAssignmentRef = deleteAssignmentRef;

exports.deleteAssignment = function deleteAssignment(dcOrVars, vars) {
  return executeMutation(deleteAssignmentRef(dcOrVars, vars));
};

const createMaterialRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateMaterial', inputVars);
}
createMaterialRef.operationName = 'CreateMaterial';
exports.createMaterialRef = createMaterialRef;

exports.createMaterial = function createMaterial(dcOrVars, vars) {
  return executeMutation(createMaterialRef(dcOrVars, vars));
};

const updateMaterialRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateMaterial', inputVars);
}
updateMaterialRef.operationName = 'UpdateMaterial';
exports.updateMaterialRef = updateMaterialRef;

exports.updateMaterial = function updateMaterial(dcOrVars, vars) {
  return executeMutation(updateMaterialRef(dcOrVars, vars));
};

const deleteMaterialRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteMaterial', inputVars);
}
deleteMaterialRef.operationName = 'DeleteMaterial';
exports.deleteMaterialRef = deleteMaterialRef;

exports.deleteMaterial = function deleteMaterial(dcOrVars, vars) {
  return executeMutation(deleteMaterialRef(dcOrVars, vars));
};

const enterMarkRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'EnterMark', inputVars);
}
enterMarkRef.operationName = 'EnterMark';
exports.enterMarkRef = enterMarkRef;

exports.enterMark = function enterMark(dcOrVars, vars) {
  return executeMutation(enterMarkRef(dcOrVars, vars));
};

const updateMarkRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateMark', inputVars);
}
updateMarkRef.operationName = 'UpdateMark';
exports.updateMarkRef = updateMarkRef;

exports.updateMark = function updateMark(dcOrVars, vars) {
  return executeMutation(updateMarkRef(dcOrVars, vars));
};

const deleteMarkRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteMark', inputVars);
}
deleteMarkRef.operationName = 'DeleteMark';
exports.deleteMarkRef = deleteMarkRef;

exports.deleteMark = function deleteMark(dcOrVars, vars) {
  return executeMutation(deleteMarkRef(dcOrVars, vars));
};

const createExamScheduleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateExamSchedule', inputVars);
}
createExamScheduleRef.operationName = 'CreateExamSchedule';
exports.createExamScheduleRef = createExamScheduleRef;

exports.createExamSchedule = function createExamSchedule(dcOrVars, vars) {
  return executeMutation(createExamScheduleRef(dcOrVars, vars));
};

const updateExamScheduleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateExamSchedule', inputVars);
}
updateExamScheduleRef.operationName = 'UpdateExamSchedule';
exports.updateExamScheduleRef = updateExamScheduleRef;

exports.updateExamSchedule = function updateExamSchedule(dcOrVars, vars) {
  return executeMutation(updateExamScheduleRef(dcOrVars, vars));
};

const deleteExamScheduleRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteExamSchedule', inputVars);
}
deleteExamScheduleRef.operationName = 'DeleteExamSchedule';
exports.deleteExamScheduleRef = deleteExamScheduleRef;

exports.deleteExamSchedule = function deleteExamSchedule(dcOrVars, vars) {
  return executeMutation(deleteExamScheduleRef(dcOrVars, vars));
};

const createClassWindowEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateClassWindowEntry', inputVars);
}
createClassWindowEntryRef.operationName = 'CreateClassWindowEntry';
exports.createClassWindowEntryRef = createClassWindowEntryRef;

exports.createClassWindowEntry = function createClassWindowEntry(dcOrVars, vars) {
  return executeMutation(createClassWindowEntryRef(dcOrVars, vars));
};

const updateClassWindowEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateClassWindowEntry', inputVars);
}
updateClassWindowEntryRef.operationName = 'UpdateClassWindowEntry';
exports.updateClassWindowEntryRef = updateClassWindowEntryRef;

exports.updateClassWindowEntry = function updateClassWindowEntry(dcOrVars, vars) {
  return executeMutation(updateClassWindowEntryRef(dcOrVars, vars));
};

const createMemoRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateMemo', inputVars);
}
createMemoRef.operationName = 'CreateMemo';
exports.createMemoRef = createMemoRef;

exports.createMemo = function createMemo(dcOrVars, vars) {
  return executeMutation(createMemoRef(dcOrVars, vars));
};

const updateMemoRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateMemo', inputVars);
}
updateMemoRef.operationName = 'UpdateMemo';
exports.updateMemoRef = updateMemoRef;

exports.updateMemo = function updateMemo(dcOrVars, vars) {
  return executeMutation(updateMemoRef(dcOrVars, vars));
};

const deleteMemoRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteMemo', inputVars);
}
deleteMemoRef.operationName = 'DeleteMemo';
exports.deleteMemoRef = deleteMemoRef;

exports.deleteMemo = function deleteMemo(dcOrVars, vars) {
  return executeMutation(deleteMemoRef(dcOrVars, vars));
};

const createActivityRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateActivity', inputVars);
}
createActivityRef.operationName = 'CreateActivity';
exports.createActivityRef = createActivityRef;

exports.createActivity = function createActivity(dcOrVars, vars) {
  return executeMutation(createActivityRef(dcOrVars, vars));
};

const updateActivityRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateActivity', inputVars);
}
updateActivityRef.operationName = 'UpdateActivity';
exports.updateActivityRef = updateActivityRef;

exports.updateActivity = function updateActivity(dcOrVars, vars) {
  return executeMutation(updateActivityRef(dcOrVars, vars));
};

const deleteActivityRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteActivity', inputVars);
}
deleteActivityRef.operationName = 'DeleteActivity';
exports.deleteActivityRef = deleteActivityRef;

exports.deleteActivity = function deleteActivity(dcOrVars, vars) {
  return executeMutation(deleteActivityRef(dcOrVars, vars));
};

const createFeedRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateFeed', inputVars);
}
createFeedRef.operationName = 'CreateFeed';
exports.createFeedRef = createFeedRef;

exports.createFeed = function createFeed(dcOrVars, vars) {
  return executeMutation(createFeedRef(dcOrVars, vars));
};

const updateFeedRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateFeed', inputVars);
}
updateFeedRef.operationName = 'UpdateFeed';
exports.updateFeedRef = updateFeedRef;

exports.updateFeed = function updateFeed(dcOrVars, vars) {
  return executeMutation(updateFeedRef(dcOrVars, vars));
};

const deleteFeedRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteFeed', inputVars);
}
deleteFeedRef.operationName = 'DeleteFeed';
exports.deleteFeedRef = deleteFeedRef;

exports.deleteFeed = function deleteFeed(dcOrVars, vars) {
  return executeMutation(deleteFeedRef(dcOrVars, vars));
};

const registerDeviceTokenRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RegisterDeviceToken', inputVars);
}
registerDeviceTokenRef.operationName = 'RegisterDeviceToken';
exports.registerDeviceTokenRef = registerDeviceTokenRef;

exports.registerDeviceToken = function registerDeviceToken(dcOrVars, vars) {
  return executeMutation(registerDeviceTokenRef(dcOrVars, vars));
};

const updateDeviceTokenRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateDeviceToken', inputVars);
}
updateDeviceTokenRef.operationName = 'UpdateDeviceToken';
exports.updateDeviceTokenRef = updateDeviceTokenRef;

exports.updateDeviceToken = function updateDeviceToken(dcOrVars, vars) {
  return executeMutation(updateDeviceTokenRef(dcOrVars, vars));
};

const createNotificationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNotification', inputVars);
}
createNotificationRef.operationName = 'CreateNotification';
exports.createNotificationRef = createNotificationRef;

exports.createNotification = function createNotification(dcOrVars, vars) {
  return executeMutation(createNotificationRef(dcOrVars, vars));
};

const markNotificationReadRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'MarkNotificationRead', inputVars);
}
markNotificationReadRef.operationName = 'MarkNotificationRead';
exports.markNotificationReadRef = markNotificationReadRef;

exports.markNotificationRead = function markNotificationRead(dcOrVars, vars) {
  return executeMutation(markNotificationReadRef(dcOrVars, vars));
};

const createLeaveRequestRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateLeaveRequest', inputVars);
}
createLeaveRequestRef.operationName = 'CreateLeaveRequest';
exports.createLeaveRequestRef = createLeaveRequestRef;

exports.createLeaveRequest = function createLeaveRequest(dcOrVars, vars) {
  return executeMutation(createLeaveRequestRef(dcOrVars, vars));
};

const updateLeaveRequestStatusRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateLeaveRequestStatus', inputVars);
}
updateLeaveRequestStatusRef.operationName = 'UpdateLeaveRequestStatus';
exports.updateLeaveRequestStatusRef = updateLeaveRequestStatusRef;

exports.updateLeaveRequestStatus = function updateLeaveRequestStatus(dcOrVars, vars) {
  return executeMutation(updateLeaveRequestStatusRef(dcOrVars, vars));
};

const recordLeaveAttendanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RecordLeaveAttendance', inputVars);
}
recordLeaveAttendanceRef.operationName = 'RecordLeaveAttendance';
exports.recordLeaveAttendanceRef = recordLeaveAttendanceRef;

exports.recordLeaveAttendance = function recordLeaveAttendance(dcOrVars, vars) {
  return executeMutation(recordLeaveAttendanceRef(dcOrVars, vars));
};

const updateLeaveAttendanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateLeaveAttendance', inputVars);
}
updateLeaveAttendanceRef.operationName = 'UpdateLeaveAttendance';
exports.updateLeaveAttendanceRef = updateLeaveAttendanceRef;

exports.updateLeaveAttendance = function updateLeaveAttendance(dcOrVars, vars) {
  return executeMutation(updateLeaveAttendanceRef(dcOrVars, vars));
};

const setAttendanceModeRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'SetAttendanceMode', inputVars);
}
setAttendanceModeRef.operationName = 'SetAttendanceMode';
exports.setAttendanceModeRef = setAttendanceModeRef;

exports.setAttendanceMode = function setAttendanceMode(dcOrVars, vars) {
  return executeMutation(setAttendanceModeRef(dcOrVars, vars));
};

const recordPeriodAttendanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RecordPeriodAttendance', inputVars);
}
recordPeriodAttendanceRef.operationName = 'RecordPeriodAttendance';
exports.recordPeriodAttendanceRef = recordPeriodAttendanceRef;

exports.recordPeriodAttendance = function recordPeriodAttendance(dcOrVars, vars) {
  return executeMutation(recordPeriodAttendanceRef(dcOrVars, vars));
};

const updatePeriodAttendanceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdatePeriodAttendance', inputVars);
}
updatePeriodAttendanceRef.operationName = 'UpdatePeriodAttendance';
exports.updatePeriodAttendanceRef = updatePeriodAttendanceRef;

exports.updatePeriodAttendance = function updatePeriodAttendance(dcOrVars, vars) {
  return executeMutation(updatePeriodAttendanceRef(dcOrVars, vars));
};

const createAcademicFeeEntryRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateAcademicFeeEntry', inputVars);
}
createAcademicFeeEntryRef.operationName = 'CreateAcademicFeeEntry';
exports.createAcademicFeeEntryRef = createAcademicFeeEntryRef;

exports.createAcademicFeeEntry = function createAcademicFeeEntry(dcOrVars, vars) {
  return executeMutation(createAcademicFeeEntryRef(dcOrVars, vars));
};

const updateAcademicFeeEntryStatusRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateAcademicFeeEntryStatus', inputVars);
}
updateAcademicFeeEntryStatusRef.operationName = 'UpdateAcademicFeeEntryStatus';
exports.updateAcademicFeeEntryStatusRef = updateAcademicFeeEntryStatusRef;

exports.updateAcademicFeeEntryStatus = function updateAcademicFeeEntryStatus(dcOrVars, vars) {
  return executeMutation(updateAcademicFeeEntryStatusRef(dcOrVars, vars));
};

const createSchoolSyllabusConfigRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateSchoolSyllabusConfig', inputVars);
}
createSchoolSyllabusConfigRef.operationName = 'CreateSchoolSyllabusConfig';
exports.createSchoolSyllabusConfigRef = createSchoolSyllabusConfigRef;

exports.createSchoolSyllabusConfig = function createSchoolSyllabusConfig(dcOrVars, vars) {
  return executeMutation(createSchoolSyllabusConfigRef(dcOrVars, vars));
};

const updateSchoolSyllabusConfigRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateSchoolSyllabusConfig', inputVars);
}
updateSchoolSyllabusConfigRef.operationName = 'UpdateSchoolSyllabusConfig';
exports.updateSchoolSyllabusConfigRef = updateSchoolSyllabusConfigRef;

exports.updateSchoolSyllabusConfig = function updateSchoolSyllabusConfig(dcOrVars, vars) {
  return executeMutation(updateSchoolSyllabusConfigRef(dcOrVars, vars));
};

const getCurrentUserContextRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetCurrentUserContext');
}
getCurrentUserContextRef.operationName = 'GetCurrentUserContext';
exports.getCurrentUserContextRef = getCurrentUserContextRef;

exports.getCurrentUserContext = function getCurrentUserContext(dc) {
  return executeQuery(getCurrentUserContextRef(dc));
};

const getCurrentUserByVerifiedPhoneRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetCurrentUserByVerifiedPhone');
}
getCurrentUserByVerifiedPhoneRef.operationName = 'GetCurrentUserByVerifiedPhone';
exports.getCurrentUserByVerifiedPhoneRef = getCurrentUserByVerifiedPhoneRef;

exports.getCurrentUserByVerifiedPhone = function getCurrentUserByVerifiedPhone(dc) {
  return executeQuery(getCurrentUserByVerifiedPhoneRef(dc));
};

const getCurrentUserByVerifiedEmailRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetCurrentUserByVerifiedEmail');
}
getCurrentUserByVerifiedEmailRef.operationName = 'GetCurrentUserByVerifiedEmail';
exports.getCurrentUserByVerifiedEmailRef = getCurrentUserByVerifiedEmailRef;

exports.getCurrentUserByVerifiedEmail = function getCurrentUserByVerifiedEmail(dc) {
  return executeQuery(getCurrentUserByVerifiedEmailRef(dc));
};

const getStudentsByVerifiedParentPhoneRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStudentsByVerifiedParentPhone');
}
getStudentsByVerifiedParentPhoneRef.operationName = 'GetStudentsByVerifiedParentPhone';
exports.getStudentsByVerifiedParentPhoneRef = getStudentsByVerifiedParentPhoneRef;

exports.getStudentsByVerifiedParentPhone = function getStudentsByVerifiedParentPhone(dc) {
  return executeQuery(getStudentsByVerifiedParentPhoneRef(dc));
};

const getStudentsByVerifiedParentEmailRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStudentsByVerifiedParentEmail');
}
getStudentsByVerifiedParentEmailRef.operationName = 'GetStudentsByVerifiedParentEmail';
exports.getStudentsByVerifiedParentEmailRef = getStudentsByVerifiedParentEmailRef;

exports.getStudentsByVerifiedParentEmail = function getStudentsByVerifiedParentEmail(dc) {
  return executeQuery(getStudentsByVerifiedParentEmailRef(dc));
};

const getAcademicYearAttendanceStatusRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetAcademicYearAttendanceStatus', inputVars);
}
getAcademicYearAttendanceStatusRef.operationName = 'GetAcademicYearAttendanceStatus';
exports.getAcademicYearAttendanceStatusRef = getAcademicYearAttendanceStatusRef;

exports.getAcademicYearAttendanceStatus = function getAcademicYearAttendanceStatus(dcOrVars, vars) {
  return executeQuery(getAcademicYearAttendanceStatusRef(dcOrVars, vars));
};

const getPlatformAdminOrganizationsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetPlatformAdminOrganizations', inputVars);
}
getPlatformAdminOrganizationsRef.operationName = 'GetPlatformAdminOrganizations';
exports.getPlatformAdminOrganizationsRef = getPlatformAdminOrganizationsRef;

exports.getPlatformAdminOrganizations = function getPlatformAdminOrganizations(dcOrVars, vars) {
  return executeQuery(getPlatformAdminOrganizationsRef(dcOrVars, vars));
};

const getOrganizationBranchesRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetOrganizationBranches', inputVars);
}
getOrganizationBranchesRef.operationName = 'GetOrganizationBranches';
exports.getOrganizationBranchesRef = getOrganizationBranchesRef;

exports.getOrganizationBranches = function getOrganizationBranches(dcOrVars, vars) {
  return executeQuery(getOrganizationBranchesRef(dcOrVars, vars));
};

const getBranchStaffRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetBranchStaff', inputVars);
}
getBranchStaffRef.operationName = 'GetBranchStaff';
exports.getBranchStaffRef = getBranchStaffRef;

exports.getBranchStaff = function getBranchStaff(dcOrVars, vars) {
  return executeQuery(getBranchStaffRef(dcOrVars, vars));
};

const getBranchSubjectsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetBranchSubjects', inputVars);
}
getBranchSubjectsRef.operationName = 'GetBranchSubjects';
exports.getBranchSubjectsRef = getBranchSubjectsRef;

exports.getBranchSubjects = function getBranchSubjects(dcOrVars, vars) {
  return executeQuery(getBranchSubjectsRef(dcOrVars, vars));
};

const getBranchErpContentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetBranchErpContent', inputVars);
}
getBranchErpContentRef.operationName = 'GetBranchErpContent';
exports.getBranchErpContentRef = getBranchErpContentRef;

exports.getBranchErpContent = function getBranchErpContent(dcOrVars, vars) {
  return executeQuery(getBranchErpContentRef(dcOrVars, vars));
};

const getSyllabusBoardsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetSyllabusBoards');
}
getSyllabusBoardsRef.operationName = 'GetSyllabusBoards';
exports.getSyllabusBoardsRef = getSyllabusBoardsRef;

exports.getSyllabusBoards = function getSyllabusBoards(dc) {
  return executeQuery(getSyllabusBoardsRef(dc));
};

const getSyllabusSubjectsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetSyllabusSubjects', inputVars);
}
getSyllabusSubjectsRef.operationName = 'GetSyllabusSubjects';
exports.getSyllabusSubjectsRef = getSyllabusSubjectsRef;

exports.getSyllabusSubjects = function getSyllabusSubjects(dcOrVars, vars) {
  return executeQuery(getSyllabusSubjectsRef(dcOrVars, vars));
};

const getSyllabusConfigurationRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetSyllabusConfiguration', inputVars);
}
getSyllabusConfigurationRef.operationName = 'GetSyllabusConfiguration';
exports.getSyllabusConfigurationRef = getSyllabusConfigurationRef;

exports.getSyllabusConfiguration = function getSyllabusConfiguration(dcOrVars, vars) {
  return executeQuery(getSyllabusConfigurationRef(dcOrVars, vars));
};

const getSchoolSetupProgressRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetSchoolSetupProgress', inputVars);
}
getSchoolSetupProgressRef.operationName = 'GetSchoolSetupProgress';
exports.getSchoolSetupProgressRef = getSchoolSetupProgressRef;

exports.getSchoolSetupProgress = function getSchoolSetupProgress(dcOrVars, vars) {
  return executeQuery(getSchoolSetupProgressRef(dcOrVars, vars));
};

const getBranchStudentsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetBranchStudents', inputVars);
}
getBranchStudentsRef.operationName = 'GetBranchStudents';
exports.getBranchStudentsRef = getBranchStudentsRef;

exports.getBranchStudents = function getBranchStudents(dcOrVars, vars) {
  return executeQuery(getBranchStudentsRef(dcOrVars, vars));
};

const getStudentPromotionWorkspaceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStudentPromotionWorkspace', inputVars);
}
getStudentPromotionWorkspaceRef.operationName = 'GetStudentPromotionWorkspace';
exports.getStudentPromotionWorkspaceRef = getStudentPromotionWorkspaceRef;

exports.getStudentPromotionWorkspace = function getStudentPromotionWorkspace(dcOrVars, vars) {
  return executeQuery(getStudentPromotionWorkspaceRef(dcOrVars, vars));
};

const getStudentExitRecordsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetStudentExitRecords', inputVars);
}
getStudentExitRecordsRef.operationName = 'GetStudentExitRecords';
exports.getStudentExitRecordsRef = getStudentExitRecordsRef;

exports.getStudentExitRecords = function getStudentExitRecords(dcOrVars, vars) {
  return executeQuery(getStudentExitRecordsRef(dcOrVars, vars));
};

const getClassStudentsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetClassStudents', inputVars);
}
getClassStudentsRef.operationName = 'GetClassStudents';
exports.getClassStudentsRef = getClassStudentsRef;

exports.getClassStudents = function getClassStudents(dcOrVars, vars) {
  return executeQuery(getClassStudentsRef(dcOrVars, vars));
};

const getPrincipalSetupRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetPrincipalSetup', inputVars);
}
getPrincipalSetupRef.operationName = 'GetPrincipalSetup';
exports.getPrincipalSetupRef = getPrincipalSetupRef;

exports.getPrincipalSetup = function getPrincipalSetup(dcOrVars, vars) {
  return executeQuery(getPrincipalSetupRef(dcOrVars, vars));
};

const getFeeManagementWorkspaceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetFeeManagementWorkspace', inputVars);
}
getFeeManagementWorkspaceRef.operationName = 'GetFeeManagementWorkspace';
exports.getFeeManagementWorkspaceRef = getFeeManagementWorkspaceRef;

exports.getFeeManagementWorkspace = function getFeeManagementWorkspace(dcOrVars, vars) {
  return executeQuery(getFeeManagementWorkspaceRef(dcOrVars, vars));
};

const getBranchTimetableRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetBranchTimetable', inputVars);
}
getBranchTimetableRef.operationName = 'GetBranchTimetable';
exports.getBranchTimetableRef = getBranchTimetableRef;

exports.getBranchTimetable = function getBranchTimetable(dcOrVars, vars) {
  return executeQuery(getBranchTimetableRef(dcOrVars, vars));
};

const getClassDailyFeedRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetClassDailyFeed', inputVars);
}
getClassDailyFeedRef.operationName = 'GetClassDailyFeed';
exports.getClassDailyFeedRef = getClassDailyFeedRef;

exports.getClassDailyFeed = function getClassDailyFeed(dcOrVars, vars) {
  return executeQuery(getClassDailyFeedRef(dcOrVars, vars));
};

const getTeacherWorkspaceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetTeacherWorkspace', inputVars);
}
getTeacherWorkspaceRef.operationName = 'GetTeacherWorkspace';
exports.getTeacherWorkspaceRef = getTeacherWorkspaceRef;

exports.getTeacherWorkspace = function getTeacherWorkspace(dcOrVars, vars) {
  return executeQuery(getTeacherWorkspaceRef(dcOrVars, vars));
};

const getParentWorkspaceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetParentWorkspace', inputVars);
}
getParentWorkspaceRef.operationName = 'GetParentWorkspace';
exports.getParentWorkspaceRef = getParentWorkspaceRef;

exports.getParentWorkspace = function getParentWorkspace(dcOrVars, vars) {
  return executeQuery(getParentWorkspaceRef(dcOrVars, vars));
};

const getLeaveWorkspaceRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetLeaveWorkspace', inputVars);
}
getLeaveWorkspaceRef.operationName = 'GetLeaveWorkspace';
exports.getLeaveWorkspaceRef = getLeaveWorkspaceRef;

exports.getLeaveWorkspace = function getLeaveWorkspace(dcOrVars, vars) {
  return executeQuery(getLeaveWorkspaceRef(dcOrVars, vars));
};

const getClassAttendanceByDateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetClassAttendanceByDate', inputVars);
}
getClassAttendanceByDateRef.operationName = 'GetClassAttendanceByDate';
exports.getClassAttendanceByDateRef = getClassAttendanceByDateRef;

exports.getClassAttendanceByDate = function getClassAttendanceByDate(dcOrVars, vars) {
  return executeQuery(getClassAttendanceByDateRef(dcOrVars, vars));
};

const getClassExamSchedulesRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetClassExamSchedules', inputVars);
}
getClassExamSchedulesRef.operationName = 'GetClassExamSchedules';
exports.getClassExamSchedulesRef = getClassExamSchedulesRef;

exports.getClassExamSchedules = function getClassExamSchedules(dcOrVars, vars) {
  return executeQuery(getClassExamSchedulesRef(dcOrVars, vars));
};

const getBranchExamSchedulesRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetBranchExamSchedules', inputVars);
}
getBranchExamSchedulesRef.operationName = 'GetBranchExamSchedules';
exports.getBranchExamSchedulesRef = getBranchExamSchedulesRef;

exports.getBranchExamSchedules = function getBranchExamSchedules(dcOrVars, vars) {
  return executeQuery(getBranchExamSchedulesRef(dcOrVars, vars));
};

const getParentEventsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetParentEvents', inputVars);
}
getParentEventsRef.operationName = 'GetParentEvents';
exports.getParentEventsRef = getParentEventsRef;

exports.getParentEvents = function getParentEvents(dcOrVars, vars) {
  return executeQuery(getParentEventsRef(dcOrVars, vars));
};

const getBranchHolidaysRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetBranchHolidays', inputVars);
}
getBranchHolidaysRef.operationName = 'GetBranchHolidays';
exports.getBranchHolidaysRef = getBranchHolidaysRef;

exports.getBranchHolidays = function getBranchHolidays(dcOrVars, vars) {
  return executeQuery(getBranchHolidaysRef(dcOrVars, vars));
};

const getPeriodAttendanceByDateRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetPeriodAttendanceByDate', inputVars);
}
getPeriodAttendanceByDateRef.operationName = 'GetPeriodAttendanceByDate';
exports.getPeriodAttendanceByDateRef = getPeriodAttendanceByDateRef;

exports.getPeriodAttendanceByDate = function getPeriodAttendanceByDate(dcOrVars, vars) {
  return executeQuery(getPeriodAttendanceByDateRef(dcOrVars, vars));
};

const getAcademicFeeEntriesRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetAcademicFeeEntries', inputVars);
}
getAcademicFeeEntriesRef.operationName = 'GetAcademicFeeEntries';
exports.getAcademicFeeEntriesRef = getAcademicFeeEntriesRef;

exports.getAcademicFeeEntries = function getAcademicFeeEntries(dcOrVars, vars) {
  return executeQuery(getAcademicFeeEntriesRef(dcOrVars, vars));
};

const getAllBranchClassSubjectsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetAllBranchClassSubjects', inputVars);
}
getAllBranchClassSubjectsRef.operationName = 'GetAllBranchClassSubjects';
exports.getAllBranchClassSubjectsRef = getAllBranchClassSubjectsRef;

exports.getAllBranchClassSubjects = function getAllBranchClassSubjects(dcOrVars, vars) {
  return executeQuery(getAllBranchClassSubjectsRef(dcOrVars, vars));
};
