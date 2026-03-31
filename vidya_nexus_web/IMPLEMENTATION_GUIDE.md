# Vidyanexus - School Management System

## Implementation Guide & Documentation

### Overview
Vidyanexus is a comprehensive, professional school management dashboard built with React, TypeScript, and Tailwind CSS following Material Design principles.

---

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AppBar.tsx      # Top navigation bar with logo, search, notifications
│   ├── Sidebar.tsx     # Left navigation sidebar
│   ├── Breadcrumb.tsx  # Breadcrumb navigation
│   ├── Stepper.tsx     # Multi-step form stepper
│   ├── FormField.tsx   # Form input components with validation
│   ├── FileUpload.tsx  # Drag-drop file upload with preview
│   ├── Toast.tsx       # Toast notification component
│   ├── Card.tsx        # Card container with hover effects
│   ├── ProgressBar.tsx # Progress bar component
│   └── ...
├── pages/              # Main application screens
│   ├── TimetableManagement.tsx  # Timetable with drag-drop
│   ├── HolidayManagement.tsx    # Holiday calendar
│   └── AddStudent.tsx           # Multi-step student form
├── types/              # TypeScript interfaces
├── data/               # Mock data
├── hooks/              # Custom React hooks
└── App.tsx             # Main application with routing
```

---

## Features Implemented

### 1. **Dashboard (Main Screen)**
- **Stats Cards**: Total fees, collected fees, overdue invoices
- **Quick Statistics**: Circular progress for students/staff enrollment
- **Activity Feed**: Recent actions with timestamps
- **Fee Overview**: Visual bar chart with collection status
- **Academic Year Timeline**: Progress tracker with phases

### 2. **Timetable Management**
- **Interactive Grid**: Days × Periods timetable grid
- **Drag & Drop**: Move assignments between cells using @hello-pangea/dnd
- **Conflict Detection**: Real-time checks for teacher/room double-booking
- **Multiple Views**: Class-wise, Teacher-wise, Room-wise filtering
- **Upload/Export**: CSV/Excel import and export functionality
- **Role-based Access**: Admins/Staff can edit, others view-only

**Key Interactions:**
- Click cell → Edit assignment
- Drag slot → Move to different time
- Red highlight → Conflict detected
- Tooltip → Conflict details

### 3. **Holiday Management**
- **Calendar View**: 6-month calendar grid with color-coded holidays
- **Holiday Types**: Official (blue), Academic (green), Events (purple)
- **CRUD Operations**: Add, edit, delete holidays (admin/staff only)
- **Bulk Import**: CSV upload support
- **Filtering**: Filter by holiday type
- **Export**: Download holiday list

### 4. **Add Student Form (Multi-step Wizard)**

**Step 1 - Personal Info:**
- Full name, DOB, Gender, Photo upload
- Blood group, Category
- Aadhaar fields (optional, masked, encrypted notice)
- File upload with drag-drop and preview

**Step 2 - Academic Details:**
- Class, Section, Roll number
- Admission date and type (Regular/Transfer)
- Previous school details
- Fee category with conditional scholarship fields

**Step 3 - Contact:**
- Parent details (name, email, phone)
- Guardian details (conditional)
- Address with city, state, pincode
- Emergency contact
- Consent checkboxes (photo, data usage)

**Features:**
- **Live Preview Sidebar**: Real-time student profile card
- **Auto-save**: Saves draft every 30 seconds
- **Validation**: react-hook-form + Yup schemas (general) and custom regex-driven validation for onboarding steppers
- **Progressive Disclosure**: Conditional fields based on selections
- **Accessibility**: ARIA labels, keyboard navigation

---

## Technologies & Dependencies

### Core
- **React 18.3** - UI framework
- **TypeScript 5.5** - Type safety
- **Vite 5.4** - Build tool
- **Tailwind CSS 3.4** - Styling

### Form Management
- **react-hook-form 7.63** - Form state management (most flows)
- **yup 1.7** - Schema validation
- **@hookform/resolvers 5.2** - Yup resolver for react-hook-form
- **Custom React hook validation** - Student & Staff onboarding steppers

### UI Components
- **@hello-pangea/dnd 18.0** - Drag and drop (timetable)
- **lucide-react 0.344** - Icon library

### Typography
- **Inter** - UI text (Google Fonts)
- **Samarkan** - Logo font (custom @font-face)

---

## Design System

### Colors
```css
Primary Blue:   #007BFF
Background:     #F8F9FA
Success Green:  #28A745
Error Red:      #DC3545 (overdue warnings)
Warning Yellow: #FFC107
```

### Typography
- **Body**: Inter, 14-16px
- **Headings**: Inter, 24-32px, bold
- **Logo**: Samarkan, 32-40px

### Spacing
- Grid gaps: 24px (1.5rem)
- Card padding: 24px
- Form field spacing: 16px

### Shadows
- Cards: `shadow-md` (default), `shadow-xl` (hover)
- Header: `shadow-sm`
- Modals: `shadow-2xl`

---

## Component API Reference

### **Stepper**
```tsx
<Stepper
  steps={[
    { label: 'Step 1', description: 'Description' },
    { label: 'Step 2' }
  ]}
  currentStep={0}
  onStepClick={(step) => setCurrentStep(step)}
/>
```

### **FormField**
```tsx
<FormField
  label="Full Name"
  required
  error={errors.fullName?.message}
  tooltip="Enter student's full name"
>
  <Input {...register('fullName')} />
</FormField>
```

### **FileUpload**
```tsx
<FileUpload
  accept="image/*"
  maxSize={2} // MB
  preview
  onFileSelect={(file) => setFile(file)}
  currentFile={file}
  label="Upload Photo"
/>
```

### **Toast**
```tsx
<Toast
  message="Student added successfully!"
  type="success" // success | error | info | warning
  onClose={() => setToast(null)}
  duration={5000}
/>
```

---

## Role-Based Access Control

### **Admin**
- Full access to all features
- Can add/edit/delete students, staff, timetable, holidays
- View all reports

### **Staff**
- Can add/edit students
- Can manage timetable and holidays
- View-only for reports

### **Management**
- View-only access to all screens
- No "Add New" buttons visible
- Can view analytics and reports

### **Teacher**
- View student profiles
- View timetable (own schedule)
- View holidays

### **Parent**
- View own child's profile
- View holidays
- View fee status

---

## CSV Import Templates

### **Timetable CSV Format**
```csv
Day,Period,Class,Subject,Teacher,Room,StartTime,EndTime
Monday,1,Class 10-A,Mathematics,Mr. Smith,R101,08:00,08:45
Monday,2,Class 10-A,English,Ms. Johnson,R102,08:45,09:30
```

### **Holiday CSV Format**
```csv
Title,StartDate,EndDate,Type,Description,AffectedClasses
Republic Day,2025-01-26,2025-01-26,official,National Holiday,All
Summer Break,2025-05-01,2025-06-15,academic,Summer vacation,All
```

---

## Validation Schemas

### **Personal Info** (Step 1)
```typescript
fullName: required string
dob: required date
gender: required enum [male, female, other]
bloodGroup: required enum [A+, A-, B+, B-, O+, O-, AB+, AB-]
studentAadhaar: optional 12-digit number
```

### **Academic Details** (Step 2)
```typescript
class: required string
section: required string
rollNo: required string
admissionDate: required date
admissionType: required enum [regular, transfer]
feeCategory: required enum [standard, scholarship, concession]
```

### **Contact** (Step 3)
```typescript
parentName: required string
parentEmail: required email
parentPhone: required 10-digit number
addressLine1: required string
city: required string
state: required string
pincode: required 6-digit number
emergencyContactPhone: required 10-digit number
photoConsent: required boolean (must be true)
dataConsent: required boolean (must be true)
```

---

## Accessibility Features

- **Keyboard Navigation**: All interactive elements are keyboard accessible
- **ARIA Labels**: Proper ARIA attributes on all inputs and buttons
- **Focus Management**: Visible focus indicators
- **Color Contrast**: WCAG AA compliant contrast ratios
- **Touch Targets**: Minimum 44×44px for mobile
- **Screen Reader Support**: Semantic HTML and labels

---

## Performance Optimizations

- **Code Splitting**: Lazy loading for pages
- **Memoization**: React.memo for expensive components
- **Debounced Auto-save**: Saves draft every 30s instead of on every keystroke
- **Optimized Images**: File size limits and compression
- **Minimal Re-renders**: Form state managed by react-hook-form or local React state (onboarding steppers)

---

## State Management

### **Form State** (react-hook-form)
```typescript
const { register, handleSubmit, watch, formState: { errors } } = useForm({
  resolver: yupResolver(schema),
  defaultValues: initialData,
  mode: 'onChange'
});
```

### **Local State** (useState)
- Current screen/route
- Sidebar open/closed
- Toast notifications
- Modal visibility

### **User Role** (Custom Hook)
```typescript
const { user, canAdd, isAdmin, switchRole } = useUserRole();
```

---

## Build & Deployment

### **Development**
```bash
npm install
npm run dev
```

### **Production Build**
```bash
npm run build
npm run preview
```

### **Type Checking**
```bash
npm run typecheck
```

---

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android 90+)

---

## Future Enhancements

1. **Database Integration**: Connect to Supabase for data persistence
2. **Authentication**: Implement user login with role-based access
3. **Real-time Updates**: WebSocket for live timetable updates
4. **Notifications**: Push notifications for important events
5. **Reports Module**: Detailed analytics and reporting
6. **Mobile App**: React Native version
7. **Attendance Tracking**: QR code-based attendance
8. **Fee Payment Gateway**: Online payment integration
9. **Parent Portal**: Dedicated parent dashboard
10. **Export to Google Calendar**: Calendar sync feature

---

## Contact & Support

For questions or support, please refer to the project repository or contact the development team.

**Version**: 1.0.0
**Last Updated**: October 2025
**License**: Proprietary

---

© 2025 Vidyanexus - Professional School Management System
