# Expected Output Examples

This document shows you what successful output should look like when running the verification queries.

---

## 1. Currency Column Verification

### Query:
```sql
SELECT table_name, column_name, column_default, data_type
FROM information_schema.columns
WHERE table_schema = 'public' AND column_name = 'currency'
ORDER BY table_name;
```

### ✅ Expected Output:
```
table_name         | column_name | column_default | data_type
-------------------+-------------+----------------+-----------
fee_structures     | currency    | 'INR'::text    | text
invoice_items      | currency    | 'INR'::text    | text
invoices           | currency    | 'INR'::text    | text
```

### ❌ If You See Nothing:
The currency columns weren't created. Re-run the migration script.

---

## 2. Test format_inr Function

### Query:
```sql
SELECT
  format_inr(0) AS "Zero",
  format_inr(100) AS "Hundred",
  format_inr(1000.50) AS "Thousand",
  format_inr(50000) AS "Fifty K",
  format_inr(100000) AS "Lakh",
  format_inr(1234567.89) AS "Complex";
```

### ✅ Expected Output:
```
Zero       | Hundred   | Thousand    | Fifty K     | Lakh        | Complex
-----------+-----------+-------------+-------------+-------------+----------------
₹0.00      | ₹100.00   | ₹1,000.50   | ₹50,000.00  | ₹100,000.00 | ₹1,234,567.89
```

### ❌ If You See Error:
```
ERROR: function format_inr(numeric) does not exist
```
The function wasn't created. Re-run the migration script.

---

## 3. View Invoices with INR

### Query:
```sql
SELECT invoice_no, recipient_name, total_inr, paid_inr, balance_inr, currency, status
FROM view_invoices_with_inr
ORDER BY created_at DESC
LIMIT 5;
```

### ✅ Expected Output:
```
invoice_no      | recipient_name      | total_inr    | paid_inr    | balance_inr  | currency | status
----------------+---------------------+--------------+-------------+--------------+----------+---------
INV-2024-10-001 | John Doe            | ₹55,000.00   | ₹20,000.00  | ₹35,000.00   | INR      | partial
INV-2024-10-002 | Jane Smith          | ₹45,000.00   | ₹45,000.00  | ₹0.00        | INR      | paid
INV-2024-09-158 | Mike Johnson        | ₹38,500.00   | ₹0.00       | ₹38,500.00   | INR      | pending
```

### ❌ If You See Error:
```
ERROR: relation "view_invoices_with_inr" does not exist
```
The view wasn't created. Re-run the migration script.

---

## 4. View Fee Structures with INR

### Query:
```sql
SELECT category, type, amount, amount_inr, currency
FROM view_fee_structures_with_inr
WHERE is_active = true
ORDER BY amount DESC
LIMIT 5;
```

### ✅ Expected Output:
```
category      | type         | amount   | amount_inr   | currency
--------------+--------------+----------+--------------+----------
Tuition Fee   | academic     | 50000.00 | ₹50,000.00   | INR
Lab Fee       | academic     | 10000.00 | ₹10,000.00   | INR
Sports Fee    | sports       | 5000.00  | ₹5,000.00    | INR
Library Fee   | library      | 2000.00  | ₹2,000.00    | INR
```

---

## 5. Currency Distribution Check

### Query:
```sql
SELECT currency, COUNT(*) AS count, SUM(total_amount) AS total
FROM invoices
GROUP BY currency;
```

### ✅ Expected Output (Single Currency):
```
currency | count | total
---------+-------+-------------
INR      | 156   | 8450000.00
```

### ⚠️ If You See Multiple Currencies:
```
currency | count | total
---------+-------+-------------
INR      | 150   | 8200000.00
NULL     | 6     | 250000.00
```
**Action Required**: Run the UPDATE statement to fix NULL values:
```sql
UPDATE invoices SET currency = 'INR' WHERE currency IS NULL;
```

---

## 6. Search for $ Symbols

### Query:
```sql
SELECT id, invoice_no, notes
FROM invoices
WHERE notes LIKE '%$%'
LIMIT 10;
```

### ✅ Expected Output (No Results):
```
(0 rows)
```

### ⚠️ If You See Results:
```
id    | invoice_no      | notes
------+-----------------+----------------------------------
uuid1 | INV-2024-09-001 | Payment of $1000 received
uuid2 | INV-2024-09-005 | Balance $500 pending
```
**Action Required**: Run targeted REPLACE statements:
```sql
UPDATE invoices
SET notes = REPLACE(notes, '$', '₹')
WHERE notes LIKE '%$%';
```

---

## 7. Row Count Verification

### Query:
```sql
SELECT 'students' AS table_name, COUNT(*) FROM students
UNION ALL SELECT 'staff', COUNT(*) FROM staff
UNION ALL SELECT 'invoices', COUNT(*) FROM invoices
UNION ALL SELECT 'invoice_items', COUNT(*) FROM invoice_items
UNION ALL SELECT 'fee_structures', COUNT(*) FROM fee_structures;
```

### ✅ Expected Output (Example):
```
table_name      | count
----------------+-------
students        | 1523
staff           | 89
invoices        | 156
invoice_items   | 428
fee_structures  | 12
```

**Note**: Your actual counts will differ. Compare these with your pre-migration backup counts.

### ❌ If Counts Don't Match:
Review your backup restoration process. Data may not have fully restored.

---

## 8. NULL Currency Check

### Query:
```sql
SELECT 'invoices' AS table_name, COUNT(*) AS null_count
FROM invoices WHERE currency IS NULL
UNION ALL
SELECT 'invoice_items', COUNT(*) FROM invoice_items WHERE currency IS NULL
UNION ALL
SELECT 'fee_structures', COUNT(*) FROM fee_structures WHERE currency IS NULL;
```

### ✅ Expected Output:
```
table_name      | null_count
----------------+------------
invoices        | 0
invoice_items   | 0
fee_structures  | 0
```

### ❌ If You See Non-Zero Counts:
```
table_name      | null_count
----------------+------------
invoices        | 3
invoice_items   | 0
fee_structures  | 0
```
**Action Required**: Run UPDATE statements:
```sql
UPDATE invoices SET currency = 'INR' WHERE currency IS NULL;
UPDATE invoice_items SET currency = 'INR' WHERE currency IS NULL;
UPDATE fee_structures SET currency = 'INR' WHERE currency IS NULL;
```

---

## 9. Sample Complete Invoice

### Query:
```sql
SELECT
  invoice_no,
  recipient_name,
  format_inr(subtotal) AS subtotal,
  format_inr(discount_amount) AS discount,
  format_inr(total_amount) AS total,
  format_inr(paid_amount) AS paid,
  format_inr(balance) AS balance,
  currency,
  status
FROM invoices
ORDER BY created_at DESC
LIMIT 1;
```

### ✅ Expected Output:
```
invoice_no      | recipient_name | subtotal      | discount    | total         | paid        | balance      | currency | status
----------------+----------------+---------------+-------------+---------------+-------------+--------------+----------+---------
INV-2024-10-001 | John Doe       | ₹55,000.00    | ₹0.00       | ₹55,000.00    | ₹20,000.00  | ₹35,000.00   | INR      | partial
```

**Verify**:
- ✅ All amounts have ₹ symbol
- ✅ All amounts are formatted with commas
- ✅ Currency column shows 'INR'
- ✅ Balance = Total - Paid

---

## 10. Summary Report

### Query:
```sql
SELECT
  'Total Invoices' AS metric,
  COUNT(*)::TEXT AS value,
  format_inr(SUM(total_amount)) AS amount
FROM invoices
UNION ALL
SELECT
  'Total Fee Structures',
  COUNT(*)::TEXT,
  format_inr(SUM(amount))
FROM fee_structures
WHERE is_active = true;
```

### ✅ Expected Output:
```
metric                  | value | amount
------------------------+-------+----------------
Total Invoices          | 156   | ₹8,450,000.00
Total Fee Structures    | 12    | ₹120,000.00
```

---

## 11. Migration Success Message

### After Running Migration Script:

### ✅ Expected Output:
```
NOTICE:  Currency correction migration completed successfully!
NOTICE:  Next steps:
NOTICE:  1. Run verification queries to check currency columns
NOTICE:  2. Test format_inr() function
NOTICE:  3. Query views to see formatted amounts
NOTICE:  4. Search for $ symbols and replace if found
NOTICE:  5. Update frontend to use INR formatting

ALTER TABLE
ALTER TABLE
ALTER TABLE
UPDATE 156
UPDATE 428
UPDATE 12
CREATE FUNCTION
CREATE VIEW
CREATE VIEW
```

### ❌ Common Errors and Solutions:

**Error**: `column "currency" of relation "invoices" already exists`
**Solution**: Safe to ignore - column already exists. Migration is idempotent.

**Error**: `function format_inr(numeric) already exists`
**Solution**: Safe to ignore - function already exists. Migration uses CREATE OR REPLACE.

**Error**: `permission denied for table invoices`
**Solution**: You don't have sufficient permissions. Use admin account or service role key.

---

## 12. Frontend Display Examples

### Invoice Management Page:
**Unit Price Field Label**: Should show "Unit Price (₹)"
**Invoice Total Display**: Should show "₹55,000.00" format
**Balance Display**: Should show "Balance: ₹35,000.00"

### Fee Structure Page:
**Amount Column**: Should show "₹50,000" with commas
**Total Calculator**: Should show "₹120,000" format
**Academic Fees Summary**: Should show "₹95,000"

### Dashboard:
**Fee Collection Stats**: Should display "₹8.4L" or "₹8,450,000"
**Pending Amounts**: Should show with ₹ symbol
**All Charts**: X-axis or tooltips should use ₹

---

## 🎯 Success Checklist

After running all queries, you should have:

- [x] ✅ Currency columns exist with 'INR' default
- [x] ✅ format_inr() function returns formatted amounts with ₹
- [x] ✅ Views exist and return data
- [x] ✅ All currency values are 'INR', no NULLs
- [x] ✅ No $ symbols found in text fields
- [x] ✅ Row counts match pre-migration backup
- [x] ✅ Sample invoices display correctly
- [x] ✅ Frontend shows ₹ symbol properly

---

## 📊 Performance Benchmarks

Expected query execution times:

| Query Type | Expected Duration |
|------------|-------------------|
| Migration script | < 5 seconds |
| format_inr() test | < 100ms |
| View query (10 rows) | < 200ms |
| Row count | 200ms - 1s |
| Search for $ | 500ms - 2s |
| Full verification | 2-5 minutes |

If queries take significantly longer, check:
- Database size
- Index health
- Network latency
- Concurrent connections

---

## 🔍 Troubleshooting Guide

### Issue: "relation does not exist"
**Likely Cause**: Migration didn't run or failed partway
**Solution**: Re-run migration script from the beginning

### Issue: Amounts show as NULL or 0.00
**Likely Cause**: Data not in original backup or calculation error
**Solution**: Check base table data, verify backup restoration

### Issue: ₹ symbol not displaying
**Likely Cause**: Character encoding issue or font problem
**Solution**: Check database encoding is UTF-8, update browser fonts

### Issue: Slow query performance
**Likely Cause**: Missing indexes or large dataset
**Solution**: Add indexes on currency column if querying frequently

---

*This document provides reference outputs for successful migration.*
*Your actual data will differ but the format should match these examples.*

**Last Updated**: 2025-10-02
