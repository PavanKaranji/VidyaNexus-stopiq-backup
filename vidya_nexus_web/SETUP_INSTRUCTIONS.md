# 🎯 Vidyanexus Setup - Quick Reference

## ⚡ 3-Step Setup

### 1. Database (2 min)

```
Supabase Dashboard → SQL Editor
→ Copy NEW_SIMPLE_DATABASE_SETUP.sql
→ Paste & Run
```

### 2. Environment (1 min)

Create `.env`:

```env
VITE_SUPABASE_URL=https://xunrspfyndpgdwzgxige.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh1bnJzcGZ5bmRwZ2R3emd4aWdlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkzODEzNDcsImV4cCI6MjA3NDk1NzM0N30.URvjKglYB9JBpsHmasWDCW2Wm3wU9HQRHNoU5nfyXFs
```

### 3. Run (2 min)

```bash
npm install
npm run dev
```

✅ **Done!** → `http://localhost:5173`

---

## 📋 What You Get

### Sample Data

- 3 Students
- 2 Staff
- 3 Fee Structures
- 1 Academic Year
- 3 Holidays

### Working Features

- ✅ Student Management
- ✅ Staff Management
- ✅ Invoice Generation
- ✅ Fee Configuration
- ✅ Timetable Setup
- ✅ Holiday Calendar
- ✅ Attendance Tracking
- ✅ Activity Logs

---

## 🧪 Test Checklist

1. [ ] Dashboard loads with sample data
2. [ ] Add new student works
3. [ ] Add new staff works
4. [ ] Create invoice works
5. [ ] Edit fee structure works
6. [ ] Timetable drag-drop works
7. [ ] Holiday calendar works
8. [ ] Data persists on refresh

---

## 🆘 Quick Fixes

| Issue                     | Fix                      |
| ------------------------- | ------------------------ |
| "relation does not exist" | Run SQL setup script     |
| No data appears           | Check `.env` credentials |
| Build fails               | Run `npm install` again  |
| Forms don't submit        | Check browser console    |
| Wrong Supabase URL        | Update `.env` file       |

---

## 📁 Key Files

- `NEW_SIMPLE_DATABASE_SETUP.sql` - Database setup
- `.env` - Supabase credentials
- `README.md` - Full documentation
- `DATABASE_SETUP_SUMMARY.md` - Schema details

---

## 🔍 Verify Setup

Run in Supabase SQL Editor:

```sql
SELECT 'Students' as table, COUNT(*) FROM students
UNION ALL
SELECT 'Staff', COUNT(*) FROM staff;
```

Expected: Students: 3, Staff: 2

---

## 📞 Get Help

1. Check `README.md` for full guide
2. See `DATABASE_SETUP_SUMMARY.md` for schema
3. Review `MIGRATION_STATUS.md` if issues persist

---

## 🎉 Success Indicators

You're good to go when:

- ✅ No console errors
- ✅ Sample students visible
- ✅ Forms submit successfully
- ✅ Data appears after refresh
- ✅ All pages load without errors

---

**Total Setup Time: ~5 minutes**

**Questions?** See README.md for detailed documentation.
