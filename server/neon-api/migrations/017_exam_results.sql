CREATE TABLE exam_results (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 organization_id uuid NOT NULL REFERENCES organizations(id),
 branch_id uuid NOT NULL REFERENCES branches(id),
 academic_year_id uuid NOT NULL REFERENCES academic_years(id),
 exam_id uuid NOT NULL REFERENCES exam_schedules(id),
 student_id uuid NOT NULL REFERENCES students(id),
 score numeric NOT NULL CHECK (score >= 0 AND score <> 'NaN'::numeric),
 maximum_marks numeric NOT NULL CHECK (maximum_marks > 0 AND maximum_marks <> 'NaN'::numeric),
 version integer NOT NULL DEFAULT 1 CHECK(version > 0),
 created_by uuid NOT NULL REFERENCES users(id),
 updated_by uuid NOT NULL REFERENCES users(id),
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(student_id,exam_id),
 CHECK(score <= maximum_marks)
);
CREATE TABLE exam_result_audit (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 result_id uuid NOT NULL REFERENCES exam_results(id),
 actor_id uuid NOT NULL REFERENCES users(id),
 reason text NOT NULL CHECK(length(trim(reason)) > 0),
 before_state jsonb NOT NULL,
 after_state jsonb NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER exam_result_audit_immutable BEFORE UPDATE OR DELETE ON exam_result_audit
 FOR EACH ROW EXECUTE FUNCTION reject_attendance_audit_change();
CREATE INDEX exam_results_exam_idx ON exam_results(exam_id);
