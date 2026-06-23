-- Vidya Nexus Seed Data — Updated with timestamps and correct UIDs

-- 1. Organization
INSERT INTO organizations (id, name, created_at) VALUES ('a0000000-0000-0000-0000-000000000001', 'Vidya International Academy', now());

-- 2. Branch
INSERT INTO branches (id, organization_id, name, address) VALUES ('b0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', 'Main Campus', '123 Education Lane, Bengaluru, Karnataka 560001');

-- 3. Users (one at a time for shell compatibility)
INSERT INTO users (id, firebase_uid, organization_id, branch_id, name, email, role, is_active, created_at) VALUES ('c0000000-0000-0000-0000-000000000001', 'rLHSXN3t2PaLIqbWoSgQvBLIe6L2', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Platform Admin', 'admin@vidyanexus.com', 'platform_admin', true, now());

INSERT INTO users (id, firebase_uid, organization_id, branch_id, name, email, role, is_active, created_at) VALUES ('c0000000-0000-0000-0000-000000000002', 'v7LMw1A5J7XfiiI1ROOopwXLABA2', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Dr. Suresh Menon', 'principal@vidyanexus.com', 'principal', true, now());

INSERT INTO users (id, firebase_uid, organization_id, branch_id, name, email, role, is_active, created_at) VALUES ('c0000000-0000-0000-0000-000000000003', 'Cy5ju4JW0WalUrk2vStmwjZU1nt1', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Meera Iyer', 'accounts@vidyanexus.com', 'accountant', true, now());

INSERT INTO users (id, firebase_uid, organization_id, branch_id, name, email, role, is_active, created_at) VALUES ('c0000000-0000-0000-0000-000000000004', '4Yj6FhNlaJNagPTX6BQrMmLIySz1', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Priya Sharma', 'teacher1@vidyanexus.com', 'teacher', true, now());

INSERT INTO users (id, firebase_uid, organization_id, branch_id, name, email, role, is_active, created_at) VALUES ('c0000000-0000-0000-0000-000000000005', '3flCPH6TX1g39jOoL2EsaQWv0ZF3', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Rahul Verma', 'teacher2@vidyanexus.com', 'teacher', true, now());

INSERT INTO users (id, firebase_uid, organization_id, branch_id, name, email, role, is_active, created_at) VALUES ('c0000000-0000-0000-0000-000000000006', 'FIo8MY20EjhHGmFjN9Vrz3AHSPo2', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Anjali Desai', 'teacher3@vidyanexus.com', 'teacher', true, now());

INSERT INTO users (id, firebase_uid, organization_id, branch_id, name, email, role, is_active, created_at) VALUES ('c0000000-0000-0000-0000-000000000007', 'Mn3R3R15kkXkCr6xQZES4i0ONl22', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Vikram Mehta', 'parent1@vidyanexus.com', 'parent', true, now());

INSERT INTO users (id, firebase_uid, organization_id, branch_id, name, email, role, is_active, created_at) VALUES ('c0000000-0000-0000-0000-000000000008', 'fxP7cO1iuySzRSMDoaQw1BBW8UK2', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Sunita Reddy', 'parent2@vidyanexus.com', 'parent', true, now());

INSERT INTO users (id, firebase_uid, organization_id, branch_id, name, email, role, is_active, created_at) VALUES ('c0000000-0000-0000-0000-000000000009', '7Afy3a0eHYMwrPoo1ZPjBZNOopD2', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Ramesh Kumar', 'parent3@vidyanexus.com', 'parent', true, now());

INSERT INTO users (id, firebase_uid, organization_id, branch_id, name, email, role, is_active, created_at) VALUES ('c0000000-0000-0000-0000-00000000000a', 'w7HrAWAru5M3jcZcnw6oBTTZImy2', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Lakshmi Nair', 'parent4@vidyanexus.com', 'parent', true, now());

INSERT INTO users (id, firebase_uid, organization_id, branch_id, name, email, role, is_active, created_at) VALUES ('c0000000-0000-0000-0000-00000000000b', 'OGhWshuX36PpFk1W3kKZyMgRbt32', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Deepak Gupta', 'parent5@vidyanexus.com', 'parent', true, now());

-- 4. Academic Year
INSERT INTO academic_years (id, organization_id, branch_id, name, start_date, end_date, is_active) VALUES ('d0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', '2025-2026', '2025-06-01', '2026-04-30', true);

-- 5. Classes
INSERT INTO classes (id, organization_id, branch_id, academic_year_id, grade, section, class_teacher_id) VALUES ('e0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001', 1, 'A', 'c0000000-0000-0000-0000-000000000004');

INSERT INTO classes (id, organization_id, branch_id, academic_year_id, grade, section, class_teacher_id) VALUES ('e0000000-0000-0000-0000-000000000002', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001', 2, 'A', 'c0000000-0000-0000-0000-000000000005');

INSERT INTO classes (id, organization_id, branch_id, academic_year_id, grade, section, class_teacher_id) VALUES ('e0000000-0000-0000-0000-000000000003', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001', 3, 'A', 'c0000000-0000-0000-0000-000000000006');

INSERT INTO classes (id, organization_id, branch_id, academic_year_id, grade, section) VALUES ('e0000000-0000-0000-0000-000000000004', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001', 1, 'B');

INSERT INTO classes (id, organization_id, branch_id, academic_year_id, grade, section) VALUES ('e0000000-0000-0000-0000-000000000005', 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001', 2, 'B');

-- 6. Staff
INSERT INTO staff (id, user_id, designation, is_class_teacher) VALUES (gen_random_uuid(), 'c0000000-0000-0000-0000-000000000002', 'Principal', false);
INSERT INTO staff (id, user_id, designation, is_class_teacher) VALUES (gen_random_uuid(), 'c0000000-0000-0000-0000-000000000003', 'Accounts Manager', false);
INSERT INTO staff (id, user_id, designation, is_class_teacher) VALUES (gen_random_uuid(), 'c0000000-0000-0000-0000-000000000004', 'Primary Teacher', true);
INSERT INTO staff (id, user_id, designation, is_class_teacher) VALUES (gen_random_uuid(), 'c0000000-0000-0000-0000-000000000005', 'Primary Teacher', true);
INSERT INTO staff (id, user_id, designation, is_class_teacher) VALUES (gen_random_uuid(), 'c0000000-0000-0000-0000-000000000006', 'Primary Teacher', true);

-- 7. Students
INSERT INTO students (id, organization_id, branch_id, class_id, parent_id, name, dob) VALUES (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000007', 'Arjun Mehta', '2018-03-15');
INSERT INTO students (id, organization_id, branch_id, class_id, parent_id, name, dob) VALUES (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000008', 'Ananya Reddy', '2018-07-22');
INSERT INTO students (id, organization_id, branch_id, class_id, parent_id, name, dob) VALUES (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-000000000009', 'Kabir Kumar', '2017-01-10');
INSERT INTO students (id, organization_id, branch_id, class_id, parent_id, name, dob) VALUES (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-00000000000a', 'Meera Nair', '2017-06-05');
INSERT INTO students (id, organization_id, branch_id, class_id, parent_id, name, dob) VALUES (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000003', 'c0000000-0000-0000-0000-00000000000b', 'Rohan Gupta', '2016-11-20');
INSERT INTO students (id, organization_id, branch_id, class_id, parent_id, name, dob) VALUES (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000003', 'c0000000-0000-0000-0000-000000000007', 'Priya Mehta', '2016-02-28');
INSERT INTO students (id, organization_id, branch_id, class_id, parent_id, name, dob) VALUES (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000004', 'c0000000-0000-0000-0000-000000000008', 'Siddharth Reddy', '2018-09-12');
INSERT INTO students (id, organization_id, branch_id, class_id, parent_id, name, dob) VALUES (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000005', 'c0000000-0000-0000-0000-000000000009', 'Aisha Kumar', '2017-04-18');

-- 8. Fee Configs
INSERT INTO fee_configs (id, organization_id, branch_id, name, amount, frequency, is_active) VALUES (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Tuition Fee', 45000, 'yearly', true);
INSERT INTO fee_configs (id, organization_id, branch_id, name, amount, frequency, is_active) VALUES (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Lab Fee', 5000, 'yearly', true);
INSERT INTO fee_configs (id, organization_id, branch_id, name, amount, frequency, is_active) VALUES (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Transport Fee', 2000, 'monthly', true);
INSERT INTO fee_configs (id, organization_id, branch_id, name, amount, frequency, is_active) VALUES (gen_random_uuid(), 'a0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001', 'Activity Fee', 3000, 'yearly', true);

-- 9. Holidays
INSERT INTO holidays (id, branch_id, title, date) VALUES (gen_random_uuid(), 'b0000000-0000-0000-0000-000000000001', 'Republic Day', '2026-01-26');
INSERT INTO holidays (id, branch_id, title, date) VALUES (gen_random_uuid(), 'b0000000-0000-0000-0000-000000000001', 'Holi', '2026-03-17');
INSERT INTO holidays (id, branch_id, title, date) VALUES (gen_random_uuid(), 'b0000000-0000-0000-0000-000000000001', 'Good Friday', '2026-04-03');
INSERT INTO holidays (id, branch_id, title, date) VALUES (gen_random_uuid(), 'b0000000-0000-0000-0000-000000000001', 'Independence Day', '2025-08-15');
INSERT INTO holidays (id, branch_id, title, date) VALUES (gen_random_uuid(), 'b0000000-0000-0000-0000-000000000001', 'Gandhi Jayanti', '2025-10-02');
INSERT INTO holidays (id, branch_id, title, date) VALUES (gen_random_uuid(), 'b0000000-0000-0000-0000-000000000001', 'Diwali', '2025-10-20');
INSERT INTO holidays (id, branch_id, title, date) VALUES (gen_random_uuid(), 'b0000000-0000-0000-0000-000000000001', 'Christmas', '2025-12-25');

-- 10. Events
INSERT INTO events (id, branch_id, title, description, event_date) VALUES (gen_random_uuid(), 'b0000000-0000-0000-0000-000000000001', 'Annual Day', 'Annual celebration with cultural programs', '2026-02-15');
INSERT INTO events (id, branch_id, title, description, event_date) VALUES (gen_random_uuid(), 'b0000000-0000-0000-0000-000000000001', 'Science Fair', 'Student science project exhibition', '2026-01-20');
INSERT INTO events (id, branch_id, title, description, event_date) VALUES (gen_random_uuid(), 'b0000000-0000-0000-0000-000000000001', 'Sports Day', 'Inter-class sports competition', '2025-12-10');
INSERT INTO events (id, branch_id, title, description, event_date) VALUES (gen_random_uuid(), 'b0000000-0000-0000-0000-000000000001', 'Parent-Teacher Meeting', 'Mid-year PTM for all classes', '2025-11-15');
