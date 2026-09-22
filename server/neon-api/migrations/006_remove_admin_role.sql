DO $$
BEGIN
  ALTER TABLE public.users
    ADD CONSTRAINT users_role_not_admin_check
    CHECK (lower(role) <> 'admin');
EXCEPTION WHEN duplicate_object THEN
  NULL;
END $$;
