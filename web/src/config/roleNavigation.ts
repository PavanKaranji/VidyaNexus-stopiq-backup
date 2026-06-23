import type { ShellRole } from '../styles/tokens';

export interface NavigationItem {
  label: string;
  path: string;
}

export interface NavigationSection {
  title?: string;
  items: NavigationItem[];
}

export const roleNavigation: Record<ShellRole, NavigationSection[]> = {
  platform_admin: [
    {
      items: [
        { label: 'Overview', path: '/platform/overview' },
        { label: 'Schools', path: '/platform/schools' },
        { label: 'Approvals', path: '/platform/approvals' },
        { label: 'Subscriptions', path: '/platform/subscriptions' },
        { label: 'Revenue', path: '/platform/revenue' },
        { label: 'Feature Usage', path: '/platform/usage' },
        { label: 'System Health', path: '/platform/health' },
        { label: 'Support Console', path: '/platform/support' },
        { label: 'Settings', path: '/platform/settings' },
      ],
    },
  ],
  org_admin: [
    {
      items: [
        { label: 'Overview', path: '/school/overview' },
        { label: 'Branches', path: '/school/branches' },
        { label: 'Students', path: '/school/students' },
        { label: 'Staff', path: '/school/staff' },
        { label: 'Attendance', path: '/school/attendance' },
        { label: 'Timetable', path: '/school/timetable' },
        { label: 'Payments', path: '/school/payments' },
        { label: 'Reports', path: '/school/reports' },
        { label: 'Assets', path: '/school/assets' },
        { label: 'Communications', path: '/school/communications' },
        { label: 'Settings', path: '/school/settings' },
      ],
    },
  ],
  principal: [
    {
      items: [
        { label: 'Overview', path: '/principal/overview' },
        { label: 'School Setup', path: '/setup' },
        { label: 'Academic Year', path: '/academic-year' },
        { label: 'Classes', path: '/classes' },
        { label: 'Syllabus', path: '/syllabus' },
        { label: 'Academics', path: '/principal/academics' },
        { label: 'Attendance', path: '/principal/attendance' },
        { label: 'Teachers', path: '/principal/teachers' },
        { label: 'Students', path: '/principal/students' },
        { label: 'Student Progression', path: '/students/promotion' },
        { label: 'Class Teachers', path: '/class-teachers' },
        { label: 'Syllabus', path: '/syllabus' },
        { label: 'Timetable & Holidays', path: '/timetable' },
        { label: 'Reports', path: '/principal/reports' },
        { label: 'Communication', path: '/principal/communication' },
      ],
    },
  ],
  administrator: [
    {
      items: [
        { label: 'Overview', path: '/dashboard' },
        { label: 'School Setup', path: '/setup' },
        { label: 'Academic Year', path: '/academic-year' },
        { label: 'Classes', path: '/classes' },
        { label: 'Syllabus', path: '/syllabus' },
        { label: 'Students', path: '/students' },
        { label: 'Staff', path: '/staff' },
        { label: 'Class Teachers', path: '/class-teachers' },
        { label: 'Timetable', path: '/timetable' },
        { label: 'School Calendar', path: '/school-calendar' },
      ],
    },
  ],
  teacher: [
    {
      items: [
        { label: 'Today', path: '/teacher/today' },
        { label: 'Timetable', path: '/teacher/timetable' },
        { label: 'Attendance', path: '/teacher/attendance' },
        { label: 'Classes', path: '/teacher/classes' },
        { label: 'Assignments', path: '/teacher/assignments' },
        { label: 'Messages', path: '/teacher/messages' },
        { label: 'Performance', path: '/teacher/performance' },
        { label: 'Profile', path: '/teacher/profile' },
      ],
    },
  ],
  parent: [
    {
      items: [
        { label: 'Home', path: '/parent/home' },
        { label: 'Child Progress', path: '/parent/progress' },
        { label: 'Attendance', path: '/parent/attendance' },
        { label: 'Homework', path: '/parent/homework' },
        { label: 'Payments', path: '/parent/payments' },
        { label: 'Messages', path: '/parent/messages' },
        { label: 'Notices', path: '/parent/notices' },
        { label: 'Profile', path: '/parent/profile' },
      ],
    },
  ],
  accountant: [
    {
      items: [
        { label: 'Overview', path: '/accountant/overview' },
        { label: 'School Setup', path: '/setup' },
        { label: 'Academic Year', path: '/academic-year' },
        { label: 'Classes', path: '/classes' },
        { label: 'Syllabus', path: '/syllabus' },
        { label: 'Students', path: '/students' },
        { label: 'Student Progression', path: '/students/promotion' },
        { label: 'Class Teachers', path: '/class-teachers' },
        { label: 'Timetable & Holidays', path: '/timetable' },
        { label: 'Payments', path: '/accountant/payments' },
        { label: 'Invoices', path: '/accountant/invoices' },
        { label: 'Fee Plans', path: '/accountant/fee-plans' },
        { label: 'Reports', path: '/accountant/reports' },
        { label: 'Reconciliation', path: '/accountant/reconciliation' },
        { label: 'Settings', path: '/accountant/settings' },
      ],
    },
  ],
  librarian: [
    {
      items: [
        { label: 'Overview', path: '/librarian/overview' },
        { label: 'Catalogue', path: '/librarian/catalogue' },
        { label: 'Issue / Return', path: '/librarian/circulation' },
        { label: 'Members', path: '/librarian/members' },
        { label: 'Inventory', path: '/librarian/inventory' },
        { label: 'Reports', path: '/librarian/reports' },
      ],
    },
  ],
};
