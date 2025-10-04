-- Temporarily DISABLE RLS to test if everything else works
-- This will allow us to confirm the table structure is correct

ALTER TABLE waitlist DISABLE ROW LEVEL SECURITY;

-- Now test your waitlist form or run: node test-supabase.js
-- Once it works, we'll re-enable RLS with the correct policy

