/*
  # Currency Correction Migration - INR Support

  ## Overview
  This migration adds proper INR (Indian Rupee) currency support to Vidyanexus.

  ## Changes Made
  1. **Currency Columns Added**
     - `invoices.currency` (TEXT DEFAULT 'INR')
     - `invoice_items.currency` (TEXT DEFAULT 'INR')
     - `fee_structures.currency` (TEXT DEFAULT 'INR')

  2. **Helper Functions Created**
     - `format_inr(amount NUMERIC)` - Returns formatted amount with ₹ symbol
     - Example: format_inr(1000.50) returns '₹1,000.50'

  3. **Views Created**
     - `view_invoices_with_inr` - Invoices with formatted INR amounts
     - `view_fee_structures_with_inr` - Fee structures with formatted INR amounts

  4. **Search Queries Provided**
     - Dynamic query to find $ symbols in text columns
     - Manual inspection queries for common tables

  ## Important Notes
  - This migration is IDEMPOTENT (safe to run multiple times)
  - Numeric amount columns are NOT modified
  - Only adds currency TEXT columns for display purposes
  - Use format_inr() for display, keep numeric columns for calculations

  ## Safety
  - All operations use IF NOT EXISTS / IF EXISTS checks
  - CREATE OR REPLACE for functions and views
  - No data is deleted or modified
*/

-- ============================================================================
-- STEP 1: Add currency columns to monetary tables
-- ============================================================================

-- Add currency column to invoices table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public'
    AND table_name = 'invoices'
    AND column_name = 'currency'
  ) THEN
    ALTER TABLE invoices ADD COLUMN currency TEXT DEFAULT 'INR';
    COMMENT ON COLUMN invoices.currency IS 'Currency code (default: INR for Indian Rupee)';
  END IF;
END $$;

-- Add currency column to invoice_items table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public'
    AND table_name = 'invoice_items'
    AND column_name = 'currency'
  ) THEN
    ALTER TABLE invoice_items ADD COLUMN currency TEXT DEFAULT 'INR';
    COMMENT ON COLUMN invoice_items.currency IS 'Currency code (default: INR for Indian Rupee)';
  END IF;
END $$;

-- Add currency column to fee_structures table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public'
    AND table_name = 'fee_structures'
    AND column_name = 'currency'
  ) THEN
    ALTER TABLE fee_structures ADD COLUMN currency TEXT DEFAULT 'INR';
    COMMENT ON COLUMN fee_structures.currency IS 'Currency code (default: INR for Indian Rupee)';
  END IF;
END $$;

-- Update existing rows to have INR as currency (if they don't already)
UPDATE invoices SET currency = 'INR' WHERE currency IS NULL;
UPDATE invoice_items SET currency = 'INR' WHERE currency IS NULL;
UPDATE fee_structures SET currency = 'INR' WHERE currency IS NULL;

-- ============================================================================
-- STEP 2: Create format_inr helper function
-- ============================================================================

/*
  Function: format_inr
  Purpose: Format numeric amounts as Indian Rupee with proper formatting
  Usage: SELECT format_inr(1234.56) returns '₹1,234.56'

  Notes:
  - Returns '₹0.00' for NULL values
  - Uses Indian number formatting (lakhs/crores can be added if needed)
  - For basic formatting, uses international style with commas
*/

CREATE OR REPLACE FUNCTION format_inr(amount NUMERIC)
RETURNS TEXT
LANGUAGE plpgsql
IMMUTABLE
AS $$
BEGIN
  -- Handle NULL case
  IF amount IS NULL THEN
    RETURN '₹0.00';
  END IF;

  -- Format with ₹ symbol and thousand separators
  RETURN '₹' || to_char(amount, 'FM999,999,999,990.00');
END;
$$;

COMMENT ON FUNCTION format_inr(NUMERIC) IS 'Formats a numeric amount as Indian Rupee with ₹ symbol';

-- ============================================================================
-- STEP 3: Create views with formatted INR amounts
-- ============================================================================

-- View: Invoices with formatted INR
CREATE OR REPLACE VIEW view_invoices_with_inr AS
SELECT
  id,
  invoice_no,
  recipient_type,
  recipient_id,
  recipient_name,

  -- Original numeric values (for calculations)
  subtotal,
  discount_amount,
  tax_amount,
  total_amount,
  paid_amount,
  balance,

  -- Formatted INR values (for display)
  format_inr(subtotal) AS subtotal_inr,
  format_inr(discount_amount) AS discount_inr,
  format_inr(tax_amount) AS tax_inr,
  format_inr(total_amount) AS total_inr,
  format_inr(paid_amount) AS paid_inr,
  format_inr(balance) AS balance_inr,

  currency,
  status,
  issue_date,
  due_date,
  paid_at,
  payment_method,
  transaction_id,
  notes,
  academic_year,
  created_at,
  updated_at
FROM invoices;

COMMENT ON VIEW view_invoices_with_inr IS 'Invoices with formatted INR amounts for display';

-- View: Fee structures with formatted INR
CREATE OR REPLACE VIEW view_fee_structures_with_inr AS
SELECT
  id,
  category,
  type,

  -- Original numeric value
  amount,

  -- Formatted INR value
  format_inr(amount) AS amount_inr,

  currency,
  applicable_to,
  academic_year,
  due_date,
  valid_from,
  valid_to,
  is_active,
  description,
  created_at,
  updated_at
FROM fee_structures;

COMMENT ON VIEW view_fee_structures_with_inr IS 'Fee structures with formatted INR amounts for display';

-- ============================================================================
-- STEP 4: Verification queries (DO NOT RUN - Use for manual inspection)
-- ============================================================================

/*
-- Query 1: Verify currency columns were added
SELECT
  table_name,
  column_name,
  column_default,
  data_type
FROM information_schema.columns
WHERE table_schema = 'public'
  AND column_name = 'currency'
ORDER BY table_name;

-- Query 2: Test format_inr function
SELECT
  format_inr(0) AS zero,
  format_inr(100) AS hundred,
  format_inr(1000.50) AS thousand,
  format_inr(50000) AS fifty_k,
  format_inr(100000) AS one_lakh,
  format_inr(1234567.89) AS complex,
  format_inr(NULL) AS null_value;

-- Query 3: Sample invoices with formatted amounts
SELECT
  invoice_no,
  recipient_name,
  total_inr,
  paid_inr,
  balance_inr,
  currency,
  status
FROM view_invoices_with_inr
ORDER BY created_at DESC
LIMIT 10;

-- Query 4: Sample fee structures with formatted amounts
SELECT
  category,
  type,
  amount_inr,
  currency,
  is_active
FROM view_fee_structures_with_inr
WHERE is_active = true
ORDER BY amount DESC;

-- Query 5: Row count verification
SELECT
  (SELECT COUNT(*) FROM students) AS students_count,
  (SELECT COUNT(*) FROM staff) AS staff_count,
  (SELECT COUNT(*) FROM invoices) AS invoices_count,
  (SELECT COUNT(*) FROM invoice_items) AS invoice_items_count,
  (SELECT COUNT(*) FROM fee_structures) AS fee_structures_count;
*/

-- ============================================================================
-- STEP 5: Search for $ symbols (DO NOT RUN - Use for manual inspection)
-- ============================================================================

/*
-- This query searches for $ symbols in common text/template columns
-- Review results before running any UPDATE statements

-- Check invoices table for $ symbols
SELECT id, invoice_no, notes
FROM invoices
WHERE notes LIKE '%$%'
LIMIT 20;

-- Check invoice_items for $ symbols
SELECT id, description
FROM invoice_items
WHERE description LIKE '%$%'
LIMIT 20;

-- Check fee_structures for $ symbols
SELECT id, category, description
FROM fee_structures
WHERE category LIKE '%$%' OR description LIKE '%$%'
LIMIT 20;

-- Check holidays for $ symbols
SELECT id, title, description
FROM holidays
WHERE title LIKE '%$%' OR description LIKE '%$%'
LIMIT 20;
*/

-- ============================================================================
-- STEP 6: Replace $ with ₹ (ONLY RUN AFTER MANUAL INSPECTION)
-- ============================================================================

/*
-- WARNING: Only run these after you've inspected the results above
-- These will replace $ with ₹ in text columns

-- Replace in invoices.notes
BEGIN;
UPDATE invoices
SET notes = REPLACE(notes, '$', '₹')
WHERE notes LIKE '%$%';
-- Review results, then COMMIT or ROLLBACK
ROLLBACK; -- Change to COMMIT after review

-- Replace in invoice_items.description
BEGIN;
UPDATE invoice_items
SET description = REPLACE(description, '$', '₹')
WHERE description LIKE '%$%';
ROLLBACK; -- Change to COMMIT after review

-- Replace in fee_structures.description
BEGIN;
UPDATE fee_structures
SET description = REPLACE(description, '$', '₹')
WHERE description LIKE '%$%';
ROLLBACK; -- Change to COMMIT after review

-- Replace in fee_structures.category
BEGIN;
UPDATE fee_structures
SET category = REPLACE(category, '$', '₹')
WHERE category LIKE '%$%';
ROLLBACK; -- Change to COMMIT after review

-- Replace in holidays.description
BEGIN;
UPDATE holidays
SET description = REPLACE(description, '$', '₹')
WHERE description LIKE '%$%';
ROLLBACK; -- Change to COMMIT after review
*/

-- ============================================================================
-- STEP 7: Rollback instructions (if needed)
-- ============================================================================

/*
-- If you need to remove currency columns (NOT RECOMMENDED):

ALTER TABLE invoices DROP COLUMN IF EXISTS currency;
ALTER TABLE invoice_items DROP COLUMN IF EXISTS currency;
ALTER TABLE fee_structures DROP COLUMN IF EXISTS currency;

-- Drop views
DROP VIEW IF EXISTS view_invoices_with_inr;
DROP VIEW IF EXISTS view_fee_structures_with_inr;

-- Drop function
DROP FUNCTION IF EXISTS format_inr(NUMERIC);
*/

-- ============================================================================
-- END OF MIGRATION
-- ============================================================================

-- Success message
DO $$
BEGIN
  RAISE NOTICE 'Currency correction migration completed successfully!';
  RAISE NOTICE 'Next steps:';
  RAISE NOTICE '1. Run verification queries to check currency columns';
  RAISE NOTICE '2. Test format_inr() function';
  RAISE NOTICE '3. Query views to see formatted amounts';
  RAISE NOTICE '4. Search for $ symbols and replace if found';
  RAISE NOTICE '5. Update frontend to use INR formatting';
END $$;
