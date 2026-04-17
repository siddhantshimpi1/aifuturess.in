import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';

/** Favicon-based marks (no hotlinking of full brand packs). SACPL + known startup domains. */
const partners = [
  { name: 'SACPL', href: 'https://www.sacpl.co/', domain: 'sacpl.co', blurb: 'Structural engineering — project collaboration' },
  { name: 'OpenAI', href: 'https://openai.com', domain: 'openai.com', blurb: 'AI research & APIs' },
  { name: 'Vercel', href: 'https://vercel.com', domain: 'vercel.com', blurb: 'Frontend cloud' },
  { name: 'Stripe', href: 'https://stripe.com', domain: 'stripe.com', blurb: 'Payments infrastructure' },
  { name: 'Notion', href: 'https://www.notion.so', domain: 'notion.so', blurb: 'Workspace & docs' },
  { name: 'MongoDB', href: 'https://www.mongodb.com', domain: 'mongodb.com', blurb: 'Modern database' },
  { name: 'Anthropic', href: 'https://www.anthropic.com', domain: 'anthropic.com', blurb: 'Safe, capable AI' },
  { name: 'Hugging Face', href: 'https://huggingface.co', domain: 'huggingface.co', blurb: 'ML models & datasets' },
];

function faviconUrl(domain) {
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;
}

const PartnersClients = () => {
  return (
    <div className="min-h-screen bg-white py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#002244] mb-4">Partners & ecosystem</h1>
          <p className="text-lg text-[#4F5468] max-w-3xl mx-auto">
            Teams and platforms we integrate with or have worked alongside — including structural engineering partners like{' '}
            <a href="https://www.sacpl.co/" target="_blank" rel="noopener noreferrer" className="text-[#0055A4] font-semibold hover:underline">
              SACPL
            </a>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {partners.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group flex flex-col bg-[#F5F7FA] rounded-2xl border border-gray-100 p-6 hover:shadow-lg hover:border-[#0055A4]/30 transition-all h-full"
            >
              <div className="flex items-center gap-4 mb-4 min-h-[4rem]">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white border border-gray-100 flex items-center justify-center flex-shrink-0 overflow-hidden p-2">
                  <img
                    src={faviconUrl(p.domain)}
                    alt=""
                    className="max-w-full max-h-full object-contain"
                    loading="lazy"
                    width={56}
                    height={56}
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="font-bold text-[#002244] text-lg truncate group-hover:text-[#0055A4] transition-colors flex items-center gap-1">
                    {p.name}
                    <ExternalLink size={14} className="opacity-50 flex-shrink-0" />
                  </h2>
                  <p className="text-xs text-gray-500 line-clamp-2">{p.blurb}</p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-16 md:mt-20 bg-[#0055A4] rounded-3xl p-8 md:p-12 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Partner with AI FUTURESS</h2>
          <p className="mb-8 text-blue-100 max-w-2xl mx-auto text-sm md:text-base">
            Hiring, internship modules, or custom AI delivery — tell us what you’re building.
          </p>
          <Link
            to="/register"
            className="inline-block bg-white text-[#0055A4] px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors"
          >
            Become a partner
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PartnersClients;
