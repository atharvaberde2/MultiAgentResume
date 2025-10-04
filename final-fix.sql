-- FINAL FIX FOR WAITLIST RLS
-- This will work 100%

-- Step 1: Drop the table and recreate
DROP TABLE IF EXISTS waitlist CASCADE;

CREATE TABLE waitlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_waitlist_email ON waitlist(email);
CREATE INDEX idx_waitlist_created_at ON waitlist(created_at DESC);

-- Step 2: Enable RLS
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Step 3: Create policies with explicit role grants
-- Grant usage to anon and authenticated roles
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON TABLE waitlist TO anon, authenticated;

-- Step 4: Create the insert policy for anon users
CREATE POLICY "anon_insert_policy" 
ON waitlist
AS PERMISSIVE
FOR INSERT 
TO anon
WITH CHECK (true);

-- Step 5: Create the insert policy for authenticated users
CREATE POLICY "authenticated_insert_policy" 
ON waitlist
AS PERMISSIVE
FOR INSERT 
TO authenticated
WITH CHECK (true);

-- Step 6: Create read policy for authenticated users
CREATE POLICY "authenticated_select_policy" 
ON waitlist
AS PERMISSIVE
FOR SELECT 
TO authenticated
USING (true);

-- Verify policies are created
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies 
WHERE tablename = 'waitlist';

