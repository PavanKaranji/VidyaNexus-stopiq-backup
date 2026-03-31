/*
  # Currency Correction Verification Script

  ## Purpose
  This script contains all queries needed to verify the currency correction migration
  was successful and that INR is properly configured throughout the database.

  ## Usage
  Run these queries in your Supabase SQL Editor after:
  1. Restoring your database backup
  2. Running the currency-correction-migration.sql script

  ## Important
  DO NOT RUN ALL AT ONCE - Execute each section individually and review results
*/

-- ============================================================================
-- SECTION 1: Verify Currency Columns Were Added
-- ============================================================================

-- Check if currency columns exist and have correct defaults
SELECT
  table_name,
  column_name,
  column_default,
  data_type,
  is_nullable
FROM information_schema.columns
WHERE table_schema = 'public'
  AND column_name = 'currency'
ORDER BY table_name;

/*
Expected output:
- invoices.currency with default 'INR'
- invoice_items.currency with default 'INR'
- fee_structures.currency with default 'INR'
*/

-- ============================================================================
-- SECTION 2: Verify Currency Values in Existing Data
-- ============================================================================

-- Check currency distribution in invoices
SELECT
  currency,
  COUNT(*) AS count,
  SUM(total_amount) AS total_amount
FROM invoices
GROUP BY currency
ORDER BY count DESC;

-- Check currency in fee_structures
SELECT
  currency,
  COUNT(*) AS count,
  SUM(amount) AS total_amount
FROM fee_structures
GROUP BY currency
ORDER BY count DESC;

/*
Expected: All rows should have 'INR' as currency
*/

-- ============================================================================
-- SECTION 3: Verify format_inr Function
-- ============================================================================

-- Test format_inr function with various amounts
SELECT
  format_inr(0) AS "Zero",
  format_inr(100) AS "Hundred",
  format_inr(1000.50) AS "Thousand with decimal",
  format_inr(50000) AS "Fifty thousand",
  format_inr(100000) AS "One lakh",
  format_inr(1234567.89) AS "Complex amount",
  format_inr(NULL) AS "NULL value";

/*
Expected output format: ₹1,234.56
- Should have ₹ symbol
- Should have thousand separators
- Should have 2 decimal places
- NULL should return ₹0.00
*/

-- ============================================================================
-- SECTION 4: Verify Views Were Created
-- ============================================================================

-- List all views related to INR
SELECT
  table_name,
  table_type
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_type = 'VIEW'
  AND table_name LIKE '%inr%'
ORDER BY table_name;

/*
Expected views:
- view_invoices_with_inr
- view_fee_structures_with_inr
*/

-- ============================================================================
-- SECTION 5: Test Invoice View with Formatted Amounts
-- ============================================================================

-- Sample invoices with formatted INR amounts
SELECT
  invoice_no,
  recipient_name,
  recipient_type,
  total_inr,
  paid_inr,
  balance_inr,
  currency,
  status,
  due_date
FROM view_invoices_with_inr
ORDER BY created_at DESC
LIMIT 10;

/*
Expected:
- All amount fields should have ₹ symbol
- Amounts should be properly formatted
- Currency column should show 'INR'
*/

-- ============================================================================
-- SECTION 6: Test Fee Structure View
-- ============================================================================

-- Sample fee structures with formatted amounts
SELECT
  category,
  type,
  amount,
  amount_inr,
  currency,
  is_active,
  academic_year
FROM view_fee_structures_with_inr
WHERE is_active = true
ORDER BY amount DESC
LIMIT 10;

/*
Expected:
- amount_inr should show formatted values with ₹
- amount should remain as numeric
- currency should be 'INR'
*/

-- ============================================================================
-- SECTION 7: Row Count Verification
-- ============================================================================

-- Verify no data was lost during migration
SELECT
  'students' AS table_name,
  COUNT(*) AS row_count
FROM students
UNION ALL
SELECT 'staff', COUNT(*) FROM staff
UNION ALL
SELECT 'invoices', COUNT(*) FROM invoices
UNION ALL
SELECT 'invoice_items', COUNT(*) FROM invoice_items
UNION ALL
SELECT 'fee_structures', COUNT(*) FROM fee_structures
UNION ALL
SELECT 'payments', COUNT(*) FROM payments
UNION ALL
SELECT 'promotions', COUNT(*) FROM promotions
UNION ALL
SELECT 'academic_years', COUNT(*) FROM academic_years
UNION ALL
SELECT 'timetable_slots', COUNT(*) FROM timetable_slots
UNION ALL
SELECT 'holidays', COUNT(*) FROM holidays
ORDER BY table_name;

/*
Compare these counts with your pre-migration backup
All counts should match exactly
*/

-- ============================================================================
-- SECTION 8: Search for $ Symbols in Text Columns
-- ============================================================================

-- Check invoices.notes for $ symbols
SELECT
  id,
  invoice_no,
  notes,
  LENGTH(notes) - LENGTH(REPLACE(notes, '$', '')) AS dollar_count
FROM invoices
WHERE notes LIKE '%$%'
LIMIT 20;

-- Check invoice_items.description for $ symbols
SELECT
  id,
  invoice_id,
  description,
  LENGTH(description) - LENGTH(REPLACE(description, '$', '')) AS dollar_count
FROM invoice_items
WHERE description LIKE '%$%'
LIMIT 20;

-- Check fee_structures for $ symbols
SELECT
  id,
  category,
  description,
  LENGTH(COALESCE(description, '')) - LENGTH(REPLACE(COALESCE(description, ''), '$', '')) AS dollar_count_desc,
  LENGTH(category) - LENGTH(REPLACE(category, '$', '')) AS dollar_count_cat
FROM fee_structures
WHERE category LIKE '%$%' OR description LIKE '%$%'
LIMIT 20;

-- Check holidays for $ symbols
SELECT
  id,
  title,
  description,
  LENGTH(COALESCE(description, '')) - LENGTH(REPLACE(COALESCE(description, ''), '$', '')) AS dollar_count
FROM holidays
WHERE title LIKE '%$%' OR description LIKE '%$%'
LIMIT 20;

/*
Expected: NO RESULTS
If you see any results, those text fields contain $ and need to be updated
*/

-- ============================================================================
-- SECTION 9: Comprehensive Amount Verification
-- ============================================================================

-- Verify invoice amounts are reasonable (no corruption)
SELECT
  MIN(total_amount) AS min_total,
  MAX(total_amount) AS max_total,
  AVG(total_amount) AS avg_total,
  SUM(total_amount) AS sum_total
FROM invoices;

-- Verify fee structure amounts are reasonable
SELECT
  MIN(amount) AS min_amount,
  MAX(amount) AS max_amount,
  AVG(amount) AS avg_amount,
  SUM(amount) AS sum_amount
FROM fee_structures
WHERE is_active = true;

/*
Review these numbers to ensure they look reasonable
Compare with your expectations based on your school's fee structure
*/

-- ============================================================================
-- SECTION 10: Final Health Check
-- ============================================================================

-- Check for any NULL currency values (should be none)
SELECT 'invoices' AS table_name, COUNT(*) AS null_currency_count
FROM invoices
WHERE currency IS NULL
UNION ALL
SELECT 'invoice_items', COUNT(*)
FROM invoice_items
WHERE currency IS NULL
UNION ALL
SELECT 'fee_structures', COUNT(*)
FROM fee_structures
WHERE currency IS NULL;

/*
Expected: All counts should be 0
If any are > 0, run the UPDATE statements from the migration script
*/

-- ============================================================================
-- SECTION 11: Sample Complete Invoice with Formatted Data
-- ============================================================================

-- Get one complete invoice with all details formatted
WITH latest_invoice AS (
  SELECT id
  FROM invoices
  ORDER BY created_at DESC
  LIMIT 1
)
SELECT
  i.invoice_no,
  i.recipient_name,
  i.recipient_type,
  format_inr(i.subtotal) AS subtotal,
  format_inr(i.discount_amount) AS discount,
  format_inr(i.tax_amount) AS tax,
  format_inr(i.total_amount) AS total,
  format_inr(i.paid_amount) AS paid,
  format_inr(i.balance) AS balance,
  i.currency,
  i.status,
  i.issue_date,
  i.due_date
FROM invoices i
JOIN latest_invoice li ON i.id = li.id;

/*
This should show a complete invoice with all amounts properly formatted
Verify:
1. All amounts have ₹ symbol
2. All amounts are properly formatted with commas
3. Currency shows 'INR'
*/

-- ============================================================================
-- SECTION 12: Export Summary for Documentation
-- ============================================================================

-- Generate a summary report
SELECT
  'Database' AS metric_type,
  current_database() AS metric_name,
  'N/A' AS metric_value
UNION ALL
SELECT
  'Total Tables',
  COUNT(*)::TEXT,
  'N/A'
FROM information_schema.tables
WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
UNION ALL
SELECT
  'Total Views',
  COUNT(*)::TEXT,
  'N/A'
FROM information_schema.tables
WHERE table_schema = 'public' AND table_type = 'VIEW'
UNION ALL
SELECT
  'Tables with Currency Column',
  COUNT(DISTINCT table_name)::TEXT,
  STRING_AGG(DISTINCT table_name, ', ')
FROM information_schema.columns
WHERE table_schema = 'public' AND column_name = 'currency'
UNION ALL
SELECT
  'Total Invoices',
  COUNT(*)::TEXT,
  format_inr(SUM(total_amount))
FROM invoices
UNION ALL
SELECT
  'Total Fee Structures',
  COUNT(*)::TEXT,
  format_inr(SUM(amount))
FROM fee_structures
WHERE is_active = true;

/*
This provides a comprehensive summary of your database state
Save these results for your records
*/

-- ============================================================================
-- END OF VERIFICATION SCRIPT
-- ============================================================================

/*
## Post-Verification Checklist

After running all verification queries, confirm:

✓ Currency columns exist in invoices, invoice_items, and fee_structures
✓ All currency values are set to 'INR'
✓ format_inr() function works correctly
✓ Views (view_invoices_with_inr, view_fee_structures_with_inr) exist and return data
✓ No $ symbols found in text columns
✓ Row counts match pre-migration backup
✓ No NULL currency values exist
✓ Amount totals are reasonable and match expectations
✓ Sample invoices display correctly with ₹ symbol

If all checks pass, the migration was successful!

## Next Steps

1. Update your application frontend to use the new views
2. Test invoice generation with the new currency fields
3. Update any reports to use format_inr() for display
4. Train staff on the new INR display format
5. Monitor for any issues in the first week

## Rollback (If Needed)

If you need to rollback, see the rollback instructions at the bottom of
currency-correction-migration.sql
*/
