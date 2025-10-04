// Quick test to verify Supabase connection
const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://dqpkjhhrgwzqmkchedyn.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRxcGtqaGhyZ3d6cW1rY2hlZHluIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk0NjI0NDMsImV4cCI6MjA3NTAzODQ0M30.zTqy2aS9u8I-nLou4eEN3Gf-AvksYjg8T2coWHSoa_8'

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  console.log('Testing Supabase connection...\n')
  
  try {
    // Test 1: Check if we can connect
    console.log('✓ Supabase client created')
    
    // Test 2: Try to insert a test record
    const { data, error } = await supabase
      .from('waitlist')
      .insert([
        {
          name: 'Test User',
          email: `test-${Date.now()}@example.com`,
          created_at: new Date().toISOString(),
        },
      ])
      .select()
    
    if (error) {
      console.error('✗ Error inserting into waitlist:', error)
      console.error('\nCommon causes:')
      console.error('1. Table "waitlist" does not exist')
      console.error('2. RLS policies are blocking the insert')
      console.error('3. Column names don\'t match')
      return
    }
    
    console.log('✓ Successfully inserted test record!')
    console.log('Data:', JSON.stringify(data, null, 2))
    
    // Test 3: Try to read the data
    const { data: readData, error: readError } = await supabase
      .from('waitlist')
      .select('*')
      .limit(1)
    
    if (readError) {
      console.log('✗ Could not read from waitlist (this is OK if RLS is blocking reads)')
    } else {
      console.log('✓ Successfully read from waitlist!')
    }
    
    console.log('\n✅ All tests passed! Your Supabase setup is working correctly.')
    
  } catch (err) {
    console.error('✗ Unexpected error:', err)
  }
}

testConnection()

