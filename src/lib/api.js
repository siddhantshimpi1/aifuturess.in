import { createClient } from '@supabase/supabase-js'

// Initialize Supabase
const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)

// ✅ Submit Internship Form
export async function postSubmission(body) {
  const { type, name, email, phone, message, payload } = body

  const { data, error } = await supabase
    .from('submissions')
    .insert([
      {
        type,
        name,
        email,
        phone,
        message: message || '',
        payload: payload || null
      }
    ])

  if (error) {
    console.error(error)
    throw new Error('Failed to submit application')
  }

  return data?.[0]
}

// ✅ Submit Contact Form
export async function postContact(body) {
  const { name, email, phone, subject, message } = body

  const { data, error } = await supabase
    .from('contacts')
    .insert([
      {
        name,
        email,
        phone: phone || '',
        subject: subject || '',
        message
      }
    ])

  if (error) {
    console.error(error)
    throw new Error('Failed to submit contact form')
  }

  return data?.[0]
}

// ❌ Admin API removed (requires backend)
export async function fetchAdminData() {
  throw new Error('Admin API not available without backend')
}