CREATE TABLE setup_invitation_audit (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid NOT NULL REFERENCES users(id),
  target_user_id uuid NOT NULL REFERENCES users(id),
  branch_id uuid NOT NULL REFERENCES branches(id),
  token_id uuid NOT NULL REFERENCES password_reset_tokens(id),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX setup_invitation_audit_branch_time ON setup_invitation_audit (branch_id, created_at DESC);
