# Setup Flowchart - Smart Student Dashboard

## ✅ Complete Setup Process

```
┌─────────────────────────────────────────────────────────────┐
│  START: Set Up Smart Student Dashboard                      │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ 1️⃣  Create Supabase Project                                │
│    • Go to supabase.com                                     │
│    • Click "New Project"                                    │
│    • Save URL and Anon Key in .env.local                    │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ 2️⃣  Create Authentication Users (CRITICAL!)                │
│    • Supabase Dashboard → Authentication → Users            │
│    • Click "Add user" 15 times                              │
│    • Create: 10 students + 3 teachers + 2 admins            │
│    • All with password: password123                         │
│                                                              │
│    📝 See SETUP_AUTH_USERS.md for:                          │
│       - Complete email list                                 │
│       - Python automation script                            │
│       - Troubleshooting guide                               │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ 3️⃣  Create Database Schema                                 │
│    • Supabase → SQL Editor                                  │
│    • Copy entire content of database_schema.sql             │
│    • Paste into SQL Editor                                  │
│    • Click "Execute"                                        │
│    ✅ Creates: 15 tables + RLS policies + indexes           │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ 4️⃣  Insert Demo Data                                       │
│    • Supabase → SQL Editor (clear previous SQL)             │
│    • Copy entire content of demo_data_with_instructions.sql │
│    • Paste into SQL Editor                                  │
│    • Click "Execute"                                        │
│    ✅ Inserts: 1000+ demo records                           │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ 5️⃣  Set Up Frontend                                        │
│    $ cd c:\Users\lenovo\Desktop\student                     │
│    $ npm install                                            │
│    $ cp .env.example .env.local                             │
│    • Edit .env.local with Supabase credentials              │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ 6️⃣  Run Development Server                                 │
│    $ npm run dev                                            │
│    • Open http://localhost:3000                             │
│    ✅ System is ready!                                      │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│ 7️⃣  Test Login                                             │
│                                                              │
│    Student Account:                                         │
│    Email: raj.kumar@college.edu                             │
│    Password: password123                                    │
│                                                              │
│    Teacher Account:                                         │
│    Email: ramesh.singh@college.edu                          │
│    Password: password123                                    │
│                                                              │
│    Admin Account:                                           │
│    Email: suresh.admin@college.edu                          │
│    Password: password123                                    │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
        ✨ SETUP COMPLETE! ✨
```

## 🔑 Critical Steps to NOT Skip

1. **Create auth users FIRST** (step 2)
   - If you skip this, you'll get the foreign key error
   - Supabase auth users are required before inserting profiles

2. **Run database schema BEFORE demo data** (steps 3→4)
   - Schema creates tables and RLS policies
   - Demo data fills in realistic test data

3. **Update .env.local with credentials** (step 5)
   - Copy values from Supabase Dashboard
   - Keep .env.local private (never commit to git)

## 📋 Checklist

- [ ] Supabase project created
- [ ] 15 authentication users created
- [ ] database_schema.sql executed successfully
- [ ] demo_data_with_instructions.sql executed successfully
- [ ] npm install completed
- [ ] .env.local created with credentials
- [ ] npm run dev running on localhost:3000
- [ ] Login works with test credentials
- [ ] Student dashboard loads
- [ ] Teacher dashboard loads
- [ ] Admin dashboard loads

## ❓ Common Issues & Fixes

### Issue 1: Foreign Key Error
```
ERROR: 23503: violates foreign key constraint
```
**Fix:** Create authentication users FIRST (step 2)

### Issue 2: Supabase Credentials Not Working
```
Error: Could not connect to Supabase
```
**Fix:** 
1. Check .env.local has VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
2. Verify these match your Supabase project (Dashboard → Settings → API)

### Issue 3: Demo Data Not Appearing
```
Error: Queries return no results
```
**Fix:**
1. Verify database_schema.sql ran completely (no errors)
2. Verify demo_data_with_instructions.sql ran completely
3. Check Supabase SQL Editor for any errors

### Issue 4: Can't Login
```
Error: Invalid email or password
```
**Fix:**
1. Verify user was created in Supabase → Authentication → Users
2. Use exact email and password from creation
3. Check email matches one in SETUP_AUTH_USERS.md

## 📞 Help Resources

- **Setup Issues:** See `SETUP_AUTH_USERS.md`
- **Login Issues:** Check README.md → Troubleshooting
- **Database Issues:** Check DEPLOYMENT.md → Security & Troubleshooting
- **Code Issues:** Check FILE_GUIDE.md → File Manifest

## 🚀 Next Steps (After Setup)

1. Explore student dashboard
2. Test real-time chat (open 2 browsers)
3. Try marking attendance (as teacher)
4. View analytics (as admin)
5. Deploy to Vercel (see DEPLOYMENT.md)

---

**Ready to proceed?**
1. Start with step 1 above
2. Come back here if you get stuck
3. Refer to specific guide files as needed
