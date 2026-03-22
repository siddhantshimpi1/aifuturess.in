import React from 'react';
import { motion } from 'framer-motion';

const PartnersClients = () => {
  return (
    <div className="min-h-screen bg-white py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-[#002244] mb-6">Our Partners & Clients</h1>
          <p className="text-xl text-[#4F5468] max-w-3xl mx-auto">
            Trusted by leading organizations to deliver excellence in AI training and solutions.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center opacity-70">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="h-32 bg-gray-50 rounded-xl flex items-center justify-center border border-gray-100 hover:shadow-md transition-shadow"
            >
              <span className="text-gray-400 font-bold text-xl">Partner Logo {i}</span>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 bg-[#0055A4] rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-6">Partner With Us</h2>
          <p className="mb-8 text-blue-100 max-w-2xl mx-auto">
            Join our network of organizations helping to shape the future of AI talent.
          </p>
          <button className="bg-white text-[#0055A4] px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
            Become a Partner
          </button>
        </div>
      </div>
    </div>
  );
};

export default PartnersClients;
