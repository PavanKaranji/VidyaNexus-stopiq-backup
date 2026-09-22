CREATE TABLE learning_resources (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 organization_id uuid NOT NULL REFERENCES organizations(id),
 branch_id uuid NOT NULL REFERENCES branches(id),
 academic_year_id uuid NOT NULL REFERENCES academic_years(id),
 class_id uuid NOT NULL REFERENCES classes(id),
 class_subject_id uuid NOT NULL REFERENCES class_subjects(id),
 title text NOT NULL CHECK(length(trim(title))>0),
 description text NOT NULL DEFAULT '',
 due_date date,
 storage_provider text,
 storage_key text,
 filename text,
 content_type text,
 created_by uuid NOT NULL REFERENCES users(id),
 created_at timestamptz NOT NULL DEFAULT now(),
 CHECK((storage_key IS NULL) = (storage_provider IS NULL))
);
CREATE INDEX learning_resources_class_idx ON learning_resources(class_id,created_at);
