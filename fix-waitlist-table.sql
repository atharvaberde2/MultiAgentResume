-- Drop the existing waitlist table if it exists
DROP TABLE IF EXISTS waitlist CASCADE;

-- Create the correct waitlist table for public signups
CREATE TABLE waitlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_waitlist_email ON waitlist(email);
CREATE INDEX idx_waitlist_created_at ON waitlist(created_at DESC);

-- Enable Row Level Security
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (for public waitlist signups - NO authentication required)
CREATE POLICY "Allow public inserts" ON waitlist
  FOR INSERT 
  TO public
  WITH CHECK (true);

-- Optional: Allow authenticated users to view all waitlist entries
-- (useful if you want to build an admin dashboard later)
CREATE POLICY "Allow authenticated reads" ON waitlist
  FOR SELECT 
  TO authenticated
  USING (true);

