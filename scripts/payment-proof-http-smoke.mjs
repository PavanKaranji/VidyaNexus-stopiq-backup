import fs from 'node:fs/promises';

const baseUrl = process.env.API_BASE_URL ?? 'http://127.0.0.1:4000';

const parentEmail = process.env.PAYMENT_PROOF_PARENT_EMAIL;
const staffAEmail = process.env.PAYMENT_PROOF_STAFF_A_EMAIL;
const staffBEmail = process.env.PAYMENT_PROOF_STAFF_B_EMAIL;
const password = process.env.PAYMENT_PROOF_SMOKE_PASSWORD || 'SmokeProofPass123';
const branchA = process.env.PAYMENT_PROOF_BRANCH_A;

if (!parentEmail || !staffAEmail || !staffBEmail || !branchA) {
  throw new Error('Set PAYMENT_PROOF_PARENT_EMAIL, PAYMENT_PROOF_STAFF_A_EMAIL, PAYMENT_PROOF_STAFF_B_EMAIL, and PAYMENT_PROOF_BRANCH_A.');
}

async function request(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, options);
  const contentType = response.headers.get('content-type') ?? '';
  const body = contentType.includes('application/json')
    ? await response.json()
    : await response.text();
  return {status: response.status, body};
}

async function login(email) {
  const result = await request('/auth/login', {
    method: 'POST',
    headers: {'content-type': 'application/json', 'x-vidya-client': 'web'},
    body: JSON.stringify({email, password}),
  });
  if (result.status !== 200) throw new Error(`Login failed for ${email}: ${JSON.stringify(result.body)}`);
  return result.body.accessToken;
}

async function api(token, path, options = {}) {
  const headers = new Headers(options.headers ?? {});
  headers.set('authorization', `Bearer ${token}`);
  headers.set('x-vidya-client', 'web');
  return request(path, {...options, headers});
}

async function submitProof(token, due, {utr, filePath}) {
  const bytes = await fs.readFile(filePath);
  const body = new FormData();
  body.set('studentId', due.studentId);
  body.set('academicYearId', due.academicYearId);
  body.set('feeCategory', due.feeCategory);
  body.set('amountClaimed', '1');
  body.set('upiTransactionId', utr);
  if (due.academicFeeEntryId) body.set('academicFeeEntryId', due.academicFeeEntryId);
  if (due.nonAcademicFeeAssignmentId) body.set('nonAcademicFeeAssignmentId', due.nonAcademicFeeAssignmentId);
  body.set('screenshot', new File([bytes], filePath.split('/').at(-1), {type: 'image/png'}));
  return api(token, '/fees/payment-submissions', {method: 'POST', body});
}

function firstDue(workspace) {
  const entry = workspace.academicFeeEntries.find((item) => Number(item.ledgerBalance ?? item.amount) > 0);
  if (!entry) throw new Error('No pending academic fee entry found for parent smoke.');
  return {
    studentId: entry.studentId,
    academicYearId: entry.academicYearId,
    feeCategory: 'ACADEMIC',
    academicFeeEntryId: entry.id,
    nonAcademicFeeAssignmentId: null,
  };
}

const parentToken = await login(parentEmail);
const staffAToken = await login(staffAEmail);
const staffBToken = await login(staffBEmail);
console.log('login_status=parent:200 staffA:200 staffB:200');

const workspace = await api(parentToken, '/api/parent/fees/workspace');
console.log(`parent_workspace_status=${workspace.status}`);
if (workspace.status !== 200) throw new Error(JSON.stringify(workspace.body));
const due = firstDue(workspace.body);
console.log(`selected_due_student=${due.studentId}`);
console.log(`selected_due_academic_entry=${due.academicFeeEntryId}`);

const run = Date.now();
const firstUtr = `UTR${run}`;
const confirmedSubmit = await submitProof(parentToken, due, {
  utr: firstUtr,
  filePath: '/tmp/vidya-payment-proof-a.png',
});
console.log(`parent_submit_status=${confirmedSubmit.status}`);
if (confirmedSubmit.status !== 201) throw new Error(JSON.stringify(confirmedSubmit.body));
const confirmedSubmissionId = confirmedSubmit.body.feePaymentSubmission.id;
console.log(`parent_submit_id=${confirmedSubmissionId}`);

const staffQueue = await api(staffAToken, `/fees/payment-submissions?branchId=${branchA}&statuses=pending,rejected`);
console.log(`staff_queue_status=${staffQueue.status}`);
console.log(`staff_queue_contains_submission=${staffQueue.body.feePaymentSubmissions?.some((row) => row.id === confirmedSubmissionId)}`);

const screenshot = await api(staffAToken, `/fees/payment-submissions/${confirmedSubmissionId}/screenshot`);
console.log(`staff_screenshot_status=${screenshot.status}`);

const confirm = await api(staffAToken, `/fees/payment-submissions/${confirmedSubmissionId}/confirm`, {method: 'POST'});
console.log(`staff_confirm_status=${confirm.status}`);
console.log(`staff_confirm_result=${confirm.body.status}`);
console.log(`staff_confirm_ledger_id=${confirm.body.feeLedgerEntry?.id ?? ''}`);

const duplicate = await submitProof(parentToken, due, {
  utr: firstUtr,
  filePath: '/tmp/vidya-payment-proof-b.png',
});
console.log(`duplicate_utr_submit_status=${duplicate.status}`);
console.log(`duplicate_utr_message=${duplicate.body.error?.message ?? ''}`);

const rejectedUtr = `UTR${run}R`;
const rejectedSubmit = await submitProof(parentToken, due, {
  utr: rejectedUtr,
  filePath: '/tmp/vidya-payment-proof-b.png',
});
console.log(`reject_candidate_submit_status=${rejectedSubmit.status}`);
if (rejectedSubmit.status !== 201) throw new Error(JSON.stringify(rejectedSubmit.body));
const rejectedSubmissionId = rejectedSubmit.body.feePaymentSubmission.id;

const reject = await api(staffAToken, `/fees/payment-submissions/${rejectedSubmissionId}/reject`, {
  method: 'POST',
  headers: {'content-type': 'application/json'},
  body: JSON.stringify({rejectionReason: 'Screenshot amount is unclear'}),
});
console.log(`staff_reject_status=${reject.status}`);
console.log(`staff_reject_result=${reject.body.status}`);

const parentRejectedList = await api(parentToken, '/fees/payment-submissions?statuses=pending,rejected,confirmed');
const rejectedRow = parentRejectedList.body.feePaymentSubmissions?.find((row) => row.id === rejectedSubmissionId);
console.log(`parent_rejected_visible=${Boolean(rejectedRow)}`);
console.log(`parent_rejected_reason=${rejectedRow?.rejectionReason ?? ''}`);

const crossBranch = await api(staffBToken, `/fees/payment-submissions?branchId=${branchA}&statuses=pending,rejected`);
console.log(`cross_branch_staff_list_status=${crossBranch.status}`);
console.log(`cross_branch_staff_message=${crossBranch.body.error?.message ?? ''}`);
