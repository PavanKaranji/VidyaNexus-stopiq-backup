-- Additive only: calendar drafts and publication snapshots; no legacy data changes.
CREATE TABLE school_calendar_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  academic_year_id uuid NOT NULL,
  organization_id uuid NOT NULL,
  branch_id uuid NOT NULL,
  title text NOT NULL CHECK(length(trim(title)) BETWEEN 1 AND 200),
  description text NOT NULL DEFAULT '',
  entry_type text NOT NULL CHECK(entry_type IN ('holiday','half_day','activity','exam','ptm')),
  starts_on date NOT NULL,
  ends_on date NOT NULL CHECK(ends_on>=starts_on),
  weekdays integer[] NOT NULL DEFAULT '{}' CHECK(weekdays <@ ARRAY[1,2,3,4,5,6,7]),
  status text NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published','cancelled')),
  version integer NOT NULL DEFAULT 1 CHECK(version>0),
  created_by uuid NOT NULL REFERENCES users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  published_by uuid REFERENCES users(id),
  published_at timestamptz,
  FOREIGN KEY(academic_year_id,organization_id,branch_id) REFERENCES academic_years(id,organization_id,branch_id),
  UNIQUE(id,academic_year_id)
);
CREATE TABLE school_calendar_dates (
  entry_id uuid NOT NULL,
  academic_year_id uuid NOT NULL,
  date date NOT NULL,
  weight numeric(2,1) CHECK(weight IN (0,0.5)),
  is_active boolean NOT NULL DEFAULT true,
  PRIMARY KEY(entry_id,date),
  FOREIGN KEY(entry_id,academic_year_id) REFERENCES school_calendar_entries(id,academic_year_id)
);
CREATE UNIQUE INDEX school_calendar_one_working_impact_idx ON school_calendar_dates(academic_year_id,date) WHERE is_active AND weight IS NOT NULL;
CREATE INDEX school_calendar_scope_idx ON school_calendar_entries(branch_id,academic_year_id,status);
CREATE TABLE school_calendar_audit (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entry_id uuid NOT NULL REFERENCES school_calendar_entries(id),
  actor_id uuid NOT NULL REFERENCES users(id),
  action text NOT NULL,
  reason text NOT NULL CHECK(length(trim(reason))>0),
  before_state jsonb NOT NULL,
  after_state jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER school_calendar_audit_immutable BEFORE UPDATE OR DELETE ON school_calendar_audit
  FOR EACH ROW EXECUTE FUNCTION reject_attendance_audit_change();
