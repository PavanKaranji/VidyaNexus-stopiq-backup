CREATE TABLE IF NOT EXISTS public.subscription_plans (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  code varchar(48) NOT NULL,
  name text NOT NULL,
  description text,
  billing_cycle varchar(16) NOT NULL,
  base_price_amount numeric(12,2) NOT NULL,
  currency varchar(3) NOT NULL DEFAULT 'INR',
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT subscription_plans_pkey PRIMARY KEY (id),
  CONSTRAINT subscription_plans_code_key UNIQUE (code),
  CONSTRAINT subscription_plans_billing_cycle_check CHECK (billing_cycle IN ('monthly', 'quarterly', 'annual')),
  CONSTRAINT subscription_plans_price_check CHECK (base_price_amount >= 0),
  CONSTRAINT subscription_plans_currency_check CHECK (currency ~ '^[A-Z]{3}$')
);

CREATE TABLE IF NOT EXISTS public.subscription_plan_price_history (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  plan_id uuid NOT NULL REFERENCES public.subscription_plans(id),
  old_price_amount numeric(12,2) NOT NULL,
  new_price_amount numeric(12,2) NOT NULL,
  currency varchar(3) NOT NULL DEFAULT 'INR',
  reason text NOT NULL,
  changed_by uuid NOT NULL REFERENCES public.users(id),
  changed_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT subscription_plan_price_history_pkey PRIMARY KEY (id),
  CONSTRAINT subscription_plan_price_history_reason_check CHECK (length(trim(reason)) > 0)
);

CREATE TABLE IF NOT EXISTS public.branch_subscriptions (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  organization_id uuid NOT NULL REFERENCES public.organizations(id),
  branch_id uuid NOT NULL REFERENCES public.branches(id),
  plan_id uuid NOT NULL REFERENCES public.subscription_plans(id),
  status varchar(24) NOT NULL DEFAULT 'trialing',
  trial_starts_at timestamptz,
  trial_ends_at timestamptz,
  demo_starts_at timestamptz,
  demo_ends_at timestamptz,
  current_period_starts_at timestamptz,
  current_period_ends_at timestamptz,
  renewal_date date,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT branch_subscriptions_pkey PRIMARY KEY (id),
  CONSTRAINT branch_subscriptions_branch_id_key UNIQUE (branch_id),
  CONSTRAINT branch_subscriptions_status_check CHECK (status IN ('trialing', 'demo', 'active', 'past_due', 'suspended', 'canceled')),
  CONSTRAINT branch_subscriptions_trial_range_check CHECK (trial_starts_at IS NULL OR trial_ends_at IS NULL OR trial_ends_at >= trial_starts_at),
  CONSTRAINT branch_subscriptions_demo_range_check CHECK (demo_starts_at IS NULL OR demo_ends_at IS NULL OR demo_ends_at >= demo_starts_at),
  CONSTRAINT branch_subscriptions_period_range_check CHECK (current_period_starts_at IS NULL OR current_period_ends_at IS NULL OR current_period_ends_at >= current_period_starts_at)
);

CREATE TABLE IF NOT EXISTS public.branch_subscription_discounts (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  branch_subscription_id uuid NOT NULL REFERENCES public.branch_subscriptions(id),
  discount_type varchar(16) NOT NULL,
  discount_value numeric(12,2) NOT NULL,
  reason text NOT NULL,
  starts_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz,
  is_active boolean NOT NULL DEFAULT true,
  created_by uuid NOT NULL REFERENCES public.users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  revoked_by uuid REFERENCES public.users(id),
  revoked_at timestamptz,
  CONSTRAINT branch_subscription_discounts_pkey PRIMARY KEY (id),
  CONSTRAINT branch_subscription_discounts_type_check CHECK (discount_type IN ('percentage', 'fixed_amount')),
  CONSTRAINT branch_subscription_discounts_value_check CHECK (discount_value > 0),
  CONSTRAINT branch_subscription_discounts_percentage_check CHECK (discount_type <> 'percentage' OR discount_value <= 100),
  CONSTRAINT branch_subscription_discounts_reason_check CHECK (length(trim(reason)) > 0),
  CONSTRAINT branch_subscription_discounts_expiry_check CHECK (expires_at IS NULL OR expires_at > starts_at),
  CONSTRAINT branch_subscription_discounts_revocation_check CHECK ((is_active = true AND revoked_at IS NULL AND revoked_by IS NULL) OR (is_active = false))
);

CREATE TABLE IF NOT EXISTS public.branch_subscription_audit_log (
  id uuid DEFAULT gen_random_uuid() NOT NULL,
  branch_id uuid NOT NULL REFERENCES public.branches(id),
  branch_subscription_id uuid REFERENCES public.branch_subscriptions(id),
  actor_user_id uuid NOT NULL REFERENCES public.users(id),
  event_type varchar(48) NOT NULL,
  before_json jsonb,
  after_json jsonb,
  reason text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT branch_subscription_audit_log_pkey PRIMARY KEY (id),
  CONSTRAINT branch_subscription_audit_event_type_check CHECK (event_type IN (
    'subscription_assigned',
    'subscription_status_changed',
    'trial_demo_changed',
    'discount_created',
    'discount_revoked'
  ))
);

CREATE UNIQUE INDEX IF NOT EXISTS branch_subscription_discounts_one_active_idx
  ON public.branch_subscription_discounts(branch_subscription_id)
  WHERE is_active = true AND revoked_at IS NULL;

CREATE INDEX IF NOT EXISTS subscription_plans_is_active_idx
  ON public.subscription_plans(is_active);

CREATE INDEX IF NOT EXISTS branch_subscriptions_organization_id_idx
  ON public.branch_subscriptions(organization_id);

CREATE INDEX IF NOT EXISTS branch_subscriptions_status_idx
  ON public.branch_subscriptions(status);

CREATE INDEX IF NOT EXISTS branch_subscription_audit_branch_created_idx
  ON public.branch_subscription_audit_log(branch_id, created_at DESC);

CREATE INDEX IF NOT EXISTS subscription_plan_price_history_plan_changed_idx
  ON public.subscription_plan_price_history(plan_id, changed_at DESC);
