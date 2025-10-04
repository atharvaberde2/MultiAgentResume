-- COMPLETE SUPABASE WAITLIST SETUP
-- Run this entire script in your Supabase SQL Editor

-- Step 1: Drop everything and start fresh
DROP TABLE IF EXISTS waitlist CASCADE;

-- Step 2: Create the waitlist table
CREATE TABLE waitlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Step 3: Create indexes
CREATE INDEX idx_waitlist_email ON waitlist(email);
CREATE INDEX idx_waitlist_created_at ON waitlist(created_at DESC);

-- Step 4: Enable RLS
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Step 5: Create permissive policies
-- This allows ANYONE (including anonymous users) to insert
CREATE POLICY "Anyone can insert into waitlist" 
ON waitlist
FOR INSERT 
WITH CHECK (true);

-- This allows authenticated users to read all entries (for admin purposes)
CREATE POLICY "Authenticated users can read waitlist" 
ON waitlist
FOR SELECT 
TO authenticated
USING (true);

-- Verify the setup
SELECT 
  tablename, 
  policyname, 
  permissive, 
  roles, 
  cmd
FROM pg_policies 
WHERE tablename = 'waitlist';

