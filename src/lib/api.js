const base = import.meta.env.VITE_API_URL || '';

// ✅ Submit Internship Form
export async function postSubmission(body) {
  const res = await fetch(`${base}/api/submissions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// ✅ Submit Contact Form
export async function postContact(body) {
  const res = await fetch(`${base}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// ✅ Admin API
export async function fetchAdminData(secret) {
  const res = await fetch(`${base}/api/admin/submissions`, {
    headers: { Authorization: `Bearer ${secret}` },
  });

  if (!res.ok) throw new Error('Unauthorized or server error');
  return res.json();
}