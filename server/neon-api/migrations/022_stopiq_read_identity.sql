-- B2.1: read current authority and compare with its captured revision without any writes.
-- STABLE functions cannot execute data modifications. POST issuance/capture owns refresh.
CREATE FUNCTION stopiq_read_identity(org uuid, branch uuid, who uuid) RETURNS jsonb STABLE LANGUAGE plpgsql AS $$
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
