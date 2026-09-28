const {verifyAccessToken} = require('./auth');
const {withClient} = require('./db');
const {loadCallerContext, isPlatformRole} = require('./caller_context');
const {ApiError} = require('./errors');
const {pendingBranchUsers, resendBranchSetup} = require('./setup_invitations');

async function requirePlatformCaller(client, auth) {
  const caller = await loadCallerContext(client, auth);
  if (!caller) {
    throw new ApiError('permission-denied', 'The signed-in user is not provisioned in Vidya Nexus.');
  }
  if (!isPlatformRole(caller.role)) {
    throw new ApiError('permission-denied', 'Only platform administrators can access the platform console.');
  }
  return caller;
}

function platformRoutes(app) {
  app.get('/api/platform/branches/:branchId/pending-users', verifyAccessToken, async (req,res,next) => {
    try {res.json(await withClient(async client => pendingBranchUsers(client, await requirePlatformCaller(client,req.auth), req.params.branchId)));}
    catch(error) {next(error);}
  });
  app.post('/api/platform/branches/:branchId/users/:userId/resend-setup', verifyAccessToken, async (req,res,next) => {
    try {res.json(await withClient(async client => resendBranchSetup(client, await requirePlatformCaller(client,req.auth), req.params.branchId, req.params.userId, {ipAddress:req.ip})));}
    catch(error) {next(error);}
  });
  app.get('/api/platform/organizations', verifyAccessToken, async (req, res, next) => {
    try {
      const data = await withClient(async (client) => {
        await requirePlatformCaller(client, req.auth);
        const result = await client.query(`
          select
            o.id,
            o.name,
            o.is_active,
            o.created_at,
            o.updated_at,
            count(b.id)::integer as branch_count,
            count(b.id) filter (where b.is_active)::integer as active_branch_count,
            count(b.id) filter (where not b.is_active)::integer as inactive_branch_count,
            count(b.id) filter (where bs.status = 'trialing')::integer as trialing_branch_count,
            count(b.id) filter (where bs.status = 'demo')::integer as demo_branch_count,
            count(b.id) filter (where bs.status = 'active')::integer as subscribed_branch_count,
            count(b.id) filter (where bs.status = 'suspended')::integer as suspended_branch_count
          from organizations o
          left join branches b on b.organization_id = o.id
          left join branch_subscriptions bs on bs.branch_id = b.id
          group by o.id
          order by o.created_at desc, o.name asc
        `);
        return result.rows;
      });
      res.json({organizations: data});
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/platform/organizations/:organizationId/branches', verifyAccessToken, async (req, res, next) => {
    try {
      const data = await withClient(async (client) => {
        await requirePlatformCaller(client, req.auth);
        const org = await client.query('select id from organizations where id = $1::uuid limit 1', [
          req.params.organizationId,
        ]);
        if (!org.rowCount) throw new ApiError('not-found', 'Organization not found.');
        const result = await client.query(
          `
            select
              b.id,
              b.organization_id,
              o.name as organization_name,
              b.name,
              b.address,
              b.is_active,
              b.updated_at,
              bs.id as subscription_id,
              bs.plan_id,
              sp.code as plan_code,
              sp.name as plan_name,
              sp.billing_cycle,
              sp.base_price_amount,
              sp.currency,
              bs.status as subscription_status,
              bs.trial_starts_at,
              bs.trial_ends_at,
              bs.demo_starts_at,
              bs.demo_ends_at,
              bs.current_period_starts_at,
              bs.current_period_ends_at,
              bs.renewal_date,
              bs.notes as subscription_notes,
              d.id as discount_id,
              d.discount_type,
              d.discount_value,
              d.reason as discount_reason,
              d.starts_at as discount_starts_at,
              d.expires_at as discount_expires_at
            from branches b
            join organizations o on o.id = b.organization_id
            left join branch_subscriptions bs on bs.branch_id = b.id
            left join subscription_plans sp on sp.id = bs.plan_id
            left join lateral (
              select *
              from branch_subscription_discounts
              where branch_subscription_id = bs.id
                and is_active = true
                and revoked_at is null
              order by created_at desc
              limit 1
            ) d on true
            where b.organization_id = $1::uuid
            order by b.name asc
          `,
          [req.params.organizationId],
        );
        return result.rows;
      });
      res.json({branches: data});
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/platform/branches', verifyAccessToken, async (req, res, next) => {
    try {
      const data = await withClient(async (client) => {
        await requirePlatformCaller(client, req.auth);
        const result = await client.query(`
          select
            b.id,
            b.organization_id,
            o.name as organization_name,
            b.name,
            b.address,
            b.is_active,
            b.updated_at,
            bs.id as subscription_id,
            bs.plan_id,
            sp.code as plan_code,
            sp.name as plan_name,
            sp.billing_cycle,
            sp.base_price_amount,
            sp.currency,
            bs.status as subscription_status,
            bs.trial_starts_at,
            bs.trial_ends_at,
            bs.demo_starts_at,
            bs.demo_ends_at,
            bs.current_period_starts_at,
            bs.current_period_ends_at,
            bs.renewal_date,
            bs.notes as subscription_notes,
            d.id as discount_id,
            d.discount_type,
            d.discount_value,
            d.reason as discount_reason,
            d.starts_at as discount_starts_at,
            d.expires_at as discount_expires_at
          from branches b
          join organizations o on o.id = b.organization_id
          left join branch_subscriptions bs on bs.branch_id = b.id
          left join subscription_plans sp on sp.id = bs.plan_id
          left join lateral (
            select *
            from branch_subscription_discounts
            where branch_subscription_id = bs.id
              and is_active = true
              and revoked_at is null
            order by created_at desc
            limit 1
          ) d on true
          order by o.name asc, b.name asc
        `);
        return result.rows;
      });
      res.json({branches: data});
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/platform/subscription-plans', verifyAccessToken, async (req, res, next) => {
    try {
      const data = await withClient(async (client) => {
        await requirePlatformCaller(client, req.auth);
        const result = await client.query(`
          select
            sp.id,
            sp.code,
            sp.name,
            sp.description,
            sp.billing_cycle,
            sp.base_price_amount,
            sp.currency,
            sp.is_active,
            sp.created_at,
            sp.updated_at,
            count(bs.id)::integer as assigned_branch_count
          from subscription_plans sp
          left join branch_subscriptions bs on bs.plan_id = sp.id
          group by sp.id
          order by sp.is_active desc, sp.name asc
        `);
        return result.rows;
      });
      res.json({plans: data});
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/platform/subscription-plans/:planId/price-history', verifyAccessToken, async (req, res, next) => {
    try {
      const data = await withClient(async (client) => {
        await requirePlatformCaller(client, req.auth);
        const result = await client.query(
          `
            select h.id, h.plan_id, h.old_price_amount, h.new_price_amount, h.currency,
                   h.reason, h.changed_by, u.name as changed_by_name, h.changed_at
            from subscription_plan_price_history h
            left join users u on u.id = h.changed_by
            where h.plan_id = $1::uuid
            order by h.changed_at desc
          `,
          [req.params.planId],
        );
        return result.rows;
      });
      res.json({priceHistory: data});
    } catch (error) {
      next(error);
    }
  });

  app.get('/api/platform/branches/:branchId/subscription-audit', verifyAccessToken, async (req, res, next) => {
    try {
      const data = await withClient(async (client) => {
        await requirePlatformCaller(client, req.auth);
        const result = await client.query(
          `
            select a.id, a.branch_id, a.branch_subscription_id, a.actor_user_id,
                   u.name as actor_name, a.event_type, a.before_json, a.after_json,
                   a.reason, a.created_at
            from branch_subscription_audit_log a
            left join users u on u.id = a.actor_user_id
            where a.branch_id = $1::uuid
            order by a.created_at desc
            limit 50
          `,
          [req.params.branchId],
        );
        return result.rows;
      });
      res.json({audit: data});
    } catch (error) {
      next(error);
    }
  });
}

module.exports = {
  platformRoutes,
};
