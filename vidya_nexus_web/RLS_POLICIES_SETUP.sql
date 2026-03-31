/*
  ============================================================================
  VIDYANEXUS - ROW LEVEL SECURITY (RLS) POLICIES
  ============================================================================

  CRITICAL: Your database has RLS enabled but no policies defined.
  This means NOBODY can access ANY data until policies are created.

  This script creates permissive policies for development.
  For production, you should create more restrictive policies.

  ============================================================================
*/

-- ============================================================================
-- ORGANIZATIONS
-- ============================================================================

CREATE POLICY "Allow authenticated users to read organizations"
  ON organizations FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow admins to manage organizations"
  ON organizations FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name = 'admin'
    )
  );

-- ============================================================================
-- BRANCHES
-- ============================================================================

CREATE POLICY "Allow users to read branches in their org"
  ON branches FOR SELECT
  TO authenticated
  USING (
    org_id IN (
      SELECT org_id FROM user_role_assignments
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Allow admins to manage branches"
  ON branches FOR ALL
  TO authenticated
  USING (
    org_id IN (
      SELECT ura.org_id FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal')
    )
  );

-- ============================================================================
-- ACADEMIC YEARS
-- ============================================================================

CREATE POLICY "Allow users to read academic years in their org"
  ON academic_years FOR SELECT
  TO authenticated
  USING (
    org_id IN (
      SELECT org_id FROM user_role_assignments
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Allow admins to manage academic years"
  ON academic_years FOR ALL
  TO authenticated
  USING (
    org_id IN (
      SELECT ura.org_id FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal')
    )
  );

-- ============================================================================
-- GRADES
-- ============================================================================

CREATE POLICY "Allow users to read grades in their org"
  ON grades FOR SELECT
  TO authenticated
  USING (
    org_id IN (
      SELECT org_id FROM user_role_assignments
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Allow admins to manage grades"
  ON grades FOR ALL
  TO authenticated
  USING (
    org_id IN (
      SELECT ura.org_id FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal')
    )
  );

-- ============================================================================
-- CLASSES
-- ============================================================================

CREATE POLICY "Allow users to read classes in their org"
  ON classes FOR SELECT
  TO authenticated
  USING (
    org_id IN (
      SELECT org_id FROM user_role_assignments
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Allow admins to manage classes"
  ON classes FOR ALL
  TO authenticated
  USING (
    org_id IN (
      SELECT ura.org_id FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal')
    )
  );

-- ============================================================================
-- PEOPLE
-- ============================================================================

CREATE POLICY "Allow authenticated users to read people"
  ON people FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow staff to manage people"
  ON people FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal', 'teacher')
    )
  );

-- ============================================================================
-- STUDENTS
-- ============================================================================

CREATE POLICY "Allow users to read students in their org"
  ON students FOR SELECT
  TO authenticated
  USING (
    org_id IN (
      SELECT org_id FROM user_role_assignments
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Allow staff to manage students"
  ON students FOR ALL
  TO authenticated
  USING (
    org_id IN (
      SELECT ura.org_id FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal', 'teacher')
    )
  );

-- ============================================================================
-- STUDENT ENROLLMENTS
-- ============================================================================

CREATE POLICY "Allow users to read enrollments in their branch"
  ON student_enrollments FOR SELECT
  TO authenticated
  USING (
    branch_id IN (
      SELECT branch_id FROM user_role_assignments
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Allow staff to manage enrollments"
  ON student_enrollments FOR ALL
  TO authenticated
  USING (
    branch_id IN (
      SELECT ura.branch_id FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal', 'teacher')
    )
  );

-- ============================================================================
-- GUARDIANS
-- ============================================================================

CREATE POLICY "Allow authenticated users to read guardians"
  ON guardians FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow staff to manage guardians"
  ON guardians FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal', 'teacher')
    )
  );

-- ============================================================================
-- STUDENT GUARDIANS
-- ============================================================================

CREATE POLICY "Allow authenticated users to read student guardians"
  ON student_guardians FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow staff to manage student guardians"
  ON student_guardians FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal', 'teacher')
    )
  );

-- ============================================================================
-- STAFF
-- ============================================================================

CREATE POLICY "Allow users to read staff in their org"
  ON staff FOR SELECT
  TO authenticated
  USING (
    org_id IN (
      SELECT org_id FROM user_role_assignments
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Allow admins to manage staff"
  ON staff FOR ALL
  TO authenticated
  USING (
    org_id IN (
      SELECT ura.org_id FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal')
    )
  );

-- ============================================================================
-- STAFF BRANCH ASSIGNMENTS
-- ============================================================================

CREATE POLICY "Allow users to read staff assignments"
  ON staff_branch_assignments FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow admins to manage staff assignments"
  ON staff_branch_assignments FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal')
    )
  );

-- ============================================================================
-- INVOICES
-- ============================================================================

CREATE POLICY "Allow users to read invoices in their org"
  ON invoices FOR SELECT
  TO authenticated
  USING (
    org_id IN (
      SELECT org_id FROM user_role_assignments
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Allow staff to manage invoices"
  ON invoices FOR ALL
  TO authenticated
  USING (
    org_id IN (
      SELECT ura.org_id FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal', 'accountant')
    )
  );

-- ============================================================================
-- INVOICE LINES
-- ============================================================================

CREATE POLICY "Allow authenticated users to read invoice lines"
  ON invoice_lines FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow staff to manage invoice lines"
  ON invoice_lines FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal', 'accountant')
    )
  );

-- ============================================================================
-- PAYMENTS
-- ============================================================================

CREATE POLICY "Allow authenticated users to read payments"
  ON payments FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow staff to manage payments"
  ON payments FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal', 'accountant')
    )
  );

-- ============================================================================
-- FEE CATEGORIES
-- ============================================================================

CREATE POLICY "Allow users to read fee categories in their org"
  ON fee_categories FOR SELECT
  TO authenticated
  USING (
    org_id IN (
      SELECT org_id FROM user_role_assignments
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Allow admins to manage fee categories"
  ON fee_categories FOR ALL
  TO authenticated
  USING (
    org_id IN (
      SELECT ura.org_id FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal', 'accountant')
    )
  );

-- ============================================================================
-- FEE ITEMS
-- ============================================================================

CREATE POLICY "Allow users to read fee items in their org"
  ON fee_items FOR SELECT
  TO authenticated
  USING (
    org_id IN (
      SELECT org_id FROM user_role_assignments
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Allow admins to manage fee items"
  ON fee_items FOR ALL
  TO authenticated
  USING (
    org_id IN (
      SELECT ura.org_id FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal', 'accountant')
    )
  );

-- ============================================================================
-- CONCESSIONS
-- ============================================================================

CREATE POLICY "Allow authenticated users to read concessions"
  ON concessions FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow admins to manage concessions"
  ON concessions FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal', 'accountant')
    )
  );

-- ============================================================================
-- SUBJECTS
-- ============================================================================

CREATE POLICY "Allow users to read subjects in their org"
  ON subjects FOR SELECT
  TO authenticated
  USING (
    org_id IN (
      SELECT org_id FROM user_role_assignments
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Allow admins to manage subjects"
  ON subjects FOR ALL
  TO authenticated
  USING (
    org_id IN (
      SELECT ura.org_id FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal')
    )
  );

-- ============================================================================
-- TEACHING ASSIGNMENTS
-- ============================================================================

CREATE POLICY "Allow users to read teaching assignments"
  ON teaching_assignments FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow admins to manage teaching assignments"
  ON teaching_assignments FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal')
    )
  );

-- ============================================================================
-- TIMETABLE SLOTS
-- ============================================================================

CREATE POLICY "Allow users to read timetable slots"
  ON timetable_slots FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow staff to manage timetable slots"
  ON timetable_slots FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal', 'teacher')
    )
  );

-- ============================================================================
-- ATTENDANCE
-- ============================================================================

CREATE POLICY "Allow users to read attendance"
  ON attendance FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow teachers to manage attendance"
  ON attendance FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal', 'teacher')
    )
  );

-- ============================================================================
-- HOLIDAYS
-- ============================================================================

CREATE POLICY "Allow users to read holidays in their org"
  ON holidays FOR SELECT
  TO authenticated
  USING (
    org_id IN (
      SELECT org_id FROM user_role_assignments
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Allow admins to manage holidays"
  ON holidays FOR ALL
  TO authenticated
  USING (
    org_id IN (
      SELECT ura.org_id FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal')
    )
  );

-- ============================================================================
-- MEMOS
-- ============================================================================

CREATE POLICY "Allow users to read memos in their org"
  ON memos FOR SELECT
  TO authenticated
  USING (
    org_id IN (
      SELECT org_id FROM user_role_assignments
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Allow staff to create memos"
  ON memos FOR INSERT
  TO authenticated
  WITH CHECK (
    org_id IN (
      SELECT ura.org_id FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name IN ('admin', 'principal', 'teacher')
    )
  );

-- ============================================================================
-- USERS
-- ============================================================================

CREATE POLICY "Allow users to read their own record"
  ON users FOR SELECT
  TO authenticated
  USING (id = auth.uid());

CREATE POLICY "Allow admins to read all users"
  ON users FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name = 'admin'
    )
  );

-- ============================================================================
-- ROLES
-- ============================================================================

CREATE POLICY "Allow all authenticated users to read roles"
  ON roles FOR SELECT
  TO authenticated
  USING (true);

-- ============================================================================
-- USER ROLE ASSIGNMENTS
-- ============================================================================

CREATE POLICY "Allow users to read their own role assignments"
  ON user_role_assignments FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Allow admins to manage role assignments"
  ON user_role_assignments FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_role_assignments ura
      JOIN roles r ON ura.role_id = r.id
      WHERE ura.user_id = auth.uid()
        AND r.name = 'admin'
    )
  );

-- ============================================================================
-- ACTIVITY LOGS
-- ============================================================================

CREATE POLICY "Allow users to read activity logs in their org"
  ON activity_logs FOR SELECT
  TO authenticated
  USING (
    org_id IN (
      SELECT org_id FROM user_role_assignments
      WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Allow all authenticated users to create activity logs"
  ON activity_logs FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- ============================================================================
-- VERIFICATION
-- ============================================================================

-- Check which tables have RLS enabled and policy counts
SELECT
  schemaname,
  tablename,
  rowsecurity as rls_enabled,
  (SELECT COUNT(*)
   FROM pg_policies pp
   WHERE pp.schemaname = pt.schemaname
     AND pp.tablename = pt.tablename
  ) as policy_count
FROM pg_tables pt
WHERE schemaname = 'public'
ORDER BY tablename;

/*
  ============================================================================
  IMPORTANT NOTES:
  ============================================================================

  1. These policies are PERMISSIVE for development purposes.
  2. For production, implement more restrictive policies based on:
     - User roles (admin, teacher, parent, etc.)
     - Organization membership
     - Branch assignments
     - Data ownership

  3. Test policies thoroughly before deploying to production.

  4. Monitor query performance - complex RLS policies can slow queries.

  5. Consider using database functions for reusable policy logic.

  ============================================================================
*/
