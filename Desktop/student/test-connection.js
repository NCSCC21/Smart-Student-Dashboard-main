#!/usr/bin/env node

/**
 * Supabase Connection Test Script
 * Tests database connection and verifies tables exist
 */

import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';

dotenv.config();

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = process.env.VITE_SUPABASE_ANON_KEY;

console.log('🔍 Testing Supabase Connection...\n');

if (!SUPABASE_URL || !SUPABASE_KEY) {
  console.error('❌ Error: VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY not set in .env');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

async function testConnection() {
  try {
    // Test 1: Check connection
    console.log('✓ Test 1: Supabase client created');
    
    // Test 2: Fetch auth users
    const { data: users, error: userError } = await supabase.auth.admin.listUsers();
    if (userError) {
      console.log('⚠ Auth admin access limited (expected for anon key)');
    } else {
      console.log(`✓ Test 2: Found ${users?.length || 0} auth users`);
    }
    
    // Test 3: Query profiles table
    const { data: profiles, error: profileError, count } = await supabase
      .from('profiles')
      .select('*', { count: 'exact' });
    
    if (profileError) {
      console.log(`❌ Test 3: Profiles table query failed - ${profileError.message}`);
    } else {
      console.log(`✓ Test 3: Profiles table accessible (${count} records)`);
    }
    
    // Test 4: Query subjects table
    const { data: subjects, error: subjectError, count: subjectCount } = await supabase
      .from('subjects')
      .select('*', { count: 'exact' });
    
    if (subjectError) {
      console.log(`❌ Test 4: Subjects table query failed - ${subjectError.message}`);
    } else {
      console.log(`✓ Test 4: Subjects table accessible (${subjectCount} records)`);
    }
    
    // Test 5: Query students table
    const { data: students, error: studentError, count: studentCount } = await supabase
      .from('students')
      .select('*', { count: 'exact' });
    
    if (studentError) {
      console.log(`❌ Test 5: Students table query failed - ${studentError.message}`);
    } else {
      console.log(`✓ Test 5: Students table accessible (${studentCount} records)`);
    }
    
    console.log('\n✅ Connection tests complete!');
    
  } catch (err) {
    console.error('❌ Fatal error:', err.message);
    process.exit(1);
  }
}

testConnection();
