-- Approved index replacement. Existing timetable IDs and original column values are preserved.
LOCK TABLE timetable IN ACCESS EXCLUSIVE MODE;
CREATE TABLE timetable_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  class_id uuid NOT NULL,
  organization_id uuid NOT NULL,
  branch_id uuid NOT NULL,
  academic_year_id uuid NOT NULL,
  revision integer NOT NULL CHECK(revision > 0),
  kind text NOT NULL CHECK(kind IN ('weekly','date')),
  effective_from date NOT NULL,
  status text NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','published')),
  legacy boolean NOT NULL DEFAULT false,
  reason text NOT NULL CHECK(length(trim(reason)) > 0),
  created_by uuid REFERENCES users(id),
  created_at timestamptz NOT NULL DEFAULT now(),
  published_by uuid REFERENCES users(id),
  published_at timestamptz,
  UNIQUE(class_id,revision),
  UNIQUE(id,class_id),
  FOREIGN KEY(class_id,organization_id,branch_id,academic_year_id)
    REFERENCES classes(id,organization_id,branch_id,academic_year_id)
);
CREATE TABLE timetable_rooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_id uuid NOT NULL REFERENCES branches(id),
  organization_id uuid NOT NULL REFERENCES organizations(id),
  name text NOT NULL CHECK(length(trim(name)) BETWEEN 1 AND 100),
  created_by uuid NOT NULL REFERENCES users(id),
  UNIQUE(branch_id,name)
);
ALTER TABLE timetable ADD COLUMN version_id uuid,
  ADD COLUMN start_time time, ADD COLUMN end_time time,
  ADD COLUMN room_id uuid REFERENCES timetable_rooms(id);
INSERT INTO timetable_versions(class_id,organization_id,branch_id,academic_year_id,revision,kind,effective_from,status,legacy,reason,published_at)
  SELECT DISTINCT c.id,c.organization_id,c.branch_id,c.academic_year_id,1,'weekly',a.start_date,'published',true,'Preserved pre-versioning timetable',now()
  FROM timetable t JOIN classes c ON c.id=t.class_id JOIN academic_years a ON a.id=c.academic_year_id;
UPDATE timetable t SET version_id=v.id FROM timetable_versions v WHERE v.class_id=t.class_id;
ALTER TABLE timetable ALTER COLUMN version_id SET NOT NULL;
ALTER TABLE timetable ADD CONSTRAINT timetable_version_class_fk FOREIGN KEY(version_id,class_id) REFERENCES timetable_versions(id,class_id);
ALTER TABLE timetable ADD CONSTRAINT timetable_time_range CHECK((start_time IS NULL AND end_time IS NULL) OR (start_time IS NOT NULL AND end_time IS NOT NULL AND start_time < end_time));
DROP INDEX timetable_class_id_day_of_week_period_number_uidx;
CREATE UNIQUE INDEX timetable_version_slot_uidx ON timetable(version_id,class_id,day_of_week,period_number);
CREATE INDEX timetable_versions_effective_idx ON timetable_versions(class_id,effective_from,revision) WHERE status='published';
CREATE TABLE timetable_audit (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_id uuid NOT NULL REFERENCES branches(id),
  actor_id uuid NOT NULL REFERENCES users(id),
  version_id uuid REFERENCES timetable_versions(id),
  action text NOT NULL,
  reason text NOT NULL,
  before_state jsonb NOT NULL,
  after_state jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TRIGGER timetable_audit_immutable BEFORE UPDATE OR DELETE ON timetable_audit
  FOR EACH ROW EXECUTE FUNCTION reject_attendance_audit_change();
CREATE FUNCTION protect_timetable_slots() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE v timetable_versions;
BEGIN
  IF TG_OP <> 'INSERT' THEN
    SELECT * INTO v FROM timetable_versions WHERE id=OLD.version_id FOR UPDATE;
    IF v.status='published' THEN RAISE EXCEPTION 'Published timetable slots are immutable'; END IF;
  END IF;
  IF TG_OP <> 'DELETE' THEN
    SELECT * INTO v FROM timetable_versions WHERE id=NEW.version_id FOR UPDATE;
    IF v.status='published' THEN RAISE EXCEPTION 'Published timetable slots are immutable'; END IF;
    IF NEW.branch_id IS DISTINCT FROM v.branch_id OR NEW.organization_id IS DISTINCT FROM v.organization_id
      OR NEW.day_of_week NOT BETWEEN 1 AND 7 OR NEW.period_number NOT BETWEEN 1 AND 30
      OR NEW.start_time IS NULL OR NEW.end_time IS NULL THEN RAISE EXCEPTION 'Timetable slot needs version scope, valid day/period and times'; END IF;
    RETURN NEW;
  END IF;
  RETURN OLD;
END $$;
CREATE TRIGGER timetable_slots_immutable BEFORE INSERT OR UPDATE OR DELETE ON timetable
  FOR EACH ROW EXECUTE FUNCTION protect_timetable_slots();
CREATE FUNCTION protect_timetable_version() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP='DELETE' OR OLD.status='published' THEN RAISE EXCEPTION 'Timetable versions cannot be deleted or changed after publication'; END IF;
  IF (to_jsonb(NEW)-'status'-'published_by'-'published_at') IS DISTINCT FROM (to_jsonb(OLD)-'status'-'published_by'-'published_at') THEN
    RAISE EXCEPTION 'Create a new timetable revision instead';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER timetable_versions_immutable BEFORE UPDATE OR DELETE ON timetable_versions
  FOR EACH ROW EXECUTE FUNCTION protect_timetable_version();
