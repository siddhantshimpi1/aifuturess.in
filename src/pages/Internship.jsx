import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Award, DollarSign, BookOpen, Briefcase, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const Internship = () => {
  const benefits = [
    { icon: DollarSign, title: 'Monetary Stipend', desc: 'Get paid while you learn. Top performers receive a monthly stipend.' },
    { icon: Award, title: 'Certificates', desc: 'Receive industry-recognized certifications upon completion.' },
    { icon: Briefcase, title: 'Experience Letter', desc: 'Official documentation of your work experience to boost your resume.' },
    { icon: BookOpen, title: 'Deep AI Understanding', desc: 'Master concepts from RAG and Agents to full-stack integration.' },
    { icon: Star, title: 'Hands-on Projects', desc: 'Build real-world applications that solve actual business problems.' },
    { icon: CheckCircle, title: 'Job Assistance', desc: 'We help you land full-time roles with our hiring partners.' },
  ];

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      {/* Header */}
      <div className="bg-[#002244] text-white py-20 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black mb-6"
          >
            Internship Collaboration Module
          </motion.h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Partnering with organizations to transform students into industry-ready AI professionals.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#0055A4] opacity-20 rounded-full blur-[80px]"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#BD2426] opacity-20 rounded-full blur-[80px]"></div>
      </div>

      <div className="container mx-auto px-6 -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <h2 className="text-2xl font-bold text-[#002244] mb-6 border-b pb-4">Program Technologies</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['AI RAG Applications', 'AI Chatbots & Agents', 'Full Stack Web Apps', 'Modern Website Development'].map((tech, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                    <div className="w-2 h-2 bg-[#0055A4] rounded-full"></div>
                    <span className="font-semibold text-[#4F5468]">{tech}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-shadow">
                  <benefit.icon className="text-[#0055A4] mb-4" size={32} />
                  <h3 className="text-lg font-bold text-[#002244] mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-500">{benefit.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Pricing Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden sticky top-24 border border-gray-100">
              <div className="bg-[#0055A4] p-6 text-white text-center">
                <h3 className="text-xl font-bold mb-2">Premium Internship</h3>
                <div className="text-5xl font-black mb-1">₹1,999<span className="text-xl font-medium opacity-70">/mo</span></div>
                <p className="text-sm opacity-80">Limited Seats Available</p>
              </div>
              <div className="p-8">
                <ul className="space-y-4 mb-8">
                  {[
                    'Live Mentorship',
                    'Real-time Project collaboration',
                    'Code Reviews',
                    'Placement Assistance',
                    '24/7 Community Support'
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm font-medium text-gray-600">
                      <CheckCircle size={16} className="text-[#0055A4]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link to="/register" className="block w-full py-4 bg-[#BD2426] text-white text-center font-bold rounded-xl hover:bg-[#a11e20] transition-colors shadow-lg shadow-red-900/20">
                  Register Now
                </Link>
                <p className="text-xs text-center text-gray-400 mt-4">
                  *Collaboration Module for Organizations available upon request.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Internship;
