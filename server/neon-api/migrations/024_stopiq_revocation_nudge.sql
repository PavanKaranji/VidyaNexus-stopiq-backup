-- PostgreSQL delivers NOTIFY only after COMMIT, and discards it on rollback.
-- Empty payload: no identity/tenant PII and repeated notifications coalesce per transaction.
-- Includes role/session/guardian changes even when the resulting identity is still active.
CREATE FUNCTION stopiq_notify_identity_outbox() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN
 IF NEW.entity='identity' AND (SELECT capture_enabled FROM stopiq_control WHERE singleton) THEN
  PERFORM pg_notify('stopiq_identity_outbox','');
 END IF;
 RETURN NULL;
END $$;
CREATE TRIGGER stopiq_notify_identity_outbox AFTER INSERT ON stopiq_outbox
 FOR EACH ROW EXECUTE FUNCTION stopiq_notify_identity_outbox();
