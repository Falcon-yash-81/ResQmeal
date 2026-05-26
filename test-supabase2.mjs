import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://gguponkwbxnhigduffcq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdndXBvbmt3YnhuaGlnZHVmZmNxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyODc0MjgsImV4cCI6MjA5NDg2MzQyOH0.ursZseuu6vpNodlzS3c3My163p0S6YIbNJpmQK_7Hn8';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function test() {
  const randomEmail = `test-${Math.random()}@gmail.com`;
  const { data, error } = await supabase.auth.signUp({
    email: randomEmail,
    password: 'password123',
    options: {
      data: {
        name: 'Random Bakery',
        role: 'restaurant'
      }
    }
  });

  console.log('Random Email Signup Data:', JSON.stringify(data, null, 2));
  console.log('Random Email Signup Error:', error);
}

test();
