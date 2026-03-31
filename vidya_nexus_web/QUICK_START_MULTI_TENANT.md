# Quick Start Guide - Multi-Tenant Setup

## Overview

Your Vidyanexus frontend has been configured to work with your multi-tenant Supabase database. Follow these steps to get started.

## Prerequisites

- Supabase account with project set up
- Database schema already created (organizations, branches, students, etc.)
- Node.js and npm installed

## Step 1: Set Up Row-Level Security (CRITICAL!)

Your database has RLS enabled but no policies. Without policies, **nobody can access any data**.

### Run the RLS policies script:

1. Open Supabase Dashboard
2. Go to SQL Editor
3. Open the file: `RLS_POLICIES_SETUP.sql`
4. Copy all contents
5. Paste into SQL Editor
6. Click "Run"

**Expected result**: ~60+ policies created across all tables.

## Step 2: Populate Initial Data

Your database needs at least one organization, branch, and academic year to work.

### Run the initial data script:

1. In Supabase SQL Editor
2. Open the file: `INITIAL_DATA_SETUP.sql`
3. Copy all contents
4. Paste into SQL Editor
5. Click "Run"

**Expected result**:

- 1 Organization (Demo School)
- 1 Branch (Main Campus)
- 1 Academic Year (2024-2025)
- 10 Grades (1-10)
- 30 Classes (10 grades × 3 sections)
- 9 Fee Categories
- 9 Fee Items (for Grade 1, Section A)
- 5 Roles
- 9 Subjects

### Verify the data:

```sql
SELECT
  (SELECT COUNT(*) FROM organizations) as orgs,
  (SELECT COUNT(*) FROM branches) as branches,
  (SELECT COUNT(*) FROM academic_years) as years,
  (SELECT COUNT(*) FROM grades) as grades,
  (SELECT COUNT(*) FROM classes) as classes;
```

Expected: `1, 1, 1, 10, 30`

## Step 3: Create a Test User (for development)

Since your app uses authentication, you need a user account:

### Option A: Create user through Supabase Auth (Recommended)

1. Go to Supabase Dashboard → Authentication → Users
2. Click "Add User"
3. Enter email and password
4. Note the User ID

### Option B: Create user directly in database (Development only)

```sql
-- Insert user
INSERT INTO users (id, email, phone, full_name, is_active)
VALUES (
  'YOUR_AUTH_USER_ID_HERE', -- From Supabase Auth
  'admin@demoschool.com',
  '9876543210',
  'Admin User',
  true
);

-- Assign admin role
INSERT INTO user_role_assignments (user_id, org_id, branch_id, role_id)
SELECT
  'YOUR_AUTH_USER_ID_HERE',
  o.id,
  b.id,
  r.id
FROM organizations o
CROSS JOIN branches b
CROSS JOIN roles r
WHERE o.code = 'DEMO'
  AND b.code = 'MAIN'
  AND r.name = 'admin';
```

## Step 4: Configure Environment Variables

Make sure your `.env` file has the correct Supabase credentials:

```env
VITE_SUPABASE_URL=https://xunrspfyndpgdwzgxige.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh1bnJzcGZ5bmRwZ2R3emd4aWdlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkzODEzNDcsImV4cCI6MjA3NDk1NzM0N30.URvjKglYB9JBpsHmasWDCW2Wm3wU9HQRHNoU5nfyXFs
```

## Step 5: Start the Application

```bash
npm install
npm run dev
```

Open browser to: `http://localhost:5173`

## Step 6: Test the Multi-Tenant Features

### Check the Tenant Selector

You should see three dropdowns in the top navigation bar:

- **Organization**: Demo School
- **Branch**: Main Campus (Mumbai)
- **Academic Year**: 2024-2025 (Active)

### Try Adding a Student

1. Navigate to "Add Student" page
2. The form should load without errors
3. Try filling out the form
4. **Current Status**: Form will show an error about "Not implemented"
   - This is expected - see next section

## What's Working vs What's Not

### ✅ Working:

- Tenant context management (org/branch/year selection)
- Database service layer (all CRUD operations defined)
- RLS policies (if you ran the script)
- Initial data loaded
- App builds without errors
- Navigation and UI components

### ❌ Not Yet Working (needs code updates):

- **Add Student Form**: Needs rewrite to use new schema
- **Add Staff Form**: Needs rewrite to use new schema
- **Invoice Management**: Needs update for new tables
- **All Dashboard Stats**: Need to query through new schema
- **Student Promotion**: Not implemented for new schema
- **Timetable/Holidays**: Need minor updates

## Next Steps for Full Functionality

### Priority 1: Fix Add Student Form

Read: `MULTI_TENANT_MIGRATION_GUIDE.md` → Section "Rewrite Add Student Page"

Key changes needed:

- Use `useTenant()` hook to get selected org/branch/year
- Create `Person` record first
- Then create `Student` linked to person
- Create guardian records
- Create enrollment linking student to class

### Priority 2: Fix Add Staff Form

Similar pattern to student form - see migration guide.

### Priority 3: Update Dashboard

Update all statistics queries to:

- Filter by selected org/branch/year
- Query through new table relationships
- Use proper joins for normalized data

## Common Issues

### Issue: "No data appears"

**Cause**: RLS policies not set up or user not assigned to org/branch

**Fix**:

1. Run `RLS_POLICIES_SETUP.sql`
2. Verify user has role assignment:
   ```sql
   SELECT * FROM user_role_assignments WHERE user_id = auth.uid();
   ```

### Issue: "Please select organization, branch, and academic year first"

**Cause**: No data in database or tenant context not loading

**Fix**:

1. Run `INITIAL_DATA_SETUP.sql`
2. Check browser console for errors
3. Verify Supabase connection

### Issue: Form submission fails

**Cause**: Old form code trying to use old schema

**Fix**: See `MULTI_TENANT_MIGRATION_GUIDE.md` for rewrite instructions

## Development Tips

### Check Current Tenant Selection

Add this to any component to debug:

```typescript
import { useTenant } from "../contexts/TenantContext";

const { selectedOrg, selectedBranch, selectedAcademicYear } = useTenant();
console.log("Current tenant:", {
  org: selectedOrg?.name,
  branch: selectedBranch?.name,
  year: selectedAcademicYear?.label,
});
```

### Test Database Queries

Use Supabase SQL Editor to test queries before implementing:

```sql
-- Get all students in a branch for current academic year
SELECT
  s.id,
  s.admission_no,
  p.full_name,
  p.phone,
  se.roll_no,
  c.section,
  g.name as grade
FROM students s
JOIN people p ON s.person_id = p.id
JOIN student_enrollments se ON se.student_id = s.id
JOIN classes c ON se.class_id = c.id
JOIN grades g ON c.grade_id = g.id
WHERE se.branch_id = 'YOUR_BRANCH_ID'
  AND se.academic_year_id = 'YOUR_ACADEMIC_YEAR_ID'
  AND se.status = 'active';
```

### Enable Detailed Supabase Logging

Add to your component to see all Supabase queries:

```typescript
import { supabase } from "./lib/supabaseClient";

supabase.auth.onAuthStateChange((event, session) => {
  console.log("Auth event:", event, session);
});
```

## Resources

- **Migration Guide**: `MULTI_TENANT_MIGRATION_GUIDE.md`
- **RLS Setup**: `RLS_POLICIES_SETUP.sql`
- **Initial Data**: `INITIAL_DATA_SETUP.sql`
- **Database Schema**: See your Supabase Dashboard → Table Editor

## Support

If you encounter issues:

1. Check Supabase logs: Dashboard → Logs → Database
2. Check browser console for JavaScript errors
3. Verify RLS policies are active
4. Test queries in SQL Editor
5. Review migration guide for implementation details

## Summary Checklist

- [ ] Run `RLS_POLICIES_SETUP.sql` in Supabase
- [ ] Run `INITIAL_DATA_SETUP.sql` in Supabase
- [ ] Create test user account
- [ ] Assign user to org/branch with admin role
- [ ] Configure `.env` with Supabase credentials
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Verify tenant selector appears in top nav
- [ ] Verify you can switch between orgs/branches/years
- [ ] Read migration guide for implementing remaining features

**Note**: The app will build and run, but most forms won't work until you complete the migration steps in `MULTI_TENANT_MIGRATION_GUIDE.md`.
