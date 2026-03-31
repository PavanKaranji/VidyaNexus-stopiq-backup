-- ============================================================================
-- Vidyanexus Sample Data
-- ============================================================================
-- Purpose: Seed database with sample data for testing
-- Usage: mysql -u username -p database_name < seed_sample.sql
-- ============================================================================

-- Clear existing sample data (if any)
SET FOREIGN_KEY_CHECKS = 0;
DELETE FROM complaints WHERE ticket_no LIKE 'SAMPLE%';
DELETE FROM payments WHERE payment_no LIKE 'SAMPLE%';
DELETE FROM invoice_items WHERE invoice_id IN (SELECT id FROM invoices WHERE invoice_no LIKE 'SAMPLE%');
DELETE FROM invoices WHERE invoice_no LIKE 'SAMPLE%';
DELETE FROM attendance WHERE student_id IN (SELECT id FROM students WHERE student_id LIKE 'SAMPLE%');
DELETE FROM students WHERE student_id LIKE 'SAMPLE%';
DELETE FROM users WHERE username LIKE 'sample%';
DELETE FROM staff WHERE staff_id LIKE 'SAMPLE%';
DELETE FROM fee_structures WHERE academic_year_id IN (SELECT id FROM academic_years WHERE year = '2024-2025');
DELETE FROM holidays WHERE academic_year_id IN (SELECT id FROM academic_years WHERE year = '2024-2025');
DELETE FROM timetable_entries WHERE academic_year_id IN (SELECT id FROM academic_years WHERE year = '2024-2025');
DELETE FROM academic_years WHERE year = '2024-2025';
DELETE FROM assets WHERE asset_code LIKE 'SAMPLE%';
DELETE FROM stock_items WHERE item_code LIKE 'SAMPLE%';
DELETE FROM vendors WHERE vendor_code LIKE 'SAMPLE%';
SET FOREIGN_KEY_CHECKS = 1;

-- ============================================================================
-- 1. ACADEMIC YEAR
-- ============================================================================

INSERT INTO academic_years (id, year, start_date, end_date, is_active)
VALUES
('ay-2024-2025-id', '2024-2025', '2024-04-01', '2025-03-31', 1);

-- ============================================================================
-- 2. STAFF
-- ============================================================================

INSERT INTO staff (id, staff_id, full_name, dob, gender, contact_phone, contact_email, role, department, designation, joining_date, status)
VALUES
('staff-001-id', 'SAMPLE-ST001', 'Dr. Anjali Verma', '1985-06-15', 'Female', '9876543210', 'anjali.verma@sample.com', 'Teacher', 'Mathematics', 'Senior Teacher', '2020-04-01', 'active'),
('staff-002-id', 'SAMPLE-ST002', 'Mr. Rajesh Kumar', '1980-03-22', 'Male', '9876543211', 'rajesh.kumar@sample.com', 'Principal', 'Administration', 'Principal', '2015-04-01', 'active'),
('staff-003-id', 'SAMPLE-ST003', 'Ms. Priya Sharma', '1990-11-10', 'Female', '9876543212', 'priya.sharma@sample.com', 'Teacher', 'Science', 'Teacher', '2021-06-15', 'active'),
('staff-004-id', 'SAMPLE-ST004', 'Mr. Amit Patel', '1988-08-05', 'Male', '9876543213', 'amit.patel@sample.com', 'Accounts', 'Accounts', 'Accountant', '2019-07-01', 'active'),
('staff-005-id', 'SAMPLE-ST005', 'Ms. Sneha Reddy', '1992-02-18', 'Female', '9876543214', 'sneha.reddy@sample.com', 'Store Staff', 'Administration', 'Store Manager', '2022-01-10', 'active');

-- ============================================================================
-- 3. USERS
-- ============================================================================

-- Password for all: 'password123' (bcrypt hashed)
-- In production, use proper bcrypt: password_hash('password123', PASSWORD_BCRYPT)
INSERT INTO users (id, username, password_hash, user_type, staff_id, status)
VALUES
('user-001-id', 'admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', 'staff-002-id', 'active'),
('user-002-id', 'sample-teacher1', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'staff', 'staff-001-id', 'active'),
('user-003-id', 'sample-teacher2', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'staff', 'staff-003-id', 'active'),
('user-004-id', 'sample-accounts', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'accounts', 'staff-004-id', 'active'),
('user-005-id', 'sample-store', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'store_staff', 'staff-005-id', 'active');

-- ============================================================================
-- 4. STUDENTS
-- ============================================================================

INSERT INTO students (
    id, student_id, full_name, dob, gender, blood_group, category,
    class, section, roll_no, admission_date, admission_type,
    parent_name, parent_phone, parent_email,
    emergency_contact_name, emergency_contact_phone, emergency_contact_relation,
    address_line1, city, state, pincode,
    photo_consent, data_consent, status
)
VALUES
('student-001-id', 'SAMPLE-STU001', 'Aarav Sharma', '2010-05-15', 'Male', 'O+', 'General', '8', 'A', '101', '2018-04-01', 'New', 'Mr. Vikram Sharma', '9123456789', 'vikram.sharma@example.com', 'Mrs. Meera Sharma', '9123456790', 'Mother', '123 MG Road', 'Mumbai', 'Maharashtra', '400001', 1, 1, 'active'),
('student-002-id', 'SAMPLE-STU002', 'Diya Patel', '2011-08-22', 'Female', 'A+', 'General', '7', 'B', '102', '2019-04-01', 'New', 'Mr. Karan Patel', '9123456791', 'karan.patel@example.com', 'Mrs. Neha Patel', '9123456792', 'Mother', '456 Park Street', 'Delhi', 'Delhi', '110001', 1, 1, 'active'),
('student-003-id', 'SAMPLE-STU003', 'Rohan Gupta', '2012-03-10', 'Male', 'B+', 'OBC', '6', 'A', '103', '2020-04-01', 'New', 'Mr. Suresh Gupta', '9123456793', 'suresh.gupta@example.com', 'Mrs. Anita Gupta', '9123456794', 'Mother', '789 Lake View', 'Bangalore', 'Karnataka', '560001', 1, 1, 'active'),
('student-004-id', 'SAMPLE-STU004', 'Ananya Singh', '2010-11-30', 'Female', 'AB+', 'General', '8', 'A', '104', '2018-04-01', 'New', 'Mr. Rajiv Singh', '9123456795', 'rajiv.singh@example.com', 'Mrs. Kavita Singh', '9123456796', 'Mother', '321 Hill Road', 'Pune', 'Maharashtra', '411001', 1, 1, 'active'),
('student-005-id', 'SAMPLE-STU005', 'Arjun Reddy', '2011-01-18', 'Male', 'O-', 'SC', '7', 'B', '105', '2019-04-01', 'New', 'Mr. Venkat Reddy', '9123456797', 'venkat.reddy@example.com', 'Mrs. Lakshmi Reddy', '9123456798', 'Mother', '654 Temple Street', 'Hyderabad', 'Telangana', '500001', 1, 1, 'active'),
('student-006-id', 'SAMPLE-STU006', 'Isha Mehta', '2012-07-25', 'Female', 'A-', 'General', '6', 'A', '106', '2020-04-01', 'New', 'Mr. Harsh Mehta', '9123456799', 'harsh.mehta@example.com', 'Mrs. Ritu Mehta', '9123456800', 'Mother', '987 Garden Avenue', 'Ahmedabad', 'Gujarat', '380001', 1, 1, 'active'),
('student-007-id', 'SAMPLE-STU007', 'Kabir Khan', '2010-09-05', 'Male', 'B-', 'General', '8', 'B', '107', '2018-04-01', 'New', 'Mr. Imran Khan', '9123456801', 'imran.khan@example.com', 'Mrs. Ayesha Khan', '9123456802', 'Mother', '147 Market Road', 'Chennai', 'Tamil Nadu', '600001', 1, 1, 'active'),
('student-008-id', 'SAMPLE-STU008', 'Naina Joshi', '2011-04-12', 'Female', 'O+', 'General', '7', 'A', '108', '2019-04-01', 'New', 'Mr. Anil Joshi', '9123456803', 'anil.joshi@example.com', 'Mrs. Sunita Joshi', '9123456804', 'Mother', '258 River Side', 'Kolkata', 'West Bengal', '700001', 1, 1, 'active'),
('student-009-id', 'SAMPLE-STU009', 'Vihaan Desai', '2012-12-20', 'Male', 'AB-', 'OBC', '5', 'A', '109', '2021-04-01', 'New', 'Mr. Prakash Desai', '9123456805', 'prakash.desai@example.com', 'Mrs. Priya Desai', '9123456806', 'Mother', '369 Station Road', 'Surat', 'Gujarat', '395001', 1, 1, 'active'),
('student-010-id', 'SAMPLE-STU010', 'Saanvi Malhotra', '2010-06-08', 'Female', 'A+', 'General', '8', 'A', '110', '2018-04-01', 'New', 'Mr. Kunal Malhotra', '9123456807', 'kunal.malhotra@example.com', 'Mrs. Deepika Malhotra', '9123456808', 'Mother', '741 Beach Road', 'Goa', 'Goa', '403001', 1, 1, 'active');

-- Parent users for testing
INSERT INTO users (id, username, password_hash, user_type, student_id, status)
VALUES
('user-parent-001', 'parent-aarav', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'parent', 'student-001-id', 'active'),
('user-parent-002', 'parent-diya', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'parent', 'student-002-id', 'active');

-- ============================================================================
-- 5. FEE STRUCTURES
-- ============================================================================

INSERT INTO fee_structures (id, academic_year_id, category, class, amount, fee_type, frequency)
VALUES
(UUID(), 'ay-2024-2025-id', 'Tuition Fee', '8', 50000.00, 'Mandatory', 'Yearly'),
(UUID(), 'ay-2024-2025-id', 'Transport Fee', '8', 15000.00, 'Optional', 'Yearly'),
(UUID(), 'ay-2024-2025-id', 'Lab Fee', '8', 5000.00, 'Mandatory', 'Yearly'),
(UUID(), 'ay-2024-2025-id', 'Library Fee', '8', 2000.00, 'Mandatory', 'Yearly'),
(UUID(), 'ay-2024-2025-id', 'Tuition Fee', '7', 45000.00, 'Mandatory', 'Yearly'),
(UUID(), 'ay-2024-2025-id', 'Tuition Fee', '6', 40000.00, 'Mandatory', 'Yearly'),
(UUID(), 'ay-2024-2025-id', 'Tuition Fee', '5', 35000.00, 'Mandatory', 'Yearly');

-- ============================================================================
-- 6. INVOICES
-- ============================================================================

INSERT INTO invoices (
    id, invoice_no, academic_year_id, recipient_type, recipient_id, recipient_name,
    total_amount, paid_amount, due_date, status, created_by
)
VALUES
('invoice-001-id', 'SAMPLE-INV-2024-001', 'ay-2024-2025-id', 'student', 'student-001-id', 'Aarav Sharma', 72000.00, 72000.00, '2024-06-30', 'paid', 'user-004-id'),
('invoice-002-id', 'SAMPLE-INV-2024-002', 'ay-2024-2025-id', 'student', 'student-002-id', 'Diya Patel', 52000.00, 26000.00, '2024-06-30', 'partially_paid', 'user-004-id'),
('invoice-003-id', 'SAMPLE-INV-2024-003', 'ay-2024-2025-id', 'student', 'student-003-id', 'Rohan Gupta', 47000.00, 0.00, '2024-06-30', 'overdue', 'user-004-id'),
('invoice-004-id', 'SAMPLE-INV-2024-004', 'ay-2024-2025-id', 'student', 'student-004-id', 'Ananya Singh', 72000.00, 36000.00, '2024-09-30', 'partially_paid', 'user-004-id'),
('invoice-005-id', 'SAMPLE-INV-2024-005', 'ay-2024-2025-id', 'student', 'student-005-id', 'Arjun Reddy', 52000.00, 52000.00, '2024-06-30', 'paid', 'user-004-id');

-- Invoice Items
INSERT INTO invoice_items (id, invoice_id, description, quantity, unit_price, total_price)
VALUES
(UUID(), 'invoice-001-id', 'Tuition Fee - Class 8', 1, 50000.00, 50000.00),
(UUID(), 'invoice-001-id', 'Transport Fee', 1, 15000.00, 15000.00),
(UUID(), 'invoice-001-id', 'Lab Fee', 1, 5000.00, 5000.00),
(UUID(), 'invoice-001-id', 'Library Fee', 1, 2000.00, 2000.00),
(UUID(), 'invoice-002-id', 'Tuition Fee - Class 7', 1, 45000.00, 45000.00),
(UUID(), 'invoice-002-id', 'Lab Fee', 1, 5000.00, 5000.00),
(UUID(), 'invoice-002-id', 'Library Fee', 1, 2000.00, 2000.00);

-- ============================================================================
-- 7. PAYMENTS
-- ============================================================================

INSERT INTO payments (id, payment_no, invoice_id, amount, payment_date, payment_mode, transaction_id, received_by, status)
VALUES
(UUID(), 'SAMPLE-PAY-001', 'invoice-001-id', 72000.00, '2024-05-15', 'UPI', 'UPI-TXN-123456', 'user-004-id', 'completed'),
(UUID(), 'SAMPLE-PAY-002', 'invoice-002-id', 26000.00, '2024-05-20', 'Bank Transfer', 'NEFT-789012', 'user-004-id', 'completed'),
(UUID(), 'SAMPLE-PAY-003', 'invoice-004-id', 36000.00, '2024-06-10', 'Cash', NULL, 'user-004-id', 'completed'),
(UUID(), 'SAMPLE-PAY-004', 'invoice-005-id', 52000.00, '2024-05-25', 'Cheque', 'CHQ-456789', 'user-004-id', 'completed');

-- ============================================================================
-- 8. VENDORS
-- ============================================================================

INSERT INTO vendors (id, vendor_code, vendor_name, vendor_type, contact_person, phone, email, city, state, gstin, status)
VALUES
('vendor-001-id', 'SAMPLE-VEN001', 'ABC Stationery Supplies', 'Stationery', 'Mr. Ramesh', '9876540001', 'sales@abcstation.com', 'Mumbai', 'Maharashtra', '27AABCU9603R1ZV', 'active'),
('vendor-002-id', 'SAMPLE-VEN002', 'Modern Furniture Co.', 'Furniture', 'Ms. Shweta', '9876540002', 'contact@modernfurn.com', 'Delhi', 'Delhi', '07AABCU9603R1ZW', 'active'),
('vendor-003-id', 'SAMPLE-VEN003', 'TechPro Electronics', 'Electronics', 'Mr. Anil', '9876540003', 'info@techpro.com', 'Bangalore', 'Karnataka', '29AABCU9603R1ZX', 'active');

-- ============================================================================
-- 9. STOCK ITEMS
-- ============================================================================

INSERT INTO stock_items (
    id, item_code, item_name, category, description, unit,
    quantity_in_stock, min_stock_level, unit_price, vendor_id, status
)
VALUES
('stock-001-id', 'SAMPLE-STK001', 'A4 Paper', 'Stationery', 'White A4 size paper, 500 sheets per ream', 'Ream', 150, 50, 250.00, 'vendor-001-id', 'available'),
('stock-002-id', 'SAMPLE-STK002', 'Whiteboard Markers', 'Stationery', 'Blue whiteboard markers, box of 10', 'Box', 30, 20, 150.00, 'vendor-001-id', 'available'),
('stock-003-id', 'SAMPLE-STK003', 'Student Desk', 'Furniture', 'Wooden student desk with storage', 'Pieces', 15, 10, 3500.00, 'vendor-002-id', 'low_stock'),
('stock-004-id', 'SAMPLE-STK004', 'Lab Microscope', 'Lab Equipment', 'Digital microscope 400x magnification', 'Pieces', 12, 5, 15000.00, 'vendor-003-id', 'available'),
('stock-005-id', 'SAMPLE-STK005', 'Sports Cricket Bat', 'Sports', 'Kashmir willow cricket bat, full size', 'Pieces', 8, 10, 2500.00, NULL, 'low_stock');

-- ============================================================================
-- 10. ASSETS
-- ============================================================================

INSERT INTO assets (
    id, asset_code, asset_name, category, purchase_date, purchase_price,
    current_value, location, vendor_id, status
)
VALUES
('asset-001-id', 'SAMPLE-AST001', 'Projector - Classroom A', 'Electronics', '2023-04-01', 45000.00, 40000.00, 'Classroom A - Ground Floor', 'vendor-003-id', 'active'),
('asset-002-id', 'SAMPLE-AST002', 'Computer Lab - Desktop 01', 'Electronics', '2022-08-15', 35000.00, 28000.00, 'Computer Lab - First Floor', 'vendor-003-id', 'active'),
('asset-003-id', 'SAMPLE-AST003', 'School Bus - KA01AB1234', 'Vehicles', '2020-06-10', 1200000.00, 900000.00, 'School Parking', NULL, 'active'),
('asset-004-id', 'SAMPLE-AST004', 'Library Bookshelves', 'Furniture', '2021-01-20', 85000.00, 70000.00, 'Library - Second Floor', 'vendor-002-id', 'active');

-- ============================================================================
-- 11. COMPLAINTS
-- ============================================================================

INSERT INTO complaints (
    id, ticket_no, title, description, category, priority, status,
    raised_by, raised_by_name, raised_by_type, assigned_to
)
VALUES
('complaint-001-id', 'SAMPLE-COMP-001', 'Broken desk in classroom', 'The desk in classroom 8A needs repair. One leg is broken.', 'Infrastructure', 'High', 'in_progress', 'user-parent-001', 'Mr. Vikram Sharma', 'parent', 'user-001-id'),
('complaint-002-id', 'SAMPLE-COMP-002', 'Transport timing issue', 'Bus #3 is consistently late by 15 minutes every morning.', 'Transport', 'Medium', 'open', 'user-parent-002', 'Mr. Karan Patel', 'parent', 'user-001-id'),
('complaint-003-id', 'SAMPLE-COMP-003', 'Lab equipment not working', 'Chemistry lab microscope needs calibration.', 'Infrastructure', 'Low', 'resolved', 'user-002-id', 'Dr. Anjali Verma', 'staff', 'user-005-id');

-- ============================================================================
-- 12. HOLIDAYS
-- ============================================================================

INSERT INTO holidays (id, academic_year_id, holiday_date, holiday_name, holiday_type)
VALUES
(UUID(), 'ay-2024-2025-id', '2024-08-15', 'Independence Day', 'National'),
(UUID(), 'ay-2024-2025-id', '2024-10-02', 'Gandhi Jayanti', 'National'),
(UUID(), 'ay-2024-2025-id', '2024-10-24', 'Dussehra', 'Festival'),
(UUID(), 'ay-2024-2025-id', '2024-11-12', 'Diwali', 'Festival'),
(UUID(), 'ay-2024-2025-id', '2024-12-25', 'Christmas', 'Festival'),
(UUID(), 'ay-2024-2025-id', '2025-01-26', 'Republic Day', 'National'),
(UUID(), 'ay-2024-2025-id', '2025-03-08', 'Holi', 'Festival');

-- ============================================================================
-- 13. ATTENDANCE (Sample for last 5 days)
-- ============================================================================

INSERT INTO attendance (id, academic_year_id, student_id, attendance_date, status, marked_by)
SELECT
    UUID(),
    'ay-2024-2025-id',
    s.id,
    CURDATE() - INTERVAL d.day DAY,
    CASE WHEN RAND() > 0.1 THEN 'present' ELSE 'absent' END,
    'user-002-id'
FROM students s
CROSS JOIN (
    SELECT 0 AS day UNION SELECT 1 UNION SELECT 2 UNION SELECT 3 UNION SELECT 4
) d
WHERE s.student_id LIKE 'SAMPLE%';

-- ============================================================================
-- SAMPLE DATA COMPLETE
-- ============================================================================
-- Summary:
-- - 5 Staff members (Admin, Principal, 2 Teachers, Store Manager)
-- - 7 System users (admin, staff, accounts, store, 2 parents)
-- - 10 Students (Classes 5-8)
-- - 5 Invoices (with items and payments)
-- - 3 Vendors
-- - 5 Stock items
-- - 4 Assets
-- - 3 Complaints
-- - 7 Holidays
-- - 5 days of attendance for all students
-- ============================================================================
