-- Additive; no backfill inference. The read-only preflight found zero leave rows.
LOCK TABLE leave_requests IN ACCESS EXCLUSIVE MODE;
DO $$ BEGIN
  IF EXISTS(SELECT 1 FROM leave_requests) THEN
    RAISE EXCEPTION 'Review leave academic-year backfill before applying migration 011';
  END IF;
END $$;
ALTER TABLE leave_requests ADD COLUMN academic_year_id uuid NOT NULL REFERENCES academic_years(id);
ALTER TABLE leave_requests ADD COLUMN version integer NOT NULL DEFAULT 1;
ALTER TABLE leave_requests ADD CONSTRAINT leave_year_scope_fk
  FOREIGN KEY(academic_year_id,organization_id,branch_id) REFERENCES academic_years(id,organization_id,branch_id);
ALTER TABLE leave_requests ADD CONSTRAINT leave_date_range_check CHECK(from_date <= to_date);
ALTER TABLE leave_requests ADD CONSTRAINT leave_status_check CHECK(status IN ('pending','approved','rejected'));
CREATE TABLE leave_attendance_effects (
  leave_request_id uuid NOT NULL REFERENCES leave_requests(id),
  date date NOT NULL,
  state text NOT NULL CHECK(state IN ('pending_manager','waiting_periods','waiting_calendar','deferred_date','applied','non_working_day','not_applicable')),
  details jsonb NOT NULL DEFAULT '[]',
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY(leave_request_id,date)
);
CREATE TABLE leave_decision_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  leave_request_id uuid NOT NULL REFERENCES leave_requests(id),
  actor_id uuid NOT NULL REFERENCES users(id),
  action text NOT NULL,
  changed_at timestamptz NOT NULL DEFAULT now(),
  before_state jsonb NOT NULL,
  after_state jsonb NOT NULL
);
CREATE TRIGGER leave_decision_history_immutable BEFORE UPDATE OR DELETE ON leave_decision_history
  FOR EACH ROW EXECUTE FUNCTION reject_attendance_audit_change();
CREATE INDEX leave_workspace_idx ON leave_requests(branch_id,academic_year_id,status,from_date);
