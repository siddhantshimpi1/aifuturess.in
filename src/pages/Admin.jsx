import React, { useState } from 'react';
import { fetchAdminData } from '../lib/api';

export default function Admin() {
  const [secret, setSecret] = useState(() => sessionStorage.getItem('af_admin_secret') || '');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const load = async (s) => {
    setLoading(true);
    setError('');
    try {
      const json = await fetchAdminData(s);
      setData(json);
      sessionStorage.setItem('af_admin_secret', s);
    } catch (e) {
      setError(e.message || 'Failed to load');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    load(secret.trim());
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-black text-[#002244] mb-2">Form submissions (private)</h1>
        <p className="text-gray-600 mb-8 text-sm">
          Set <code className="bg-gray-200 px-1 rounded">ADMIN_SECRET</code> in <code className="bg-gray-200 px-1 rounded">.env</code> on the
          server. This page only loads data when the same secret is entered — it is not shown to visitors.
        </p>

        <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-3 mb-10">
          <input
            type="password"
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200"
            placeholder="Admin secret"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            autoComplete="current-password"
          />
          <button
            type="submit"
            className="px-8 py-3 rounded-xl bg-[#002244] text-white font-bold hover:bg-[#003366] disabled:opacity-50"
            disabled={loading || !secret.trim()}
          >
            {loading ? 'Loading…' : 'Unlock'}
          </button>
        </form>

        {error && <p className="text-red-600 mb-6">{error}</p>}

        {data && (
          <div className="space-y-12">
            <section>
              <h2 className="text-xl font-bold text-[#002244] mb-4">Registrations & applications</h2>
              <div className="overflow-x-auto bg-white rounded-xl shadow border border-gray-100">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-left">
                      <th className="p-3">ID</th>
                      <th className="p-3">Type</th>
                      <th className="p-3">Name</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Phone</th>
                      <th className="p-3">When</th>
                      <th className="p-3">Extra</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.submissions?.length ? (
                      data.submissions.map((r) => (
                        <tr key={r.id} className="border-t border-gray-100">
                          <td className="p-3 font-mono">{r.id}</td>
                          <td className="p-3">{r.type}</td>
                          <td className="p-3">{r.name}</td>
                          <td className="p-3 break-all">{r.email}</td>
                          <td className="p-3 whitespace-nowrap">{r.phone}</td>
                          <td className="p-3 whitespace-nowrap text-gray-600">{r.created_at}</td>
                          <td className="p-3 max-w-xs">
                            <pre className="text-xs whitespace-pre-wrap break-all text-gray-700">
                              {r.payload ? JSON.stringify(r.payload, null, 2) : r.message || '—'}
                            </pre>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td className="p-4 text-gray-500" colSpan={7}>
                          No submissions yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#002244] mb-4">Contact messages</h2>
              <div className="overflow-x-auto bg-white rounded-xl shadow border border-gray-100">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-gray-50 text-left">
                      <th className="p-3">ID</th>
                      <th className="p-3">Name</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Phone</th>
                      <th className="p-3">Subject</th>
                      <th className="p-3">Message</th>
                      <th className="p-3">When</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.contacts?.length ? (
                      data.contacts.map((r) => (
                        <tr key={r.id} className="border-t border-gray-100">
                          <td className="p-3 font-mono">{r.id}</td>
                          <td className="p-3">{r.name}</td>
                          <td className="p-3 break-all">{r.email}</td>
                          <td className="p-3">{r.phone}</td>
                          <td className="p-3">{r.subject}</td>
                          <td className="p-3 max-w-md break-words">{r.message}</td>
                          <td className="p-3 whitespace-nowrap text-gray-600">{r.created_at}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td className="p-4 text-gray-500" colSpan={7}>
                          No messages yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
