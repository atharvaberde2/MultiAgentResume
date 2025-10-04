# Supabase Waitlist Integration Setup

## ✅ What's Been Done

1. ✅ Installed `@supabase/supabase-js`
2. ✅ Created Supabase client configuration (`lib/supabase.ts`)
3. ✅ Created API endpoint for waitlist submissions (`app/api/waitlist/route.ts`)
4. ✅ Updated waitlist form to save to Supabase
5. ✅ Added toast notifications for user feedback

## 🔧 Setup Steps Required

### Step 1: Get Your Supabase Anon Key

1. Go to your Supabase dashboard: https://app.supabase.com/project/dqpkjhhrgwzqmkchedyn
2. Navigate to **Project Settings** (gear icon) → **API**
3. Find the **`anon` `public`** key (it starts with `eyJ...`)
4. Copy this key

### Step 2: Update Environment Variables

1. Open the `.env.local` file in your project root
2. Replace `your_supabase_anon_key_here` with your actual anon key:

```env
NEXT_PUBLIC_SUPABASE_URL=https://dqpkjhhrgwzqmkchedyn.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc... # Your actual key here
```

### Step 3: Create the Database Table

Go to your Supabase SQL Editor and run this query:

```sql
-- Create waitlist table
CREATE TABLE waitlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create an index on email for faster lookups
CREATE INDEX idx_waitlist_email ON waitlist(email);

-- Create an index on created_at for chronological queries
CREATE INDEX idx_waitlist_created_at ON waitlist(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

-- Create a policy to allow inserts from anyone (for the waitlist form)
CREATE POLICY "Allow public inserts" ON waitlist
  FOR INSERT
  WITH CHECK (true);

-- Create a policy to allow reads for authenticated users only (optional)
CREATE POLICY "Allow authenticated reads" ON waitlist
  FOR SELECT
  USING (auth.role() = 'authenticated');
```

### Step 4: Restart Your Development Server

```bash
npm run dev
```

## 📊 Database Schema

| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Primary key (auto-generated) |
| `name` | TEXT | User's full name |
| `email` | TEXT | User's email (unique) |
| `created_at` | TIMESTAMP | When they joined (auto-generated) |

## 🔒 Security Features

- ✅ Email validation on both client and server
- ✅ Duplicate email detection (409 Conflict)
- ✅ Row Level Security (RLS) enabled
- ✅ Public insert policy (for waitlist signups)
- ✅ Authenticated-only read policy (to view the waitlist)

## 📝 API Endpoint

**POST** `/api/waitlist`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Successfully joined the waitlist!",
  "data": [...]
}
```

**Error Responses:**
- `400` - Invalid input
- `409` - Email already on waitlist
- `500` - Server error

## 🎯 Testing

After setup, test the integration:

1. Run `npm run dev`
2. Navigate to your waitlist form
3. Submit a test email
4. Check your Supabase dashboard → Table Editor → `waitlist` to see the entry

## 📈 Viewing Your Waitlist

In Supabase Dashboard:
1. Go to **Table Editor**
2. Select the `waitlist` table
3. You'll see all signups with their names, emails, and timestamps

You can also query it with SQL:

```sql
SELECT * FROM waitlist ORDER BY created_at DESC;
```

## 🚀 Next Steps (Optional)

Consider adding:
- Admin dashboard to view/export waitlist
- Email notifications when users join
- Analytics tracking
- Export to CSV functionality
- Referral system with tracking

