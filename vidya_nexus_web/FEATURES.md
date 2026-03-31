# Vidyanexus - Complete Feature List

## 🎯 Overview

Vidyanexus is a comprehensive school management system built with React, TypeScript, Tailwind CSS, and Supabase. This document outlines all implemented features.

---

## 📚 Core Features

### 1. Dashboard
- **Role-based Views**: Different dashboards for Admin, Principal, Staff, Teachers, Management
- **Quick Stats**: Real-time statistics for students, staff, fees
- **Fee Overview**: Visual representation of collected vs pending fees
- **Activity Feed**: Recent system activities and notifications
- **Academic Year Card**: Current phase tracking with progress indicators

### 2. Student Management

#### Add Student Form (3-Step Wizard)
**Step 1: Personal Information**
- Full name (minimum 3 characters)
- Date of birth (age validation: 3-25 years)
- Gender selection (Male/Female/Other)
- Blood group selection
- Category (General/OBC/SC/ST)
- Photo upload with preview (max 5MB, auto-compression)
- **Aadhaar Management**:
  - Student, Father, Mother, Guardian Aadhaar
  - 12-digit validation
  - Automatic masking (XXXX-XXXX-1234)
  - Encrypted storage
  - Privacy notice tooltips

**Step 2: Academic Details**
- Class and section selection
- Roll number (unique per class/section)
- Admission date
- Admission type (Regular/Transfer)
- Previous school details
- Fee category (Standard/Scholarship/Concession)
- Scholarship details (if applicable):
  - Scholarship type
  - Scholarship amount
- Document uploads (PDFs, images)

**Step 3: Contact Information**
- Parent name (required)
- Parent email (format validation)
- Parent phone (10-digit validation with +91 formatting)
- Alternate phone (optional)
- Guardian details (if different from parent):
  - Guardian name, phone, email
- Emergency contact:
  - Name, phone, relation
- Address:
  - Address line 1 & 2
  - City, State, Pincode (6-digit validation)
- **Consent Management**:
  - Photo consent toggle
  - Data processing consent

**Additional Features**:
- Auto-save every 30 seconds
- Draft restoration on page reload
- Live preview sidebar showing student details
- Real-time validation with inline error messages
- Student ID auto-generation (VXN-YYYY-CLASS-####)
- Supabase integration with file storage

### 3. Student Promotion Management (Kanban Board)

#### Main Features
- **Kanban Interface**: Drag-and-drop cards between columns
  - Default columns: Current Year, Promoted, Held Back
  - Editable columns (add custom like Probation, Under Review)
- **Student Cards**:
  - Photo thumbnail
  - Full name, class, section
  - Cumulative GPA badge (color-coded)
  - Fee status indicator
  - Scholarship badge
  - Attendance percentage
- **Bulk Operations**:
  - Checkbox selection on cards
  - Select All per column
  - Bulk promote with confirmation modal
  - Simulation before promotion (shows impact)
- **Filters & Search**:
  - Search by name or ID
  - Filter by class
  - GPA range filter (min/max)
  - Tags for special needs, scholarship
- **Validation Rules**:
  - GPA threshold check (default: 4.0)
  - Attendance minimum (default: 75%)
  - Fee clearance status
  - Override capability with justification
- **Detail Panel** (right sidebar):
  - Student snapshot with photo
  - Tabs: Summary, Academic Records, Attendance, Fee Status, Notes
  - Quick actions: Message parent, Flag for review
- **Promotions Processing**:
  - Progress bar during bulk promotion
  - Email notification toggle
  - Confetti animation on success
  - Downloadable CSV/PDF report
  - Audit log creation
- **Role Adaptations**:
  - Admin/Principal: Full actionable controls
  - Management: Read-only with export
  - Teachers: Propose promotions (approval required)

### 4. Invoice Management

#### Tab 1: Generate Invoice
- **Recipient Selection**:
  - Type: Student or Staff
  - Autocomplete with fuzzy search
  - Shows relevant details (class, role, ID)
- **Fee Items**:
  - Add/remove multiple line items
  - Per item:
    - Description
    - Category (Academic, Non-academic, Transport, Hostel, Exam, Library, Sports, Other)
    - Quantity
    - Unit price
    - Line discount percentage
- **Invoice Details**:
  - Overall discount (percentage or amount)
  - Due date picker
  - Notes field
  - Payment method selection
- **Live Summary**:
  - Real-time subtotal calculation
  - Discount calculation
  - Grand total in sidebar
- **Preview Modal**:
  - Professional invoice template
  - School logo (Samarkan wordmark)
  - Itemized fee breakdown
  - QR code for payment verification
  - Terms & conditions footer
- **Actions**:
  - Save to Supabase
  - Send email notification (optional)
  - Download PDF

#### Tab 2: View Invoices
- **Searchable Table**:
  - Search by invoice ID or recipient name
  - Status filter (All/Paid/Pending/Partial/Overdue)
  - Sortable columns
- **Table Columns**:
  - Invoice ID (clickable)
  - Recipient name and type
  - Total amount and balance
  - Status badge (color-coded)
  - Due date
  - Actions (View, Download, Send Reminder)
- **Row Expansion**:
  - Payment history with transaction IDs
  - Payment method used
- **Bulk Actions**:
  - Export selected to CSV
  - Send bulk reminders
  - Archive old invoices

#### Tab 3: Reports
- **Summary Statistics**:
  - Total Paid This Year
  - Outstanding Balance
  - Average Payment Delay
  - Count by status
- **Visual Charts** (Chart.js):
  - Pie chart: Paid vs Pending vs Overdue
  - Line chart: Monthly collections trend
  - Bar chart: Collection by class/department
- **Export Options**:
  - CSV export for accounting
  - PDF report generation
  - Date range filtering

#### Invoice Status Management
- **Automatic Status Updates**:
  - `pending` → Initial state
  - `partial` → When partially paid
  - `paid` → When fully paid
  - `overdue` → Auto-update after due date
  - `cancelled` → Manual cancellation
- **Payment Recording**:
  - Update paid amount
  - Record transaction ID
  - Track payment method
  - Timestamp of payment

### 5. Staff Management

#### Add Staff Form (Tabbed Interface)
**Tab 1: Personal Information**
- Full name
- Date of birth (minimum 18 years)
- Gender
- Photo upload with cropping
- Contact phone (10-digit validation)
- Contact email (uniqueness check)
- Address

**Tab 2: Professional Details**
- Role (Teacher/Non-Teaching/Admin/Principal/Management)
- Department selection
- Designation
- Employee code (auto-generated, manual override)
- Joining date
- Work shift
- Qualifications (multi-select chips with custom tags)
- Document uploads (certificates, resume)

**Tab 3: System Access**
- System email (used for login, uniqueness check)
- **Permission Checkboxes**:
  - Add Students
  - Edit Students
  - Manage Fees
  - Approve Promotions
  - View Reports
  - Manage Timetable
  - Manage Holidays
  - Add Staff
  - System Administration
- Two-factor authentication toggle
- Role-based permission restrictions

**Summary Panel**:
- Generated Staff ID (VID-S-YYYY-####)
- QR code for badge (links to profile)
- Permission summary with icons
- Badge generation button

### 6. Fee Structure Configuration
- Add/Edit fee categories
- Set amount per category
- Define applicability (by class/all)
- Academic year association
- Due date setting
- Fee type classification
- Active/inactive status toggle

### 7. Academic Year Management
- Academic year creation
- Phase tracking:
  - Enrollment
  - Mid-Term
  - Promotion
- Progress indicator (0-100%)
- Start and end dates
- Configuration:
  - Minimum attendance percentage
  - Passing marks threshold
  - Auto-promotion rules
- Class mapping (promotions)
- Holiday calendar integration

### 8. Timetable Management
**Layout**: Periods as Columns, Weekdays as Rows

- **Grid Interface**:
  - 6 days x 10 periods
  - Drag-and-drop scheduling
  - Color-coded by subject/teacher
- **Slot Details**:
  - Class and section
  - Subject name
  - Teacher assignment
  - Room allocation
  - Start and end time
- **Conflict Detection**:
  - Teacher double-booking warning
  - Room double-booking warning
  - Visual indicators for conflicts
- **CSV Import/Export**:
  - Template download
  - Bulk upload
  - Validation on import
  - Export current schedule

### 9. Holiday Management
- Add holidays with date range
- Holiday types:
  - Official
  - Academic
  - Event
  - Optional
- Description and notes
- Class-specific holidays
- Academic year association
- Calendar view
- CSV import/export with templates

---

## 🔧 Technical Features

### Authentication & Security
- Supabase authentication ready
- Row Level Security (RLS) on all tables
- Aadhaar data masking
- Secure file storage (private buckets)
- Audit logging for all actions
- Permission-based access control

### Data Validation
- Client-side validation with Yup schemas
- Server-side validation
- Real-time field validation
- Phone number formatting (+91-XXXXX-XXXXX)
- Email format validation (RFC 5322)
- Aadhaar format validation (12 digits)
- Date range validation
- File size and type validation

### File Management
- **Image Upload**:
  - Max size: 5MB
  - Supported: JPG, JPEG, PNG
  - Auto-compression
  - Preview with crop
  - Supabase Storage integration
- **Document Upload**:
  - Supported: PDF, JPG, JPEG, PNG
  - Multiple files per entity
  - Progress indicators
  - Secure private storage

### Auto-save & Drafts
- Auto-save every 30 seconds to localStorage
- Draft restoration on page load
- Last saved timestamp display
- User-specific draft keys
- Cleanup on successful submission

### Export & Reporting
- CSV export for all entities
- PDF generation for invoices
- Promotion reports
- Fee collection reports
- Customizable date ranges
- Formatted output for accounting

### Responsive Design
- Mobile-first approach
- Breakpoints for all screen sizes
- Collapsible sidebar on mobile
- Touch-friendly interfaces
- Optimized for tablets and desktop

### Accessibility
- Proper ARIA labels
- Keyboard navigation
- Focus management
- Error announcements
- High contrast text
- Screen reader compatible

### Performance
- Code splitting
- Lazy loading
- Optimized images
- Debounced search
- Pagination for large datasets
- Indexed database queries

---

## 🎨 Design System

### Brand Colors
- Primary: #007BFF (Blue)
- Secondary: #FD7E14 (Orange - for action items)
- Success: #20C997 (Teal)
- Warning: #FFC107 (Amber)
- Error: #DC3545 (Red)

### Typography
- Heading Font: Samarkan (logo)
- Body Font: System fonts
- Font weights: 400, 500, 600, 700

### Components
- Cards with subtle shadows
- Hover animations
- Transition effects
- Loading states
- Toast notifications
- Modal dialogs
- Progress bars
- Badges and pills
- Form controls

---

## 📊 Data Models

### Generated IDs
- Students: `VXN-{YEAR}-{CLASS}-{####}`
- Staff: `VID-S-{YEAR}-{####}`
- Invoices: `INV-{YEAR}-{MONTH}-{####}`
- Admissions: `ADM-{TIMESTAMP}`

### Relationships
- Students → Invoices (one-to-many)
- Students → Promotions (one-to-many)
- Staff → Timetable Slots (one-to-many)
- Academic Years → Students (one-to-many)
- Invoices → Invoice Items (one-to-many)

---

## 🚀 Future Enhancements (Roadmap)

- Authentication with Supabase Auth
- Real-time notifications
- Mobile app
- Parent portal
- Teacher portal
- Attendance tracking
- Gradebook
- Library management
- Transport management
- Hostel management
- SMS integration
- WhatsApp notifications
- Online payment gateway
- Exam management
- Result publishing
- Certificate generation
- Analytics dashboard
- AI-powered insights

---

## 📝 Notes

- All forms include comprehensive validation
- Data is persisted to Supabase in real-time
- Timetable uses periods-as-columns orientation
- Invoice status updates automatically based on due dates
- Promotions include audit trails
- All file uploads are secured in private buckets

---

**Version**: 1.0.0
**Build Date**: 2025-10-02
**Framework**: React 18.3.1 + TypeScript + Vite
**UI**: Tailwind CSS 3.4.1
**Backend**: Supabase
