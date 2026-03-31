# Vidyanexus Currency Correction Guide

## Overview

This guide provides step-by-step instructions for restoring your Vidyanexus database backup and implementing INR (Indian Rupee) currency corrections.

---

## ⚠️ IMPORTANT: Pre-Migration Checklist

Before proceeding, ensure you have:

1. ✅ **Access to Supabase Dashboard** - You'll need admin access to restore backups
2. ✅ **Current Backup Verified** - Confirm your latest backup exists and is healthy
3. ✅ **Maintenance Window Scheduled** - Plan for 30-60 minutes of downtime
4. ✅ **Stakeholder Notification** - Inform users about the maintenance
5. ✅ **Test Environment** (Optional but recommended) - Ideal to test on staging first

---

## 📋 Migration Workflow

### Phase 1: Database Restoration (Manual - Via Supabase Dashboard)

**I do not have tools to restore backups directly.** You must do this through the Supabase Dashboard:

#### Steps:

1. **Navigate to your Supabase Project Dashboard**
   - Go to https://supabase.com
   - Select your Vidyanexus project

2. **Access Database Backups**
   - Click on "Database" in the left sidebar
   - Click on "Backups" tab

3. **Locate Your Backup**
   - Find the most recent backup before any schema changes
   - Note the backup date and time
   - Verify the backup size looks reasonable

4. **Restore the Backup**
   - Click "Restore" next to your chosen backup
   - **WARNING**: This will overwrite your current database
   - Confirm the restoration
   - Wait for the process to complete (usually 5-15 minutes)

5. **Verify Restoration**
   - Once complete, check that your tables exist
   - Run a quick row count query to verify data integrity

---

### Phase 2: Run Currency Correction Migration

After restoring your backup, apply the currency corrections:

#### Step 1: Apply the Migration

1. Open your Supabase SQL Editor:
   - Dashboard → SQL Editor → New query

2. **Copy the entire contents** of `currency-correction-migration.sql`

3. **Execute the script**
   - Paste into SQL Editor
   - Click "Run"
   - Wait for completion (should take < 30 seconds)

4. **Review Success Messages**
   - Check for any errors in the output
   - Confirm success notices appear

#### What the Migration Does:

✅ Adds `currency` column (TEXT, DEFAULT 'INR') to:
   - invoices
   - invoice_items
   - fee_structures

✅ Creates `format_inr(amount NUMERIC)` function
   - Returns formatted amounts with ₹ symbol
   - Example: format_inr(1234.56) → "₹1,234.56"

✅ Creates views:
   - `view_invoices_with_inr` - Invoices with formatted amounts
   - `view_fee_structures_with_inr` - Fee structures with formatted amounts

✅ Updates existing rows to set currency = 'INR'

#### Step 2: Search for $ Symbols (Optional)

If you had any $ symbols in your database text fields:

1. Run the search queries from Section 5 of `currency-correction-migration.sql`
2. Review results to find which columns contain $
3. If found, run the targeted REPLACE statements (Section 6)
4. **Review carefully before running replacements**

---

### Phase 3: Verification

Use the comprehensive verification script to confirm everything worked:

#### Run Verification Queries

1. Open `currency-verification-script.sql`

2. **Execute each section individually** (not all at once)

3. **Review output after each section:**
   - Section 1: Verify currency columns exist
   - Section 2: Check all currencies are 'INR'
   - Section 3: Test format_inr() function
   - Section 4: Verify views were created
   - Section 5-6: Test views return formatted data
   - Section 7: Verify row counts match backup
   - Section 8: Search for remaining $ symbols
   - Section 9: Verify amounts look reasonable
   - Section 10: Check for NULL currencies
   - Section 11: Review sample formatted invoice
   - Section 12: Generate summary report

#### Expected Results:

✅ All currency columns exist with 'INR' default
✅ format_inr() function returns properly formatted amounts
✅ Views return data with ₹ symbol
✅ No $ symbols found in text fields
✅ Row counts match pre-migration backup
✅ No NULL currency values
✅ Sample data displays correctly

---

### Phase 4: Frontend Verification

The React frontend is already configured for INR:

#### What's Already Implemented:

✅ **utils.ts** has `formatCurrency()` using INR
   - Uses `Intl.NumberFormat('en-IN', { currency: 'INR' })`
   - Automatically adds ₹ symbol

✅ **InvoiceManagement.tsx** displays amounts in INR
   - Line 415: "Unit Price (₹)" label
   - Uses `formatCurrency()` throughout

✅ **FeeStructureConfig.tsx** shows ₹ symbols
   - Lines 272, 337, 388, 395, 401 use ₹ directly

#### Frontend Testing:

1. **Start development server** (if not already running):
   ```bash
   npm run dev
   ```

2. **Test Invoice Management**:
   - Navigate to Invoice Management
   - Create a new invoice
   - Verify amounts show ₹ symbol
   - Check invoice preview displays correctly

3. **Test Fee Structure**:
   - Navigate to Fee Structure Configuration
   - Verify all amounts show ₹ symbol
   - Check totals calculator displays INR

4. **Test Reports/Dashboard**:
   - Check dashboard statistics
   - Verify all monetary amounts use ₹
   - Confirm charts and reports show INR

---

## 📊 Deliverables Summary

### Files Created:

1. **`currency-correction-migration.sql`**
   - Complete idempotent migration script
   - Adds currency columns, functions, and views
   - Safe to run multiple times

2. **`currency-verification-script.sql`**
   - Comprehensive verification queries
   - Tests all aspects of migration
   - Generates summary reports

3. **`CURRENCY_CORRECTION_GUIDE.md`** (this file)
   - Step-by-step instructions
   - Troubleshooting guide
   - Best practices

### What's Already Correct:

✅ React frontend already uses INR formatting
✅ No $ symbols found in codebase
✅ All components use formatCurrency() utility
✅ Invoice and fee pages display ₹ correctly

---

## 🔧 Troubleshooting

### Issue: Migration Script Fails

**Symptoms**: Error messages when running migration
**Solutions**:
1. Check if columns already exist: `SELECT * FROM information_schema.columns WHERE column_name = 'currency'`
2. Drop existing objects if needed (see rollback section)
3. Check for syntax errors in custom modifications
4. Verify you have sufficient permissions

### Issue: $ Symbols Still Appear

**Symptoms**: $ symbols found in verification queries
**Solutions**:
1. Review Section 8 of verification script to locate them
2. Run targeted REPLACE queries from migration script
3. Check if $ appears in new data (not migrated data)
4. Update data entry forms to prevent future $ usage

### Issue: Amounts Display Incorrectly

**Symptoms**: No ₹ symbol or wrong formatting
**Solutions**:
1. Verify format_inr() function exists: `SELECT format_inr(1000)`
2. Check if views were created: `\dv` in psql or query information_schema
3. Ensure frontend uses formatCurrency() from utils
4. Clear browser cache and reload

### Issue: Row Counts Don't Match

**Symptoms**: Verification shows different row counts
**Solutions**:
1. Check if backup restoration completed fully
2. Verify no data was written during restoration
3. Look for cascade delete operations
4. Review Supabase logs for errors

### Issue: NULL Currency Values

**Symptoms**: Some rows have NULL for currency
**Solutions**:
1. Run UPDATE statements from Section 1 of migration
2. Check default constraint: `ALTER TABLE ... ALTER COLUMN currency SET DEFAULT 'INR'`
3. Manually update: `UPDATE invoices SET currency = 'INR' WHERE currency IS NULL`

---

## 🔙 Rollback Instructions

If you need to undo the currency corrections:

### Option 1: Restore Previous Backup (Recommended)

1. Go to Supabase Dashboard → Database → Backups
2. Select backup from before currency migration
3. Click "Restore"
4. Wait for completion

### Option 2: Manual Rollback (Advanced)

Run these commands in SQL Editor:

```sql
-- Drop views
DROP VIEW IF EXISTS view_invoices_with_inr;
DROP VIEW IF EXISTS view_fee_structures_with_inr;

-- Drop function
DROP FUNCTION IF EXISTS format_inr(NUMERIC);

-- Remove currency columns (WARNING: This is permanent)
ALTER TABLE invoices DROP COLUMN IF EXISTS currency;
ALTER TABLE invoice_items DROP COLUMN IF EXISTS currency;
ALTER TABLE fee_structures DROP COLUMN IF EXISTS currency;
```

**⚠️ Warning**: Option 2 is permanent and cannot be undone. Always prefer Option 1.

---

## 📝 Post-Migration Tasks

### Immediate (Day 1):

- [ ] Run all verification queries
- [ ] Test invoice generation
- [ ] Test fee structure updates
- [ ] Verify dashboard statistics
- [ ] Check reports display correctly

### Short-term (Week 1):

- [ ] Monitor for any currency display issues
- [ ] Train staff on new INR formatting
- [ ] Update any external integrations
- [ ] Review audit logs for anomalies
- [ ] Create new database backup

### Long-term (Month 1):

- [ ] Review all financial reports
- [ ] Confirm accounting system compatibility
- [ ] Update documentation
- [ ] Schedule periodic verification checks

---

## 🎯 Best Practices

### Data Entry:

1. **Always use numeric fields** for amounts (never store ₹ in the number)
2. **Use formatCurrency()** for display, not for storage
3. **Validate currency field** is always 'INR' in forms

### Querying:

1. **Use views** for display queries (view_invoices_with_inr)
2. **Use base tables** for calculations and aggregations
3. **Use format_inr()** when creating custom reports

### Development:

1. **Never hardcode currency symbols** in business logic
2. **Always use the currency column** for multi-currency support
3. **Keep numeric and formatted** values separate

---

## 📞 Support

### If You Need Help:

1. **Check this guide** thoroughly first
2. **Review verification script** output for clues
3. **Check Supabase logs** in Dashboard → Logs
4. **Review migration script** comments for details

### Common Questions:

**Q: Can I run the migration multiple times?**
A: Yes, it's idempotent and safe to re-run.

**Q: Will this affect existing invoices?**
A: No, it only adds currency columns and doesn't modify amounts.

**Q: Do I need to update my frontend code?**
A: No, the frontend is already using INR formatting.

**Q: What if I have multi-currency needs later?**
A: The currency column supports that - just change the value and update format_inr().

---

## ✅ Success Criteria

Migration is complete when:

1. ✅ Database backup restored successfully
2. ✅ Currency migration script executed without errors
3. ✅ All verification queries pass
4. ✅ No $ symbols found in database
5. ✅ Frontend displays ₹ correctly
6. ✅ Row counts match pre-migration
7. ✅ Sample invoices look correct
8. ✅ New invoices can be created successfully

---

## 📄 Files Reference

| File | Purpose | When to Use |
|------|---------|-------------|
| `currency-correction-migration.sql` | Main migration script | After backup restoration |
| `currency-verification-script.sql` | Verification queries | After migration to verify |
| `CURRENCY_CORRECTION_GUIDE.md` | This documentation | Throughout the process |

---

## 📅 Timeline Estimate

| Phase | Duration | Notes |
|-------|----------|-------|
| Backup Restoration | 5-15 minutes | Via Supabase Dashboard |
| Migration Execution | < 1 minute | Run SQL script |
| Verification | 10-15 minutes | Run all checks |
| Frontend Testing | 10-20 minutes | Manual testing |
| **Total** | **30-60 minutes** | With buffer time |

---

## 🎉 Conclusion

This migration adds proper INR currency support to Vidyanexus without modifying any existing amount data. The frontend is already configured correctly, so once the database migration is complete, everything should work seamlessly.

**Good luck with your migration!** 🚀

---

*Document Version: 1.0*
*Last Updated: 2025-10-02*
*Prepared for: Vidyanexus Database Restoration & Currency Correction*
