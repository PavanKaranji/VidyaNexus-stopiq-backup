# Vidyanexus Database Setup Guide

## Overview

This guide will walk you through setting up the complete Supabase database for Vidyanexus School Management System.

## Prerequisites

- Supabase account and project created
- Environment variables configured in `.env` file

## Step 1: Run the Database Migration

1. **Open Supabase SQL Editor**
   - Go to: https://supabase.com/dashboard/project/ovpfriyltubqhvvmdxlx/sql/new
   - Or navigate to: **SQL Editor** → **New Query** in your Supabase dashboard

2. **Copy the Migration Script**
   - Open the file: `supabase-migration.sql` in your project root
   - Copy the ENTIRE contents of this file

3. **Execute the Migration**
   - Paste the SQL script into the SQL Editor
   - Click the green **"Run"** button (or press Ctrl/Cmd + Enter)
   - Wait for "Success" message

4. **Verify Tables Created**
   - Navigate to **Table Editor** in the left sidebar
   - You should see these tables:
     - `students`
     - `staff`
     - `invoices`
     - `invoice_items`
     - `promotions`
     - `academic_years`
     - `timetable_slots`
     - `holidays`
     - `fee_structures`
     - `form_drafts`
     - `audit_logs`

## Step 2: Create Storage Buckets

1. **Navigate to Storage**
   - Click **Storage** in the Supabase dashboard sidebar

2. **Create Buckets** (Click "New bucket" for each)
   - `student-photos` (Private)
   - `student-documents` (Private)
   - `staff-photos` (Private)
   - `staff-documents` (Private)
   - `invoices` (Private)

3. **Configure Bucket Policies** (For each bucket)
   - Click on the bucket name
   - Go to **Policies** tab
   - Click **New Policy**
   - Choose **"For full customization"**
   - Add this policy:

```sql
-- Allow authenticated users to upload
CREATE POLICY "Allow authenticated uploads"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'student-photos');

-- Allow authenticated users to read
CREATE POLICY "Allow authenticated reads"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'student-photos');
```

Repeat for each bucket (change bucket_id accordingly).

## Step 3: Seed Initial Data (Optional)

The migration script includes some initial data:
- A sample academic year (2024-2025)
- Basic fee structure categories

You can add more sample data through the Table Editor or by running additional INSERT statements.

## Database Schema Overview

### Core Tables

1. **students**
   - Student records with personal, academic, and contact information
   - Aadhaar data is stored masked for security
   - Includes consent tracking and document management

2. **staff**
   - Staff records with professional details
   - System permissions management
   - Badge and QR code support

3. **invoices & invoice_items**
   - Complete invoice management system
   - Supports multiple line items per invoice
   - Automatic status tracking (paid/pending/overdue)

4. **promotions**
   - Student promotion tracking with audit trail
   - Bulk promotion support
   - Override reason tracking

5. **academic_years**
   - Academic year configuration
   - Phase tracking (Enrollment, Mid-Term, Promotion)
   - Class mapping and promotion rules

6. **timetable_slots**
   - Timetable management (periods as columns)
   - Teacher conflict detection
   - Room allocation

7. **holidays**
   - Holiday calendar management
   - Class-specific holidays
   - Event tracking

8. **fee_structures**
   - Fee category definitions
   - Academic year specific fees
   - Multiple fee types support

9. **form_drafts**
   - Auto-save functionality for forms
   - User-specific drafts

10. **audit_logs**
    - Complete audit trail for all actions
    - Change tracking with old/new data
    - User action history

## Features Implemented

### ID Generation
- Student ID: `VXN-YYYY-CLASS-####`
- Staff ID: `VID-S-YYYY-####`
- Invoice ID: `INV-YYYY-MM-####`

### Security Features
- Row Level Security (RLS) enabled on all tables
- Aadhaar masking for privacy
- Private file storage buckets
- Audit logging

### Automatic Functions
- Auto-update timestamps on record changes
- ID generation functions
- Invoice status auto-update based on due dates

## Troubleshooting

### Issue: Tables not created
- Ensure you copied the ENTIRE migration script
- Check for any error messages in the SQL Editor
- Verify you have admin permissions on the Supabase project

### Issue: Storage buckets not working
- Verify buckets are created and set to "Private"
- Check that storage policies are correctly configured
- Ensure your anon key has proper permissions

### Issue: Data not saving
- Check browser console for errors
- Verify environment variables are correct
- Test connection using Supabase dashboard

## Next Steps

After database setup:

1. **Start the development server**: The dev server starts automatically
2. **Test the application**: Try adding a student or creating an invoice
3. **Check data persistence**: Verify data appears in Supabase Table Editor
4. **Set up authentication** (optional): Add Supabase Auth for user management

## Support

If you encounter issues:
1. Check the Supabase logs in the dashboard
2. Review the SQL migration for any failed statements
3. Verify your Supabase project is active and not paused
4. Check that your environment variables match your Supabase project

---

**Database Version**: 1.0.0
**Last Updated**: 2025-10-02
