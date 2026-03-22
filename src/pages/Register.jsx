import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Building2, CheckCircle, Send } from 'lucide-react';

const Register = () => {
  const [activeTab, setActiveTab] = useState('student');
  const [formData, setFormData] = useState({
    // Shared
    name: '',
    email: '',
    phone: '',
    message: '',
    // Student specific
    college: '',
    year: '',
    domain: 'AI/ML',
    // Org specific
    orgName: '',
    designation: '',
    collabType: 'Internship Module'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Application submitted for ${activeTab === 'student' ? 'Student Internship' : 'Organization Collaboration'}!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] to-[#E0E7FF] py-20 flex items-center justify-center relative overflow-hidden">
      {/* Background Animated Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ y: [0, -20, 0], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 left-10 w-64 h-64 bg-[#0055A4] rounded-full blur-[100px]"
        />
        <motion.div 
          animate={{ y: [0, 20, 0], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 right-10 w-96 h-96 bg-[#84CFEB] rounded-full blur-[100px]"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/50">
          
          {/* Tab Switcher */}
          <div className="flex border-b border-gray-100">
            <button
              onClick={() => setActiveTab('student')}
              className={`flex-1 py-6 text-lg font-bold flex items-center justify-center gap-3 transition-all relative ${
                activeTab === 'student' ? 'text-[#0055A4] bg-blue-50/50' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <User size={24} />
              Student Applications
              {activeTab === 'student' && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-[#0055A4]" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('org')}
              className={`flex-1 py-6 text-lg font-bold flex items-center justify-center gap-3 transition-all relative ${
                activeTab === 'org' ? 'text-[#0055A4] bg-blue-50/50' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Building2 size={24} />
              Partner / Collaborate
              {activeTab === 'org' && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-1 bg-[#0055A4]" />
              )}
            </button>
          </div>

          <div className="p-8 md:p-12">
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
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-black text-[#002244] mb-2">
                    {activeTab === 'student' ? 'Launch Your AI Career' : 'Transform Your Organization'}
                  </h2>
                  <p className="text-gray-500">
                    {activeTab === 'student' 
                      ? 'Join our premium internship program for ₹1,999/mo and get industry-ready.' 
                      : 'Partner with us for recruitment, training, or custom AI solutions.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Common Fields */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Full Name</label>
                    <input 
                      type="text" 
                      name="name" r
                      equired 
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Email Address</label>
                    <input 
                      type="email" 
                      name="email" 
                      required 
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      required 
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Student Specific */}
                  {activeTab === 'student' && (
                    <>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">College / University</label>
                        <input 
                          type="text" 
                          name="college" 
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                          placeholder="University Name"
                          value={formData.college}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Year of Study</label>
                        <select 
                          name="year" 
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                          value={formData.year}
                          onChange={handleChange}
                        >
                          <option value="">Select Year</option>
                          <option value="1">1st Year</option>
                          <option value="2">2nd Year</option>
                          <option value="3">3rd Year</option>
                          <option value="4">4th Year</option>
                          <option value="Graduated">Graduated</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Domain Interest</label>
                        <select 
                          name="domain" 
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                          value={formData.domain}
                          onChange={handleChange}
                        >
                          <option value="AI/ML">AI / Machine Learning</option>
                          <option value="Web Dev">Full Stack Web Dev</option>
                          <option value="Data Science">Data Science</option>
                          <option value="Cloud">Cloud Computing</option>
                        </select>
                      </div>
                    </>
                  )}

                  {/* Organization Specific */}
                  {activeTab === 'org' && (
                    <>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Organization Name</label>
                        <input 
                          type="text" 
                          name="orgName" 
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                          placeholder="Company / College Name"
                          value={formData.orgName}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Designation</label>
                        <input 
                          type="text" 
                          name="designation" 
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                          placeholder="HR Manager / Dean"
                          value={formData.designation}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Collaboration Type</label>
                        <select 
                          name="collabType" 
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-[#0055A4] focus:ring-4 focus:ring-blue-50 transition-all outline-none"
                          value={formData.collabType}
                          onChange={handleChange}
                        >
                          <option value="Internship Module">Internship Collaboration (For Students)</option>
                          <option value="Hiring">Hiring (Recruitment)</option>
                          <option value="Project">Custom AI Project</option>
                          <option value="Training">Corporate Training</option>
                        </select>
                      </div>
                    </>
                  )}
                </div>

                <div className="pt-4">
                  <button 
                    type="submit" 
                    className="group w-full py-4 bg-gradient-to-r from-[#0055A4] to-[#4097CF] text-white font-bold rounded-xl shadow-lg shadow-blue-900/20 hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                  >
                    <span>{activeTab === 'student' ? 'Submit Application' : 'Request Collaboration'}</span>
                    <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                <p className="text-center text-xs text-gray-400 mt-4">
                  By submitting this form, you agree to our terms and privacy policy. 
                  {activeTab === 'student' && <br/> + " Internship fees applicable."}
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
