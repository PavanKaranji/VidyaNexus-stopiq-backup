-- Additive: explicit Principal confirmation, including an empty cancelled-day selection.
CREATE TABLE attendance_period_days (
  class_id uuid NOT NULL,
  date date NOT NULL,
  organization_id uuid NOT NULL,
  branch_id uuid NOT NULL,
  academic_year_id uuid NOT NULL,
  confirmed_by uuid NOT NULL REFERENCES users(id),
  confirmed_at timestamptz NOT NULL DEFAULT now(),
  version integer NOT NULL DEFAULT 1 CHECK(version > 0),
  PRIMARY KEY(class_id,date),
  FOREIGN KEY(class_id,organization_id,branch_id,academic_year_id)
    REFERENCES classes(id,organization_id,branch_id,academic_year_id)
);
CREATE TABLE attendance_actual_periods (
  class_id uuid NOT NULL,
  date date NOT NULL,
  period_number integer NOT NULL CHECK(period_number BETWEEN 1 AND 30),
  teacher_id uuid NOT NULL REFERENCES users(id),
  subject text NOT NULL,
  timetable_id uuid NOT NULL REFERENCES timetable(id),
  PRIMARY KEY(class_id,date,period_number),
  FOREIGN KEY(class_id,date) REFERENCES attendance_period_days(class_id,date)
);
CREATE TABLE attendance_period_selection_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id uuid NOT NULL,
  date date NOT NULL,
  actor_id uuid NOT NULL REFERENCES users(id),
  changed_at timestamptz NOT NULL DEFAULT now(),
  reason text NOT NULL CHECK(length(trim(reason)) > 0),
  before_state jsonb NOT NULL,
  after_state jsonb NOT NULL,
  FOREIGN KEY(class_id,date) REFERENCES attendance_period_days(class_id,date)
);
CREATE TRIGGER attendance_period_selection_history_immutable
  BEFORE UPDATE OR DELETE ON attendance_period_selection_history
  FOR EACH ROW EXECUTE FUNCTION reject_attendance_audit_change();
CREATE INDEX attendance_period_days_year_idx ON attendance_period_days(academic_year_id,date);
