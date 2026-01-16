# Quick Fix Card - Foreign Key Error

## ⚡ TL;DR (Too Long; Didn't Read)

**Error:** Foreign key constraint violation when inserting demo data
**Cause:** Auth users don't exist yet in Supabase
**Fix:** Create auth users FIRST, then insert database records

## 🚀 5-Minute Fix

### Step 1: Create Auth Users
Go to **Supabase Dashboard** → **Authentication** → **Users** → **Add user**

Create these 15 users (all with password: `password123`):
```
Students (10):
- raj.kumar@college.edu
- priya.sharma@college.edu
- arjun.singh@college.edu
- deepika.patel@college.edu
- aditya.gupta@college.edu
- neha.verma@college.edu
- vikram.das@college.edu
- isha.reddy@college.edu
- rohan.joshi@college.edu
- ananya.nair@college.edu

Teachers (3):
- ramesh.singh@college.edu
- anjali.sharma@college.edu
- vikram.kumar@college.edu

Admins (2):
- suresh.admin@college.edu
- renu.admin@college.edu
```

### Step 2: Create Database
Go to **SQL Editor** → Paste & run:
```sql
-- Entire content of database_schema.sql
```

### Step 3: Insert Demo Data
Go to **SQL Editor** → Clear → Paste & run:
```sql
-- Entire content of demo_data_with_instructions.sql
```

✅ Done! Error is fixed.

## 🤖 Automated Alternative (1 Command)

```bash
python setup_auth_users.py
```
Then run the SQL scripts. See `SETUP_AUTH_USERS.md` for details.

## 📚 Full Guides

| Need | Guide |
|------|-------|
| Visual 7-step process | `SETUP_FLOWCHART.md` |
| Error explanation | `FIX_FOREIGN_KEY_ERROR.md` |
| Auth user creation | `SETUP_AUTH_USERS.md` |
| Full overview | `ERROR_FIX_SUMMARY.md` |

## ✅ Checklist

- [ ] 15 auth users created in Supabase
- [ ] database_schema.sql executed
- [ ] demo_data_with_instructions.sql executed
- [ ] npm install & .env.local configured
- [ ] npm run dev running
- [ ] Can login with raj.kumar@college.edu / password123

## 🔑 Key Concept

```
Supabase Auth     →    Your Database
(auth.users)           (profiles, students, etc)
   ↑                      ↑
   └──────→ Linked by UUID ←────┘

⚠️  Auth users MUST exist first!
```

## 💡 Why?

The `profiles` table has `FOREIGN KEY (id) REFERENCES auth.users(id)`

This means every profile UUID must exist in Supabase's authentication table first. You can't insert a profile without the auth user existing.

## 🆘 Still Getting Error?

1. Verify auth users were created: Supabase → Authentication → Users
2. Verify database_schema.sql ran first (no errors)
3. Check that you're running demo_data.sql AFTER auth users exist
4. See `FIX_FOREIGN_KEY_ERROR.md` for troubleshooting

---

**Start here:** `SETUP_FLOWCHART.md` for step-by-step visual guide
