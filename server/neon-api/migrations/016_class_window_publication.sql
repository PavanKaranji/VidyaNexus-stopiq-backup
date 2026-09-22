-- New publication model; legacy class_window_entries and their IDs are untouched.
CREATE TABLE school_class_windows (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 organization_id uuid NOT NULL REFERENCES organizations(id),
 branch_id uuid NOT NULL REFERENCES branches(id),
 academic_year_id uuid NOT NULL REFERENCES academic_years(id),
 class_id uuid NOT NULL REFERENCES classes(id),
 timetable_id uuid NOT NULL REFERENCES timetable(id),
 date date NOT NULL,
 period_number integer NOT NULL CHECK(period_number>0),
 subject text NOT NULL,
 topic text NOT NULL,
 homework text NOT NULL DEFAULT '',
 syllabus_reference text NOT NULL DEFAULT '',
 version integer NOT NULL DEFAULT 1,
 published_version integer,
 published_snapshot jsonb,
 published_by uuid REFERENCES users(id),
 published_at timestamptz,
 created_by uuid NOT NULL REFERENCES users(id),
 updated_by uuid NOT NULL REFERENCES users(id),
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(class_id,date,period_number)
);
CREATE TABLE school_class_window_audit (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 class_window_id uuid NOT NULL REFERENCES school_class_windows(id),
 actor_id uuid NOT NULL REFERENCES users(id),
 action text NOT NULL CHECK(action IN ('draft_saved','published')),
 reason text NOT NULL CHECK(length(trim(reason))>0),
 before_state jsonb NOT NULL,
 after_state jsonb NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER school_class_window_audit_immutable BEFORE UPDATE OR DELETE ON school_class_window_audit
 FOR EACH ROW EXECUTE FUNCTION reject_attendance_audit_change();
