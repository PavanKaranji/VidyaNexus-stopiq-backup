-- Additive: existing exam identities and records are retained.
ALTER TABLE exam_schedules ADD COLUMN version integer NOT NULL DEFAULT 1 CHECK(version>0),
  ADD COLUMN status text NOT NULL DEFAULT 'scheduled' CHECK(status IN ('scheduled','cancelled'));
CREATE TABLE exam_schedule_audit (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_schedule_id uuid NOT NULL REFERENCES exam_schedules(id),
  actor_id uuid NOT NULL REFERENCES users(id),
  reason text NOT NULL CHECK(length(trim(reason))>0),
  before_state jsonb NOT NULL,
  after_state jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER exam_schedule_audit_immutable BEFORE UPDATE OR DELETE ON exam_schedule_audit
  FOR EACH ROW EXECUTE FUNCTION reject_attendance_audit_change();
