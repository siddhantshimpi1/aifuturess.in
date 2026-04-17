import React from 'react';
import { Link } from 'react-router-dom';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
        <h1 className="text-4xl font-black text-[#002244] mb-8">Privacy policy</h1>
        <div className="prose prose-lg text-[#4F5468] space-y-6">
          <p>
            AI FUTURESS collects information you submit through registration and contact forms (name, email, phone, and related details) to
            respond to enquiries, run internship programmes, and improve our services.
          </p>
          <p>
            Data is stored on our systems (including the application database) and is accessed only by authorised team members. We do not sell
            your personal information.
          </p>
          <p>
            For payment processing, when enabled, transactions are handled by certified providers (e.g. Razorpay, Stripe, or PayU). We do not
            store full card numbers on our servers.
          </p>
          <p>
            You may request access or correction of your data by contacting us at{' '}
            <a href="mailto:ceo.siddhant@aifuturess.com" className="text-[#0055A4] font-semibold">
              ceo.siddhant@aifuturess.com
            </a>{' '}
            or <a href="tel:+918446496998">+91 8446496998</a>.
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
