-- Additive transport boundary. No existing table/role changes. Capture defaults OFF.
CREATE TABLE stopiq_control (singleton boolean PRIMARY KEY DEFAULT true CHECK(singleton), capture_enabled boolean NOT NULL DEFAULT false);
INSERT INTO stopiq_control VALUES (true, false);
CREATE TABLE stopiq_branch_versions (
 organization_id uuid NOT NULL, branch_id uuid NOT NULL, revision bigint NOT NULL CHECK(revision BETWEEN 1 AND 9007199254740991),
 updated_at timestamptz NOT NULL DEFAULT now(), ready boolean NOT NULL DEFAULT false,
 PRIMARY KEY(organization_id, branch_id));
CREATE TABLE stopiq_student_versions (
 organization_id uuid NOT NULL, branch_id uuid NOT NULL, student_id uuid NOT NULL,
 revision bigint NOT NULL CHECK(revision BETWEEN 1 AND 9007199254740991), updated_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(organization_id, branch_id, student_id),
 FOREIGN KEY(organization_id,branch_id) REFERENCES stopiq_branch_versions);
CREATE TABLE stopiq_transport_memberships (
 organization_id uuid NOT NULL, branch_id uuid NOT NULL, subject uuid NOT NULL,
 role text NOT NULL CHECK(role IN ('transport_admin','driver','parent')), erp_role_at_grant text NOT NULL,
 active boolean NOT NULL DEFAULT true, granted_by uuid NOT NULL, granted_at timestamptz NOT NULL DEFAULT now(), revoked_at timestamptz,
 PRIMARY KEY(organization_id,branch_id,subject),
 FOREIGN KEY(organization_id,branch_id) REFERENCES stopiq_branch_versions);
CREATE TABLE stopiq_identity_counters (subject uuid PRIMARY KEY, revision bigint NOT NULL DEFAULT 0 CHECK(revision BETWEEN 0 AND 9007199254740991));
CREATE TABLE stopiq_identity_versions (
 organization_id uuid NOT NULL, branch_id uuid NOT NULL, subject uuid NOT NULL, revision bigint NOT NULL,
 fingerprint text NOT NULL, state jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(organization_id,branch_id,subject));
-- Scoped route/stop catalog is reviewed/imported from StopIQ; never inferred from arbitrary input.
CREATE TABLE stopiq_route_stops (
 organization_id uuid NOT NULL, branch_id uuid NOT NULL, academic_year_id uuid NOT NULL,
 route_id text NOT NULL CHECK(route_id ~ '^[A-Za-z0-9_-]{1,128}$'), stop_id text NOT NULL CHECK(stop_id ~ '^[A-Za-z0-9_-]{1,128}$'),
 revision bigint NOT NULL CHECK(revision > 0), active boolean NOT NULL DEFAULT true, reviewed_by uuid NOT NULL, reviewed_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(organization_id,branch_id,academic_year_id,route_id,stop_id),
 FOREIGN KEY(organization_id,branch_id) REFERENCES stopiq_branch_versions);
CREATE TABLE stopiq_student_transport (
 organization_id uuid NOT NULL, branch_id uuid NOT NULL, student_id uuid NOT NULL, academic_year_id uuid NOT NULL,
 route_id text NOT NULL, pickup_stop_id text NOT NULL, drop_stop_id text NOT NULL,
 status text NOT NULL CHECK(status IN ('active','inactive')), updated_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(organization_id,branch_id,student_id,academic_year_id),
 FOREIGN KEY(organization_id,branch_id,academic_year_id,route_id,pickup_stop_id) REFERENCES stopiq_route_stops,
 FOREIGN KEY(organization_id,branch_id,academic_year_id,route_id,drop_stop_id) REFERENCES stopiq_route_stops);
CREATE UNIQUE INDEX stopiq_one_active_assignment ON stopiq_student_transport(student_id,academic_year_id) WHERE status='active';
CREATE TABLE stopiq_service_credentials (
 key_id text PRIMARY KEY CHECK(key_id ~ '^[A-Za-z0-9_-]{1,64}$'), principal_id uuid NOT NULL,
 secret_hash text NOT NULL CHECK(secret_hash ~ '^[0-9a-f]{64}$'),
 capabilities text[] NOT NULL CHECK(capabilities <@ ARRAY['transport.read','transport.assignment.write','transport.identity.read']::text[] AND cardinality(capabilities)>0),
 not_before timestamptz NOT NULL, expires_at timestamptz NOT NULL, revoked_at timestamptz,
 created_by uuid NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), CHECK(expires_at > not_before));
CREATE TABLE stopiq_credential_scopes (
 key_id text NOT NULL REFERENCES stopiq_service_credentials ON DELETE CASCADE, organization_id uuid NOT NULL, branch_id uuid NOT NULL,
 PRIMARY KEY(key_id,organization_id,branch_id), FOREIGN KEY(organization_id,branch_id) REFERENCES stopiq_branch_versions);
CREATE TABLE stopiq_transport_commands (
 principal_id uuid NOT NULL, organization_id uuid NOT NULL, branch_id uuid NOT NULL, command_id text NOT NULL,
 body_hash text NOT NULL, result jsonb NOT NULL, created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(principal_id,organization_id,branch_id,command_id));
CREATE TABLE stopiq_outbox (
 event_id uuid PRIMARY KEY DEFAULT gen_random_uuid(), organization_id uuid NOT NULL, branch_id uuid NOT NULL,
 entity text NOT NULL CHECK(entity IN ('student','guardian','branch','class','studentTransport','identity')),
 student_id uuid, subject uuid, revision bigint NOT NULL, occurred_at timestamptz NOT NULL DEFAULT now(),
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','leased','delivered','dead')),
 attempts integer NOT NULL DEFAULT 0, next_attempt_at timestamptz NOT NULL DEFAULT now(), lease_owner uuid, lease_until timestamptz,
 last_error_code text, delivered_at timestamptz, created_at timestamptz NOT NULL DEFAULT now(),
 CHECK(entity <> 'identity' OR subject IS NOT NULL));
CREATE INDEX stopiq_outbox_ready ON stopiq_outbox(next_attempt_at,created_at) WHERE status IN ('pending','leased');
CREATE INDEX stopiq_outbox_scope_age ON stopiq_outbox(organization_id,branch_id,status,created_at);
CREATE TABLE stopiq_rate_limits (principal text PRIMARY KEY, window_start timestamptz NOT NULL, requests integer NOT NULL);
CREATE TABLE stopiq_audit (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, organization_id uuid, branch_id uuid,
 principal_id text, operation text NOT NULL, outcome text NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX stopiq_audit_scope_time ON stopiq_audit(organization_id,branch_id,created_at);

CREATE FUNCTION stopiq_bump_branch(org uuid, branch uuid, kind text, student uuid DEFAULT NULL) RETURNS bigint
LANGUAGE plpgsql AS $$ DECLARE rev bigint; BEGIN
 UPDATE stopiq_branch_versions SET revision=revision+1,updated_at=clock_timestamp()
 WHERE organization_id=org AND branch_id=branch RETURNING revision INTO rev;
 IF rev IS NULL THEN RETURN NULL; END IF;
 IF student IS NOT NULL THEN
  INSERT INTO stopiq_student_versions VALUES(org,branch,student,rev,clock_timestamp())
  ON CONFLICT(organization_id,branch_id,student_id) DO UPDATE SET revision=EXCLUDED.revision,updated_at=EXCLUDED.updated_at;
 ELSE
  UPDATE stopiq_student_versions SET revision=rev,updated_at=clock_timestamp() WHERE organization_id=org AND branch_id=branch;
 END IF;
 INSERT INTO stopiq_outbox(organization_id,branch_id,entity,student_id,revision) VALUES(org,branch,kind,student,rev);
 RETURN rev;
END $$;

-- Current DB authority and durable tombstones. Global subject lock orders revisions across scopes.
CREATE FUNCTION stopiq_refresh_identity(org uuid, branch uuid, who uuid) RETURNS jsonb LANGUAGE plpgsql AS $$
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

-- Explicit bootstrap only; no migration seeds or modifies master data.
CREATE FUNCTION stopiq_enroll_branch(org uuid, branch uuid) RETURNS void LANGUAGE plpgsql AS $$ BEGIN
 IF NOT EXISTS(SELECT 1 FROM branches b JOIN organizations o ON o.id=b.organization_id WHERE b.id=branch AND b.organization_id=org AND b.is_active AND o.is_active) THEN RAISE EXCEPTION 'invalid_scope'; END IF;
 INSERT INTO stopiq_branch_versions VALUES(org,branch,1,clock_timestamp(),false) ON CONFLICT DO NOTHING;
 INSERT INTO stopiq_student_versions SELECT org,branch,id,1,clock_timestamp() FROM students WHERE organization_id=org AND branch_id=branch ON CONFLICT DO NOTHING;
END $$;
