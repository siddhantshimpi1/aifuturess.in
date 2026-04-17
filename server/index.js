import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';

const PORT = Number(process.env.PORT) || 3001;
const ADMIN_SECRET = process.env.ADMIN_SECRET || 'dev-admin-change-me';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

function requireAdmin(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  const header = req.headers['x-admin-secret'];
  const secret = token || header || req.query.secret;
  if (!secret || secret !== ADMIN_SECRET) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: '512kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'ai-futuress-api' });
});

app.post('/api/submissions', async (req, res) => {
  try {
    const { type, name, email, phone, message, payload } = req.body || {};
    if (!type || !name || !email || !phone) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const { data, error } = await supabase
      .from('submissions')
      .insert([
        {
          type: String(type),
          name: String(name),
          email: String(email),
          phone: String(phone),
          message: message ? String(message) : '',
          payload: payload ?? null
        }
      ])
      .select('id')
      .single();

    if (error) throw error;

    res.json({ ok: true, id: data.id });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const { error } = await supabase.from('contacts').insert([
      {
        name: String(name),
        email: String(email),
        phone: phone ? String(phone) : '',
        subject: subject ? String(subject) : '',
        message: String(message)
      }
    ]);

    if (error) throw error;

    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/admin/submissions', requireAdmin, async (_req, res) => {
  try {
    const { data: submissions, error: subError } = await supabase
      .from('submissions')
      .select('*')
      .order('id', { ascending: false });

    if (subError) throw subError;

    const { data: contacts, error: conError } = await supabase
      .from('contacts')
      .select('*')
      .order('id', { ascending: false });

    if (conError) throw conError;

    res.json({ submissions: submissions || [], contacts: contacts || [] });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});