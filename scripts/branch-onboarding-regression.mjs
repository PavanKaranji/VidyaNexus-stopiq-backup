import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require = createRequire(import.meta.url);
const {createGuardedSetupMutationHandler} = require('../functions/guarded_setup');
const {isPlatformRole, normalizeRole} = require('../server/neon-api/src/caller_context');
class ApiError extends Error { constructor(code, message) { super(message); this.code = code; } }

function harness(role = 'platform_admin', failEmail = null) {
  let branches = [], users = [], pending = null;
  const client = {async query(sql, params = []) {
    if (sql === 'begin') { pending = {branches: [...branches], users: [...users]}; return {rows: []}; }
    if (sql === 'commit') { pending = null; return {rows: []}; }
    if (sql === 'rollback') { branches = pending.branches; users = pending.users; pending = null; return {rows: []}; }
    if (sql.includes('from organizations')) return {rows: [{id: 'org-a'}]};
    if (sql.includes('from branches')) return {rows: params[0] === 'missing' ? [] : [{id: params[0], organization_id: 'org-a'}]};
    if (sql.includes('from users')) return {rows: [{id: params[0], organization_id:'org-a', branch_id:'existing-branch', role:'principal', is_active:true}]};
    if (sql.includes('insert into branches')) { branches.push({id: 'new-branch', organizationId: params[0]}); return {rows: [{id: 'new-branch'}]}; }
    if (sql.includes('insert into users')) {
      assert.equal(params[0], null);
      assert.match(sql, /requires_password_setup, password_reset_required, is_active/);
      if (params[4] === failEmail) throw Object.assign(new Error('duplicate email'), {code: '23505'});
      const row = {id: `user-${users.length}`, organizationId: params[1], branchId: params[2], email: params[4], role: params[6]};
      users.push(row); return {rows: [{id: row.id}]};
    }
    throw Error(`Unexpected SQL: ${sql}`);
  }};
  const handler = createGuardedSetupMutationHandler({HttpsError: ApiError, withClient: fn => fn(client), loadCallerContext: async () => ({id: 'caller', role, branch_id: 'existing-branch'}), isPlatformRole, normalizeRole});
  return {call: (input, operation = 'CreateBranch') => handler({auth: {uid: 'caller'}, data: {operation, input: {organizationId: 'org-a', name: 'New branch', ...input}}}), state: () => ({branches, users})};
}
const principal = {role: 'principal', name: 'Principal', email: 'principal@example.test'};

test('branch creation permits skipping initial users', async () => {
  const h = harness(); await h.call({}); assert.equal(h.state().branches.length, 1); assert.equal(h.state().users.length, 0);
});
test('platform roles can bootstrap only the new branch with all three initial roles', async () => {
  for (const role of ['platform_admin', 'super_admin']) {
    const h = harness(role);
    const result = await h.call({initialUsers: ['principal','administrator','accountant'].map(role => ({role, name: role, email: `${role}@example.test`, branchId: 'injected-branch', organizationId: 'injected-org'}))});
    assert.equal(result.initialUsers.length, 3);
    assert.ok(h.state().users.every(u => u.branchId === 'new-branch' && u.organizationId === 'org-a'));
  }
});
test('non-platform users cannot bootstrap a branch', async () => {
  for (const role of ['principal', 'administrator', 'accountant', 'teacher', 'parent', 'admin']) {
    const h = harness(role); await assert.rejects(h.call({initialUsers: [principal]}), {code: 'permission-denied'}); assert.equal(h.state().branches.length, 0);
  }
});
test('initial user roles and duplicate emails are validated before writes', async () => {
  for (const initialUsers of [[{...principal, role: 'platform_admin'}], [principal, principal], [principal, {...principal, role: 'accountant'}]]) {
    const h = harness(); await assert.rejects(h.call({initialUsers}), {code: 'invalid-argument'}); assert.equal(h.state().branches.length, 0);
  }
});
test('a duplicate existing email rolls back the branch and every preceding initial user', async () => {
  const h = harness('platform_admin', 'taken@example.test');
  await assert.rejects(h.call({initialUsers: [principal, {role: 'accountant', name: 'Taken', email: 'taken@example.test'}]}), {code: 'already-exists'});
  assert.deepEqual(h.state(), {branches: [], users: []});
});
test('platform bootstrap does not open the general CreateUser guard', async () => {
  const h = harness(); await assert.rejects(h.call({...principal, branchId: 'existing-branch'}, 'CreateUser'), {code: 'permission-denied'});
});

test('both platform roles can add each permitted role to an existing branch; tenant and auth fields cannot be injected', async () => {
  for (const role of ['platform_admin', 'super_admin']) {
    const h = harness(role);
    for (const userRole of ['principal', 'administrator', 'accountant', 'principal']) {
      const result = await h.call({...principal, email:`user-${h.state().users.length}@example.test`, role: userRole, branchId: 'existing-branch', organizationId: 'injected-org', firebaseUid:'injected', password:'injected'}, 'AddBranchUser');
      assert.equal(result.user.branchId, 'existing-branch');
      assert.equal(result.user.organizationId, 'org-a');
      assert.equal(result.user.role, userRole);
    }
    assert.equal(h.state().branches.length, 0);
    assert.equal(h.state().users.length, 4);
    assert.ok(h.state().users.every(u => u.organizationId === 'org-a'));
  }
});
test('existing-branch onboarding rejects non-platform callers and forbidden target roles', async () => {
  for (const role of ['principal','administrator','accountant','teacher','parent','admin']) {
    const h = harness(role);
    await assert.rejects(h.call({...principal, branchId:'other-branch'}, 'AddBranchUser'), {code:'permission-denied'});
    assert.equal(h.state().users.length, 0);
  }
  for (const role of ['platform_admin','super_admin','admin','teacher','parent']) {
    const h = harness();
    await assert.rejects(h.call({...principal, role, branchId:'existing-branch'}, 'AddBranchUser'), {code:'invalid-argument'});
    assert.equal(h.state().users.length, 0);
  }
});
test('existing-branch duplicate email and missing branch roll back; invalid input never writes', async () => {
  const h = harness('platform_admin', principal.email);
  await assert.rejects(h.call({...principal, branchId:'existing-branch'}, 'AddBranchUser'), {code:'already-exists'});
  await assert.rejects(h.call({...principal, branchId:'missing'}, 'AddBranchUser'), {code:'not-found'});
  for (const input of [{...principal,email:'invalid'}, {...principal,name:' '}]) {
    await assert.rejects(h.call({...input,branchId:'existing-branch'},'AddBranchUser'),{code:'invalid-argument'});
  }
  assert.deepEqual(h.state(),{branches:[],users:[]});
});
test('independent onboarding does not allow general staff/user creation by either platform role', async () => {
  for (const role of ['platform_admin','super_admin']) for (const operation of ['CreateUser','CreateStaffRecord']) {
    await assert.rejects(harness(role).call({...principal,branchId:'existing-branch',userId:'existing-user'},operation),{code:'permission-denied'});
  }
});
