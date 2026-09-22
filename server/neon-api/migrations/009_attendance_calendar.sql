-- Additive only. Fail rather than guess an AY if attendance arrived since the audit.
LOCK TABLE attendance, period_attendance IN ACCESS EXCLUSIVE MODE;
DO $$ BEGIN
  IF EXISTS(SELECT 1 FROM attendance) OR EXISTS(SELECT 1 FROM period_attendance) THEN
    RAISE EXCEPTION 'Attendance tables are no longer empty. Review AY backfill before applying migration 009.';
  END IF;
END $$;
ALTER TABLE attendance
  ADD COLUMN organization_id uuid NOT NULL REFERENCES organizations(id),
  ADD COLUMN branch_id uuid NOT NULL REFERENCES branches(id),
  ADD COLUMN academic_year_id uuid NOT NULL REFERENCES academic_years(id),
  ADD COLUMN recorded_by uuid REFERENCES users(id),
  ADD COLUMN version integer NOT NULL DEFAULT 1,
  ADD COLUMN updated_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE period_attendance
  ADD COLUMN academic_year_id uuid NOT NULL REFERENCES academic_years(id),
  ADD COLUMN recorded_by uuid REFERENCES users(id),
  ADD COLUMN version integer NOT NULL DEFAULT 1,
  ADD COLUMN updated_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE period_attendance ALTER COLUMN organization_id SET NOT NULL;
ALTER TABLE period_attendance ALTER COLUMN branch_id SET NOT NULL;
ALTER TABLE classes ADD CONSTRAINT attendance_class_scope_key UNIQUE(id, organization_id, branch_id, academic_year_id);
ALTER TABLE academic_years ADD CONSTRAINT calendar_year_scope_key UNIQUE(id, organization_id, branch_id);
ALTER TABLE attendance ADD CONSTRAINT attendance_class_scope_fk
  FOREIGN KEY(class_id, organization_id, branch_id, academic_year_id)
  REFERENCES classes(id, organization_id, branch_id, academic_year_id);
ALTER TABLE period_attendance ADD CONSTRAINT period_attendance_class_scope_fk
  FOREIGN KEY(class_id, organization_id, branch_id, academic_year_id)
  REFERENCES classes(id, organization_id, branch_id, academic_year_id);
ALTER TABLE attendance ADD CONSTRAINT attendance_status_check CHECK(status IN ('present','absent','leave'));
ALTER TABLE period_attendance ADD CONSTRAINT period_attendance_status_check CHECK(status IN ('present','absent','leave'));
ALTER TABLE period_attendance ADD CONSTRAINT attendance_period_positive CHECK(period_number > 0);

CREATE TABLE working_calendars (
  academic_year_id uuid PRIMARY KEY,
  organization_id uuid NOT NULL,
  branch_id uuid NOT NULL,
  working_weekdays integer[] NOT NULL CHECK(cardinality(working_weekdays) BETWEEN 1 AND 7 AND working_weekdays <@ ARRAY[1,2,3,4,5,6,7]),
  configured_by uuid NOT NULL REFERENCES users(id),
  updated_at timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY(academic_year_id, organization_id, branch_id) REFERENCES academic_years(id, organization_id, branch_id)
);
CREATE TABLE working_calendar_overrides (
  academic_year_id uuid NOT NULL REFERENCES working_calendars(academic_year_id),
  date date NOT NULL,
  weight numeric(2,1) NOT NULL CHECK(weight IN (0,0.5,1)),
  title text NOT NULL CHECK(length(trim(title)) > 0),
  PRIMARY KEY(academic_year_id, date)
);
CREATE TABLE working_calendar_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academic_year_id uuid NOT NULL REFERENCES academic_years(id),
  actor_id uuid NOT NULL REFERENCES users(id),
  changed_at timestamptz NOT NULL DEFAULT now(),
  before_state jsonb NOT NULL,
  after_state jsonb NOT NULL
);
CREATE TABLE attendance_corrections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id uuid NOT NULL REFERENCES organizations(id),
  branch_id uuid NOT NULL REFERENCES branches(id),
  academic_year_id uuid NOT NULL REFERENCES academic_years(id),
  attendance_id uuid REFERENCES attendance(id),
  period_attendance_id uuid REFERENCES period_attendance(id),
  actor_id uuid NOT NULL REFERENCES users(id),
  corrected_at timestamptz NOT NULL DEFAULT now(),
  before_state jsonb NOT NULL,
  after_state jsonb NOT NULL,
  reason text NOT NULL CHECK(length(trim(reason)) > 0),
  CHECK(num_nonnulls(attendance_id, period_attendance_id) = 1)
);
CREATE INDEX attendance_corrections_scope_idx ON attendance_corrections(branch_id, academic_year_id, corrected_at);

CREATE FUNCTION audit_attendance_correction() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE actor uuid; correction_reason text;
BEGIN
  IF TG_OP = 'DELETE' THEN RAISE EXCEPTION 'Attendance cannot be deleted; submit a correction'; END IF;
  IF (to_jsonb(NEW) - ARRAY['status','version','updated_at']) IS DISTINCT FROM
     (to_jsonb(OLD) - ARRAY['status','version','updated_at']) THEN
    RAISE EXCEPTION 'Attendance identity and attribution cannot be changed';
  END IF;
  IF NEW.status IS NOT DISTINCT FROM OLD.status THEN RETURN OLD; END IF;
  actor := nullif(current_setting('vidya.attendance_actor', true), '')::uuid;
  correction_reason := trim(current_setting('vidya.attendance_reason', true));
  IF actor IS NULL OR coalesce(correction_reason, '') = '' THEN
    RAISE EXCEPTION 'Attendance correction requires actor and reason';
  END IF;
  NEW.version := OLD.version + 1;
  NEW.updated_at := now();
  INSERT INTO attendance_corrections(organization_id,branch_id,academic_year_id,attendance_id,period_attendance_id,actor_id,before_state,after_state,reason)
  VALUES(OLD.organization_id,OLD.branch_id,OLD.academic_year_id,
    CASE WHEN TG_TABLE_NAME = 'attendance' THEN OLD.id END,
    CASE WHEN TG_TABLE_NAME = 'period_attendance' THEN OLD.id END,
    actor,to_jsonb(OLD),to_jsonb(NEW),correction_reason);
  RETURN NEW;
END $$;
CREATE TRIGGER attendance_correction_guard BEFORE UPDATE OR DELETE ON attendance
  FOR EACH ROW EXECUTE FUNCTION audit_attendance_correction();
CREATE TRIGGER period_attendance_correction_guard BEFORE UPDATE OR DELETE ON period_attendance
  FOR EACH ROW EXECUTE FUNCTION audit_attendance_correction();
CREATE FUNCTION reject_attendance_audit_change() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN RAISE EXCEPTION 'Attendance audit history is append-only'; END $$;
CREATE TRIGGER attendance_corrections_immutable BEFORE UPDATE OR DELETE ON attendance_corrections
  FOR EACH ROW EXECUTE FUNCTION reject_attendance_audit_change();
CREATE TRIGGER working_calendar_history_immutable BEFORE UPDATE OR DELETE ON working_calendar_history
  FOR EACH ROW EXECUTE FUNCTION reject_attendance_audit_change();
