const {ApiError} = require('./errors');
const {isPlatformRole} = require('./caller_context');
const {PgAuthStore} = require('./auth_store');
const {AuthService} = require('./auth_service');
const {passwordEmailSender} = require('./password_email');

function requirePlatform(caller) {
  if (!caller || !isPlatformRole(caller.role)) throw new ApiError('permission-denied', 'Only platform administrators can manage branch invitations.');
}

async function pendingBranchUsers(client, caller, branchId) {
  requirePlatform(caller);
  const {rows} = await client.query(`select id,name,email,role from users where branch_id=$1::uuid
    and is_active=true and password_hash is null and password_set_at is null
    and role in ('principal','administrator','accountant') order by name,id`, [branchId]);
  return {users: rows};
}

async function resendBranchSetup(client, caller, branchId, userId, meta, options = {}) {
  requirePlatform(caller);
  const {rows: [target]} = await client.query(`select id,email from users where id=$1::uuid and branch_id=$2::uuid
    and is_active=true and password_hash is null and password_set_at is null
    and role in ('principal','administrator','accountant')`, [userId, branchId]);
  if (!target) throw new ApiError('permission-denied', 'Only pending users of this branch can receive setup invitations. Active accounts must use Forgot password.');
  const sendPasswordEmail = options.sendPasswordEmail ?? passwordEmailSender();
  if (!sendPasswordEmail) throw new ApiError('failed-precondition', 'Password email delivery is not configured.');
  const service = new AuthService(new PgAuthStore(client), undefined, {sendPasswordEmail});
  await service.requestPasswordReset({email: target.email, purpose:'setup'}, meta, {actorId:caller.id, userId:target.id, branchId});
  // Invitation tokens are never returned from the platform API, even in development.
  return {ok:true};
}

module.exports = {pendingBranchUsers, resendBranchSetup};
