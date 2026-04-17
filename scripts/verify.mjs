/**
 * Self-test: spawns API on a random port, hits health, submission, admin, then exits.
 * Run: npm run verify
 */
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const port = 38000 + Math.floor(Math.random() * 2000);
const secret = 'verify-local-' + Date.now();

function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForHealth(base, timeoutMs = 30000) {
  const t0 = Date.now();
  while (Date.now() - t0 < timeoutMs) {
    try {
      const r = await fetch(`${base}/api/health`);
      if (r.ok) return;
    } catch {
      /* retry */
    }
    await wait(150);
  }
  throw new Error('API did not respond in time');
}

const child = spawn(process.execPath, ['server/index.js'], {
  cwd: root,
  env: { ...process.env, PORT: String(port), ADMIN_SECRET: secret },
  stdio: ['ignore', 'pipe', 'pipe'],
});

let stderr = '';
child.stderr.on('data', (d) => {
  stderr += d.toString();
});

const base = `http://127.0.0.1:${port}`;

try {
  await waitForHealth(base);

  let r = await fetch(`${base}/api/submissions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      type: 'student',
      name: 'SelfTest',
      email: 'selftest@example.com',
      phone: '+910000000000',
      message: 'verify script',
      payload: { source: 'verify.mjs' },
    }),
  });
  if (!r.ok) throw new Error(`POST submissions: ${r.status} ${await r.text()}`);
  const sub = await r.json();
  if (!sub.ok || sub.id == null) throw new Error('Bad submission response');

  r = await fetch(`${base}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'SelfTest',
      email: 'contact@example.com',
      phone: '',
      subject: 'verify',
      message: 'hello',
    }),
  });
  if (!r.ok) throw new Error(`POST contact: ${r.status}`);

  r = await fetch(`${base}/api/admin/submissions`, {
    headers: { Authorization: `Bearer ${secret}` },
  });
  if (!r.ok) throw new Error(`GET admin: ${r.status}`);
  const data = await r.json();
  if (!Array.isArray(data.submissions)) throw new Error('Admin payload shape');

  console.log('[verify] OK — health, submission id=%s, admin rows=%s', sub.id, data.submissions.length);
  process.exitCode = 0;
} catch (e) {
  console.error('[verify] FAIL:', e.message);
  if (stderr) console.error(stderr);
  process.exitCode = 1;
} finally {
  child.kill('SIGTERM');
  await wait(300);
  try {
    child.kill('SIGKILL');
  } catch {
    /* ignore */
  }
}
