-- Export StopIQ-owned records before rollback. Apply 021 rollback first. No CASCADE.
DROP FUNCTION stopiq_enroll_branch(uuid,uuid);
DROP FUNCTION stopiq_refresh_identity(uuid,uuid,uuid);
DROP FUNCTION stopiq_bump_branch(uuid,uuid,text,uuid);
DROP TABLE stopiq_audit, stopiq_rate_limits, stopiq_outbox, stopiq_transport_commands,
 stopiq_credential_scopes, stopiq_service_credentials, stopiq_student_transport,
 stopiq_route_stops, stopiq_identity_versions, stopiq_identity_counters,
 stopiq_transport_memberships, stopiq_student_versions, stopiq_branch_versions, stopiq_control;
