import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase } from 'lucide-react';

export default function Careers() {
  return (
    <div className="min-h-screen bg-[#F5F7FA] py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 max-w-3xl text-center">
        <Briefcase className="mx-auto text-[#0055A4] mb-6" size={48} />
        <h1 className="text-4xl font-black text-[#002244] mb-6">Careers</h1>
        <p className="text-lg text-[#4F5468] mb-10 leading-relaxed">
          We’re growing our team across AI engineering, full-stack delivery, and learner success. Send your CV and a short note on what you want
          to build — we review every application.
        </p>
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-left space-y-4">
          <p className="font-semibold text-[#002244]">How to apply</p>
          <p className="text-[#4F5468]">
            Email <a href="mailto:ceo.siddhant@aifuturess.com">ceo.siddhant@aifuturess.com</a> with the subject line “Careers — [your role]”
            or message us on{' '}
            <a href="https://www.linkedin.com/company/ai-futuress" target="_blank" rel="noopener noreferrer" className="text-[#0055A4] font-semibold">
              LinkedIn
            </a>
            .
          </p>
          <p className="text-[#4F5468]">
            Students looking for internships should use the <Link to="/register" className="text-[#0055A4] font-bold">Register</Link> flow.
          </p>
        </div>
        <p className="mt-10">
          <Link to="/" className="text-[#0055A4] font-bold hover:underline">
            ← Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}
