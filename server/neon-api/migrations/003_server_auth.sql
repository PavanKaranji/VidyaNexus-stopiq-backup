ALTER TABLE public.users
  ALTER COLUMN firebase_uid DROP NOT NULL;

ALTER TABLE public.users
  ADD COLUMN IF NOT EXISTS password_hash text,
  ADD COLUMN IF NOT EXISTS password_hash_algorithm varchar(32) NOT NULL DEFAULT 'argon2id',
  ADD COLUMN IF NOT EXISTS password_set_at timestamptz,
  ADD COLUMN IF NOT EXISTS last_login_at timestamptz,
  ADD COLUMN IF NOT EXISTS failed_login_count integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS locked_until timestamptz,
  ADD COLUMN IF NOT EXISTS password_reset_required boolean NOT NULL DEFAULT false;

CREATE UNIQUE INDEX IF NOT EXISTS users_email_lower_uidx
  ON public.users (lower(email));

CREATE TABLE IF NOT EXISTS public.auth_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.users(id),
  refresh_token_hash text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  last_used_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz,
  revoked_reason text,
  rotated_at timestamptz,
  superseded_by uuid REFERENCES public.auth_sessions(id),
  user_agent text,
  ip_address text
);

CREATE INDEX IF NOT EXISTS auth_sessions_user_active_idx
  ON public.auth_sessions (user_id, expires_at)
  WHERE revoked_at IS NULL;

CREATE INDEX IF NOT EXISTS auth_sessions_user_rotated_idx
  ON public.auth_sessions (user_id, rotated_at)
  WHERE rotated_at IS NOT NULL;

CREATE TABLE IF NOT EXISTS public.password_reset_tokens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.users(id),
  token_hash text NOT NULL UNIQUE,
  purpose varchar(24) NOT NULL DEFAULT 'reset',
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  used_at timestamptz,
  requested_ip text
);

CREATE INDEX IF NOT EXISTS password_reset_tokens_user_idx
  ON public.password_reset_tokens (user_id, expires_at);

DO $$
BEGIN
  ALTER TABLE public.password_reset_tokens
    ADD CONSTRAINT password_reset_tokens_purpose_check
    CHECK (purpose IN ('reset', 'setup'));
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;

CREATE TABLE IF NOT EXISTS public.login_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  ip_address text,
  success boolean NOT NULL,
  reason text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS login_attempts_email_recent_idx
  ON public.login_attempts (lower(email), created_at);

CREATE INDEX IF NOT EXISTS login_attempts_ip_recent_idx
  ON public.login_attempts (ip_address, created_at);
