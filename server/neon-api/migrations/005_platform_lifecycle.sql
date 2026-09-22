ALTER TABLE public.organizations
  ADD COLUMN IF NOT EXISTS is_active boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now(),
  ADD COLUMN IF NOT EXISTS subscription_status varchar(24) NOT NULL DEFAULT 'trialing',
  ADD COLUMN IF NOT EXISTS plan_tier varchar(24) NOT NULL DEFAULT 'starter',
  ADD COLUMN IF NOT EXISTS subscription_renewal_date date,
  ADD COLUMN IF NOT EXISTS subscription_notes text;

ALTER TABLE public.branches
  ADD COLUMN IF NOT EXISTS is_active boolean NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

DO $$
BEGIN
  ALTER TABLE public.organizations
    ADD CONSTRAINT organizations_subscription_status_check
    CHECK (subscription_status IN ('active', 'trialing', 'past_due', 'suspended', 'canceled'));
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

DO $$
BEGIN
  ALTER TABLE public.organizations
    ADD CONSTRAINT organizations_plan_tier_check
    CHECK (plan_tier IN ('starter', 'standard', 'premium', 'custom'));
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

CREATE INDEX IF NOT EXISTS organizations_is_active_idx
  ON public.organizations(is_active);

CREATE INDEX IF NOT EXISTS organizations_subscription_status_idx
  ON public.organizations(subscription_status);

CREATE INDEX IF NOT EXISTS branches_organization_id_is_active_idx
  ON public.branches(organization_id, is_active);
