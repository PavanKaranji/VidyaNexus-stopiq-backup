import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { createGuardedSetupMutationHandler } = require('../functions/guarded_setup');

class HttpsError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

const state = {
  plans: new Map([
    ['plan-a', {
      id: 'plan-a',
      code: 'starter',
      name: 'Starter',
      description: null,
      billing_cycle: 'monthly',
      base_price_amount: 1000,
      currency: 'INR',
      is_active: true,
    }],
  ]),
  branches: new Map([
    ['branch-a', {id: 'branch-a', organization_id: 'org-a'}],
  ]),
  subscriptions: new Map([
    ['sub-a', {
      id: 'sub-a',
      organization_id: 'org-a',
      branch_id: 'branch-a',
      plan_id: 'plan-a',
      status: 'trialing',
      trial_starts_at: null,
      trial_ends_at: null,
      demo_starts_at: null,
      demo_ends_at: null,
      current_period_starts_at: null,
      current_period_ends_at: null,
      renewal_date: null,
      notes: null,
    }],
  ]),
  discounts: new Map(),
  priceHistory: [],
  audit: [],
  nextId: 1,
};

let activeCaller = {
  id: 'platform-user-a',
  role: 'platform_admin',
  branch_id: null,
  organization_id: null,
};

function nextId(prefix) {
  return `${prefix}-${state.nextId++}`;
}

function clone(row) {
  return row ? {...row} : row;
}

function createMockClient() {
  return {
    async query(sql, params = []) {
      const text = String(sql).replace(/\s+/g, ' ').toLowerCase();
      const first = params[0];

      if (text.includes('from branches') && text.includes('where id = $1::uuid')) {
        const row = state.branches.get(first);
        return {rows: row ? [clone(row)] : [], rowCount: row ? 1 : 0};
      }

      if (text.includes('from subscription_plans') && text.includes('where id = $1::uuid')) {
        const row = state.plans.get(first);
        return {rows: row ? [clone(row)] : [], rowCount: row ? 1 : 0};
      }

      if (text.includes('insert into subscription_plans')) {
        const id = nextId('plan');
        state.plans.set(id, {
          id,
          code: params[0],
          name: params[1],
          description: params[2],
          billing_cycle: params[3],
          base_price_amount: params[4],
          currency: params[5],
          is_active: params[6],
        });
        return {rows: [{id}], rowCount: 1};
      }

      if (text.includes('update subscription_plans') && text.includes('set code = $2')) {
        const plan = state.plans.get(first);
        Object.assign(plan, {
          code: params[1],
          name: params[2],
          description: params[3],
          billing_cycle: params[4],
          currency: params[5],
          is_active: params[6],
        });
        return {rows: [{id: first}], rowCount: 1};
      }

      if (text.includes('update subscription_plans') && text.includes('set base_price_amount = $2')) {
        state.plans.get(first).base_price_amount = params[1];
        return {rows: [{id: first}], rowCount: 1};
      }

      if (text.includes('insert into subscription_plan_price_history')) {
        const id = nextId('history');
        state.priceHistory.push({
          id,
          plan_id: params[0],
          old_price_amount: params[1],
          new_price_amount: params[2],
          currency: params[3],
          reason: params[4],
          changed_by: params[5],
        });
        return {rows: [{id}], rowCount: 1};
      }

      if (text.includes('update subscription_plans') && text.includes('set is_active = false')) {
        state.plans.get(first).is_active = false;
        return {rows: [{id: first}], rowCount: 1};
      }

      if (text.includes('from branch_subscriptions') && text.includes('where branch_id = $1::uuid')) {
        const row = [...state.subscriptions.values()].find((sub) => sub.branch_id === first);
        return {rows: row ? [clone(row)] : [], rowCount: row ? 1 : 0};
      }

      if (text.includes('from branch_subscriptions') && text.includes('where id = $1::uuid')) {
        const row = state.subscriptions.get(first);
        return {rows: row ? [clone(row)] : [], rowCount: row ? 1 : 0};
      }

      if (text.includes('insert into branch_subscriptions')) {
        const existing = [...state.subscriptions.values()].find((sub) => sub.branch_id === params[1]);
        const id = existing?.id ?? nextId('sub');
        const row = {
          id,
          organization_id: params[0],
          branch_id: params[1],
          plan_id: params[2],
          status: params[3],
          trial_starts_at: params[4],
          trial_ends_at: params[5],
          demo_starts_at: params[6],
          demo_ends_at: params[7],
          current_period_starts_at: params[8],
          current_period_ends_at: params[9],
          renewal_date: params[10],
          notes: params[11],
        };
        state.subscriptions.set(id, row);
        return {rows: [clone(row)], rowCount: 1};
      }

      if (text.includes('update branch_subscriptions') && text.includes('set status = $2')) {
        const row = state.subscriptions.get(first);
        row.status = params[1];
        row.renewal_date = params[2];
        row.notes = params[3];
        return {rows: [clone(row)], rowCount: 1};
      }

      if (text.includes('update branch_subscriptions') && text.includes('trial_starts_at = $2')) {
        const row = state.subscriptions.get(first);
        row.trial_starts_at = params[1];
        row.trial_ends_at = params[2];
        row.demo_starts_at = params[3];
        row.demo_ends_at = params[4];
        row.current_period_starts_at = params[5];
        row.current_period_ends_at = params[6];
        row.renewal_date = params[7];
        row.notes = params[8];
        return {rows: [clone(row)], rowCount: 1};
      }

      if (text.includes('insert into branch_subscription_audit_log')) {
        state.audit.push({
          branch_id: params[0],
          branch_subscription_id: params[1],
          actor_user_id: params[2],
          event_type: params[3],
          before_json: params[4] ? JSON.parse(params[4]) : null,
          after_json: params[5] ? JSON.parse(params[5]) : null,
          reason: params[6],
        });
        return {rows: [{id: nextId('audit')}], rowCount: 1};
      }

      if (text.includes('from branch_subscription_discounts') && text.includes('where branch_subscription_id = $1::uuid')) {
        const row = [...state.discounts.values()].find((discount) =>
          discount.branch_subscription_id === first && discount.is_active && !discount.revoked_at);
        return {rows: row ? [clone(row)] : [], rowCount: row ? 1 : 0};
      }

      if (text.includes('from branch_subscription_discounts') && text.includes('where id = $1::uuid')) {
        const row = state.discounts.get(first);
        return {rows: row ? [clone(row)] : [], rowCount: row ? 1 : 0};
      }

      if (text.includes('insert into branch_subscription_discounts')) {
        const id = nextId('discount');
        const row = {
          id,
          branch_subscription_id: params[0],
          discount_type: params[1],
          discount_value: params[2],
          reason: params[3],
          starts_at: params[4] ?? new Date().toISOString(),
          expires_at: params[5],
          is_active: true,
          created_by: params[6],
          created_at: new Date().toISOString(),
          revoked_by: null,
          revoked_at: null,
        };
        state.discounts.set(id, row);
        return {rows: [clone(row)], rowCount: 1};
      }

      if (text.includes('update branch_subscription_discounts') && text.includes('set is_active = false')) {
        const row = state.discounts.get(first);
        row.is_active = false;
        row.revoked_by = params[1];
        row.revoked_at = new Date().toISOString();
        return {rows: [clone(row)], rowCount: 1};
      }

      return {rows: [], rowCount: 0};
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

async function call(operation, input) {
  return handler({auth: {uid: activeCaller.id}, data: {operation, input}});
}

async function expectCode(operation, input, code) {
  await assert.rejects(
    () => call(operation, input),
    (error) => {
      assert.equal(error.code, code, operation);
      return true;
    },
  );
}

await expectCode('UpdateSubscriptionPlanPrice', {planId: 'plan-a', newPriceAmount: 1200}, 'invalid-argument');

const priceResult = await call('UpdateSubscriptionPlanPrice', {
  planId: 'plan-a',
  newPriceAmount: 1250,
  reason: 'Annual price correction',
});
assert.equal(priceResult.subscriptionPlan_update.id, 'plan-a');
assert.equal(state.priceHistory.length, 1);
assert.equal(state.priceHistory[0].old_price_amount, 1000);
assert.equal(state.priceHistory[0].new_price_amount, 1250);

await call('AssignBranchSubscription', {
  branchId: 'branch-a',
  planId: 'plan-a',
  subscriptionStatus: 'trialing',
  reason: 'Initial assignment',
});

await call('UpdateBranchSubscriptionStatus', {
  branchSubscriptionId: 'sub-a',
  subscriptionStatus: 'suspended',
  reason: 'Payment overdue',
});
const statusAudit = state.audit.find((entry) => entry.event_type === 'subscription_status_changed');
assert.equal(statusAudit.before_json.status, 'trialing');
assert.equal(statusAudit.after_json.status, 'suspended');

await call('UpdateBranchSubscriptionTrialDemo', {
  branchSubscriptionId: 'sub-a',
  trialStartsAt: '2026-08-01',
  trialEndsAt: '2026-08-31',
  reason: 'Trial window adjusted',
});
assert.ok(state.audit.find((entry) => entry.event_type === 'trial_demo_changed'));

const discount = await call('CreateBranchSubscriptionDiscount', {
  branchSubscriptionId: 'sub-a',
  discountType: 'percentage',
  discountValue: 10,
  reason: 'Launch offer',
});
assert.equal(state.audit.at(-1).event_type, 'discount_created');

await expectCode('CreateBranchSubscriptionDiscount', {
  branchSubscriptionId: 'sub-a',
  discountType: 'fixed_amount',
  discountValue: 100,
  reason: 'Second offer',
}, 'failed-precondition');

await call('RevokeBranchSubscriptionDiscount', {
  discountId: discount.branchSubscriptionDiscount_insert.id,
  reason: 'Offer expired',
});
assert.equal(state.discounts.get(discount.branchSubscriptionDiscount_insert.id).is_active, false);
assert.equal(state.audit.at(-1).event_type, 'discount_revoked');

await call('CreateBranchSubscriptionDiscount', {
  branchSubscriptionId: 'sub-a',
  discountType: 'fixed_amount',
  discountValue: 100,
  reason: 'Replacement offer',
});

await call('CreateSubscriptionPlan', {
  code: 'premium',
  name: 'Premium',
  billingCycle: 'annual',
  basePriceAmount: 50000,
});
await call('UpdateSubscriptionPlan', {
  planId: 'plan-a',
  code: 'starter',
  name: 'Starter Revised',
  billingCycle: 'monthly',
  currency: 'INR',
  isActive: true,
});
await call('DeactivateSubscriptionPlan', {planId: 'plan-a'});

activeCaller = {
  id: 'administrator-a',
  role: 'administrator',
  branch_id: 'branch-a',
  organization_id: 'org-a',
};

const platformOperations = [
  ['CreateSubscriptionPlan', {code: 'blocked', name: 'Blocked', billingCycle: 'monthly', basePriceAmount: 1}],
  ['UpdateSubscriptionPlan', {planId: 'plan-a', code: 'starter', name: 'Starter', billingCycle: 'monthly', currency: 'INR', isActive: true}],
  ['UpdateSubscriptionPlanPrice', {planId: 'plan-a', newPriceAmount: 1300, reason: 'Blocked'}],
  ['DeactivateSubscriptionPlan', {planId: 'plan-a'}],
  ['AssignBranchSubscription', {branchId: 'branch-a', planId: 'plan-a'}],
  ['UpdateBranchSubscriptionStatus', {branchSubscriptionId: 'sub-a', subscriptionStatus: 'active', reason: 'Blocked'}],
  ['UpdateBranchSubscriptionTrialDemo', {branchSubscriptionId: 'sub-a', trialStartsAt: '2026-09-01', reason: 'Blocked'}],
  ['CreateBranchSubscriptionDiscount', {branchSubscriptionId: 'sub-a', discountType: 'percentage', discountValue: 5, reason: 'Blocked'}],
  ['RevokeBranchSubscriptionDiscount', {discountId: discount.branchSubscriptionDiscount_insert.id, reason: 'Blocked'}],
];

for (const [operation, input] of platformOperations) {
  await expectCode(operation, input, 'permission-denied');
}

console.log('Platform subscription regression checks passed.');
