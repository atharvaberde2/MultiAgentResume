-- First, drop any existing policies
DROP POLICY IF EXISTS "Allow public inserts" ON waitlist;
DROP POLICY IF EXISTS "Users can read their own waitlist row" ON waitlist;
DROP POLICY IF EXISTS "Allow authenticated reads" ON waitlist;

-- Recreate the policy to allow anonymous (public) inserts
-- Use 'anon' role instead of 'public' for Supabase
CREATE POLICY "Enable insert for anon users" 
ON waitlist
FOR INSERT 
TO anon, authenticated
WITH CHECK (true);

-- Optional: Allow anyone to read (useful for admin dashboard)
CREATE POLICY "Enable read for authenticated users" 
ON waitlist
FOR SELECT 
TO authenticated
USING (true);

