import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { postContact } from '../lib/api';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ loading: false, ok: false, err: '' });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, ok: false, err: '' });
    try {
      await postContact(form);
      setStatus({ loading: false, ok: true, err: '' });
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ loading: false, ok: false, err: err.message || 'Failed to send' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-[#002244] text-white py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-black mb-4"
          >
            Contact AI FUTURESS
          </motion.h1>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Bengaluru-based team — we respond to training, internship, and project enquiries.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16 grid lg:grid-cols-2 gap-12 max-w-6xl">
        <div>
          <h2 className="text-2xl font-bold text-[#002244] mb-6">Direct lines</h2>
          <ul className="space-y-6 text-[#4F5468]">
            <li className="flex gap-4 items-start">
              <Phone className="text-[#0055A4] flex-shrink-0 mt-1" size={22} />
              <div>
                <div className="font-semibold text-[#002244]">Phone</div>
                <a href="tel:+918446496998" className="hover:text-[#0055A4]">
                  +91 8446496998
                </a>
              </div>
            </li>
            <li className="flex gap-4 items-start">
              <Mail className="text-[#0055A4] flex-shrink-0 mt-1" size={22} />
              <div>
                <div className="font-semibold text-[#002244]">Email</div>
                <a href="mailto:ceo.siddhant@aifuturess.com" className="hover:text-[#0055A4] break-all">
                  ceo.siddhant@aifuturess.com
                </a>
              </div>
            </li>
            <li>
              <p className="font-semibold text-[#002244] mb-1">Address</p>
              <p className="leading-relaxed">
                301, Near tech park, Rd Number 7, near Vydehi Hospital, Whitefield, Bengaluru, Karnataka 560066
              </p>
            </li>
            <li>
              <p className="font-semibold text-[#002244] mb-1">LinkedIn</p>
              <a
                href="https://www.linkedin.com/company/ai-futuress"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0055A4] hover:underline"
              >
                linkedin.com/company/ai-futuress
              </a>
            </li>
          </ul>
          <p className="mt-8 text-sm text-gray-500">
            Prefer WhatsApp? Use the floating button — same number.
          </p>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={onSubmit}
          className="bg-[#F5F7FA] p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-bold text-gray-700">Name</label>
              <input
                name="name"
                required
                value={form.name}
                onChange={onChange}
                className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-200 bg-white"
              />
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700">Email</label>
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={onChange}
                className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-200 bg-white"
              />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-bold text-gray-700">Phone</label>
              <input
                name="phone"
                value={form.phone}
                onChange={onChange}
                className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-200 bg-white"
              />
            </div>
            <div>
              <label className="text-sm font-bold text-gray-700">Subject</label>
              <input
                name="subject"
                value={form.subject}
                onChange={onChange}
                className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-200 bg-white"
                placeholder="e.g. Corporate training"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-bold text-gray-700">Message</label>
            <textarea
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={onChange}
              className="mt-1 w-full px-4 py-3 rounded-xl border border-gray-200 bg-white"
            />
          </div>
          {status.ok && <p className="text-green-700 text-sm font-semibold">Message saved. We’ll get back to you.</p>}
          {status.err && <p className="text-red-600 text-sm">{status.err}</p>}
          <button
            type="submit"
            disabled={status.loading}
            className="w-full py-4 rounded-xl bg-[#0055A4] text-white font-bold flex items-center justify-center gap-2 hover:bg-[#004482] disabled:opacity-60"
          >
            <Send size={18} />
            {status.loading ? 'Sending…' : 'Send message'}
          </button>
          <p className="text-xs text-gray-500 text-center">
            <Link to="/register" className="text-[#0055A4] font-semibold">
              Student registration
            </Link>{' '}
            is on a separate form.
          </p>
        </motion.form>
      </div>
    </div>
  );
}
