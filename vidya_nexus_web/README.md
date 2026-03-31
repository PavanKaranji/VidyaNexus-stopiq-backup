# Vidyanexus - Professional School Management System

A comprehensive, production-ready school management dashboard built with React, TypeScript, Vite, Tailwind CSS, and Supabase.

## 🚀 Quick Start

**Get up and running in 5 minutes!**

### Step 1: Setup Database
1. Open Supabase Dashboard → SQL Editor
2. Copy ALL contents from **`NEW_SIMPLE_DATABASE_SETUP.sql`**
3. Paste and click "Run"
4. ✅ Done! (Creates tables + sample data)

### Step 2: Configure `.env`
```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

### Step 3: Run Application
```bash
npm install
npm run dev
```

**That's it!** Open `http://localhost:5173`

---

## 📋 Two Setup Options

### Option 1: Simple Database (RECOMMENDED)
- **File**: `NEW_SIMPLE_DATABASE_SETUP.sql`
- **Best For**: Single school, getting started quickly
- **Status**: ✅ Fully working, matches UI perfectly
- **Setup Time**: 5 minutes

### Option 2: Multi-Tenant Database (Advanced)
- **Guide**: `QUICK_START_MULTI_TENANT.md`
- **Best For**: Multiple schools, organizations, branches
- **Status**: 🟡 Requires additional frontend updates
- **Setup Time**: 2-3 hours

**Start with Option 1**, then migrate to Option 2 later if needed.

## Features

### Core Modules
- **Dashboard** - Analytics, stats cards, activity feed, fee overview
- **Student Management** - Multi-step form with live preview and auto-save
- **Staff Management** - Tabbed interface with QR code generation
- **Timetable Management** - Drag-drop grid with conflict detection
- **Holiday Management** - Interactive calendar with color-coded types
- **Fee Structure** - Editable grid with audit log and totals calculator
- **Academic Year** - Timeline configuration with promotion simulation

### Technical Stack
- **Frontend**: React 18.3 + TypeScript 5.5
- **Build Tool**: Vite 5.4
- **Styling**: Tailwind CSS 3.4
- **Database**: Supabase (PostgreSQL)
- **Forms**: react-hook-form + Yup validation (most flows) and custom hook-based validation for the onboarding stepper forms
- **Drag & Drop**: @hello-pangea/dnd
- **Icons**: Lucide React

## Environment Setup

### Prerequisites
- Node.js 18+ and npm
- Supabase account

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd vidyanexus
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Create a `.env` file in the project root:

**For Vite (current setup):**
```env
VITE_SUPABASE_URL=https://ovpfriyltubqhvvmdxlx.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**For Create React App (if migrating):**
```env
REACT_APP_SUPABASE_URL=https://ovpfriyltubqhvvmdxlx.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key-here
```

> **Security Note:**
> - The anon key is safe for client-side usage
> - NEVER commit your `.env` file to version control
> - Add `.env` to your `.gitignore`
> - NEVER use the `service_role` key in client-side code

4. **Start development server**
```bash
npm run dev
```

5. **Build for production**
```bash
npm run build
```

## Supabase Integration

### Client Initialization

The Supabase client is already configured in `src/lib/supabaseClient.ts`:

**Vite Version:**
```typescript
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
```

**CRA Version (for reference):**
```typescript
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.REACT_APP_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.REACT_APP_SUPABASE_ANON_KEY;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
```

### Database Schema

The application expects the following tables:

- `students` - Student records
- `staff` - Staff members with permissions
- `fee_structures` - Fee categories and amounts
- `academic_years` - Academic year configurations
- `timetable_slots` - Timetable assignments
- `holidays` - Holiday calendar

## Deployment

### Vercel
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Deploy

### Netlify
1. Connect your repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables in Netlify dashboard
5. Deploy

### Other Platforms (Fly, Render, Railway)
- Set environment variables in platform UI
- Use build command: `npm run build`
- Serve the `dist` directory

## CSV Templates

Import templates are available in `public/templates/`:

### Timetable Template (`timetable-template.csv`)
```csv
,P1 (09:00-09:45),P2 (09:50-10:35),P3 (10:50-11:35),P4...
Monday,5A-Math-MrSmith-R101,5A-English-MsJohnson-R102,...
Tuesday,...
```

**Format**: Periods as columns, Weekdays as rows
**Cell format**: `Class-Subject-Teacher-Room`

### Holiday Template (`holiday-template.csv`)
```csv
title,start_date,end_date,type,applicable_to,notes
Independence Day,2026-08-15,2026-08-15,official,All,"National holiday"
```

## Design System

### Colors
- **Primary Blue**: `#007BFF`
- **Background**: `#F8F9FA`
- **Success Green**: `#28A745`
- **Warning Red**: `#DC3545`
- **Staff Purple**: `#6F42C1` (staff-specific accents)

### Typography
- **Body**: Inter, 14-16px
- **Headings**: Inter, 24-32px, bold
- **Logo**: Samarkan, 32-40px

### Layout
- Sidebar: 256px (collapsible on mobile)
- Max content width: 1280px
- Card padding: 24px
- Grid gaps: 24px

## Role-Based Access

### Admin
- Full access to all features
- Can manage students, staff, fees, timetable, holidays
- Can assign high-level permissions

### Staff
- Can add/edit students and staff
- Can manage timetable and fees
- Limited permission assignment

### Management
- View-only access to all screens
- Can export reports
- No edit capabilities

### Teacher
- View student profiles
- View own timetable
- View holidays

### Parent
- View own child's profile
- View fee status
- View holidays

## Features by Screen

### Add Student
- 3-step wizard (Personal → Academic → Contact)
- Live preview sidebar with real-time updates
- Auto-save every 30 seconds
- Aadhaar fields with masking
- Photo upload with drag-drop
- Validation with error messages

### Add Staff
- Tabbed interface (Personal → Professional → Access)
- Auto-generated Staff ID
- QR code for badge printing
- Multi-select qualifications (chips)
- System permissions checkboxes
- Purple accent colors

### Fee Structure
- Editable grid with inline editing
- Expandable rows for sub-fees
- Live totals calculator sidebar
- Academic/Non-academic filtering
- Audit log preview
- CSV import/export

### Timetable
- Periods as columns, Days as rows
- Drag-and-drop assignments
- Real-time conflict detection (teacher/room)
- Multiple views (Class/Teacher/Room)
- Week navigation
- CSV import/export

### Academic Year
- 3-stage timeline configuration
- Attendance and passing marks sliders
- Class mapping with drag-drop
- Promotion simulation
- Progress visualization
- Historical years accordion

## Accessibility

- Keyboard navigation throughout
- ARIA labels on all interactive elements
- Focus indicators visible
- WCAG AA contrast ratios
- Minimum 44×44px touch targets
- Screen reader compatible

## Performance

- Code splitting for pages
- Optimized images (2MB limit)
- Debounced auto-save
- Form state managed by react-hook-form or dedicated React state hooks (student/staff onboarding)
- Memoized components

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- iOS Safari 14+
- Chrome Android 90+

## Troubleshooting

### Environment Variables Not Loading

**Vite:**
- Variables must start with `VITE_`
- Restart dev server after changes
- Access with `import.meta.env.VITE_*`

**CRA:**
- Variables must start with `REACT_APP_`
- Restart dev server after changes
- Access with `process.env.REACT_APP_*`

### Supabase Connection Issues
- Verify URL and key in `.env`
- Check Supabase project is active
- Ensure RLS policies are configured
- Check browser console for errors

### Build Errors
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

## Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run typecheck    # TypeScript type checking
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

Proprietary - © 2025 Vidyanexus

## Support

For questions or issues, please contact the development team or open an issue in the repository.

---

**Version**: 1.0.0
**Last Updated**: October 2025
