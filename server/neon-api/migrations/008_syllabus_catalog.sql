-- Fixed reference IDs used by the existing board templates; no tenant data changes.
INSERT INTO syllabus_boards (id, name, description, is_active) VALUES
('10000000-0000-0000-0000-000000000001', 'CBSE', 'CBSE subject template', true),
('10000000-0000-0000-0000-000000000002', 'ICSE', 'ICSE subject template', true),
('10000000-0000-0000-0000-000000000003', 'IGCSE', 'IGCSE subject template', true),
('10000000-0000-0000-0000-000000000004', 'Karnataka State Board', 'Karnataka State subject template', true)
ON CONFLICT (id) DO NOTHING;
