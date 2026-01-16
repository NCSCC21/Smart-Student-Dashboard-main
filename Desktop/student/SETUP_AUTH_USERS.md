# Setting Up Authentication Users in Supabase

The `demo_data.sql` script requires that authentication users exist in Supabase **before** you can insert profiles.

## Option 1: Using Supabase Dashboard (Recommended for Testing)

1. Go to your Supabase project
2. Click **Authentication** → **Users** in the left sidebar
3. Click **"Add user"** button
4. Create each user with these credentials:

### Student Accounts
Create 10 students with password: `password123`

| Email | First Name | Last Name |
|-------|-----------|-----------|
| raj.kumar@college.edu | Raj | Kumar |
| priya.sharma@college.edu | Priya | Sharma |
| arjun.singh@college.edu | Arjun | Singh |
| deepika.patel@college.edu | Deepika | Patel |
| aditya.gupta@college.edu | Aditya | Gupta |
| neha.verma@college.edu | Neha | Verma |
| vikram.das@college.edu | Vikram | Das |
| isha.reddy@college.edu | Isha | Reddy |
| rohan.joshi@college.edu | Rohan | Joshi |
| ananya.nair@college.edu | Ananya | Nair |

### Teacher Accounts
Create 3 teachers with password: `password123`

| Email | First Name | Last Name |
|-------|-----------|-----------|
| ramesh.singh@college.edu | Dr. | Ramesh |
| anjali.sharma@college.edu | Prof. | Anjali |
| vikram.kumar@college.edu | Dr. | Vikram |

### Admin Accounts
Create 2 admins with password: `password123`

| Email | First Name | Last Name |
|-------|-----------|-----------|
| suresh.admin@college.edu | Suresh | Kumar |
| renu.admin@college.edu | Renu | Singh |

## Option 2: Using Python Script (Programmatic)

Create a file `setup_auth_users.py`:

```python
import os
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv()

url = os.environ.get("SUPABASE_URL")
key = os.environ.get("SUPABASE_SERVICE_ROLE_KEY")  # Use service role key!
supabase: Client = create_client(url, key)

# Student data
students = [
    {"email": "raj.kumar@college.edu", "password": "password123"},
    {"email": "priya.sharma@college.edu", "password": "password123"},
    {"email": "arjun.singh@college.edu", "password": "password123"},
    {"email": "deepika.patel@college.edu", "password": "password123"},
    {"email": "aditya.gupta@college.edu", "password": "password123"},
    {"email": "neha.verma@college.edu", "password": "password123"},
    {"email": "vikram.das@college.edu", "password": "password123"},
    {"email": "isha.reddy@college.edu", "password": "password123"},
    {"email": "rohan.joshi@college.edu", "password": "password123"},
    {"email": "ananya.nair@college.edu", "password": "password123"},
]

teachers = [
    {"email": "ramesh.singh@college.edu", "password": "password123"},
    {"email": "anjali.sharma@college.edu", "password": "password123"},
    {"email": "vikram.kumar@college.edu", "password": "password123"},
]

admins = [
    {"email": "suresh.admin@college.edu", "password": "password123"},
    {"email": "renu.admin@college.edu", "password": "password123"},
]

# Create all users
for user in students + teachers + admins:
    try:
        response = supabase.auth.admin.create_user(
            email=user["email"],
            password=user["password"],
            email_confirm=True
        )
        print(f"✅ Created: {user['email']} (ID: {response.user.id})")
    except Exception as e:
        print(f"❌ Failed to create {user['email']}: {e}")
```

Run with:
```bash
pip install supabase python-dotenv
python setup_auth_users.py
```

## After Creating Users

1. Run `database_schema.sql` to set up the database schema
2. Run `demo_data.sql` to insert demo data

## Getting User IDs from Supabase

If you need the actual UUIDs for `demo_data.sql`:

1. Go to **SQL Editor** in Supabase
2. Run: `SELECT id, email FROM auth.users ORDER BY created_at;`
3. Copy the UUIDs and update `demo_data.sql` if needed

## Troubleshooting

**Error: "violates foreign key constraint"**
- Make sure users are created in Supabase Authentication FIRST
- Check that UUIDs in `demo_data.sql` match the actual user IDs in `auth.users`

**Error: "User already exists"**
- Users may already be created. Check in Supabase Dashboard → Authentication → Users
- Delete duplicates before creating new ones

**Permission Denied**
- For programmatic creation, use **Service Role Key** (from Settings → API), not Anon Key
- Never commit service role key to git!
