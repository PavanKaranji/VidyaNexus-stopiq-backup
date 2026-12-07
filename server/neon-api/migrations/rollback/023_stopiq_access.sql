DROP TRIGGER stopiq_access_links ON stopiq_student_transport;
DROP TRIGGER stopiq_access_students ON students;
DROP TRIGGER stopiq_access_users ON users;
DROP TRIGGER stopiq_access_years ON academic_years;
DROP TRIGGER stopiq_access_driver ON stopiq_driver_registrations;
DROP FUNCTION stopiq_access_capture();
DROP FUNCTION stopiq_sync_parents(uuid,uuid);
CREATE OR REPLACE FUNCTION stopiq_refresh_identity(org uuid, branch uuid, who uuid) RETURNS jsonb LANGUAGE plpgsql AS $$
DECLARE m stopiq_transport_memberships%ROWTYPE; u users%ROWTYPE; kids jsonb; live boolean; body jsonb; fp text; oldfp text; rev bigint; session_mark text;
BEGIN
 INSERT INTO stopiq_identity_counters(subject) VALUES(who) ON CONFLICT DO NOTHING;
 PERFORM 1 FROM stopiq_identity_counters WHERE subject=who FOR UPDATE;
 SELECT * INTO m FROM stopiq_transport_memberships WHERE organization_id=org AND branch_id=branch AND subject=who;
 IF NOT FOUND THEN RETURN NULL; END IF;
 SELECT * INTO u FROM users WHERE id=who AND organization_id=org;
 live := coalesce(u.is_active AND m.active AND m.erp_role_at_grant=u.role AND EXISTS(SELECT 1 FROM organizations WHERE id=org AND is_active)
  AND EXISTS(SELECT 1 FROM branches WHERE id=branch AND organization_id=org AND is_active)
  AND (m.role='parent' AND u.role='parent' OR m.role<>'parent' AND u.branch_id=branch AND u.role NOT IN ('platform_admin','super_admin')),false);
 SELECT coalesce(jsonb_agg(jsonb_build_object('studentId',s.id,'firebaseUid','vn_'||who::text) ORDER BY s.id),'[]'::jsonb) INTO kids
 FROM students s WHERE s.organization_id=org AND s.branch_id=branch AND s.parent_id=who AND s.status='active';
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
 live := coalesce(u.is_active AND m.active AND m.erp_role_at_grant=u.role AND EXISTS(SELECT 1 FROM organizations WHERE id=org AND is_active)
  AND EXISTS(SELECT 1 FROM branches WHERE id=branch AND organization_id=org AND is_active)
  AND (m.role='parent' AND u.role='parent' OR m.role<>'parent' AND u.branch_id=branch AND u.role NOT IN ('platform_admin','super_admin')),false);
 SELECT coalesce(jsonb_agg(jsonb_build_object('studentId',s.id,'firebaseUid','vn_'||who::text) ORDER BY s.id),'[]'::jsonb) INTO kids
 FROM students s WHERE s.organization_id=org AND s.branch_id=branch AND s.parent_id=who AND s.status='active';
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
 IF NEW.active AND (TG_OP='INSERT' OR NOT OLD.active OR OLD.role<>NEW.role) AND NOT EXISTS(
  SELECT 1 FROM users actor WHERE actor.id=NEW.granted_by AND actor.organization_id=NEW.organization_id AND actor.branch_id=NEW.branch_id AND actor.is_active AND actor.role IN ('administrator','principal')) THEN RAISE EXCEPTION 'invalid_capability_grantor'; END IF;
 IF NEW.active AND NOT EXISTS(SELECT 1 FROM users u JOIN organizations o ON o.id=u.organization_id JOIN branches b ON b.organization_id=o.id
  WHERE u.id=NEW.subject AND u.organization_id=NEW.organization_id AND b.id=NEW.branch_id AND u.is_active AND o.is_active AND b.is_active AND u.role=NEW.erp_role_at_grant
  AND ((NEW.role='parent' AND u.role='parent' AND EXISTS(SELECT 1 FROM students s WHERE s.parent_id=u.id AND s.organization_id=NEW.organization_id AND s.branch_id=NEW.branch_id AND s.status='active'))
  OR (NEW.role<>'parent' AND u.branch_id=NEW.branch_id AND u.role NOT IN ('parent','platform_admin','super_admin')))) THEN RAISE EXCEPTION 'invalid_capability_scope'; END IF;
 RETURN NEW;
END $$;
DROP TABLE stopiq_driver_registrations;
DROP TABLE stopiq_access_control;
