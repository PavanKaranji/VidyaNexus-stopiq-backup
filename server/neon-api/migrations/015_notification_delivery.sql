-- Additive inbox metadata and durable push outbox; existing notifications retained.
CREATE TABLE notice_dispatches (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 organization_id uuid NOT NULL REFERENCES organizations(id),
 branch_id uuid NOT NULL REFERENCES branches(id),
 actor_id uuid NOT NULL REFERENCES users(id),
 request_key uuid NOT NULL,
 payload jsonb NOT NULL,
 recipient_count integer NOT NULL DEFAULT 0,
 created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(actor_id,request_key)
);
ALTER TABLE notifications ADD COLUMN dispatch_id uuid REFERENCES notice_dispatches(id),
 ADD COLUMN read_at timestamptz, ADD COLUMN delivered_at timestamptz;
CREATE UNIQUE INDEX notifications_dispatch_recipient ON notifications(dispatch_id,user_id) WHERE dispatch_id IS NOT NULL;
CREATE INDEX notifications_inbox ON notifications(user_id,branch_id,created_at DESC,id);
CREATE TABLE push_devices (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES users(id),
 session_id uuid NOT NULL REFERENCES auth_sessions(id),
 token text NOT NULL UNIQUE CHECK(length(token) BETWEEN 20 AND 4096),
 platform text NOT NULL CHECK(platform IN ('android','ios','web')),
 is_active boolean NOT NULL DEFAULT true,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE notification_push_deliveries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 notification_id uuid NOT NULL REFERENCES notifications(id),
 device_id uuid NOT NULL REFERENCES push_devices(id),
 status text NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','sending','accepted','failed','cancelled')),
 attempts integer NOT NULL DEFAULT 0,
 next_attempt_at timestamptz NOT NULL DEFAULT now(),
 lease_until timestamptz,
 provider_message_id text,
 last_error text,
 accepted_at timestamptz,
 acknowledged_at timestamptz,
 UNIQUE(notification_id,device_id)
);
CREATE INDEX notification_push_pending ON notification_push_deliveries(next_attempt_at) WHERE status IN ('pending','sending');
