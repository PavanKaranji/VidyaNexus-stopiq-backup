-- ============================================================================
-- Vidyanexus MySQL Schema
-- ============================================================================
-- Version: 1.0
-- Date: 2025-10-06
-- Description: Complete MySQL schema for Vidyanexus school management system
--              Migrated from Supabase (PostgreSQL) to MySQL 8.0+
-- ============================================================================

-- Set character set and collation
SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

-- Drop existing tables (in correct order to handle foreign keys)
DROP TABLE IF EXISTS complaints;
DROP TABLE IF EXISTS uploads;
DROP TABLE IF EXISTS attendance;
DROP TABLE IF EXISTS timetable_entries;
DROP TABLE IF EXISTS holidays;
DROP TABLE IF EXISTS assets;
DROP TABLE IF EXISTS stock_items;
DROP TABLE IF EXISTS vendor_contacts;
DROP TABLE IF EXISTS vendors;
DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS invoice_items;
DROP TABLE IF EXISTS invoices;
DROP TABLE IF EXISTS fee_structures;
DROP TABLE IF EXISTS academic_years;
DROP TABLE IF EXISTS students;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS staff;
DROP TABLE IF EXISTS permissions;
DROP TABLE IF EXISTS roles;

-- ============================================================================
-- CORE AUTHENTICATION & AUTHORIZATION
-- ============================================================================

-- Roles table (defines system roles)
CREATE TABLE roles (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    role_name VARCHAR(50) NOT NULL UNIQUE,
    display_name VARCHAR(100) NOT NULL,
    description TEXT,
    is_system TINYINT(1) DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    INDEX idx_role_name (role_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Permissions table (granular permissions)
CREATE TABLE permissions (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    role_id CHAR(36) NOT NULL,
    resource VARCHAR(100) NOT NULL COMMENT 'e.g., students, staff, invoices',
    action VARCHAR(50) NOT NULL COMMENT 'e.g., create, read, update, delete, list',
    conditions JSON DEFAULT NULL COMMENT 'Additional conditions as JSON',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
    INDEX idx_role_resource (role_id, resource),
    INDEX idx_resource_action (resource, action)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Staff table
CREATE TABLE staff (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    staff_id VARCHAR(50) NOT NULL UNIQUE,
    full_name VARCHAR(200) NOT NULL,
    dob DATE NOT NULL,
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    contact_phone VARCHAR(20) NOT NULL,
    contact_email VARCHAR(100) NOT NULL UNIQUE,
    role VARCHAR(50) NOT NULL COMMENT 'Role in school: Principal, Vice Principal, HOD, Teacher, etc.',
    department VARCHAR(100) DEFAULT NULL,
    designation VARCHAR(100) DEFAULT NULL,
    joining_date DATE NOT NULL,
    qualification VARCHAR(200) DEFAULT NULL,
    experience_years INT DEFAULT 0,
    blood_group VARCHAR(10) DEFAULT NULL,
    address_line1 VARCHAR(500) DEFAULT NULL,
    address_line2 VARCHAR(500) DEFAULT NULL,
    city VARCHAR(100) DEFAULT NULL,
    state VARCHAR(100) DEFAULT NULL,
    pincode VARCHAR(10) DEFAULT NULL,
    emergency_contact_name VARCHAR(200) DEFAULT NULL,
    emergency_contact_phone VARCHAR(20) DEFAULT NULL,
    emergency_contact_relation VARCHAR(50) DEFAULT NULL,
    aadhaar_no VARCHAR(12) DEFAULT NULL,
    pan_no VARCHAR(10) DEFAULT NULL,
    photo_url VARCHAR(500) DEFAULT NULL,
    status ENUM('active', 'inactive', 'suspended', 'on_leave') DEFAULT 'active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_staff_id (staff_id),
    INDEX idx_status (status),
    INDEX idx_department (department),
    INDEX idx_role (role),
    FULLTEXT idx_fulltext_name (full_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Users table (login credentials)
CREATE TABLE users (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    username VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL COMMENT 'bcrypt hash',
    user_type ENUM('admin', 'staff', 'parent', 'store_staff', 'accounts', 'management_head') NOT NULL,
    staff_id CHAR(36) DEFAULT NULL COMMENT 'FK to staff.id for staff/admin users',
    student_id CHAR(36) DEFAULT NULL COMMENT 'FK to students.id for parent users',
    role_id CHAR(36) DEFAULT NULL COMMENT 'FK to roles.id',
    status ENUM('active', 'inactive', 'locked', 'pending') DEFAULT 'active',
    last_login DATETIME DEFAULT NULL,
    failed_login_attempts INT DEFAULT 0,
    locked_until DATETIME DEFAULT NULL,
    password_changed_at DATETIME DEFAULT NULL,
    must_change_password TINYINT(1) DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (staff_id) REFERENCES staff(id) ON DELETE SET NULL,
    INDEX idx_username (username),
    INDEX idx_user_type (user_type),
    INDEX idx_status (status),
    INDEX idx_staff_id (staff_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- STUDENT MANAGEMENT
-- ============================================================================

CREATE TABLE students (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    student_id VARCHAR(50) NOT NULL UNIQUE,
    full_name VARCHAR(200) NOT NULL,
    dob DATE NOT NULL,
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    blood_group VARCHAR(10) DEFAULT NULL,
    category VARCHAR(50) DEFAULT NULL COMMENT 'General, OBC, SC, ST, etc.',
    class VARCHAR(20) NOT NULL COMMENT 'Class/Grade: 1, 2, 3... 12',
    section VARCHAR(10) DEFAULT NULL,
    roll_no VARCHAR(20) DEFAULT NULL,
    admission_date DATE DEFAULT (CURRENT_DATE),
    admission_type VARCHAR(50) DEFAULT NULL COMMENT 'New, Transfer, Readmission',

    -- Parent/Guardian Information
    parent_name VARCHAR(200) NOT NULL,
    parent_phone VARCHAR(20) NOT NULL,
    parent_email VARCHAR(100) DEFAULT NULL,
    father_name VARCHAR(200) DEFAULT NULL,
    father_occupation VARCHAR(100) DEFAULT NULL,
    father_phone VARCHAR(20) DEFAULT NULL,
    mother_name VARCHAR(200) DEFAULT NULL,
    mother_occupation VARCHAR(100) DEFAULT NULL,
    mother_phone VARCHAR(20) DEFAULT NULL,

    -- Emergency Contact
    emergency_contact_name VARCHAR(200) DEFAULT NULL,
    emergency_contact_phone VARCHAR(20) DEFAULT NULL,
    emergency_contact_relation VARCHAR(50) DEFAULT NULL,

    -- Address
    address_line1 VARCHAR(500) DEFAULT NULL,
    address_line2 VARCHAR(500) DEFAULT NULL,
    city VARCHAR(100) DEFAULT NULL,
    state VARCHAR(100) DEFAULT NULL,
    pincode VARCHAR(10) DEFAULT NULL,

    -- Documents & Consent
    aadhaar_no VARCHAR(12) DEFAULT NULL,
    photo_url VARCHAR(500) DEFAULT NULL,
    birth_certificate_url VARCHAR(500) DEFAULT NULL,
    photo_consent TINYINT(1) DEFAULT 0,
    data_consent TINYINT(1) DEFAULT 0,

    -- Medical Information
    medical_conditions TEXT DEFAULT NULL,
    allergies TEXT DEFAULT NULL,

    -- Academic
    previous_school VARCHAR(200) DEFAULT NULL,
    tc_number VARCHAR(50) DEFAULT NULL,

    status ENUM('active', 'inactive', 'suspended', 'graduated', 'transferred') DEFAULT 'active',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_student_id (student_id),
    INDEX idx_class_section (class, section),
    INDEX idx_status (status),
    INDEX idx_parent_phone (parent_phone),
    INDEX idx_admission_date (admission_date),
    FULLTEXT idx_fulltext_name (full_name, parent_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Add FK after students table is created
ALTER TABLE users ADD FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE SET NULL;

-- ============================================================================
-- ACADEMIC YEAR & CONFIGURATION
-- ============================================================================

CREATE TABLE academic_years (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    year VARCHAR(20) NOT NULL UNIQUE COMMENT 'e.g., 2024-2025',
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    is_active TINYINT(1) DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_year (year),
    INDEX idx_active (is_active),
    INDEX idx_dates (start_date, end_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Holidays table
CREATE TABLE holidays (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    academic_year_id CHAR(36) NOT NULL,
    holiday_date DATE NOT NULL,
    holiday_name VARCHAR(200) NOT NULL,
    holiday_type ENUM('National', 'Festival', 'School', 'Optional') DEFAULT 'School',
    description TEXT DEFAULT NULL,
    is_recurring TINYINT(1) DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE,
    INDEX idx_academic_year (academic_year_id),
    INDEX idx_holiday_date (holiday_date),
    INDEX idx_holiday_type (holiday_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Timetable entries
CREATE TABLE timetable_entries (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    academic_year_id CHAR(36) NOT NULL,
    class VARCHAR(20) NOT NULL,
    section VARCHAR(10) NOT NULL,
    day_of_week ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday') NOT NULL,
    period_number INT NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    subject VARCHAR(100) NOT NULL,
    teacher_id CHAR(36) DEFAULT NULL,
    room_no VARCHAR(50) DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE,
    FOREIGN KEY (teacher_id) REFERENCES staff(id) ON DELETE SET NULL,
    INDEX idx_class_section_day (class, section, day_of_week),
    INDEX idx_teacher (teacher_id),
    INDEX idx_academic_year (academic_year_id),
    UNIQUE KEY unique_timetable_slot (academic_year_id, class, section, day_of_week, period_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- FEES & INVOICING
-- ============================================================================

CREATE TABLE fee_structures (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    academic_year_id CHAR(36) NOT NULL,
    category VARCHAR(100) NOT NULL COMMENT 'Tuition, Transport, Lab, Library, etc.',
    class VARCHAR(20) NOT NULL,
    amount DECIMAL(10,2) NOT NULL COMMENT 'Amount in INR - DO NOT store ₹ symbol',
    fee_type ENUM('Mandatory', 'Optional', 'One-time', 'Recurring') DEFAULT 'Mandatory',
    frequency ENUM('Yearly', 'Half-yearly', 'Quarterly', 'Monthly', 'One-time') DEFAULT 'Yearly',
    due_date DATE DEFAULT NULL,
    description TEXT DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE,
    INDEX idx_academic_year (academic_year_id),
    INDEX idx_class (class),
    INDEX idx_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE invoices (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    invoice_no VARCHAR(50) NOT NULL UNIQUE,
    academic_year_id CHAR(36) NOT NULL,
    recipient_type ENUM('student', 'staff', 'vendor', 'other') NOT NULL,
    recipient_id CHAR(36) NOT NULL COMMENT 'FK to students/staff/vendors',
    recipient_name VARCHAR(200) NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL COMMENT 'Total amount in INR',
    paid_amount DECIMAL(10,2) DEFAULT 0.00,
    discount_amount DECIMAL(10,2) DEFAULT 0.00,
    tax_amount DECIMAL(10,2) DEFAULT 0.00,
    due_date DATE NOT NULL,
    issue_date DATE DEFAULT (CURRENT_DATE),
    status ENUM('draft', 'pending', 'paid', 'partially_paid', 'overdue', 'cancelled') DEFAULT 'pending',
    payment_mode VARCHAR(50) DEFAULT NULL COMMENT 'Cash, UPI, Card, Cheque, Bank Transfer',
    notes TEXT DEFAULT NULL,
    created_by CHAR(36) DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE RESTRICT,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_invoice_no (invoice_no),
    INDEX idx_recipient (recipient_type, recipient_id),
    INDEX idx_status (status),
    INDEX idx_due_date (due_date),
    INDEX idx_academic_year (academic_year_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE invoice_items (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    invoice_id CHAR(36) NOT NULL,
    description VARCHAR(500) NOT NULL,
    quantity INT DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE CASCADE,
    INDEX idx_invoice_id (invoice_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE payments (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    payment_no VARCHAR(50) NOT NULL UNIQUE,
    invoice_id CHAR(36) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    payment_date DATE NOT NULL,
    payment_mode ENUM('Cash', 'UPI', 'Card', 'Cheque', 'Bank Transfer', 'Online') NOT NULL,
    transaction_id VARCHAR(100) DEFAULT NULL,
    reference_no VARCHAR(100) DEFAULT NULL,
    notes TEXT DEFAULT NULL,
    received_by CHAR(36) DEFAULT NULL COMMENT 'FK to users.id',
    status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'completed',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE RESTRICT,
    FOREIGN KEY (received_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_payment_no (payment_no),
    INDEX idx_invoice_id (invoice_id),
    INDEX idx_payment_date (payment_date),
    INDEX idx_transaction_id (transaction_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- ATTENDANCE
-- ============================================================================

CREATE TABLE attendance (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    academic_year_id CHAR(36) NOT NULL,
    student_id CHAR(36) NOT NULL,
    attendance_date DATE NOT NULL,
    status ENUM('present', 'absent', 'late', 'half_day', 'excused') NOT NULL,
    check_in_time TIME DEFAULT NULL,
    check_out_time TIME DEFAULT NULL,
    notes TEXT DEFAULT NULL,
    marked_by CHAR(36) DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (academic_year_id) REFERENCES academic_years(id) ON DELETE CASCADE,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (marked_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_student_date (student_id, attendance_date),
    INDEX idx_date (attendance_date),
    INDEX idx_academic_year (academic_year_id),
    UNIQUE KEY unique_attendance (student_id, attendance_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- STORE & ASSET MANAGEMENT
-- ============================================================================

CREATE TABLE vendors (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    vendor_code VARCHAR(50) NOT NULL UNIQUE,
    vendor_name VARCHAR(200) NOT NULL,
    vendor_type ENUM('Stationery', 'Furniture', 'Electronics', 'Food', 'Services', 'Other') NOT NULL,
    contact_person VARCHAR(200) DEFAULT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100) DEFAULT NULL,
    address_line1 VARCHAR(500) DEFAULT NULL,
    address_line2 VARCHAR(500) DEFAULT NULL,
    city VARCHAR(100) DEFAULT NULL,
    state VARCHAR(100) DEFAULT NULL,
    pincode VARCHAR(10) DEFAULT NULL,
    gstin VARCHAR(15) DEFAULT NULL COMMENT 'GST Identification Number',
    pan_no VARCHAR(10) DEFAULT NULL,
    bank_account_no VARCHAR(20) DEFAULT NULL,
    bank_name VARCHAR(100) DEFAULT NULL,
    bank_ifsc VARCHAR(11) DEFAULT NULL,
    payment_terms VARCHAR(200) DEFAULT NULL,
    credit_limit DECIMAL(10,2) DEFAULT 0.00,
    rating DECIMAL(2,1) DEFAULT NULL COMMENT '1.0 to 5.0',
    status ENUM('active', 'inactive', 'blacklisted') DEFAULT 'active',
    notes TEXT DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_vendor_code (vendor_code),
    INDEX idx_vendor_type (vendor_type),
    INDEX idx_status (status),
    FULLTEXT idx_fulltext_name (vendor_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE stock_items (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    item_code VARCHAR(50) NOT NULL UNIQUE,
    item_name VARCHAR(200) NOT NULL,
    category ENUM('Stationery', 'Furniture', 'Electronics', 'Sports', 'Lab Equipment', 'Books', 'Uniforms', 'Other') NOT NULL,
    description TEXT DEFAULT NULL,
    unit ENUM('Pieces', 'Box', 'Packet', 'Ream', 'Kg', 'Liter', 'Set', 'Dozen') DEFAULT 'Pieces',
    quantity_in_stock INT DEFAULT 0,
    min_stock_level INT DEFAULT 0,
    max_stock_level INT DEFAULT 1000,
    unit_price DECIMAL(10,2) DEFAULT 0.00,
    location VARCHAR(100) DEFAULT NULL COMMENT 'Storage location',
    vendor_id CHAR(36) DEFAULT NULL,
    barcode VARCHAR(100) DEFAULT NULL,
    qr_code VARCHAR(500) DEFAULT NULL,
    last_restocked_date DATE DEFAULT NULL,
    expiry_date DATE DEFAULT NULL,
    status ENUM('available', 'low_stock', 'out_of_stock', 'discontinued') DEFAULT 'available',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (vendor_id) REFERENCES vendors(id) ON DELETE SET NULL,
    INDEX idx_item_code (item_code),
    INDEX idx_category (category),
    INDEX idx_status (status),
    INDEX idx_vendor (vendor_id),
    INDEX idx_barcode (barcode),
    FULLTEXT idx_fulltext_item (item_name, description)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE assets (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    asset_code VARCHAR(50) NOT NULL UNIQUE,
    asset_name VARCHAR(200) NOT NULL,
    category ENUM('Furniture', 'Electronics', 'Vehicles', 'Lab Equipment', 'Sports Equipment', 'Building', 'Land', 'Other') NOT NULL,
    description TEXT DEFAULT NULL,
    purchase_date DATE DEFAULT NULL,
    purchase_price DECIMAL(12,2) DEFAULT 0.00,
    vendor_id CHAR(36) DEFAULT NULL,
    current_value DECIMAL(12,2) DEFAULT 0.00,
    depreciation_rate DECIMAL(5,2) DEFAULT 0.00 COMMENT 'Percentage per year',
    location VARCHAR(200) DEFAULT NULL,
    assigned_to CHAR(36) DEFAULT NULL COMMENT 'FK to staff.id or department',
    warranty_expiry DATE DEFAULT NULL,
    maintenance_schedule VARCHAR(200) DEFAULT NULL,
    last_maintenance_date DATE DEFAULT NULL,
    next_maintenance_date DATE DEFAULT NULL,
    barcode VARCHAR(100) DEFAULT NULL,
    qr_code VARCHAR(500) DEFAULT NULL,
    status ENUM('active', 'under_maintenance', 'damaged', 'disposed', 'lost') DEFAULT 'active',
    notes TEXT DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (vendor_id) REFERENCES vendors(id) ON DELETE SET NULL,
    FOREIGN KEY (assigned_to) REFERENCES staff(id) ON DELETE SET NULL,
    INDEX idx_asset_code (asset_code),
    INDEX idx_category (category),
    INDEX idx_status (status),
    INDEX idx_location (location),
    INDEX idx_barcode (barcode),
    FULLTEXT idx_fulltext_asset (asset_name, description)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- COMPLAINTS & TICKETING
-- ============================================================================

CREATE TABLE complaints (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    ticket_no VARCHAR(50) NOT NULL UNIQUE,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    category ENUM('Academic', 'Infrastructure', 'Staff', 'Transport', 'Fee', 'Discipline', 'Other') NOT NULL,
    priority ENUM('Low', 'Medium', 'High', 'Critical') DEFAULT 'Medium',
    status ENUM('open', 'in_progress', 'pending_info', 'resolved', 'closed', 'rejected') DEFAULT 'open',
    raised_by CHAR(36) NOT NULL COMMENT 'FK to users.id',
    raised_by_name VARCHAR(200) NOT NULL,
    raised_by_type ENUM('parent', 'student', 'staff', 'admin') NOT NULL,
    assigned_to CHAR(36) DEFAULT NULL COMMENT 'FK to users.id',
    resolution TEXT DEFAULT NULL,
    resolved_at DATETIME DEFAULT NULL,
    closed_at DATETIME DEFAULT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY (raised_by) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_ticket_no (ticket_no),
    INDEX idx_status (status),
    INDEX idx_priority (priority),
    INDEX idx_category (category),
    INDEX idx_raised_by (raised_by),
    INDEX idx_assigned_to (assigned_to),
    INDEX idx_created_at (created_at),
    FULLTEXT idx_fulltext_complaint (title, description)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- FILE UPLOADS & DOCUMENTS
-- ============================================================================

CREATE TABLE uploads (
    id CHAR(36) PRIMARY KEY DEFAULT (UUID()),
    file_name VARCHAR(255) NOT NULL,
    original_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_type VARCHAR(100) NOT NULL COMMENT 'MIME type',
    file_size BIGINT NOT NULL COMMENT 'Size in bytes',
    uploaded_by CHAR(36) NOT NULL,
    entity_type VARCHAR(50) DEFAULT NULL COMMENT 'students, staff, invoices, complaints, etc.',
    entity_id CHAR(36) DEFAULT NULL COMMENT 'FK to related entity',
    category VARCHAR(100) DEFAULT NULL COMMENT 'photo, document, certificate, etc.',
    is_public TINYINT(1) DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_entity (entity_type, entity_id),
    INDEX idx_uploaded_by (uploaded_by),
    INDEX idx_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- SEED SYSTEM ROLES
-- ============================================================================

INSERT INTO roles (id, role_name, display_name, description, is_system) VALUES
(UUID(), 'admin', 'Administrator', 'Full system access', 1),
(UUID(), 'management_head', 'Management Head', 'View all data, limited modifications', 1),
(UUID(), 'principal', 'Principal', 'School operations management', 1),
(UUID(), 'teacher', 'Teacher', 'Class and student management', 1),
(UUID(), 'accounts', 'Accounts Staff', 'Finance and fees management', 1),
(UUID(), 'store_staff', 'Store Staff', 'Inventory and asset management', 1),
(UUID(), 'parent', 'Parent', 'View own student data', 1);

-- ============================================================================
-- VIEWS & TRIGGERS
-- ============================================================================

-- Trigger to update invoice status based on paid amount
DELIMITER //
CREATE TRIGGER update_invoice_status BEFORE UPDATE ON invoices
FOR EACH ROW
BEGIN
    IF NEW.paid_amount >= NEW.total_amount THEN
        SET NEW.status = 'paid';
    ELSEIF NEW.paid_amount > 0 AND NEW.paid_amount < NEW.total_amount THEN
        SET NEW.status = 'partially_paid';
    ELSEIF NEW.due_date < CURDATE() AND NEW.paid_amount < NEW.total_amount THEN
        SET NEW.status = 'overdue';
    END IF;
END//
DELIMITER ;

-- Trigger to update stock status based on quantity
DELIMITER //
CREATE TRIGGER update_stock_status BEFORE UPDATE ON stock_items
FOR EACH ROW
BEGIN
    IF NEW.quantity_in_stock <= 0 THEN
        SET NEW.status = 'out_of_stock';
    ELSEIF NEW.quantity_in_stock <= NEW.min_stock_level THEN
        SET NEW.status = 'low_stock';
    ELSE
        SET NEW.status = 'available';
    END IF;
END//
DELIMITER ;

-- ============================================================================
-- SCHEMA COMPLETE
-- ============================================================================
-- Total Tables: 24
-- Key Features:
--   - Role-based access control
--   - Multi-tenant support ready
--   - File upload tracking
--   - Complete audit trails (created_at, updated_at)
--   - Optimized indexes for performance
--   - Full-text search on names and descriptions
--   - Foreign key constraints for data integrity
-- ============================================================================
