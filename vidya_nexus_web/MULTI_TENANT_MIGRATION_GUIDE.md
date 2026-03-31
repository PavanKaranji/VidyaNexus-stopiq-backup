# Multi-Tenant Migration Guide

## Overview

Your Vidyanexus application has been partially migrated to work with your existing multi-tenant Supabase database schema. This document explains what has been done and what still needs to be completed.

## What Has Been Completed

### 1. Context Management (✅ Complete)
- **File**: `src/contexts/TenantContext.tsx`
- **Purpose**: Manages organization, branch, and academic year selection
- **Features**:
  - Automatically loads organizations on mount
  - Cascades to load branches when org is selected
  - Loads academic years when branch is selected
  - Persists selections in localStorage
  - Provides React context for global access

### 2. Updated Supabase Service Layer (✅ Complete)
- **File**: `src/lib/supabaseService.ts`
- **Changes**:
  - Complete rewrite to work with normalized schema
  - `studentService`: Works with `people`, `students`, `guardians`, and `student_enrollments` tables
  - `staffService`: Works with `people`, `staff`, and `staff_branch_assignments` tables
  - `invoiceService`: Works with `invoices` and `invoice_lines` tables
  - Added `gradeService` and `classService` for managing classes
  - All services now require `org_id` and `branch_id` parameters

### 3. Tenant Selector UI (✅ Complete)
- **File**: `src/components/TenantSelector.tsx`
- **Purpose**: Dropdown selectors for org/branch/year
- **Location**: Displayed in AppBar (top navigation)
- **Features**:
  - Organization selector
  - Branch selector (filtered by organization)
  - Academic year selector (filtered by org + branch)
  - Shows active academic year with indicator

### 4. App Provider Integration (✅ Complete)
- **File**: `src/main.tsx`
- **Change**: Wrapped App in `TenantProvider`
- **Effect**: All components now have access to tenant context

## What Still Needs to Be Done

### 1. Rewrite Add Student Page (❌ Not Started)
**File**: `src/pages/AddStudent.tsx`

**Required Changes**:
```typescript
import { useTenant } from '../contexts/TenantContext';
import { studentService, Person, gradeService, classService } from '../lib/supabaseService';

// Inside component:
const { selectedOrg, selectedBranch, selectedAcademicYear } = useTenant();

// Check if tenant is selected
if (!selectedOrg || !selectedBranch || !selectedAcademicYear) {
  return <div>Please select organization, branch, and academic year first</div>;
}

// On form submit, create in steps:
// 1. Create person record
const personData: Person = {
  full_name: data.fullName,
  dob: data.dob,
  gender: data.gender,
  phone: data.parentPhone,
  email: data.parentEmail,
  address: JSON.stringify({
    line1: data.addressLine1,
    city: data.city,
    state: data.state,
    pincode: data.pincode,
  }),
  photo_url: photoUrl,
  aadhaar_no: data.studentAadhaar,
};

// 2. Create student with guardians
const guardians: Person[] = [
  {
    full_name: data.parentName,
    phone: data.parentPhone,
    email: data.parentEmail,
    aadhaar_no: data.fatherAadhaar,
  },
];

const student = await studentService.create(
  selectedOrg.id,
  personData,
  {admission_dt: data.admissionDate},
  guardians,
  ['father']
);

// 3. Create enrollment
await studentService.createEnrollment({
  student_id: student.id,
  branch_id: selectedBranch.id,
  academic_year_id: selectedAcademicYear.id,
  class_id: selectedClassId, // from form
  roll_no: data.rollNo,
  joined_on: data.admissionDate,
  status: 'active',
});
```

**Form Changes Needed**:
- Replace `class` dropdown with two-level selection: Grade → Section
- Load grades using `gradeService.getAll(selectedOrg.id)`
- Load classes using `classService.getByBranchAndYear(selectedBranch.id, selectedAcademicYear.id)`
- Add guardian relationship selector (father/mother/guardian/other)
- Support multiple guardians (not just one parent)

### 2. Rewrite Add Staff Page (❌ Not Started)
**File**: `src/pages/AddStaff.tsx`

**Required Changes**:
```typescript
import { useTenant } from '../contexts/TenantContext';
import { staffService, Person } from '../lib/supabaseService';

const { selectedOrg, selectedBranch } = useTenant();

// On form submit:
const personData: Person = {
  full_name: data.name,
  dob: data.dob,
  gender: data.gender,
  phone: data.phone,
  email: data.email,
  address: data.address,
  photo_url: photoUrl,
};

const staff = await staffService.create(
  selectedOrg.id,
  personData,
  [selectedBranch.id] // Can assign to multiple branches
);
```

**Form Changes Needed**:
- Add multi-select for branch assignments
- Remove fields that no longer exist in normalized schema
- Add `is_teacher` checkbox
- Store qualifications separately if needed

### 3. Update Invoice Management (❌ Not Started)
**File**: `src/pages/InvoiceManagement.tsx`

**Required Changes**:
- Use `invoiceService.getAll(selectedOrg.id, selectedBranch.id)`
- Create invoices with proper org/branch/year context
- Update to work with `invoice_lines` instead of `invoice_items`
- Fee items must reference `fee_items` table (with proper FK)

### 4. Update Dashboard/Statistics (❌ Not Started)
**Files**: `src/App.tsx`, stats components

**Required Changes**:
- Filter all queries by selected org/branch/year
- Update student counts to query `student_enrollments` table
- Update staff counts to query through `staff_branch_assignments`
- Update fee summaries to aggregate from `invoices` table

### 5. Update All Other Pages (❌ Not Started)
**Files**:
- `src/pages/StudentPromotion.tsx`
- `src/pages/HolidayManagement.tsx`
- `src/pages/TimetableManagement.tsx`
- `src/pages/FeeStructureConfig.tsx`
- `src/pages/AcademicYearConfig.tsx`

**Required Changes**:
- Add tenant context to all pages
- Filter data by org/branch/year
- Update create/update/delete operations to include proper IDs

### 6. Create Initial Data Setup (❌ Critical)
**Required**: You need to populate your database with:

**Organizations**:
```sql
INSERT INTO organizations (name, code) VALUES
  ('Demo School', 'DEMO');
```

**Branches**:
```sql
INSERT INTO branches (org_id, name, code, city, state, is_active) VALUES
  ((SELECT id FROM organizations WHERE code = 'DEMO'), 'Main Campus', 'MAIN', 'Mumbai', 'Maharashtra', true);
```

**Academic Years**:
```sql
INSERT INTO academic_years (org_id, branch_id, label, starts_on, ends_on, is_active) VALUES
  (
    (SELECT id FROM organizations WHERE code = 'DEMO'),
    (SELECT id FROM branches WHERE code = 'MAIN'),
    '2024-2025',
    '2024-06-01',
    '2025-05-31',
    true
  );
```

**Grades**:
```sql
INSERT INTO grades (org_id, name, display_order) VALUES
  ((SELECT id FROM organizations WHERE code = 'DEMO'), '1', 1),
  ((SELECT id FROM organizations WHERE code = 'DEMO'), '2', 2),
  ((SELECT id FROM organizations WHERE code = 'DEMO'), '10', 10),
  ((SELECT id FROM organizations WHERE code = 'DEMO'), '11', 11),
  ((SELECT id FROM organizations WHERE code = 'DEMO'), '12', 12);
```

**Classes**:
```sql
INSERT INTO classes (org_id, branch_id, academic_year_id, grade_id, section) VALUES
  (
    (SELECT id FROM organizations WHERE code = 'DEMO'),
    (SELECT id FROM branches WHERE code = 'MAIN'),
    (SELECT id FROM academic_years WHERE label = '2024-2025'),
    (SELECT id FROM grades WHERE name = '1' LIMIT 1),
    'A'
  );
  -- Repeat for other grades/sections
```

## Database Schema Key Differences

### Old Schema (What your frontend expected):
- Flat `students` table with all fields inline
- Flat `staff` table with all fields inline
- Simple `invoices` and `invoice_items` tables

### New Schema (What you actually have):
- **Normalized people**: `people` table stores personal info
- **Students**: `students` links to `people`, `student_enrollments` links to classes
- **Staff**: `staff` links to `people`, `staff_branch_assignments` for multi-branch
- **Guardians**: Separate `guardians` and `student_guardians` tables
- **Classes**: `grades` + `classes` (grade + section + teacher)
- **Multi-tenant**: Everything filtered by `org_id` and `branch_id`

## Row-Level Security (RLS) - CRITICAL

Your database schema has RLS enabled but NO policies are defined yet. This means:
- **Nobody can access any data** until policies are created
- You must add RLS policies for every table

**Example policies needed**:

```sql
-- Allow authenticated users to read all data in their org
CREATE POLICY "Users can read own org students"
  ON students FOR SELECT
  TO authenticated
  USING (
    org_id IN (
      SELECT org_id FROM user_role_assignments
      WHERE user_id = auth.uid()
    )
  );

-- Similar policies needed for:
-- people, staff, guardians, student_guardians, student_enrollments,
-- invoices, invoice_lines, classes, grades, branches, academic_years, etc.
```

## Testing the Migration

### Step 1: Verify Context Works
1. Start your app: `npm run dev`
2. Check browser console for errors
3. Verify org/branch/year selectors appear in top nav
4. Try switching between orgs/branches

### Step 2: Test Data Loading
1. Open browser DevTools → Network tab
2. Watch for Supabase API calls
3. Verify data is filtered by selected org/branch

### Step 3: Test Forms (After Rewriting)
1. Try adding a student
2. Verify data is created in correct tables
3. Check enrollments are created
4. Verify guardians are linked

## Quick Commands

**Check current tables**:
```sql
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;
```

**Check RLS status**:
```sql
SELECT schemaname, tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public';
```

**Count records**:
```sql
SELECT
  (SELECT COUNT(*) FROM organizations) as orgs,
  (SELECT COUNT(*) FROM branches) as branches,
  (SELECT COUNT(*) FROM students) as students,
  (SELECT COUNT(*) FROM staff) as staff;
```

## Next Steps Priority

1. **[CRITICAL]** Add RLS policies for all tables
2. **[HIGH]** Populate initial data (org, branch, year, grades, classes)
3. **[HIGH]** Rewrite AddStudent page
4. **[MEDIUM]** Rewrite AddStaff page
5. **[MEDIUM]** Update all remaining pages
6. **[LOW]** Add user authentication integration

## Support

If you get stuck:
1. Check Supabase logs for query errors
2. Verify tenant context is properly selected
3. Check browser console for JavaScript errors
4. Verify RLS policies allow your queries
5. Test queries directly in Supabase SQL Editor

## File Locations

- **Tenant Context**: `src/contexts/TenantContext.tsx`
- **Service Layer**: `src/lib/supabaseService.ts`
- **Tenant Selector**: `src/components/TenantSelector.tsx`
- **AppBar**: `src/components/AppBar.tsx`
- **Main Entry**: `src/main.tsx`

All other pages still need to be migrated to use the new schema!
