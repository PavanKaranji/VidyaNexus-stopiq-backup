# Supabase Database Setup Instructions

## Issue: Student creation and recipient loading not working

This is because the Supabase database tables don't exist yet or are incomplete.

---

## 🚀 Quick Fix - Run These Steps

### Step 1: Access Supabase SQL Editor

1. Go to https://supabase.com
2. Log in to your account
3. Select your Vidyanexus project
4. Click "SQL Editor" in the left sidebar
5. Click "New query"

---

### Step 2: Create Database Schema

Copy and paste the **ENTIRE** contents of `supabase-migration.sql` into the SQL Editor and click "Run".

**File location**: `/supabase-migration.sql` (in project root)

This will create:
- ✅ All necessary tables (students, staff, invoices, etc.)
- ✅ Indexes for performance
- ✅ Row Level Security (RLS) policies
- ✅ Helper functions for ID generation
- ✅ Triggers for auto-updating timestamps

**Expected output**: Multiple "CREATE TABLE", "CREATE INDEX" success messages

---

### Step 3: Add Currency Support (INR)

After the base schema is created, run the currency correction migration:

Copy and paste the **ENTIRE** contents of `currency-correction-migration.sql` into SQL Editor and click "Run".

**File location**: `/currency-correction-migration.sql`

This will add:
- ✅ Currency columns with 'INR' default
- ✅ format_inr() function for formatting
- ✅ Views for formatted invoice/fee display

**Expected output**: "ALTER TABLE", "CREATE FUNCTION", "CREATE VIEW" success messages

---

### Step 4: Verify Tables Were Created

Run this query to verify:

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_type = 'BASE TABLE'
ORDER BY table_name;
```

**Expected output**: You should see these tables:
- academic_years
- audit_logs
- fee_structures
- form_drafts
- holidays
- invoice_items
- invoices
- promotions
- staff
- students
- timetable_slots

---

### Step 5: Verify RLS Policies

Run this query:

```sql
SELECT schemaname, tablename, policyname
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename;
```

**Expected output**: Multiple policies for each table

---

### Step 6: Test the Application

1. Go back to your application
2. Try adding a student:
   - Click "Add Student"
   - Fill in the form
   - Click "Next" → Should work now ✅

3. Try creating an invoice:
   - Click "Invoice Management"
   - Click "Generate" tab
   - Select recipient type
   - Load recipients → Should populate ✅

---

## 🔍 Troubleshooting

### Issue: "permission denied for table students"

**Cause**: RLS policies are too restrictive or not applied

**Fix**: Run this to make policies permissive (for development):

```sql
-- Drop existing restrictive policies
DROP POLICY IF EXISTS "Users can read own data" ON students;
DROP POLICY IF EXISTS "Users can insert own data" ON students;

-- Create permissive policy
CREATE POLICY "Allow all operations on students"
  ON students
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

Repeat for other tables (staff, invoices, etc.) if needed.

---

### Issue: "relation 'students' does not exist"

**Cause**: The base migration didn't run successfully

**Fix**:
1. Check for error messages in SQL Editor output
2. Re-run `supabase-migration.sql` in full
3. Look for specific table creation errors

---

### Issue: Students save but don't show in list

**Cause**: Frontend is querying but RLS blocks the read

**Fix**: Check the RLS policies are permissive (see first fix above)

---

### Issue: "duplicate key value violates unique constraint"

**Cause**: Trying to insert a student with same ID/email/phone

**Solution**: This is actually working correctly - you're trying to add duplicate data

---

## 📊 Verify Data After Adding Students

After successfully adding a student, verify with:

```sql
SELECT
  student_id,
  full_name,
  class,
  parent_phone,
  status,
  created_at
FROM students
ORDER BY created_at DESC
LIMIT 5;
```

You should see your newly added students.

---

## 🔐 Important Security Note

The current RLS policies are **PERMISSIVE** (allow all operations) for development convenience.

**Before going to production**, you should:

1. Set up proper Supabase Auth
2. Restrict RLS policies to authenticated users
3. Add role-based access control

Example secure policy:
```sql
CREATE POLICY "Authenticated users can read students"
  ON students FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admin can insert students"
  ON students FOR INSERT
  TO authenticated
  USING (auth.jwt()->>'role' = 'admin')
  WITH CHECK (auth.jwt()->>'role' = 'admin');
```

---

## 📝 Summary Checklist

Run these in order:

- [ ] Open Supabase Dashboard → SQL Editor
- [ ] Run entire `supabase-migration.sql` script
- [ ] Verify tables created (11 tables should exist)
- [ ] Run entire `currency-correction-migration.sql` script
- [ ] Verify currency columns added
- [ ] Test adding a student in your app
- [ ] Test loading recipients for invoice
- [ ] Verify data appears in database

---

## 🎯 What Each File Does

| File | Purpose | When to Run |
|------|---------|-------------|
| `supabase-migration.sql` | Creates all base tables | **FIRST** |
| `currency-correction-migration.sql` | Adds INR currency support | After base tables |
| `currency-verification-script.sql` | Verifies currency setup | For checking only |

---

## 🚨 Common Mistakes to Avoid

❌ **Don't run scripts partially** - Run the ENTIRE file
❌ **Don't skip supabase-migration.sql** - It's required first
❌ **Don't forget to click "Run"** in SQL Editor
❌ **Don't ignore error messages** - Read them carefully

✅ **Do copy entire file contents**
✅ **Do run in order** (base migration → currency migration)
✅ **Do check for success messages**
✅ **Do test the application after**

---

## 💡 Next Steps After Setup

Once database is working:

1. **Add sample data** for testing:
   - Add 2-3 students via the UI
   - Add 1-2 staff members
   - Create a test invoice

2. **Configure fee structures**:
   - Go to Fee Structure page
   - Add fee categories
   - Set amounts in INR

3. **Test all functionality**:
   - Student management
   - Staff management
   - Invoice generation
   - Reports

---

**Need Help?**

If you encounter errors:
1. Copy the exact error message
2. Check which SQL statement failed
3. Google the specific PostgreSQL error code
4. Check Supabase logs (Dashboard → Logs)

---

*Last updated: 2025-10-02*
*Status: Ready for setup*
