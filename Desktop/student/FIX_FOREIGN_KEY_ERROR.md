# Fix for Foreign Key Constraint Error

## Problem
```
ERROR: 23503: insert or update on table "profiles" violates foreign key constraint "profiles_id_fkey"
DETAIL: Key (id)=(550e8400-e29b-41d4-a716-446655440001) is not present in table "users".
```

## Root Cause
The `profiles` table has a foreign key constraint to `auth.users` (Supabase's authentication table). You were trying to insert profiles with UUIDs that don't exist in the auth system yet.

Supabase doesn't allow direct SQL inserts into `auth.users` - you must create users through the Authentication system first.

## Solution: 3-Step Process

### Step 1: Create Authentication Users
Create all 15 users in Supabase **FIRST** using the authentication system:

**Option A - Via Supabase Dashboard (Easiest)**
1. Go to your Supabase project
2. Click **Authentication** → **Users**
3. Click **"Add user"** button
4. Create these 15 users with password `password123`:

**Students (10):**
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

**Teachers (3):**
- ramesh.singh@college.edu
- anjali.sharma@college.edu
- vikram.kumar@college.edu

**Admins (2):**
- suresh.admin@college.edu
- renu.admin@college.edu

**Option B - Via Python Script (Automated)**
See `SETUP_AUTH_USERS.md` for the Python script that creates all users automatically.

### Step 2: Create Database Schema
1. Go to Supabase → **SQL Editor**
2. Copy and run the entire `database_schema.sql` file
3. Click **Execute** - this creates all tables with RLS policies

### Step 3: Insert Demo Data
Now that auth users exist, you can insert demo data.

**Option A - Auto-populated UUIDs (If You Used Exact UUIDs)**
1. Run `demo_data_with_instructions.sql` directly
2. It includes the placeholder UUIDs we provided

**Option B - With Your Real UUIDs**
1. Get UUIDs from Supabase: Authentication → Users (click each user to see UUID)
2. Update `demo_data.sql` with actual UUIDs
3. Run the updated `demo_data.sql`

## Files Updated for You

- ✅ `SETUP_AUTH_USERS.md` - Complete setup guide with Python script
- ✅ `demo_data_with_instructions.sql` - New file with clear instructions
- ✅ `README.md` - Updated with correct step order
- ✅ `demo_data.sql` - Original file (still valid, just needs correct UUIDs)

## Quick Start Commands

```bash
# 1. Create auth users (via Supabase dashboard - see steps above)

# 2. Create database schema
# Go to Supabase SQL Editor and run:
-- Copy entire contents of database_schema.sql

# 3. Insert demo data
# Go to Supabase SQL Editor and run:
-- Copy entire contents of demo_data_with_instructions.sql
```

## Testing the Setup

After all steps, test with:
```
Email: raj.kumar@college.edu
Password: password123
```

## Why This Matters

- **auth.users** = Supabase Authentication table (managed by Supabase, not editable via SQL)
- **profiles** = Your application's user profile table (linked to auth.users via UUID)

The foreign key ensures every profile has a corresponding authentication account, maintaining data integrity.

## Need Help?

1. Check `SETUP_AUTH_USERS.md` for automated setup options
2. Verify all 15 users are created in Supabase → Authentication → Users
3. Ensure UUIDs in demo data match the actual user IDs from Supabase
4. Make sure database_schema.sql ran without errors first
