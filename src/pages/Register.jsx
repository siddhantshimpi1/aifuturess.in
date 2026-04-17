import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Building2, Send } from 'lucide-react';
import { postSubmission } from '../lib/api';

const Register = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('student');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    college: '',
    year: '',
    domain: 'AI/ML',
    orgName: '',
    designation: '',
    collabType: 'Internship Module',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);
    const type = activeTab === 'student' ? 'student' : 'organization';
    const payload =
      activeTab === 'student'
        ? { college: formData.college, year: formData.year, domain: formData.domain }
        : { orgName: formData.orgName, designation: formData.designation, collabType: formData.collabType };

    try {
      const res = await postSubmission({
        type,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
        payload,
      });
      const id = res?.id;
      navigate(id ? `/payment?submissionId=${encodeURIComponent(id)}` : '/payment');
    } catch (err) {
      setFormError(err.message || 'Could not submit. Is the API running?');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] to-[#E0E7FF] py-16 md:py-20 flex items-center justify-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-10 left-10 w-64 h-64 bg-[#0055A4] rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ y: [0, 20, 0], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-10 right-10 w-96 h-96 bg-[#84CFEB] rounded-full blur-[100px]"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/50">
          <div className="flex border-b border-gray-100">
            <button
              type="button"
              onClick={() => setActiveTab('student')}
              className={`flex-1 py-4 sm:py-6 text-base sm:text-lg font-bold flex items-center justify-center gap-2 sm:gap-3 transition-all relative ${
                activeTab === 'student' ? 'text-[#0055A4] bg-blue-50/50' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <User size={22} className="flex-shrink-0" />
              <span className="truncate">Student</span>
              {activeTab === 'student' && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-[#0055A4]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('org')}
              className={`flex-1 py-4 sm:py-6 text-base sm:text-lg font-bold flex items-center justify-center gap-2 sm:gap-3 transition-all relative ${
                activeTab === 'org' ? 'text-[#0055A4] bg-blue-50/50' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Building2 size={22} className="flex-shrink-0" />
              <span className="truncate">Partner</span>
              {activeTab === 'org' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-[#0055A4]" />}
            </button>
          </div>

          <div className="p-6 sm:p-10 md:p-12">
            <AnimatePresence mode="wait">
              <motion.form
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="text-center mb-6 sm:mb-8">
                  <h2 className="text-2xl sm:text-3xl font-black text-[#002244] mb-2">
                    {activeTab === 'student' ? 'Launch your AI career' : 'Partner with AI FUTURESS'}
                  </h2>
                  <p className="text-gray-500 text-sm sm:text-base px-2">
                    {activeTab === 'student'
                      ? 'Internship programme — fees from ₹1,999/mo. You’ll choose payment options on the next step.'
                      : 'Recruitment, training, or custom AI — tell us what you need.'}
                  </p>
                </div>

                {formError && (
                  <div className="rounded-xl bg-red-50 text-red-800 text-sm px-4 py-3 border border-red-100">{formError}</div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Full name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Email</label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                      placeholder="+91 8446496998"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  {activeTab === 'student' && (
                    <>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">College / university</label>
                        <input
                          type="text"
                          name="college"
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                          placeholder="Institution name"
                          value={formData.college}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Year of study</label>
                        <select
                          name="year"
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                          value={formData.year}
                          onChange={handleChange}
                        >
                          <option value="">Select year</option>
                          <option value="1">1st year</option>
                          <option value="2">2nd year</option>
                          <option value="3">3rd year</option>
                          <option value="4">4th year</option>
                          <option value="Graduated">Graduated</option>
                        </select>
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-bold text-gray-700">Domain interest</label>
                        <select
                          name="domain"
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                          value={formData.domain}
                          onChange={handleChange}
                        >
                          <option value="AI/ML">AI / Machine learning</option>
                          <option value="Web Dev">Full stack web</option>
                          <option value="Data Science">Data science</option>
                          <option value="Cloud">Cloud</option>
                        </select>
                      </div>
                    </>
                  )}

                  {activeTab === 'org' && (
                    <>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Organization</label>
                        <input
                          type="text"
                          name="orgName"
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                          placeholder="Company or college"
                          value={formData.orgName}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Your role</label>
                        <input
                          type="text"
                          name="designation"
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                          placeholder="HR / Dean / CTO"
                          value={formData.designation}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="text-sm font-bold text-gray-700">Collaboration type</label>
                        <select
                          name="collabType"
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                          value={formData.collabType}
                          onChange={handleChange}
                        >
                          <option value="Internship Module">Internship collaboration</option>
                          <option value="Hiring">Hiring</option>
                          <option value="Project">Custom AI project</option>
                          <option value="Training">Corporate training</option>
                        </select>
                      </div>
                    </>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Message (optional)</label>
                  <textarea
                    name="message"
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                    placeholder="Goals, timeline, or questions"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group w-full py-4 bg-gradient-to-r from-[#0055A4] to-[#4097CF] text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 hover:shadow-xl hover:scale-[1.01] transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <span>{submitting ? 'Submitting…' : activeTab === 'student' ? 'Submit & continue to payment' : 'Submit inquiry'}</span>
                    <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <p className="text-center text-xs text-gray-400 mt-2">
                  By submitting, you agree to our{' '}
                  <Link to="/terms" className="text-[#0055A4] underline">
                    terms
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy" className="text-[#0055A4] underline">
                    privacy policy
                  </Link>
                  .
                  {activeTab === 'student' && (
                    <>
                      <br />
                      Internship fees apply as per the plan you choose next.
                    </>
                  )}
                </p>
              </motion.form>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
