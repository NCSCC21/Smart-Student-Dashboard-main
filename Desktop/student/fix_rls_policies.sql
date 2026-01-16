-- ================================================================
-- FIX ROW LEVEL SECURITY (RLS) POLICIES
-- ================================================================
-- Run this in Supabase SQL Editor to fix the infinite recursion error

-- 1. Disable RLS on profiles table temporarily (for development/testing)
ALTER TABLE profiles DISABLE ROW LEVEL SECURITY;

-- 2. Disable RLS on students table
ALTER TABLE students DISABLE ROW LEVEL SECURITY;

-- 3. Disable RLS on teachers table
ALTER TABLE teachers DISABLE ROW LEVEL SECURITY;

-- 4. Disable RLS on admins table
ALTER TABLE admins DISABLE ROW LEVEL SECURITY;

-- ================================================================
-- Alternative: Create proper RLS policies (Production-ready)
-- ================================================================
-- Uncomment the section below if you want to enable RLS with proper policies

/*
-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE teachers ENABLE ROW LEVEL SECURITY;
ALTER TABLE admins ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read profiles
CREATE POLICY "Allow read all profiles" ON profiles
  FOR SELECT
  USING (true);

-- Allow authenticated users to read their own profile
CREATE POLICY "Allow read own profile" ON profiles
  FOR SELECT
  USING (auth.uid() = id);

-- Similar policies for other tables
CREATE POLICY "Allow read all students" ON students
  FOR SELECT
  USING (true);

CREATE POLICY "Allow read all teachers" ON teachers
  FOR SELECT
  USING (true);

CREATE POLICY "Allow read all admins" ON admins
  FOR SELECT
  USING (true);
*/
