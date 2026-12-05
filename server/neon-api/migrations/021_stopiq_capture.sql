-- Approved exception: opt-in AFTER triggers capture to NEW StopIQ tables only.
-- The migration does not enable capture. Disabled triggers return before reading ERP projections.
CREATE FUNCTION stopiq_capture() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE before_row jsonb; after_row jsonb; item record; who uuid; org uuid; branch uuid; student uuid; kind text;
BEGIN
 IF NOT (SELECT capture_enabled FROM stopiq_control WHERE singleton) THEN RETURN NULL; END IF;
 IF TG_OP<>'INSERT' THEN before_row:=to_jsonb(OLD); END IF;
 IF TG_OP<>'DELETE' THEN after_row:=to_jsonb(NEW); END IF;
 IF TG_OP='UPDATE' THEN
  IF TG_TABLE_NAME='students' AND (before_row->'name',before_row->'class_id',before_row->'parent_id',before_row->'organization_id',before_row->'branch_id',before_row->'status') IS NOT DISTINCT FROM
   (after_row->'name',after_row->'class_id',after_row->'parent_id',after_row->'organization_id',after_row->'branch_id',after_row->'status') THEN RETURN NULL; END IF;
  IF TG_TABLE_NAME='users' AND (before_row->'is_active',before_row->'role',before_row->'organization_id',before_row->'branch_id',before_row->'name',before_row->'phone') IS NOT DISTINCT FROM
   (after_row->'is_active',after_row->'role',after_row->'organization_id',after_row->'branch_id',after_row->'name',after_row->'phone') THEN RETURN NULL; END IF;
  IF TG_TABLE_NAME='auth_sessions' AND before_row->'revoked_at' IS NOT DISTINCT FROM after_row->'revoked_at' THEN RETURN NULL; END IF;
 END IF;
 IF TG_TABLE_NAME='auth_sessions' THEN
  who:=coalesce((after_row->>'user_id')::uuid,(before_row->>'user_id')::uuid);
  UPDATE stopiq_identity_versions SET fingerprint='' WHERE subject=who;
  FOR item IN SELECT m.organization_id,m.branch_id FROM stopiq_transport_memberships m LEFT JOIN stopiq_identity_versions v USING(organization_id,branch_id,subject) WHERE m.subject=who ORDER BY coalesce((v.state->>'active')::boolean,false),m.organization_id,m.branch_id LOOP
   PERFORM stopiq_refresh_identity(item.organization_id,item.branch_id,who);
  END LOOP;
  RETURN NULL;
 END IF;
 IF TG_TABLE_NAME='users' THEN
  who:=coalesce((after_row->>'id')::uuid,(before_row->>'id')::uuid);
  IF TG_OP='DELETE' OR after_row->>'is_active'='false' OR (TG_OP='UPDATE' AND (before_row->'role',before_row->'organization_id',before_row->'branch_id') IS DISTINCT FROM (after_row->'role',after_row->'organization_id',after_row->'branch_id')) THEN
   UPDATE stopiq_transport_memberships SET active=false,revoked_at=clock_timestamp() WHERE subject=who AND active;
  END IF;
  FOR item IN SELECT organization_id,branch_id FROM stopiq_transport_memberships WHERE subject=who UNION SELECT organization_id,branch_id FROM students WHERE parent_id=who ORDER BY organization_id,branch_id LOOP
   PERFORM stopiq_refresh_identity(item.organization_id,item.branch_id,who);
   PERFORM stopiq_bump_branch(item.organization_id,item.branch_id,'guardian');
  END LOOP;
  RETURN NULL;
 END IF;
 IF TG_TABLE_NAME='stopiq_transport_memberships' THEN
  who:=coalesce((after_row->>'subject')::uuid,(before_row->>'subject')::uuid);
  org:=coalesce((after_row->>'organization_id')::uuid,(before_row->>'organization_id')::uuid);
  branch:=coalesce((after_row->>'branch_id')::uuid,(before_row->>'branch_id')::uuid);
  PERFORM stopiq_refresh_identity(org,branch,who);
  PERFORM stopiq_bump_branch(org,branch,'guardian');
  RETURN NULL;
 END IF;
 -- Retain old-scope links as inactive history on transfer, exit or deletion.
 IF TG_TABLE_NAME='students' AND TG_OP<>'INSERT' AND (TG_OP='DELETE' OR after_row->>'status'<>'active' OR
   (before_row->'organization_id',before_row->'branch_id') IS DISTINCT FROM (after_row->'organization_id',after_row->'branch_id')) THEN
  UPDATE stopiq_student_transport SET status='inactive',updated_at=clock_timestamp() WHERE student_id=(before_row->>'id')::uuid
   AND organization_id=(before_row->>'organization_id')::uuid AND branch_id=(before_row->>'branch_id')::uuid AND status='active';
 END IF;
 kind:=CASE TG_TABLE_NAME WHEN 'students' THEN 'student' WHEN 'classes' THEN 'class' WHEN 'stopiq_student_transport' THEN 'studentTransport' ELSE 'branch' END;
 -- Process both old and new scopes on a move. Branch versions survive master deletion.
 FOR item IN SELECT DISTINCT v.organization_id,v.branch_id,
  CASE WHEN v.organization_id=(before_row->>'organization_id')::uuid AND v.branch_id=(before_row->>'branch_id')::uuid THEN 0 ELSE 1 END AS capture_order
 FROM stopiq_branch_versions v WHERE
  (TG_TABLE_NAME='organizations' AND v.organization_id IN ((before_row->>'id')::uuid,(after_row->>'id')::uuid)) OR
  (TG_TABLE_NAME='branches' AND v.branch_id IN ((before_row->>'id')::uuid,(after_row->>'id')::uuid)) OR
  ((v.organization_id,v.branch_id) IN (((before_row->>'organization_id')::uuid,(before_row->>'branch_id')::uuid),((after_row->>'organization_id')::uuid,(after_row->>'branch_id')::uuid)))
 ORDER BY capture_order,v.organization_id,v.branch_id LOOP
  student:=CASE WHEN TG_TABLE_NAME='students' THEN coalesce((after_row->>'id')::uuid,(before_row->>'id')::uuid) WHEN TG_TABLE_NAME='stopiq_student_transport' THEN coalesce((after_row->>'student_id')::uuid,(before_row->>'student_id')::uuid) ELSE NULL END;
  PERFORM stopiq_bump_branch(item.organization_id,item.branch_id,kind,student);
  IF TG_TABLE_NAME IN ('students','organizations','branches') THEN
   FOR who IN SELECT subject FROM stopiq_transport_memberships WHERE organization_id=item.organization_id AND branch_id=item.branch_id
    AND (TG_TABLE_NAME<>'students' OR subject IN ((before_row->>'parent_id')::uuid,(after_row->>'parent_id')::uuid)) ORDER BY subject LOOP
    PERFORM stopiq_refresh_identity(item.organization_id,item.branch_id,who);
   END LOOP;
  END IF;
 END LOOP;
 RETURN NULL;
END $$;
CREATE TRIGGER stopiq_capture_students AFTER INSERT OR UPDATE OR DELETE ON students FOR EACH ROW EXECUTE FUNCTION stopiq_capture();
CREATE TRIGGER stopiq_capture_users AFTER INSERT OR UPDATE OR DELETE ON users FOR EACH ROW EXECUTE FUNCTION stopiq_capture();
CREATE TRIGGER stopiq_capture_sessions AFTER UPDATE OR DELETE ON auth_sessions FOR EACH ROW EXECUTE FUNCTION stopiq_capture();
CREATE TRIGGER stopiq_capture_branches AFTER INSERT OR UPDATE OR DELETE ON branches FOR EACH ROW EXECUTE FUNCTION stopiq_capture();
CREATE TRIGGER stopiq_capture_organizations AFTER INSERT OR UPDATE OR DELETE ON organizations FOR EACH ROW EXECUTE FUNCTION stopiq_capture();
CREATE TRIGGER stopiq_capture_classes AFTER INSERT OR UPDATE OR DELETE ON classes FOR EACH ROW EXECUTE FUNCTION stopiq_capture();
CREATE TRIGGER stopiq_capture_years AFTER INSERT OR UPDATE OR DELETE ON academic_years FOR EACH ROW EXECUTE FUNCTION stopiq_capture();
CREATE TRIGGER stopiq_capture_links AFTER INSERT OR UPDATE OR DELETE ON stopiq_student_transport FOR EACH ROW EXECUTE FUNCTION stopiq_capture();
CREATE TRIGGER stopiq_capture_memberships AFTER INSERT OR UPDATE ON stopiq_transport_memberships FOR EACH ROW EXECUTE FUNCTION stopiq_capture();
-- Never delete a capability: retain its inactive identity tombstone.
CREATE FUNCTION stopiq_guard_membership() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN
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
CREATE TRIGGER stopiq_guard_membership BEFORE INSERT OR UPDATE OR DELETE ON stopiq_transport_memberships FOR EACH ROW EXECUTE FUNCTION stopiq_guard_membership();

CREATE FUNCTION stopiq_guard_link() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN
 -- Capture may tombstone an existing assignment after its student moved or was deleted.
 IF TG_OP='UPDATE' AND NEW.status='inactive' AND
  (OLD.organization_id,OLD.branch_id,OLD.student_id,OLD.academic_year_id,OLD.route_id,OLD.pickup_stop_id,OLD.drop_stop_id) IS NOT DISTINCT FROM
  (NEW.organization_id,NEW.branch_id,NEW.student_id,NEW.academic_year_id,NEW.route_id,NEW.pickup_stop_id,NEW.drop_stop_id) THEN RETURN NEW; END IF;
 IF NOT EXISTS(SELECT 1 FROM students s JOIN academic_years y ON y.organization_id=s.organization_id AND y.branch_id=s.branch_id
  WHERE s.id=NEW.student_id AND s.organization_id=NEW.organization_id AND s.branch_id=NEW.branch_id AND y.id=NEW.academic_year_id AND (NEW.status='inactive' OR (s.status='active' AND y.is_active))) THEN RAISE EXCEPTION 'invalid_transport_relationship'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER stopiq_guard_link BEFORE INSERT OR UPDATE ON stopiq_student_transport FOR EACH ROW EXECUTE FUNCTION stopiq_guard_link();

-- Bootstrap/enabling holds ERP writes briefly, so the initial snapshot and capture have no gap.
-- Run only in an explicitly approved database after enrollment and reviewed capability/catalog import.
CREATE FUNCTION stopiq_enable_capture() RETURNS void LANGUAGE plpgsql AS $$ DECLARE r record; who uuid; rev bigint; BEGIN
 LOCK TABLE organizations,branches,students,classes,academic_years,users,auth_sessions IN SHARE ROW EXCLUSIVE MODE;
 UPDATE stopiq_control SET capture_enabled=true WHERE singleton;
 FOR r IN SELECT organization_id,branch_id FROM stopiq_branch_versions ORDER BY organization_id,branch_id LOOP
  rev:=stopiq_bump_branch(r.organization_id,r.branch_id,'branch');
  INSERT INTO stopiq_student_versions SELECT r.organization_id,r.branch_id,s.id,rev,clock_timestamp() FROM students s
   WHERE s.organization_id=r.organization_id AND s.branch_id=r.branch_id
   ON CONFLICT(organization_id,branch_id,student_id) DO UPDATE SET revision=EXCLUDED.revision,updated_at=EXCLUDED.updated_at;
  FOR who IN SELECT subject FROM stopiq_transport_memberships WHERE organization_id=r.organization_id AND branch_id=r.branch_id ORDER BY subject LOOP
   PERFORM stopiq_refresh_identity(r.organization_id,r.branch_id,who);
  END LOOP;
  UPDATE stopiq_branch_versions SET ready=true WHERE organization_id=r.organization_id AND branch_id=r.branch_id;
 END LOOP;
END $$;

-- Event semantic fields are immutable even during delivery retries/operator redrive.
CREATE FUNCTION stopiq_immutable_event() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN
 IF (OLD.event_id,OLD.organization_id,OLD.branch_id,OLD.entity,OLD.student_id,OLD.subject,OLD.revision,OLD.occurred_at) IS DISTINCT FROM
    (NEW.event_id,NEW.organization_id,NEW.branch_id,NEW.entity,NEW.student_id,NEW.subject,NEW.revision,NEW.occurred_at) THEN RAISE EXCEPTION 'immutable_stopiq_event'; END IF;
 RETURN NEW;
END $$;
CREATE TRIGGER stopiq_immutable_event BEFORE UPDATE ON stopiq_outbox FOR EACH ROW EXECUTE FUNCTION stopiq_immutable_event();
