import React from 'react';
import { Link } from 'react-router-dom';

export default function Terms() {
  return (
    <div className="min-h-screen bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
        <h1 className="text-4xl font-black text-[#002244] mb-8">Terms of service</h1>
        <div className="prose prose-lg text-[#4F5468] space-y-6">
          <p>
            By using the AI FUTURESS website and enrolling in programmes, you agree to participate in good faith, provide accurate information,
            and comply with applicable laws and our internship or collaboration agreements.
          </p>
          <p>
            Programme fees, schedules, and certification criteria are communicated at enrolment. Payment options (including deferred or
            post-completion billing) are subject to the plan you select and any separate agreement.
          </p>
          <p>
            Course materials and platform access are licensed for personal learning during the programme unless otherwise agreed in writing.
          </p>
          <p>
            We may update these terms; continued use after changes constitutes acceptance. For questions, contact{' '}
            <a href="mailto:ceo.siddhant@aifuturess.com" className="text-[#0055A4] font-semibold">
              ceo.siddhant@aifuturess.com
            </a>
            .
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
