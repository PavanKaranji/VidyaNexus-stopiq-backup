-- B3 additive transport identities; installation never enables access/capture.
CREATE TABLE stopiq_access_control(singleton boolean PRIMARY KEY DEFAULT true CHECK(singleton),access_enabled boolean NOT NULL DEFAULT false);
INSERT INTO stopiq_access_control(singleton) VALUES(true);
CREATE TABLE stopiq_driver_registrations(
 subject uuid PRIMARY KEY DEFAULT gen_random_uuid(),organization_id uuid NOT NULL,branch_id uuid NOT NULL,
 name text NOT NULL CHECK(length(name) BETWEEN 1 AND 120),phone text NOT NULL CHECK(phone ~ '^\+[1-9][0-9]{7,14}$'),
 active boolean NOT NULL DEFAULT true,registered_by uuid NOT NULL,created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(organization_id,branch_id,phone));
-- Memberships, revisions and outbox retain tombstones. Phone is not a Firebase UID.
CREATE OR REPLACE FUNCTION stopiq_refresh_identity(org uuid, branch uuid, who uuid) RETURNS jsonb LANGUAGE plpgsql AS $$
DECLARE m stopiq_transport_memberships%ROWTYPE; u users%ROWTYPE; kids jsonb; live boolean; body jsonb; fp text; oldfp text; rev bigint; session_mark text;
BEGIN
 INSERT INTO stopiq_identity_counters(subject) VALUES(who) ON CONFLICT DO NOTHING;
 PERFORM 1 FROM stopiq_identity_counters WHERE subject=who FOR UPDATE;
 SELECT * INTO m FROM stopiq_transport_memberships WHERE organization_id=org AND branch_id=branch AND subject=who;
 IF NOT FOUND THEN RETURN NULL; END IF;
 SELECT * INTO u FROM users WHERE id=who AND organization_id=org;
 IF u.id IS NULL AND NOT EXISTS(SELECT 1 FROM users WHERE id=who) AND (SELECT access_enabled FROM stopiq_access_control WHERE singleton) THEN
  SELECT d.subject,d.organization_id,d.branch_id,d.active,'transport_driver',d.phone INTO u.id,u.organization_id,u.branch_id,u.is_active,u.role,u.phone
   FROM stopiq_driver_registrations d WHERE d.subject=who AND d.organization_id=org AND d.branch_id=branch;
 END IF;
 live := coalesce(u.is_active AND m.active AND m.erp_role_at_grant=u.role AND EXISTS(SELECT 1 FROM organizations WHERE id=org AND is_active)
  AND EXISTS(SELECT 1 FROM branches WHERE id=branch AND organization_id=org AND is_active)
  AND (m.role='parent' AND u.role='parent' OR m.role<>'parent' AND u.branch_id=branch AND u.role NOT IN ('platform_admin','super_admin')),false);
 IF m.role='driver' AND (SELECT access_enabled FROM stopiq_access_control WHERE singleton) THEN
  live:= live AND EXISTS(SELECT 1 FROM stopiq_driver_registrations d WHERE d.subject=who AND d.organization_id=org AND d.branch_id=branch AND d.active AND d.phone=u.phone);
 END IF;
 SELECT coalesce(jsonb_agg(jsonb_build_object('studentId',s.id,'firebaseUid','vn_'||who::text) ORDER BY s.id),'[]'::jsonb) INTO kids
 FROM students s WHERE s.organization_id=org AND s.branch_id=branch AND s.parent_id=who AND s.status='active' AND
 (NOT (SELECT access_enabled FROM stopiq_access_control WHERE singleton) OR EXISTS(
 SELECT 1 FROM stopiq_student_transport t JOIN academic_years y ON y.id=t.academic_year_id AND y.is_active
 WHERE t.organization_id=org AND t.branch_id=branch AND t.student_id=s.id AND t.status='active'));
 IF m.role='parent' AND jsonb_array_length(kids)=0 THEN live:=false; END IF;
 IF m.role<>'parent' OR NOT live THEN kids:='[]'::jsonb; END IF;
 SELECT md5(coalesce(string_agg(id::text||coalesce(revoked_at::text,'')||coalesce(revoked_reason,''),',' ORDER BY id),'')) INTO session_mark
 FROM auth_sessions WHERE user_id=who AND revoked_at IS NOT NULL;
 body:=jsonb_build_object('tenantId',org,'branchId',branch,'subject',who,'firebaseUid','vn_'||who::text,'active',live,'role',m.role,'guardianLinks',kids);
 fp:=md5(body::text||session_mark);
 SELECT fingerprint INTO oldfp FROM stopiq_identity_versions WHERE organization_id=org AND branch_id=branch AND subject=who;
 IF oldfp IS DISTINCT FROM fp THEN
  UPDATE stopiq_identity_counters SET revision=revision+1 WHERE subject=who RETURNING revision INTO rev;
  body:=body||jsonb_build_object('revision',rev);
  INSERT INTO stopiq_identity_versions VALUES(org,branch,who,rev,fp,body,clock_timestamp())
  ON CONFLICT(organization_id,branch_id,subject) DO UPDATE SET revision=EXCLUDED.revision,fingerprint=EXCLUDED.fingerprint,state=EXCLUDED.state,updated_at=EXCLUDED.updated_at;
  INSERT INTO stopiq_outbox(organization_id,branch_id,entity,subject,revision) VALUES(org,branch,'identity',who,rev);
 ELSE SELECT state INTO body FROM stopiq_identity_versions WHERE organization_id=org AND branch_id=branch AND subject=who;
 END IF;
 RETURN body;
END $$;
CREATE OR REPLACE FUNCTION stopiq_read_identity(org uuid, branch uuid, who uuid) RETURNS jsonb STABLE LANGUAGE plpgsql AS $$
DECLARE m stopiq_transport_memberships%ROWTYPE; u users%ROWTYPE; kids jsonb; live boolean; body jsonb; fp text; oldfp text; session_mark text; stored jsonb;
BEGIN
 SELECT * INTO m FROM stopiq_transport_memberships WHERE organization_id=org AND branch_id=branch AND subject=who;
 IF NOT FOUND THEN RETURN NULL; END IF;
 SELECT * INTO u FROM users WHERE id=who AND organization_id=org;
 IF u.id IS NULL AND NOT EXISTS(SELECT 1 FROM users WHERE id=who) AND (SELECT access_enabled FROM stopiq_access_control WHERE singleton) THEN
  SELECT d.subject,d.organization_id,d.branch_id,d.active,'transport_driver',d.phone INTO u.id,u.organization_id,u.branch_id,u.is_active,u.role,u.phone
   FROM stopiq_driver_registrations d WHERE d.subject=who AND d.organization_id=org AND d.branch_id=branch;
 END IF;
 live := coalesce(u.is_active AND m.active AND m.erp_role_at_grant=u.role AND EXISTS(SELECT 1 FROM organizations WHERE id=org AND is_active)
  AND EXISTS(SELECT 1 FROM branches WHERE id=branch AND organization_id=org AND is_active)
  AND (m.role='parent' AND u.role='parent' OR m.role<>'parent' AND u.branch_id=branch AND u.role NOT IN ('platform_admin','super_admin')),false);
 IF m.role='driver' AND (SELECT access_enabled FROM stopiq_access_control WHERE singleton) THEN
  live:= live AND EXISTS(SELECT 1 FROM stopiq_driver_registrations d WHERE d.subject=who AND d.organization_id=org AND d.branch_id=branch AND d.active AND d.phone=u.phone);
 END IF;
 SELECT coalesce(jsonb_agg(jsonb_build_object('studentId',s.id,'firebaseUid','vn_'||who::text) ORDER BY s.id),'[]'::jsonb) INTO kids
 FROM students s WHERE s.organization_id=org AND s.branch_id=branch AND s.parent_id=who AND s.status='active' AND
 (NOT (SELECT access_enabled FROM stopiq_access_control WHERE singleton) OR EXISTS(
 SELECT 1 FROM stopiq_student_transport t JOIN academic_years y ON y.id=t.academic_year_id AND y.is_active
 WHERE t.organization_id=org AND t.branch_id=branch AND t.student_id=s.id AND t.status='active'));
 IF m.role='parent' AND jsonb_array_length(kids)=0 THEN live:=false; END IF;
 IF m.role<>'parent' OR NOT live THEN kids:='[]'::jsonb; END IF;
 SELECT md5(coalesce(string_agg(id::text||coalesce(revoked_at::text,'')||coalesce(revoked_reason,''),',' ORDER BY id),'')) INTO session_mark
 FROM auth_sessions WHERE user_id=who AND revoked_at IS NOT NULL;
 body:=jsonb_build_object('tenantId',org,'branchId',branch,'subject',who,'firebaseUid','vn_'||who::text,'active',live,'role',m.role,'guardianLinks',kids);
 fp:=md5(body::text||session_mark);
 SELECT fingerprint,state INTO oldfp,stored FROM stopiq_identity_versions WHERE organization_id=org AND branch_id=branch AND subject=who;
 IF oldfp IS DISTINCT FROM fp THEN RETURN jsonb_build_object('stale',true); END IF;
 RETURN stored;
END $$;
CREATE OR REPLACE FUNCTION stopiq_guard_membership() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN
 IF TG_OP='DELETE' THEN RAISE EXCEPTION 'revoke_membership_instead_of_delete'; END IF;
 IF TG_OP='UPDATE' AND (OLD.organization_id,OLD.branch_id,OLD.subject) IS DISTINCT FROM (NEW.organization_id,NEW.branch_id,NEW.subject) THEN RAISE EXCEPTION 'revoke_then_grant_new_scope'; END IF;
 IF NEW.active AND NOT (NEW.role='parent' AND NEW.granted_by=NEW.subject AND (SELECT access_enabled FROM stopiq_access_control WHERE singleton)) AND (TG_OP='INSERT' OR NOT OLD.active OR OLD.role<>NEW.role) AND NOT EXISTS(
  SELECT 1 FROM users actor WHERE actor.id=NEW.granted_by AND actor.organization_id=NEW.organization_id AND actor.branch_id=NEW.branch_id AND actor.is_active AND actor.role IN ('administrator','principal')) THEN RAISE EXCEPTION 'invalid_capability_grantor'; END IF;
 IF NEW.active AND NOT (NEW.role='driver' AND NEW.erp_role_at_grant='transport_driver' AND NOT EXISTS(SELECT 1 FROM users WHERE id=NEW.subject) AND
 (SELECT access_enabled FROM stopiq_access_control WHERE singleton) AND EXISTS(SELECT 1 FROM stopiq_driver_registrations d
 JOIN branches b ON b.id=d.branch_id AND b.organization_id=d.organization_id JOIN organizations o ON o.id=d.organization_id
 WHERE d.subject=NEW.subject AND d.organization_id=NEW.organization_id AND d.branch_id=NEW.branch_id AND d.active AND b.is_active AND o.is_active))
 AND NOT EXISTS(SELECT 1 FROM users u JOIN organizations o ON o.id=u.organization_id JOIN branches b ON b.organization_id=o.id
  WHERE u.id=NEW.subject AND u.organization_id=NEW.organization_id AND b.id=NEW.branch_id AND u.is_active AND o.is_active AND b.is_active AND u.role=NEW.erp_role_at_grant
  AND ((NEW.role='parent' AND u.role='parent' AND EXISTS(SELECT 1 FROM students s WHERE s.parent_id=u.id AND s.organization_id=NEW.organization_id AND s.branch_id=NEW.branch_id AND s.status='active' AND (NOT (SELECT access_enabled FROM stopiq_access_control WHERE singleton) OR EXISTS(
 SELECT 1 FROM stopiq_student_transport t JOIN academic_years y ON y.id=t.academic_year_id AND y.is_active
 WHERE t.organization_id=s.organization_id AND t.branch_id=s.branch_id AND t.student_id=s.id AND t.status='active'))))
  OR (NEW.role<>'parent' AND u.branch_id=NEW.branch_id AND u.role NOT IN ('parent','platform_admin','super_admin')))) THEN RAISE EXCEPTION 'invalid_capability_scope'; END IF;
 RETURN NEW;
END $$;
CREATE FUNCTION stopiq_sync_parents(org uuid, branch uuid) RETURNS void LANGUAGE plpgsql AS $$ DECLARE r record; BEGIN
 IF NOT (SELECT access_enabled FROM stopiq_access_control WHERE singleton) OR NOT (SELECT capture_enabled FROM stopiq_control WHERE singleton) THEN RETURN; END IF;
 -- All assignment writers already lock this row; serialize guardian counts with assignments.
 PERFORM 1 FROM stopiq_branch_versions WHERE organization_id=org AND branch_id=branch FOR UPDATE;
 FOR r IN SELECT u.id,u.role, EXISTS(SELECT 1 FROM students s JOIN stopiq_student_transport t ON t.student_id=s.id AND t.organization_id=s.organization_id AND t.branch_id=s.branch_id
 JOIN academic_years y ON y.id=t.academic_year_id AND y.is_active
 WHERE s.organization_id=org AND s.branch_id=branch AND s.parent_id=u.id AND s.status='active' AND t.status='active') AND u.is_active AND u.role='parent' AND EXISTS(SELECT 1 FROM branches b JOIN organizations o ON o.id=b.organization_id WHERE b.id=branch AND b.organization_id=org AND b.is_active AND o.is_active) AS eligible
 FROM users u WHERE u.organization_id=org AND (EXISTS(SELECT 1 FROM students s WHERE s.organization_id=org AND s.branch_id=branch AND s.parent_id=u.id)
 OR EXISTS(SELECT 1 FROM stopiq_transport_memberships m WHERE m.organization_id=org AND m.branch_id=branch AND m.subject=u.id AND m.role='parent')) ORDER BY u.id LOOP
 IF r.eligible THEN
 INSERT INTO stopiq_transport_memberships(organization_id,branch_id,subject,role,erp_role_at_grant,active,granted_by)
 VALUES(org,branch,r.id,'parent','parent',true,r.id)
 ON CONFLICT(organization_id,branch_id,subject) DO UPDATE SET role='parent',active=true,erp_role_at_grant='parent',granted_by=EXCLUDED.subject,revoked_at=NULL
 WHERE stopiq_transport_memberships.role<>'parent' OR NOT stopiq_transport_memberships.active;
 ELSE
 UPDATE stopiq_transport_memberships SET active=false,revoked_at=clock_timestamp() WHERE organization_id=org AND branch_id=branch AND subject=r.id AND role='parent' AND active;
 END IF;
 PERFORM stopiq_refresh_identity(org,branch,r.id);
 END LOOP;
END $$;
CREATE FUNCTION stopiq_access_capture() RETURNS trigger LANGUAGE plpgsql AS $$ DECLARE r record; before_row jsonb; after_row jsonb; BEGIN
 IF NOT (SELECT access_enabled FROM stopiq_access_control WHERE singleton) OR NOT (SELECT capture_enabled FROM stopiq_control WHERE singleton) THEN RETURN NULL; END IF;
 IF TG_OP<>'INSERT' THEN before_row:=to_jsonb(OLD); END IF;
 IF TG_OP<>'DELETE' THEN after_row:=to_jsonb(NEW); END IF;
 IF TG_TABLE_NAME='stopiq_driver_registrations' THEN
  IF NOT NEW.active THEN UPDATE stopiq_transport_memberships SET active=false,revoked_at=clock_timestamp() WHERE subject=NEW.subject AND active; END IF;
  PERFORM stopiq_refresh_identity(NEW.organization_id,NEW.branch_id,NEW.subject);
 ELSE
  FOR r IN SELECT organization_id,branch_id FROM stopiq_branch_versions WHERE ready AND organization_id IN ((before_row->>'organization_id')::uuid,(after_row->>'organization_id')::uuid) AND (TG_TABLE_NAME='users' OR branch_id IN ((before_row->>'branch_id')::uuid,(after_row->>'branch_id')::uuid)) ORDER BY organization_id,branch_id LOOP
   PERFORM stopiq_sync_parents(r.organization_id,r.branch_id);
  END LOOP;
 END IF;
 RETURN NULL;
END $$;
CREATE TRIGGER stopiq_access_links AFTER INSERT OR UPDATE OR DELETE ON stopiq_student_transport FOR EACH ROW EXECUTE FUNCTION stopiq_access_capture();
CREATE TRIGGER stopiq_access_students AFTER INSERT OR UPDATE OR DELETE ON students FOR EACH ROW EXECUTE FUNCTION stopiq_access_capture();
CREATE TRIGGER stopiq_access_users AFTER UPDATE OR DELETE ON users FOR EACH ROW EXECUTE FUNCTION stopiq_access_capture();
CREATE TRIGGER stopiq_access_years AFTER UPDATE ON academic_years FOR EACH ROW EXECUTE FUNCTION stopiq_access_capture();
CREATE TRIGGER stopiq_access_driver AFTER INSERT OR UPDATE ON stopiq_driver_registrations FOR EACH ROW EXECUTE FUNCTION stopiq_access_capture();
