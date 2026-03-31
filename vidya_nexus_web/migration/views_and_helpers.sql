-- ============================================================================
-- Vidyanexus Helper Views and Functions
-- ============================================================================
-- Purpose: Utility views and stored procedures for common operations
--          INR formatting helpers and search utilities
-- ============================================================================

-- ============================================================================
-- INR FORMATTING VIEWS
-- ============================================================================

-- View: Students with formatted fees
CREATE OR REPLACE VIEW v_students_with_fees AS
SELECT
    s.id,
    s.student_id,
    s.full_name,
    s.class,
    s.section,
    s.parent_name,
    s.parent_phone,
    s.status,
    COALESCE(SUM(i.total_amount), 0) AS total_fees,
    COALESCE(SUM(i.paid_amount), 0) AS paid_fees,
    COALESCE(SUM(i.total_amount - i.paid_amount), 0) AS pending_fees
FROM students s
LEFT JOIN invoices i ON i.recipient_id = s.id AND i.recipient_type = 'student'
GROUP BY s.id;

-- View: Invoice summary with INR amounts
CREATE OR REPLACE VIEW v_invoice_summary AS
SELECT
    i.id,
    i.invoice_no,
    i.recipient_name,
    i.recipient_type,
    i.total_amount,
    i.paid_amount,
    (i.total_amount - i.paid_amount) AS balance,
    i.due_date,
    i.status,
    i.created_at,
    CASE
        WHEN i.status = 'paid' THEN 'Paid'
        WHEN i.due_date < CURDATE() AND i.status != 'paid' THEN 'Overdue'
        WHEN i.due_date = CURDATE() THEN 'Due Today'
        ELSE 'Pending'
    END AS payment_status_text
FROM invoices i;

-- View: Fee collection summary by academic year
CREATE OR REPLACE VIEW v_fee_collection_summary AS
SELECT
    ay.year AS academic_year,
    COUNT(DISTINCT i.id) AS total_invoices,
    SUM(i.total_amount) AS total_amount,
    SUM(i.paid_amount) AS collected_amount,
    SUM(i.total_amount - i.paid_amount) AS pending_amount,
    ROUND((SUM(i.paid_amount) / NULLIF(SUM(i.total_amount), 0)) * 100, 2) AS collection_percentage
FROM academic_years ay
LEFT JOIN invoices i ON i.academic_year_id = ay.id
GROUP BY ay.id, ay.year;

-- View: Vendor payments summary
CREATE OR REPLACE VIEW v_vendor_payments AS
SELECT
    v.id,
    v.vendor_code,
    v.vendor_name,
    v.vendor_type,
    COALESCE(SUM(i.total_amount), 0) AS total_billed,
    COALESCE(SUM(i.paid_amount), 0) AS total_paid,
    COALESCE(SUM(i.total_amount - i.paid_amount), 0) AS outstanding,
    v.status
FROM vendors v
LEFT JOIN invoices i ON i.recipient_id = v.id AND i.recipient_type = 'vendor'
GROUP BY v.id;

-- ============================================================================
-- STORED PROCEDURES
-- ============================================================================

-- Procedure: Format amount as INR string (for display purposes)
-- Usage: CALL format_inr_amount(1234.56, @formatted); SELECT @formatted;
DELIMITER //
CREATE PROCEDURE format_inr_amount(IN amount DECIMAL(10,2), OUT formatted VARCHAR(50))
BEGIN
    SET formatted = CONCAT('₹', FORMAT(amount, 2));
END//
DELIMITER ;

-- Procedure: Get student fee summary
DELIMITER //
CREATE PROCEDURE get_student_fee_summary(IN p_student_id CHAR(36))
BEGIN
    SELECT
        s.student_id,
        s.full_name,
        s.class,
        s.section,
        COUNT(i.id) AS total_invoices,
        COALESCE(SUM(i.total_amount), 0) AS total_fees,
        COALESCE(SUM(i.paid_amount), 0) AS paid_amount,
        COALESCE(SUM(i.total_amount - i.paid_amount), 0) AS pending_amount,
        CASE
            WHEN COALESCE(SUM(i.total_amount - i.paid_amount), 0) = 0 THEN 'Fully Paid'
            WHEN COALESCE(SUM(i.paid_amount), 0) = 0 THEN 'Unpaid'
            ELSE 'Partially Paid'
        END AS payment_status
    FROM students s
    LEFT JOIN invoices i ON i.recipient_id = s.id AND i.recipient_type = 'student'
    WHERE s.id = p_student_id
    GROUP BY s.id;
END//
DELIMITER ;

-- Procedure: Login verification
DELIMITER //
CREATE PROCEDURE verify_login(IN p_username VARCHAR(100), IN p_password_hash VARCHAR(255))
BEGIN
    DECLARE v_user_id CHAR(36);
    DECLARE v_status VARCHAR(20);
    DECLARE v_failed_attempts INT;
    DECLARE v_locked_until DATETIME;

    -- Get user details
    SELECT id, status, failed_login_attempts, locked_until
    INTO v_user_id, v_status, v_failed_attempts, v_locked_until
    FROM users
    WHERE username = p_username AND password_hash = p_password_hash;

    -- Check if user exists
    IF v_user_id IS NULL THEN
        -- Invalid credentials - increment failed attempts
        UPDATE users
        SET failed_login_attempts = failed_login_attempts + 1,
            locked_until = IF(failed_login_attempts >= 5, DATE_ADD(NOW(), INTERVAL 30 MINUTE), NULL)
        WHERE username = p_username;

        SELECT 'INVALID_CREDENTIALS' AS result;

    -- Check if account is locked
    ELSEIF v_status = 'locked' OR (v_locked_until IS NOT NULL AND v_locked_until > NOW()) THEN
        SELECT 'ACCOUNT_LOCKED' AS result;

    -- Check if account is inactive
    ELSEIF v_status != 'active' THEN
        SELECT 'ACCOUNT_INACTIVE' AS result;

    -- Successful login
    ELSE
        UPDATE users
        SET last_login = NOW(),
            failed_login_attempts = 0,
            locked_until = NULL
        WHERE id = v_user_id;

        SELECT
            'SUCCESS' AS result,
            u.id,
            u.username,
            u.user_type,
            u.staff_id,
            u.student_id,
            s.full_name AS staff_name,
            st.full_name AS student_name,
            u.must_change_password
        FROM users u
        LEFT JOIN staff s ON u.staff_id = s.id
        LEFT JOIN students st ON u.student_id = st.id
        WHERE u.id = v_user_id;
    END IF;
END//
DELIMITER ;

-- Procedure: Get dashboard stats
DELIMITER //
CREATE PROCEDURE get_dashboard_stats(IN p_user_type VARCHAR(50))
BEGIN
    IF p_user_type IN ('admin', 'management_head') THEN
        SELECT
            (SELECT COUNT(*) FROM students WHERE status = 'active') AS total_students,
            (SELECT COUNT(*) FROM staff WHERE status = 'active') AS total_staff,
            (SELECT COUNT(*) FROM invoices WHERE status IN ('pending', 'partially_paid')) AS pending_invoices,
            (SELECT COALESCE(SUM(total_amount - paid_amount), 0) FROM invoices WHERE status IN ('pending', 'partially_paid', 'overdue')) AS pending_fees,
            (SELECT COUNT(*) FROM complaints WHERE status IN ('open', 'in_progress')) AS open_complaints,
            (SELECT COUNT(*) FROM stock_items WHERE status = 'low_stock') AS low_stock_items;
    END IF;
END//
DELIMITER ;

-- Procedure: Search for $ symbol in text columns (for migration cleanup)
DELIMITER //
CREATE PROCEDURE find_dollar_symbols()
BEGIN
    -- Students table
    SELECT 'students' AS table_name, id, student_id,
           'medical_conditions' AS column_name, medical_conditions AS value
    FROM students WHERE medical_conditions LIKE '%$%'
    UNION ALL
    SELECT 'students', id, student_id, 'allergies', allergies
    FROM students WHERE allergies LIKE '%$%'

    -- Invoices table
    UNION ALL
    SELECT 'invoices', id, invoice_no, 'notes', notes
    FROM invoices WHERE notes LIKE '%$%'

    -- Complaints table
    UNION ALL
    SELECT 'complaints', id, ticket_no, 'description', description
    FROM complaints WHERE description LIKE '%$%'
    UNION ALL
    SELECT 'complaints', id, ticket_no, 'resolution', resolution
    FROM complaints WHERE resolution LIKE '%$%'

    -- Stock items
    UNION ALL
    SELECT 'stock_items', id, item_code, 'description', description
    FROM stock_items WHERE description LIKE '%$%'

    -- Vendors
    UNION ALL
    SELECT 'vendors', id, vendor_code, 'notes', notes
    FROM vendors WHERE notes LIKE '%$%';
END//
DELIMITER ;

-- Procedure: Replace $ with ₹ in text columns (ONLY text, not amounts)
DELIMITER //
CREATE PROCEDURE replace_dollar_with_inr()
BEGIN
    -- WARNING: This only replaces in TEXT/VARCHAR columns, NOT numeric amounts
    UPDATE students SET medical_conditions = REPLACE(medical_conditions, '$', '₹') WHERE medical_conditions LIKE '%$%';
    UPDATE students SET allergies = REPLACE(allergies, '$', '₹') WHERE allergies LIKE '%$%';
    UPDATE invoices SET notes = REPLACE(notes, '$', '₹') WHERE notes LIKE '%$%';
    UPDATE complaints SET description = REPLACE(description, '$', '₹') WHERE description LIKE '%$%';
    UPDATE complaints SET resolution = REPLACE(resolution, '$', '₹') WHERE resolution LIKE '%$%';
    UPDATE stock_items SET description = REPLACE(description, '$', '₹') WHERE description LIKE '%$%';
    UPDATE vendors SET notes = REPLACE(notes, '$', '₹') WHERE notes LIKE '%$%';

    SELECT 'Currency symbols replaced in text columns' AS result;
END//
DELIMITER ;

-- ============================================================================
-- HELPER FUNCTIONS
-- ============================================================================

-- Function: Get student's full name by ID
DELIMITER //
CREATE FUNCTION get_student_name(p_student_id CHAR(36))
RETURNS VARCHAR(200)
DETERMINISTIC
READS SQL DATA
BEGIN
    DECLARE student_name VARCHAR(200);
    SELECT full_name INTO student_name FROM students WHERE id = p_student_id;
    RETURN COALESCE(student_name, 'Unknown');
END//
DELIMITER ;

-- Function: Get staff full name by ID
DELIMITER //
CREATE FUNCTION get_staff_name(p_staff_id CHAR(36))
RETURNS VARCHAR(200)
DETERMINISTIC
READS SQL DATA
BEGIN
    DECLARE staff_name VARCHAR(200);
    SELECT full_name INTO staff_name FROM staff WHERE id = p_staff_id;
    RETURN COALESCE(staff_name, 'Unknown');
END//
DELIMITER ;

-- Function: Calculate age from DOB
DELIMITER //
CREATE FUNCTION calculate_age(p_dob DATE)
RETURNS INT
DETERMINISTIC
BEGIN
    RETURN TIMESTAMPDIFF(YEAR, p_dob, CURDATE());
END//
DELIMITER ;

-- Function: Get overdue days
DELIMITER //
CREATE FUNCTION get_overdue_days(p_due_date DATE)
RETURNS INT
DETERMINISTIC
BEGIN
    RETURN CASE
        WHEN p_due_date < CURDATE() THEN DATEDIFF(CURDATE(), p_due_date)
        ELSE 0
    END;
END//
DELIMITER ;

-- ============================================================================
-- UTILITY QUERIES (For Manual Execution)
-- ============================================================================

-- Find all numeric columns that might need INR formatting in display layer
-- Run this to identify which fields need frontend formatting
/*
SELECT
    TABLE_NAME,
    COLUMN_NAME,
    DATA_TYPE,
    COLUMN_TYPE
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_SCHEMA = DATABASE()
  AND DATA_TYPE IN ('decimal', 'numeric', 'float', 'double')
ORDER BY TABLE_NAME, ORDINAL_POSITION;
*/

-- Check for any $ symbols in the database (for cleanup)
-- CALL find_dollar_symbols();

-- Replace $ with ₹ in text columns only
-- CALL replace_dollar_with_inr();

-- Test INR formatting
-- CALL format_inr_amount(1234.56, @result); SELECT @result;

-- Get student fee summary
-- CALL get_student_fee_summary('student-uuid-here');

-- Get dashboard statistics
-- CALL get_dashboard_stats('admin');

-- ============================================================================
-- NOTES
-- ============================================================================
-- 1. Frontend should format all DECIMAL amounts using JavaScript:
--    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount)
--
-- 2. NEVER store ₹ symbol in DECIMAL columns - store only numeric values
--
-- 3. Use replace_dollar_with_inr() procedure ONLY ONCE after migration
--
-- 4. All views are optimized with indexes from schema_mysql.sql
--
-- 5. Stored procedures use DETERMINISTIC where appropriate for performance
-- ============================================================================
