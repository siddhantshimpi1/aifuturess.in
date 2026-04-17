import React, { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, CalendarClock, Layers, ShieldCheck, CheckCircle2 } from 'lucide-react';

const plans = [
  {
    id: 'upfront',
    title: 'Pay monthly (₹1,999)',
    desc: 'Standard subscription — card / UPI when you connect Razorpay or Stripe in production.',
    icon: CreditCard,
  },
  {
    id: 'after-course',
    title: 'Pay after course completion',
    desc: 'Start with registration; invoice is raised when you certify completion. Manual reconciliation in admin.',
    icon: CalendarClock,
  },
  {
    id: 'installments',
    title: 'Partial payments by month',
    desc: 'Split fees across agreed months. Team records installments manually against your enrollment.',
    icon: Layers,
  },
  {
    id: 'deferred90',
    title: '90-day deferred (license-style)',
    desc: 'Access begins now; auto-charge or manual settlement after 90 days per your policy — configure gateway keys to go live.',
    icon: ShieldCheck,
  },
];

const gateways = [
  { name: 'Razorpay', region: 'India — UPI, cards, netbanking', color: 'from-[#3395FF] to-[#0C4A8C]' },
  { name: 'Stripe', region: 'Global cards & wallets', color: 'from-[#635BFF] to-[#0A2540]' },
  { name: 'PayU', region: 'India — cards & UPI', color: 'from-[#9E3667] to-[#4B1248]' },
];

export default function Payment() {
  const [params] = useSearchParams();
  const submissionId = params.get('submissionId');
  const [selected, setSelected] = useState('upfront');
  const [gateway, setGateway] = useState('Razorpay');

  const summary = useMemo(
    () => ({
      submissionId: submissionId || '—',
      note: 'This screen is your checkout UX. Add API keys in the server or env to activate real charges.',
    }),
    [submissionId]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] to-[#E0E7FF] py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-black text-[#002244] mb-3">Payment & billing options</h1>
          <p className="text-[#4F5468] max-w-2xl mx-auto">
            Choose how fees are structured. After you plug in Razorpay, Stripe, or PayU, the same page can trigger real payments — no bank
            numbers are stored here.
          </p>
          {submissionId && (
            <p className="mt-4 text-sm font-semibold text-[#0055A4]">
              Enrollment ref: <span className="font-mono">{summary.submissionId}</span>
            </p>
          )}
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4 mb-10">
          {plans.map((p) => {
            const Icon = p.icon;
            const active = selected === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelected(p.id)}
                className={`text-left rounded-2xl border p-5 transition-all ${
                  active
                    ? 'border-[#0055A4] bg-white shadow-xl ring-2 ring-[#0055A4]/20'
                    : 'border-gray-200 bg-white/80 hover:border-[#0055A4]/40'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#0055A4]/10 flex items-center justify-center text-[#0055A4]">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h2 className="font-bold text-[#002244] mb-1">{p.title}</h2>
                    <p className="text-sm text-gray-600">{p.desc}</p>
                  </div>
                  {active && <CheckCircle2 className="ml-auto text-[#0055A4] flex-shrink-0" size={22} />}
                </div>
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-8 mb-10">
          <h3 className="text-lg font-bold text-[#002244] mb-4">Payment gateway (interface)</h3>
          <p className="text-sm text-gray-600 mb-6">
            Pick a provider for the live integration. Keys stay in environment variables — never in the browser.
          </p>
          <div className="grid sm:grid-cols-3 gap-3 mb-6">
            {gateways.map((g) => (
              <button
                key={g.name}
                type="button"
                onClick={() => setGateway(g.name)}
                className={`rounded-xl p-4 text-left text-white bg-gradient-to-br ${g.color} ${
                  gateway === g.name ? 'ring-4 ring-offset-2 ring-[#002244]' : 'opacity-90 hover:opacity-100'
                }`}
              >
                <div className="font-black text-lg">{g.name}</div>
                <div className="text-xs text-white/90 mt-1">{g.region}</div>
              </button>
            ))}
          </div>
          <div className="rounded-xl bg-[#F5F7FA] p-4 text-sm text-gray-700 space-y-2">
            <p>
              <strong>Selected plan:</strong> {plans.find((x) => x.id === selected)?.title}
            </p>
            <p>
              <strong>Gateway:</strong> {gateway} (demo — connect API keys on the server to capture payments)
            </p>
            <p className="text-xs text-gray-500">
              Deferred / post-course / installment schedules are enforced in your operations and can be mirrored in the gateway dashboard
              (subscriptions, invoices, or manual charges).
            </p>
          </div>
          <button
            type="button"
            className="mt-6 w-full py-4 rounded-xl font-bold text-white bg-[#0055A4] hover:bg-[#004482] transition-colors shadow-lg"
            onClick={() =>
              alert(
                `Demo only: would start ${gateway} checkout for "${selected}" (ref ${submissionId || 'n/a'}). Add keys to go live.`
              )
            }
          >
            Continue to payment (demo)
          </button>
        </div>

        <div className="text-center text-sm text-gray-600">
          <Link to="/register" className="text-[#0055A4] font-semibold hover:underline">
            Back to registration
          </Link>
          <span className="mx-2">·</span>
          <Link to="/" className="text-[#0055A4] font-semibold hover:underline">
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
